/* global Module Log */

function getErrorMessage(error) {
  if (typeof error === "string" && error.trim() !== "") {
    return error
  }

  if (typeof error?.message === "string" && error.message.trim() !== "") {
    return error.message
  }

  if (typeof error?.error === "string" && error.error.trim() !== "") {
    return error.error
  }

  return "Unknown error"
}

function getErrorTranslationKey(errorCode) {
  switch (errorCode) {
    case "DB_BLOCKED":
      return "PTH_ERROR_DB_BLOCKED"
    case "NOT_FOUND":
      return "PTH_ERROR_NOT_FOUND"
    case "TIMEOUT":
      return "PTH_ERROR_TIMEOUT"
    case "NETWORK":
      return "PTH_ERROR_NETWORK"
    case "RATE_LIMIT":
      return "PTH_ERROR_RATE_LIMIT"
    case "AUTH":
      return "PTH_ERROR_AUTH"
    case "SERVER":
      return "PTH_ERROR_SERVER"
    case "CLIENT":
      return "PTH_ERROR_CLIENT"
    case "NOT_INITIALIZED":
      return "PTH_ERROR_NOT_INITIALIZED"
    default:
      return null
  }
}

function replaceTranslationValues(template, values) {
  return Object.entries(values).reduce(
    (text, [key, value]) => text.replaceAll(`{${key}}`, String(value)),
    template,
  )
}

function getAlertTimeLabel(module, alert) {
  const timestamp = alert.departureTime || alert.scheduledTime
  const date = timestamp ? new Date(timestamp) : null
  if (date && !Number.isNaN(date.getTime())) {
    const configuredTimeFormat = Number.isFinite(module.config?.timeFormat)
      ? module.config.timeFormat
      : globalThis.config?.timeFormat
    const hour12 = configuredTimeFormat === 12
    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12,
    })
  }

  return alert.departureTimeLabel || "unknown time"
}

function localizeServiceAlert(module, alert) {
  if (!alert?.active || !alert.kind) {
    return alert
  }

  const direction = alert.direction || module.translate("PTH_ALERT_DESTINATION")
  const values = {
    line: alert.lineName || alert.line?.name || alert.line?.id || "Unknown line",
    time: getAlertTimeLabel(module, alert),
    direction,
    minutes: Math.round((alert.delaySeconds || 0) / 60),
  }
  const keys = {
    cancellation: ["PTH_ALERT_CANCELLATION_TITLE", "PTH_ALERT_CANCELLATION_BODY"],
    delay: ["PTH_ALERT_DELAY_TITLE", "PTH_ALERT_DELAY_BODY"],
    remark: ["PTH_ALERT_REMARK_TITLE", null],
    no_departures: ["PTH_ALERT_NO_DEPARTURES_TITLE", "PTH_ALERT_NO_DEPARTURES_BODY"],
  }
  const [titleKey, bodyKey] = keys[alert.kind] || []

  return {
    ...alert,
    title: titleKey ? replaceTranslationValues(module.translate(titleKey), values) : alert.title,
    body: bodyKey ? replaceTranslationValues(module.translate(bodyKey), values) : alert.body,
  }
}

