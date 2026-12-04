# Changelog

All notable changes to this project will be documented in this file. See [commit-and-tag-version](https://github.com/absolute-version/commit-and-tag-version) for commit guidelines.

## [0.1.20](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/compare/v0.1.19...v0.1.20) (2026-12-04)

### Added

* **lines:** use provider route colors ([afd242a](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/afd242a7c8a2a23509b8d912862ce37f9486a761))

### Chores

* update devDependencies ([a9c6a37](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/a9c6a3754e28c2ae2f95e94aa42b9afcbd1490b8))

## [0.1.19](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/compare/v0.1.18...v0.1.19) (2026-11-22)

### Fixed

* log successful departure fetches at debug level ([db64960](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/db64960d82f8ba0a5e1261e3f7c96c1300b6e2b3))

## [0.1.18](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/compare/v0.1.17...v0.1.18) (2026-11-21)

### Added

* **filters:** add departure exclusion filters ([c6ee84b](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/c6ee84b4c6271f30abb3bf01b736f8599618fe5e))

### Fixed

* **ci:** update Node.js version to lts ([bb5b37f](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/bb5b37f996b02852e528454ef4025a064b141098))

## [0.1.17](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/compare/v0.1.16...v0.1.17) (2026-11-21)

### Fixed

* **transitous:** normalize directions with destination fallback ([45e20d5](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/45e20d5d8b7661c42d82169ec3a6e0d04ef301af))

### Chores

* update dependencies ([48cf493](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/48cf4936f5b88dc94544867ab2b167221cb91a26))

### Code Refactoring

* apply new linter rules ([b4efa40](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/b4efa40d411532d8ebf938bf37de0a84d28d31b5))

## [0.1.16](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/compare/v0.1.15...v0.1.16) (2026-10-19)

### Added

* **config:** add module config schema ([f9162b9](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/f9162b9f92d562844c37bc8b6e203ddc44f40131))

### Documentation

* add Special Thanks section to README ([b30d7d2](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/b30d7d2bb9f61b37627068346b1a793df3940f4d))

### Chores

* update devDependencies ([a33285d](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/a33285d67db95a5f3ae06498c51dcf6b4cc7889f))

## [0.1.15](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/compare/v0.1.14...v0.1.15) (2026-10-13)

### Added

* **query:** expose helper on LAN ([9da256f](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/9da256fb40deecf6465e8ed8bf3daa0e07cbd384))

### Chores

* update devDependencies ([144dadd](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/144dadd989300f969658f7fc3e69596cd7ba1cc6))

## [0.1.14](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/compare/v0.1.13...v0.1.14) (2026-10-12)

### Added

* show planned departure times ([c9fc077](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/c9fc077f034b2a30307f34649f91497df940faf0))

### Fixed

* account for early departure delays ([8add2c0](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/8add2c0c4bfcf9b3d9407a63933f7303abcfe617))
* jitter retry backoff ([b67c134](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/b67c134487f4c3a8ec12ffaaa98bc4006d9e965e))
* **providers:** abort HAFAS and Vendo requests ([3b72ab5](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/3b72ab56a830cc69d47f190e2df2e8da61f5027e))
* **retry:** honor Retry-After headers ([91b8b29](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/91b8b29a076595fe9a214f43503d6b94ec168fef))
* skip overlapping departure requests ([affaf8b](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/affaf8bf3cb81dbb4c686f5550ad902b76ba332c))
* **ui:** format update time consistently ([3d21506](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/3d215067691de75e06553ee24518222a8a75cb2a))
* unify effective departure times ([b64cfed](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/b64cfed25976681a01824760586e5129810f4e6f))

### Chores

* update devDependencies ([6bd3f1a](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/6bd3f1a8b5e76d4a911e93d647a37403c42687f5))

### Tests

* **retry:** mock backoff timers ([90a5ced](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/90a5ced552b989492ad092e42db91e44b995eca6))

## [0.1.13](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/compare/v0.1.12...v0.1.13) (2026-10-02)

### Fixed

* abort timed-out provider requests ([aad40d5](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/aad40d5a1c229dcc36e3ef763c9c5e23249415c5))
* detect DB blocks reported as 403 ([a7e10e7](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/a7e10e7eef9d4013f4da772bb0880dbe8810da53))
* identify blocked DB endpoints ([f3eacf8](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/f3eacf884999906061509f92db08db2be0a56d5c))
* log expected provider errors without stack trace ([7df89c3](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/7df89c3a8341bd9724c48a37b12d64bc7ab772aa))
* reject missing PLK apiKey before requesting ([daffbf8](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/daffbf8ac86bd4d306114b34023534ba425081b4))
* report unknown stations clearly ([5a36582](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/5a36582b7f177d6a649817e6119585d6961cbcd2))
* treat provider delay as seconds ([c0c5352](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/c0c535263715c6eb16236e6b24b3da0451403064))

### Chores

* update devDependencies ([fe64bd9](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/fe64bd90e85d5413dfb0a328e9e9d7a36d9ab919))

## [0.1.12](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/compare/v0.1.11...v0.1.12) (2026-09-27)

### Fixed

* ignore outdated fetch results and clarify stale-data UI ([7458487](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/74584873dc7ff01d9ea894bcae0f2412b1f15047))
* retain departures after provider errors ([4513b3f](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/4513b3f217cc377ca780c631786687de373eab39))

### Chores

* update devDependencies ([f8cce81](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/f8cce810f38bc228c5011da46e5cf1d637ed92c4))

## [0.1.11](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/compare/v0.1.10...v0.1.11) (2026-09-21)

### Added

* **query:** add search loading indicator ([2adc4ee](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/2adc4ee537321057bdddead11bd0c45c54036f12))
* **query:** improve no departures message ([a096551](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/a0965513b1b7b2c8c8baa390b19dd404d076bf5e))
* **time:** add relative departure display modes ([803b111](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/803b11188e069b0b8430f82d3b926b16e2705b55))

### Chores

* update dependencies ([1c9de96](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/1c9de96aa906ac185ffb9856832e6328929b3f3f))

## [0.1.10](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/compare/v0.1.9...v0.1.10) (2026-09-08)

### Added

* replace CLI with browser query helper ([531fc3b](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/531fc3bdd7fdcaeaad9633ab25d7225f0785cd7f))

### Chores

* update devDependencies ([d78ea13](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/d78ea1380211ec76f742009b4ab0a5a54f88ba37))
## [0.1.9](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/compare/v0.1.8...v0.1.9) (2026-09-05)

### Added

* add departure table header ([6f27d96](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/6f27d966eb4cffc73be1a36ca06ae79a178fb16e))

### Fixed

* simplify platform labels ([7854ea5](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/7854ea54d9ca8894fc053ee2d0ab179a2ea14c41))
## [0.1.8](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/compare/v0.1.7...v0.1.8) (2026-09-05)

### Added

* add outgoing transit alerts ([eba20b5](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/eba20b503482e71baabef61c8b63614c54378eb8))

### Chores

* update devDependencies ([62a4a5e](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/62a4a5e367d0f32d0ce6ef7cfb19711facd16704))
## [0.1.7](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/compare/v0.1.6...v0.1.7) (2026-09-03)

### Added

* add PLK provider for Polish rail departures ([08c4b7b](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/08c4b7bfc91795f58623bacc29dc390460897bac))
* add Polish translations for error messages and loading status ([12da72e](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/12da72e4bde14e980ef43e9e69cfd78d57ffbb43))
* localize remaining hardcoded strings ([65ffc6b](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/65ffc6be642bf56954c5d4d44f98adf1e93c415f))

### Chores

* update devDependencies ([afd07d9](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/afd07d97418c5a7e55d4beec23b704ba82f0f484))
* update PLK demo header ([deb8f95](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/deb8f95540c885a56443e2c532e1985bdca0f5fc))

### Tests

* restructure test files with describe() blocks and split by concern ([ee2b2a0](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/ee2b2a09a227e9cf311c0f6648411646e5c37d73))
## [0.1.6](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/compare/v0.1.5...v0.1.6) (2026-08-31)

### Fixed

* **ui:** clean remarks and bus labels ([6f119f3](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/6f119f3472135afc98a25254abad3443ffb24779))

### Code Refactoring

* **config:** remove vendo and db configs (not working) ([1b17e73](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/1b17e73bc90d318b144304bb2075474dab4934cb))
## [0.1.5](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/compare/v0.1.4...v0.1.5) (2026-08-31)

### Added

* **query:** add station result selection ([df9620a](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/df9620a68fc8451dda322e246285c7e4661720bc))

### Fixed

* **config:** reject unknown providers ([74c89a1](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/74c89a13fcf3df6b53daacbe1eaf7af82b25c33a))
* **factory:** reject unknown providers ([cfa1390](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/cfa13904fddfce57b49ce702f1f47fff57c3f5c0))

### Chores

* update dependencies ([e8851b8](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/e8851b86fd75e0ee05153d1d600ae207c4083542))
* update Node.js setup action ([dd62266](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/dd62266ed3afedb22c1ed5b4fb1449aff8b90c24))
## [0.1.4](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/compare/v0.1.3...v0.1.4) (2026-07-05)


### Added

* add configurable columnOrder for table layout ([6bf1abc](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/6bf1abce3f7db484a1de2c051bbc5eb5e31bf52f))


### Fixed

* compact departure table column spacing ([22b5dc2](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/22b5dc229022529a95f7f26d804cab5a1b910451))
* **hub:** retry on premature-close fetch errors ([f4a2da8](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/f4a2da849337118498c7ad6e26539f4e81ec12a2))


### Chores

* add missing terms to cspell config ([13c0601](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/13c0601e051d0d31689de7fd34b762b837101c87))
* update checkout action to v7 ([8dfbe08](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/8dfbe08d8876fa3ebf0a182e09549ea80756b9b2))
* update dependencies ([57bb81e](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/57bb81e63c99ece1071bde3139cde5bec7fcb019))

## [0.1.3](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/compare/v0.1.2...v0.1.3) (2026-05-19)


### Fixed

* allow direction column to shrink and truncate ([7b8827e](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/7b8827e494c528eae76f3b944bfbd9db22a44bb0)), closes [#4](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/issues/4)
* keep delayed departure visible past planned time ([b02becf](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/b02becf91b3ed36ed339a0f9c8e60116d3592281)), closes [#2](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/issues/2)


### Documentation

* fix installation instructions ([a01ea9e](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/a01ea9e1d21a33f5232195f2af9258c1463c7742))
* remove broken dbweb profile from documentation ([b6df9c7](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/b6df9c75601b0f0a6bfe6b2cf986d5b573e0fea4))


### Chores

* add dependabot config for GitHub Actions and npm updates ([474b02a](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/474b02aa86e0c1208d9e1f91ea81bb6fd56abc48))
* update dependencies ([166f369](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/166f369de377d3dcbc61ceb3359b6e32dc8bb407))


### Code Refactoring

* remove unused hasRealtime alias from departure objects ([f5420a6](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/f5420a6a28429e6a838142ba573a5a08940b33c4))
* simplify past-grace window to a hardcoded 30 s constant ([45918a6](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/45918a64a8ef50bbea8bd25d72cdad4d66aa5329))

## [0.1.2](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/compare/v0.1.1...v0.1.2) (2026-04-26)


### Fixed

* **node_helper:** use MagicMirror core module aliases for logger and node_helper ([a29e473](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/a29e47359e5c3f4fa84388058302e9b44b935437))


### Chores

* update dependencies ([cadd092](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/cadd092c950d65dd2ffb98edbccad361faa366ca))
* update description and add author ([64616ee](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/64616eed1cbeda53dd58a37032ae8ededd4cb3f2))

## 0.1.1 (2026-03-25)


### Added

* replace hideUnreachableDepartures with maxUnreachableDepartures ([7feea8e](https://github.com/KristjanESPERANTO/MMM-PublicTransportHub/commit/7feea8edb4607d542b61cb5a61109ef81ee667d7))

## 0.1.0 (2026-03-22)

Initial release.
