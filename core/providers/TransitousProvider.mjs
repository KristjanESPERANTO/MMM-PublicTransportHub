import BaseProvider from "./BaseProvider.mjs"
import packageJson from "../../package.json" with { type: "json" }
import { stoptimes } from "@motis-project/motis-client"

const DEFAULT_TRANSITOUS_BASE_URL = "https://api.transitous.org"

function formatClockTime(when) {
  if (!when) {
    return "--:--"
  }

  const date = new Date(when)
  if (Number.isNaN(date.getTime())) {
    return "--:--"
  }

  return date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  })
}

function buildUserAgent(config = {}) {
  if (config.userAgent) {
    return config.userAgent
  }

  const appName = "MMM-PublicTransportHub"
  const version = config.clientVersion || packageJson.version || "0.1.0"
  const contact
    = config.contact
      || "https://github.com/KristjanESPERANTO/MMM-PublicTransportHub"

  return `${appName}/${version} (+${contact})`
}

function attachResponse(error, response) {
  const normalizedError = error instanceof Error
    ? error
    : new Error(
        typeof error === "string"
          ? error
          : error?.message || `Request failed with status ${response.status}`,
        { cause: error },
      )

  normalizedError.statusCode ??= response.status
  normalizedError.response ??= response
  return normalizedError
}

async function requestStopTimes(options) {
  let response

  try {
    return await stoptimes({
      ...options,
      fetch: async (request) => {
        response = await globalThis.fetch(request)
        return response
      },
    })
  }
  catch (error) {
    if (response && !response.ok) {
      throw attachResponse(error, response)
    }

    throw error
  }
}

function toRemarks(alerts = []) {
  return alerts.map(alert => ({
    summary: alert.headerText || "Service alert",
    text: alert.descriptionText || alert.headerText || "",
    type:
      alert.severityLevel === "WARNING" || alert.severityLevel === "SEVERE"
        ? "warning"
        : "hint",
  }))
}

function normalizeDirection(stopTime) {
  const headsign = typeof stopTime.headsign === "string"
    ? stopTime.headsign.trim()
    : ""
  const destination = typeof stopTime.tripTo?.name === "string"
    ? stopTime.tripTo.name.trim()
    : ""

  return headsign || destination
}

function normalizeHexColor(value) {
  const color = String(value || "").trim()
  return /^#?[\da-f]{6}$/iu.test(color) ? `#${color.replace(/^#/u, "")}` : null
}

function normalizeDeparture(stopTime) {
  const place = stopTime.place || {}
  const realTime = stopTime.realTime === true

  const rawWhen = place.departure || place.scheduledDeparture || null
  const rawPlannedWhen = place.scheduledDeparture || place.departure || null

  const delay
    = rawWhen && rawPlannedWhen
      ? Math.round(
          (new Date(rawWhen).getTime() - new Date(rawPlannedWhen).getTime())
          / 1000,
        )
      : null

  const lineName
    = stopTime.displayName
      || stopTime.routeShortName
      || stopTime.routeLongName
      || "?"
  const product
    = typeof stopTime.mode === "string" ? stopTime.mode.toLowerCase() : null

  return {
    tripId: stopTime.tripId || null,
    when: formatClockTime(rawWhen),
    plannedWhen: formatClockTime(rawPlannedWhen),
    rawWhen,
    rawPlannedWhen,
    realTime,
    delay,
    direction: normalizeDirection(stopTime),
    line: {
      id: stopTime.routeId || "",
      name: lineName,
      product,
      backgroundColor: normalizeHexColor(stopTime.routeColor),
      textColor: normalizeHexColor(stopTime.routeTextColor),
    },
    platform: place.track || place.scheduledTrack || null,
    remarks: toRemarks(stopTime.alerts || place.alerts || []),
    canceled: stopTime.cancelled || place.cancelled || false,
  }
}

function isFetchStopsTripTerminalError(error) {
  return String(error?.error || error?.message || "")
    .toLowerCase()
    .includes("departure is last stop in trip")
}

export default class TransitousProvider extends BaseProvider {
  constructor(config) {
    super(config)

    this.baseUrl = DEFAULT_TRANSITOUS_BASE_URL
    if (typeof config.baseUrl === "string" && config.baseUrl.trim() !== "") {
      process.emitWarning(
        "config.baseUrl is deprecated and ignored. Transitous base URL is fixed in MMM-PublicTransportHub.",
        {
          code: "PTH_BASEURL_DEPRECATED",
          type: "DeprecationWarning",
        },
      )
    }

    this.headers = {
      "User-Agent": buildUserAgent(config),
    }
    this.timeInFutureMinutes = Number.isFinite(config.timeInFutureMinutes)
      ? Math.max(1, Math.floor(config.timeInFutureMinutes))
      : 90
    this.includeRelatedStations = Boolean(config.includeRelatedStations)
  }

  async fetchDepartures({ signal } = {}) {
    const now = new Date()
    const maxDepartures = this.config.maxDepartures || 7
    const fetchCount = Math.max(maxDepartures * 4, 40)
    const latestDepartureTs = now.getTime() + this.timeInFutureMinutes * 60 * 1000

    const fetchOptions = {
      throwOnError: true,
      baseUrl: this.baseUrl,
      headers: this.headers,
      signal,
      query: {
        stopId: "",
        time: now.toISOString(),
        n: fetchCount,
        withAlerts: true,
        fetchStops: this.includeRelatedStations,
      },
    }

    fetchOptions.query.stopId = this.config.stationId
    let response

    try {
      response = await requestStopTimes(fetchOptions)
    }
    catch (error) {
      if (!this.includeRelatedStations || !isFetchStopsTripTerminalError(error)) {
        throw error
      }

      response = await requestStopTimes({
        ...fetchOptions,
        query: {
          ...fetchOptions.query,
          fetchStops: false,
        },
      })
    }

    const departures = response?.data?.stopTimes || []
    return this.finalizeDepartures(
      departures.map(normalizeDeparture).filter((departure) => {
        if (!departure.rawWhen) {
          return true
        }

        const departureTs = new Date(departure.rawWhen).getTime()
        return Number.isFinite(departureTs) && departureTs <= latestDepartureTs
      }),
    )
  }
}
