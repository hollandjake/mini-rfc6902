# Changelog

## [0.9.1](https://github.com/hollandjake/mini-rfc6902/compare/v0.9.0...v0.9.1) (2026-12-29)


### Bug Fixes

* create correct patches for arrays ([#47](https://github.com/hollandjake/mini-rfc6902/issues/47)) ([d1ca7df](https://github.com/hollandjake/mini-rfc6902/commit/d1ca7df87616b6754b4ec9b73844084e8ad35ab4))
* prevent prototype pollution when applying patches ([#41](https://github.com/hollandjake/mini-rfc6902/issues/41)) ([08209fb](https://github.com/hollandjake/mini-rfc6902/commit/08209fb62393da0b20cf0634af69fa244070dce1)), refs [#40](https://github.com/hollandjake/mini-rfc6902/issues/40)
* reject invalid pointers and array indices, and diff arrays against objects ([#44](https://github.com/hollandjake/mini-rfc6902/issues/44)) ([6ae9129](https://github.com/hollandjake/mini-rfc6902/commit/6ae91298da4f95f15a6952f28fa53b6a65456c9f))

## [0.9.0](https://github.com/hollandjake/mini-rfc6902/compare/v0.8.0...v0.9.0) (2026-07-14)


### Features

* preserve key order on move operations in objects ([ba1d07d](https://github.com/hollandjake/mini-rfc6902/commit/ba1d07d40ea67998218da92b52a249b0d603161c))

## [0.8.0](https://github.com/hollandjake/mini-rfc6902/compare/v0.7.0...v0.8.0) (2026-03-02)


### Features

* add impact optimization ([609bf3f](https://github.com/hollandjake/mini-rfc6902/commit/609bf3fcc8f2971736194581264f326c117f3fc9))

## [0.7.0](https://github.com/hollandjake/mini-rfc6902/compare/v0.6.1...v0.7.0) (2025-12-13)


### Features

* Reduce patch size when full replacement would be better ([#22](https://github.com/hollandjake/mini-rfc6902/issues/22)) ([7740b8f](https://github.com/hollandjake/mini-rfc6902/commit/7740b8f7b8e1f4b1712ae75ae87d9666ca64abad))

## [0.6.1](https://github.com/hollandjake/mini-rfc6902/compare/v0.6.0...v0.6.1) (2025-09-24)


### Bug Fixes

* bson optional dependency ([6532f2e](https://github.com/hollandjake/mini-rfc6902/commit/6532f2e3d260923dcf0680f8936974cbffb7c0c0))

## [0.6.0](https://github.com/hollandjake/mini-rfc6902/compare/v0.5.0...v0.6.0) (2025-03-05)


### Features

* improve binary format compression ([68019f8](https://github.com/hollandjake/mini-rfc6902/commit/68019f8e4a3407f46010e6188026a68656455fcc))


### Bug Fixes

* performance optimizations ([2528ee1](https://github.com/hollandjake/mini-rfc6902/commit/2528ee190a4f74a504376d91437981600fd656cd))

## [0.5.0](https://github.com/hollandjake/mini-rfc6902/compare/v0.4.1...v0.5.0) (2025-03-03)


### Features

* add support for binary format ([#16](https://github.com/hollandjake/mini-rfc6902/issues/16)) ([45f526f](https://github.com/hollandjake/mini-rfc6902/commit/45f526f6e16427451b1461e25a2f4a065c962a6c))

## [0.4.1](https://github.com/hollandjake/mini-rfc6902/compare/v0.4.0...v0.4.1) (2025-03-03)


### Bug Fixes

* diff now respects custom equality methods ([a65fe63](https://github.com/hollandjake/mini-rfc6902/commit/a65fe6391a257104080665c3a1f2579bf5a4e69c))
* update typings ([ef3c8a6](https://github.com/hollandjake/mini-rfc6902/commit/ef3c8a64327263b36c74340a42790effd1c55fc0))

## [0.4.0](https://github.com/hollandjake/mini-rfc6902/compare/v0.3.0...v0.4.0) (2025-02-28)


### Features

* diff can now be transformed ([cab1954](https://github.com/hollandjake/mini-rfc6902/commit/cab19541d793512c7288493b53365bfb0ee1474d))


### Bug Fixes

* fixed diffFunction implementation ([35311cd](https://github.com/hollandjake/mini-rfc6902/commit/35311cd759ab5abf5a1d9e02f0d614e4c48dd3a6))

## [0.3.0](https://github.com/hollandjake/mini-rfc6902/compare/v0.2.3...v0.3.0) (2025-02-28)


### Features

* change pointers toJSON as a string ([5d62978](https://github.com/hollandjake/mini-rfc6902/commit/5d62978e5a3c53fe7d8746d4e39316bc1e56982a))
* fix typings and browser support ([e675607](https://github.com/hollandjake/mini-rfc6902/commit/e675607c6aad5b5f0aa97f34ba5b88c8c72b7cf4))
* remove support for cloning errors ([4184339](https://github.com/hollandjake/mini-rfc6902/commit/4184339170ccf52c401fdcec11fc5137b76155fa))


### Bug Fixes

* bump node version to 11 ([a538426](https://github.com/hollandjake/mini-rfc6902/commit/a53842675cd20990520e8ac2cc9cb6d820648563))
* remove leafToken from pointer ([6338436](https://github.com/hollandjake/mini-rfc6902/commit/633843633148fb8cdf53af297c76fd2243fe0e41))

## [0.2.3](https://github.com/hollandjake/mini-rfc6902/compare/v0.2.2...v0.2.3) (2024-11-30)


### Bug Fixes

* rollback fix for build ([a01e03b](https://github.com/hollandjake/mini-rfc6902/commit/a01e03bb7f196b68e9e597427ee25c25a6dc27d1))

## [0.2.2](https://github.com/hollandjake/mini-rfc6902/compare/v0.2.1...v0.2.2) (2024-11-30)


### Bug Fixes

* fix linting issues ([5e9d4a0](https://github.com/hollandjake/mini-rfc6902/commit/5e9d4a0f19ee8b0846cd25de70b8dc97998f9adc))

## [0.2.1](https://github.com/hollandjake/mini-rfc6902/compare/v0.2.0...v0.2.1) (2024-11-30)


### Bug Fixes

* array diff when inserting multiple values now works as expected ([8f6dee7](https://github.com/hollandjake/mini-rfc6902/commit/8f6dee70d334fa3356f427cc17e8bd049dfa04ca))
* fix map insertion and deletion ([4e79a17](https://github.com/hollandjake/mini-rfc6902/commit/4e79a17fac5b3c22c6ecc46b20acfdfa3ff02816))
* missing clone support for DataView ([08f7e91](https://github.com/hollandjake/mini-rfc6902/commit/08f7e91e8d8c93f347dc80e442b6758bdec3fdbd))
* **type:** apply can have a null patch ([f2054bc](https://github.com/hollandjake/mini-rfc6902/commit/f2054bce13ff6719c1a174a22e151de7b3c7b696))

## [0.2.0](https://github.com/hollandjake/mini-rfc6902/compare/v0.1.2...v0.2.0) (2024-09-09)


### Features

* change BSONification to string rather than Uint8Array ([0b741fb](https://github.com/hollandjake/mini-rfc6902/commit/0b741fb03cc7359f4190d0b1fe9987d129b4cbcc))

## [0.1.2](https://github.com/hollandjake/mini-rfc6902/compare/v0.1.1...v0.1.2) (2024-09-08)


### Bug Fixes

* fix return type of create ([4e12948](https://github.com/hollandjake/mini-rfc6902/commit/4e12948686fb5eb672c0174aef09069f5e5059ed))

## [0.1.1](https://github.com/hollandjake/mini-rfc6902/compare/v0.1.0...v0.1.1) (2024-09-08)


### Bug Fixes

* clone not replicating objects with non-serializable fields correctly ([a1bd83d](https://github.com/hollandjake/mini-rfc6902/commit/a1bd83d34587b0c8edd1667134f0954bfc146b59))

## 0.1.0 (2024-09-08)


### Features

* Initial release ([823e6f5](https://github.com/hollandjake/mini-rfc6902/commit/823e6f5a391f279fc2fceb689816ff694deae51e))
