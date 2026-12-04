# MMM-PublicTransportHub

A [MagicMirror²](https://magicmirror.builders/) module to show public transport departures on your mirror, with broad international coverage and per-instance provider switching.

This module supports multiple providers in one place (`transitous`, `hafas`, `vendo`, `plk`), so you can choose the backend that works best for each station.

Compared with earlier public transport modules that were tied to one backend, [Transitous](https://transitous.org/sources/) gives this module much broader regional coverage out of the box.

Transitous is also a community-driven open-source project, which fits well with the MagicMirror ecosystem.

## Screenshot

![Screenshot](screenshot.png)

### Service alerts

When `outgoingNotifications` is enabled, service alerts can be displayed by a
receiver such as [MMM-MessageCenter](https://github.com/bwente/MMM-MessageCenter).

![MMM-MessageCenter service alerts](screenshotmmmmessages.png)

## Provider Comparison

|                      | Transitous                                                | HAFAS                                                                               | Vendo                                               | PLK                                                                              |
| -------------------- | --------------------------------------------------------- | ----------------------------------------------------------------------------------- | --------------------------------------------------- | -------------------------------------------------------------------------------- |
| **Geographic scope** | 🌍 Global                                                 | 🌍 mostly Europe (per profile)                                                      | 🇩🇪 Germany                                          | 🇵🇱 Poland                                                                        |
| **Coverage model**   | Community-aggregated open data (GTFS/GTFS-RT)             | Single-operator API per profile                                                     | Deutsche Bahn official API                          | PKP PLK official rail infrastructure API                                         |
| **Profiles**         | — (one global instance)                                   | ~20 operator-specific profiles                                                      | `db`, `dbnav`, `dbbahnhof`, `dbregioguide`, `dbris` | — (one global instance)                                                          |
| **Real-time data**   | Where upstream feeds provide it                           | Yes, per operator                                                                   | Yes                                                 | Yes                                                                              |
| **Best for**         | International or mixed regions                            | Local operators (e.g. BVG, ÖBB, SNCB)                                               | Deutsche Bahn trains/Germany                        | Rail traffic within Poland                                                       |
| **Coverage details** | [transitous.org/sources](https://transitous.org/sources/) | [profile list](https://github.com/public-transport/hafas-client/tree/main/p#readme) | primarily DE, some AT/CH                            | [API docs](https://pdp-api.plk-sa.pl/api-documentation), requires a free API key |

## Choosing a Provider

Providers differ in coverage and data quality per region — no single provider is best everywhere.

- **Transitous** is a good first choice: it covers most of Europe and many regions worldwide via aggregated open GTFS feeds.
- **HAFAS** (with the right profile) often provides richer real-time data and better stop matching for specific operators.
- **Vendo** (`db`/`dbnav`) is the strongest choice for Deutsche Bahn long-distance and regional trains within Germany.
- **PLK** (`plk`) queries the official PKP PLK "Otwarte Dane Kolejowe" API directly and is a good fit for stations within Poland. It requires a free API key (see below).

Recommendation: test the providers available for your specific station and pick the one that gives the best results locally.

Limitations/trade-offs to keep in mind:

- Providers still differ in line naming, products, and platform semantics.
- Timeout/retry is intentionally simple (fixed backoff, no circuit breaker).
- Reachability currently uses only configured `timeToStation` and departure timestamps.
- The `plk` provider doesn't yet cross-reference the `/disruptions` endpoint, so `showRemarks` has no effect for it.

## Installation

Clone this module into your MagicMirror modules directory and install dependencies:

```bash
cd ~/MagicMirror/modules
git clone https://github.com/KristjanESPERANTO/MMM-PublicTransportHub
cd MMM-PublicTransportHub
npm ci --omit=dev
```

## Update

To update, pull the latest changes in the module directory:

```bash
cd ~/MagicMirror/modules/MMM-PublicTransportHub
git pull
npm ci --omit=dev
```

## Configuration

### Minimal Example

```js
    {
      module: "MMM-PublicTransportHub",
      position: "top_left",
      config: {
        provider: "transitous",
        stationId: "de-DELFI_de:11000:900100003",
        contact: "you@example.com",
      },
    },
```

### Full Example

```js
    {
      module: "MMM-PublicTransportHub",
      position: "top_left",
      header: "S+U Alexanderplatz Bhf",
      config: {
        provider: "transitous",
        stationId: "de-DELFI_de:11000:900100003",
        updatesEvery: 60,
        maxDepartures: 7,
        timeToStation: 4,
        maxUnreachableDepartures: 2,
        excludeCanceled: false,
        lineFilter: ["S", "U2"],
        directionFilter: ["Potsdam", "Alexanderplatz"],
        productFilter: ["subway", "suburban"],
        excludedLineFilter: ["S1E"],
        excludedDirectionFilter: [],
        excludedProductFilter: ["bus"],
        showDelay: false,
        showRealtimeIndicator: true,
        showRemarks: true,
        columnOrder: ["time", "line", "direction", "platform"], // reorder/hide columns; valid: time, line, direction, platform
        lineStylePreset: "provider", // provider | plain | none | berlin | duesseldorf | ...
        replaceInLineNames: { "Bus ": "" },
        requestTimeoutMs: 12000,
        fetchRetries: 1,
        outgoingNotifications: {
          enabled: true,
          includeCancellations: true,
          includeDelays: true,
          includeRemarks: true,
          delayThresholdMinutes: 10,
          includeNoDepartures: false,
        },
        // For Transitous, set this to a reachable email address or your MagicMirror forum alias.
        contact: "you@example.com",
      }
    },
```

### Configuration Options

| Option                     | Default                                            | Notes                                                                                                                                                                                                                                                               |
| -------------------------- | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `provider`                 | `"transitous"`                                     | Provider to use: `transitous`, `hafas`, `vendo`, `plk`.                                                                                                                                                                                                             |
| `stationId`                | `""`                                               | Required for all providers. For `plk`, use the numeric PLK station ID (see `/api/v1/dictionaries/stations`).                                                                                                                                                        |
| `updatesEvery`             | `60`                                               | Seconds between updates. Clamped to minimum `30`.                                                                                                                                                                                                                   |
| `maxStaleMinutes`          | `5`                                                | Keep the last successful departures visible after a fetch error for this many minutes. Expired departures are removed.                                                                                                                                              |
| `maxDepartures`            | `7`                                                | Maximum departures to render. Minimum `1`.                                                                                                                                                                                                                          |
| `animationSpeed`           | `1000`                                             | DOM update animation speed in ms.                                                                                                                                                                                                                                   |
| `showLastUpdate`           | `true`                                             | Show the last update timestamp in the module footer.                                                                                                                                                                                                                |
| `timeDisplay`              | `{ mode: "relative-under", thresholdMinutes: 10 }` | Controls departure time display. Modes: `absolute`, `relative`, or `relative-under` (relative only below `thresholdMinutes`).                                                                                                                                       |
| `showPlannedTime`          | `false`                                            | In absolute mode, show the scheduled time instead of the expected time. Combine with `showDelay: true` to show the delay next to it.                                                                                                                                |
| `showDelay`                | `false`                                            | Show +/- delay minutes.                                                                                                                                                                                                                                             |
| `showRealtimeIndicator`    | `true`                                             | Realtime departures are subtly underlined.                                                                                                                                                                                                                          |
| `showRemarks`              | `true`                                             | Show warning/remark lines below departures.                                                                                                                                                                                                                         |
| `columnOrder`              | `["time", "line", "direction", "platform"]`        | Order and visibility of table columns. Allowed values: `time`, `line`, `direction`, `platform`. Remove a value to hide that column (for example omit `platform`). Invalid/duplicate values are ignored.                                                             |
| `timeToStation`            | `0`                                                | Walking time in minutes. Minimum `0`.                                                                                                                                                                                                                               |
| `maxUnreachableDepartures` | `2`                                                | Maximum number of unreachable departures to keep (based on `timeToStation`). Set `0` to hide all unreachable departures. `null` means no extra limit.                                                                                                               |
| `excludeCanceled`          | `false`                                            | Exclude canceled departures.                                                                                                                                                                                                                                        |
| `requestTimeoutMs`         | `12000`                                            | Per-fetch timeout in ms. Clamped to `1000-60000`.                                                                                                                                                                                                                   |
| `fetchRetries`             | `1`                                                | Retry attempts after first try. Clamped to `0-5`.                                                                                                                                                                                                                   |
| `lineFilter`               | `[]`                                               | Only include matching lines. Accepts an array of strings.                                                                                                                                                                                                           |
| `directionFilter`          | `[]`                                               | Only include matching directions. Accepts an array of strings.                                                                                                                                                                                                      |
| `productFilter`            | `[]`                                               | Only include matching products. Accepts an array of strings.                                                                                                                                                                                                        |
| `excludedLineFilter`       | `[]`                                               | Exclude matching lines after include filters. Accepts an array of strings.                                                                                                                                                                                          |
| `excludedDirectionFilter`  | `[]`                                               | Exclude matching directions after replacements and include filters. Accepts an array of strings.                                                                                                                                                                    |
| `excludedProductFilter`    | `[]`                                               | Exclude matching products after include filters. Accepts an array of strings.                                                                                                                                                                                       |
| `replaceInDirections`      | `{}`                                               | String replacements before filtering/rendering directions.                                                                                                                                                                                                          |
| `replaceInLineNames`       | `{}`                                               | String replacements before rendering line labels.                                                                                                                                                                                                                   |
| `lineStylePreset`          | `"none"`                                           | `provider` uses colors supplied by the selected data provider. Transitous route colors include data from [Traewelling/line-colors](https://github.com/Traewelling/line-colors). Other modes: `none`, `plain`, or a city preset. Invalid values fall back to `none`. |
| `contact`                  | `""`                                               | Required for `provider: "transitous"`. Use a reachable email address or MagicMirror forum alias.                                                                                                                                                                    |
| `apiKey`                   | `""`                                               | Required for `provider: "plk"`. Request a free key at [pdp-api.plk-sa.pl](https://pdp-api.plk-sa.pl/).                                                                                                                                                              |
| `userAgent`                | `""`                                               | Optional custom User-Agent suffix for provider requests.                                                                                                                                                                                                            |
| `clientVersion`            | `""`                                               | Optional client version string sent to provider clients.                                                                                                                                                                                                            |
| `hafasProfile`             | `"db"`                                             | HAFAS profile when `provider: "hafas"` (for example `insa`, `vbb`).                                                                                                                                                                                                 |
| `vendoProfile`             | `"db"`                                             | Vendo profile when `provider: "vendo"` (`db`, `dbnav`, `dbbahnhof`, `dbregioguide`, `dbris`).                                                                                                                                                                       |
| `timeInFutureMinutes`      | `90`                                               | Look-ahead window in minutes for provider queries. Minimum `1`.                                                                                                                                                                                                     |
| `includeRelatedStations`   | `false`                                            | Include nearby/related stops if supported by the provider.                                                                                                                                                                                                          |
| `outgoingNotifications`    | disabled                                           | Optional global notifications for cancellations, delays, service remarks, and no reachable departures. Alerts are sent only when their state changes.                                                                                                               |

`outgoingNotifications` is disabled by default. Alerts are sent with the fixed MagicMirror notification name `PTH_SERVICE_ALERT`. The payload contains a stable `id`, `kind`, `active`, normalized departure data, and timestamps. A receiving module such as MMM-MessageCenter can retain, update, display, and clear these alerts.

Alerts respect the line, direction, and product filters, but are evaluated before display limits and `excludeCanceled`, so canceled departures can still generate notifications when they are hidden from the table.

Note: legacy option `showColoredLineBadges` has been replaced by `lineStylePreset`.

## Station Query Helper

Use the local browser-based helper to find station IDs and ready-to-copy config snippets:

```bash
node --run query
```

This starts the station search helper. Follow the URL and instructions printed in the terminal:

```sh
Station search is ready.

Open this URL in a browser on this computer or another device on the same local network:

  http://192.168.1.42:8765/

Keep this terminal open while using station search.
Press Ctrl+C to stop the server.
```

If no network address is found, the CLI prints a local-only URL instead.

To use another local port, set `PTH_QUERY_PORT`, for example `PTH_QUERY_PORT=8766 node --run query`.

The helper has no authentication; any device that can reach it can run searches. Avoid exposing its port beyond your trusted network.

Open that URL in your browser. Enter a station or address, tick the provider(s) you want to search (Transitous, HAFAS, Vendo, PLK), and provide profiles/API key where needed - HAFAS and Vendo profile fields default to `db` if left empty. PLK requires an API key (see the [PLK provider](#choosing-a-provider) above); it's entered as a password field, only used in-memory for that search, and never logged or written to disk.

Select a station result to immediately generate a ready-to-copy config block. Use the live departure test if needed, then click "Copy config". For Transitous results, replace the generated `YOUR_EMAIL_OR_FORUM_ALIAS` placeholder with a reachable email address or MagicMirror forum alias. For PLK results, replace the `YOUR_PLK_API_KEY` placeholder with your key - but keep it out of files you commit to version control.

## Special Thanks

- [Ray Wojciechowski](https://github.com/raywo) for creating the original [MMM-PublicTransportHafas](https://github.com/raywo/MMM-PublicTransportHafas), which inspired several core ideas of this module, and for pointing its users here.
- [Jannis Redmann](https://github.com/derhuerst) for [hafas-client](https://github.com/derhuerst/hafas-client), which powers the `hafas` provider.
- [Traines](https://github.com/traines-source) for [db-vendo-client](https://github.com/public-transport/db-vendo-client), which powers the `vendo` provider.
- The [Transitous](https://transitous.org/) community for the open data behind the default `transitous` provider.
- The [MagicMirror²](https://magicmirror.builders/) community for help in the development process and all contributors for finding and fixing errors in this module.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE.md) file for details.

## Changelog

All notable changes to this project will be documented in the [CHANGELOG.md](CHANGELOG.md) file.