Module.register("MMM-PublicTransportHub", {
  requiresVersion: "2.33.0",

  defaults: {
    name: "MMM-PublicTransportHub",
    provider: "transitous", // transitous | hafas | vendo | plk
    stationId: "",
    updatesEvery: 60,
    maxStaleMinutes: 5,
    maxDepartures: 7,
    animationSpeed: 1000,
    showLastUpdate: true,
    timeDisplay: {
      mode: "relative-under",
      thresholdMinutes: 10,
    },
    showPlannedTime: false,
    showDelay: false,
    showRealtimeIndicator: true,
    showRemarks: true,
    showTableHeaders: true,
    columnOrder: ["time", "line", "direction", "platform"],
    timeToStation: 0,
    maxUnreachableDepartures: 2,
    excludeCanceled: false,
    requestTimeoutMs: 12000,
    fetchRetries: 1,
    lineFilter: [],
    directionFilter: [],
    productFilter: [],
    excludedLineFilter: [],
    excludedDirectionFilter: [],
    excludedProductFilter: [],
    replaceInDirections: {},
    replaceInLineNames: {},
    lineStylePreset: "none",
    contact: "",
    apiKey: "",
    userAgent: "",
    clientVersion: "",
    hafasProfile: "db",
    vendoProfile: "db",
    timeInFutureMinutes: 90,
    includeRelatedStations: false,
    outgoingNotifications: {
      enabled: false,
      includeCancellations: true,
      includeDelays: true,
      includeRemarks: true,
      delayThresholdMinutes: 10,
      includeNoDepartures: false,
    },
  },

  async start() {
    const configError = this.sanitizeConfig()
    Log.info(`[MMM-PublicTransportHub] Starting module ${this.identifier}`)

    this.departures = []
    this.lastError = null
    this.lastUpdate = null
    this.initialized = false

    const { default: PtDomBuilder } = await import("./core/PtDomBuilder.mjs")
    this.domBuilder = new PtDomBuilder(this.config, this.translate.bind(this))
    this.staleDataHelper = await import("./core/StaleDataHelper.mjs")

    if (configError) {
      this.lastError = { message: configError }
      this.updateDom(this.config.animationSpeed)
      return
    }

    if (!this.config.stationId) {
      this.lastError = { message: "No stationId configured." }
      this.updateDom(this.config.animationSpeed)
      return
    }

    const contact = String(this.config.contact || "").trim()
    if (
      this.config.provider === "transitous"
      && (contact === "" || contact === "you@example.com")
    ) {
      this.lastError = {
        message:
          "Transitous requires config.contact to be set. Please use an email address or a MagicMirror forum alias.",
      }
      this.updateDom(this.config.animationSpeed)
      return
    }

    if (
      this.config.provider === "plk"
      && String(this.config.apiKey || "").trim() === ""
    ) {
      this.lastError = {
        message:
          "The plk provider requires config.apiKey to be set. Request a key at https://pdp-api.plk-sa.pl/.",
      }
      this.updateDom(this.config.animationSpeed)
      return
    }

    this.sendSocketNotification("PTH_CREATE_FETCHER", {
      identifier: this.identifier,
      provider: this.config.provider,
      stationId: this.config.stationId,
      maxDepartures: this.config.maxDepartures,
      contact: this.config.contact,
      apiKey: this.config.apiKey,
      userAgent: this.config.userAgent,
      clientVersion: this.config.clientVersion,
      hafasProfile: this.config.hafasProfile,
      vendoProfile: this.config.vendoProfile,
      timeInFutureMinutes: this.config.timeInFutureMinutes,
      includeRelatedStations: this.config.includeRelatedStations,
      timeToStation: this.config.timeToStation,
      maxUnreachableDepartures: this.config.maxUnreachableDepartures,
      excludeCanceled: this.config.excludeCanceled,
      outgoingNotifications: this.config.outgoingNotifications,
      requestTimeoutMs: this.config.requestTimeoutMs,
      fetchRetries: this.config.fetchRetries,
      lineFilter: this.config.lineFilter,
      directionFilter: this.config.directionFilter,
      productFilter: this.config.productFilter,
      excludedLineFilter: this.config.excludedLineFilter,
      excludedDirectionFilter: this.config.excludedDirectionFilter,
      excludedProductFilter: this.config.excludedProductFilter,
      replaceInDirections: this.config.replaceInDirections,
    })
  },

  sanitizeConfig() {
    const allowedProviders = new Set(["transitous", "hafas", "vendo", "plk"])
    const requestedProvider = String(this.config.provider || "transitous")
      .trim()
      .toLowerCase()
    const providerError = allowedProviders.has(requestedProvider)
      ? null
      : `Unknown provider: "${requestedProvider}". Supported providers: transitous, hafas, vendo, plk.`
    this.config.provider = requestedProvider

    const defaultColumnOrder = ["time", "line", "direction", "platform"]
    const allowedTableColumns = new Set(defaultColumnOrder)

    this.config.updatesEvery = Number.isFinite(this.config.updatesEvery)
      ? Math.max(30, Math.floor(this.config.updatesEvery))
      : 60

    this.config.maxStaleMinutes = Number.isFinite(this.config.maxStaleMinutes)
      ? Math.max(0, Math.floor(this.config.maxStaleMinutes))
      : 5

    this.config.maxDepartures = Number.isFinite(this.config.maxDepartures)
      ? Math.max(1, Math.floor(this.config.maxDepartures))
      : 7

    this.config.timeToStation = Number.isFinite(this.config.timeToStation)
      ? Math.max(0, Math.floor(this.config.timeToStation))
      : 0

    const configuredTimeDisplay = this.config.timeDisplay
    const hasTimeDisplayObject = configuredTimeDisplay != null
      && typeof configuredTimeDisplay === "object"
      && !Array.isArray(configuredTimeDisplay)
    const requestedTimeDisplay = hasTimeDisplayObject
      ? configuredTimeDisplay
      : {}
    const allowedTimeDisplayModes = new Set([
      "absolute",
      "relative",
      "relative-under",
    ])
    const requestedTimeDisplayMode = String(
      requestedTimeDisplay.mode || "relative-under",
    )
      .trim()
      .toLowerCase()
    this.config.timeDisplay = {
      mode: allowedTimeDisplayModes.has(requestedTimeDisplayMode)
        ? requestedTimeDisplayMode
        : "relative-under",
      thresholdMinutes: Number.isFinite(requestedTimeDisplay.thresholdMinutes)
        ? Math.max(1, Math.floor(requestedTimeDisplay.thresholdMinutes))
        : 10,
    }
    this.config.showPlannedTime = this.config.showPlannedTime === true

    this.config.maxUnreachableDepartures
      = Number.isFinite(this.config.maxUnreachableDepartures)
        ? Math.max(0, Math.floor(this.config.maxUnreachableDepartures))
        : null

    this.config.requestTimeoutMs = Number.isFinite(this.config.requestTimeoutMs)
      ? Math.min(
          60000,
          Math.max(1000, Math.floor(this.config.requestTimeoutMs)),
        )
      : 12000

    this.config.fetchRetries = Number.isFinite(this.config.fetchRetries)
      ? Math.min(5, Math.max(0, Math.floor(this.config.fetchRetries)))
      : 1

    this.config.timeInFutureMinutes = Number.isFinite(this.config.timeInFutureMinutes)
      ? Math.max(1, Math.floor(this.config.timeInFutureMinutes))
      : 90

    const outgoingNotifications = this.config.outgoingNotifications
    const hasOutgoingNotificationsObject
      = outgoingNotifications != null
        && typeof outgoingNotifications === "object"
        && !Array.isArray(outgoingNotifications)
    const notificationConfig = hasOutgoingNotificationsObject
      ? outgoingNotifications
      : {}
    this.config.outgoingNotifications = {
      enabled: Boolean(notificationConfig.enabled),
      includeCancellations: notificationConfig.includeCancellations !== false,
      includeDelays: notificationConfig.includeDelays !== false,
      includeRemarks: notificationConfig.includeRemarks !== false,
      delayThresholdMinutes: Number.isFinite(notificationConfig.delayThresholdMinutes)
        ? Math.max(0, Math.floor(notificationConfig.delayThresholdMinutes))
        : 10,
      includeNoDepartures: Boolean(notificationConfig.includeNoDepartures),
    }

    const hasPlainObjectReplacements
      = this.config.replaceInDirections != null
        && typeof this.config.replaceInDirections === "object"
        && !Array.isArray(this.config.replaceInDirections)
    this.config.replaceInDirections = hasPlainObjectReplacements
      ? this.config.replaceInDirections
      : {}

    const hasPlainObjectLineReplacements
      = this.config.replaceInLineNames != null
        && typeof this.config.replaceInLineNames === "object"
        && !Array.isArray(this.config.replaceInLineNames)
    this.config.replaceInLineNames = hasPlainObjectLineReplacements
      ? this.config.replaceInLineNames
      : {}

    const allowedLineStylePresets = new Set([
      "plain",
      "none",
      "provider",
      "berlin",
      "duesseldorf",
      "graz",
      "halle",
      "hamburg",
      "hannover",
      "leipzig",
      "magdeburg",
      "munich",
      "nuernberg",
      "stuttgart",
    ])
    const requestedPreset = String(this.config.lineStylePreset || "none")
      .trim()
      .toLowerCase()
    this.config.lineStylePreset = allowedLineStylePresets.has(requestedPreset)
      ? requestedPreset
      : "none"

    const requestedColumnOrder = Array.isArray(this.config.columnOrder)
      ? this.config.columnOrder
      : defaultColumnOrder

    const sanitizedColumnOrder = []
    for (const rawKey of requestedColumnOrder) {
      const key = String(rawKey || "").trim().toLowerCase()
      if (!allowedTableColumns.has(key) || sanitizedColumnOrder.includes(key)) {
        continue
      }

      sanitizedColumnOrder.push(key)
    }

    this.config.columnOrder = sanitizedColumnOrder.length > 0
      ? sanitizedColumnOrder
      : defaultColumnOrder

    return providerError
  },

  getStyles() {
    const styles = [this.file("css/styles.css")]
    if (!["none", "plain", "provider"].includes(this.config.lineStylePreset)) {
      styles.push(
        this.file(`css/line-presets/${this.config.lineStylePreset}.css`),
      )
    }

    return styles
  },

  getTranslations() {
    return {
      en: "translations/en.json",
      de: "translations/de.json",
      es: "translations/es.json",
      pl: "translations/pl.json",
    }
  },

  getDom() {
    const canShowStaleData = this.lastError
      && this.departures.length > 0
      && this.staleDataHelper.canUseStaleData(
        this.lastUpdate,
        this.config.maxStaleMinutes,
      )

    if (this.lastError && !canShowStaleData) {
      return this.domBuilder.getMessageDom(`${this.translate("PTH_ERROR_PREFIX")}: ${getErrorMessage(this.lastError)}`)
    }

    if (!this.initialized) {
      return this.domBuilder.getMessageDom(this.translate("LOADING"))
    }

    const wrapper = this.domBuilder.getDeparturesDom(this.departures, this.lastUpdate)
    if (this.lastError) {
      const staleMessage = replaceTranslationValues(
        this.translate("PTH_STALE_DATA"),
        { error: getErrorMessage(this.lastError) },
      )
      wrapper.appendChild(this.domBuilder.getMessageDom(staleMessage))
    }
    return wrapper
  },

  socketNotificationReceived(notification, payload) {
    if (!payload || payload.identifier !== this.identifier) {
      return
    }

    switch (notification) {
      case "PTH_FETCHER_READY":
        this.initialized = true
        this.fetchNow()
        this.startLoop()
        this.updateDom(this.config.animationSpeed)
        break

      case "PTH_DEPARTURES":
        this.departures = payload.departures || []
        this.lastUpdate = new Date()
        this.lastError = null
        this.updateDom(this.config.animationSpeed)
        break

      case "PTH_SERVICE_ALERT":
        this.sendNotification(
          payload.notification,
          localizeServiceAlert(this, payload.payload),
        )
        break

      case "PTH_ERROR":
        this.lastError = this.toUserFacingError(payload.error)
        this.departures = this.staleDataHelper.getVisibleDepartures(this.departures)
        this.updateDom(this.config.animationSpeed)
        break
    }
  },

  toUserFacingError(error) {
    if (!error || typeof error !== "object") {
      return { message: "Unknown error" }
    }

    const translationKey = getErrorTranslationKey(error.code)
    if (!translationKey) {
      return {
        ...error,
        message: getErrorMessage(error),
      }
    }

    const translated = this.translate(translationKey)
    const hasTranslation = translated && translated !== translationKey
    return {
      ...error,
      message: hasTranslation ? translated : getErrorMessage(error),
    }
  },

  startLoop() {
    if (this._timer) {
      clearInterval(this._timer)
    }

    if (this._relativeTimeTimer) {
      clearInterval(this._relativeTimeTimer)
    }

    this._timer = setInterval(
      () => this.fetchNow(),
      this.config.updatesEvery * 1000,
    )

    if (this.config.timeDisplay.mode !== "absolute") {
      this._relativeTimeTimer = setInterval(
        () => this.updateDom(this.config.animationSpeed),
        30000,
      )
    }
  },

  fetchNow() {
    this.sendSocketNotification("PTH_FETCH_DEPARTURES", {
      identifier: this.identifier,
    })
  },
})
