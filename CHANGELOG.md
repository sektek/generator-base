# Changelog

## [0.21.2](https://github.com/sektek/generator-base/compare/v0.21.1...v0.21.2) (2026-12-13)

### Bug Fixes

* **generator-base:** workspace generator doesn't compose @sektek/base:git ([#42](https://github.com/sektek/generator-base/issues/42)) ([56c2dfc](https://github.com/sektek/generator-base/commit/56c2dfc45d3c1c3ab396d67b630b548a708f17cb))

## [0.21.1](https://github.com/sektek/generator-base/compare/v0.21.0...v0.21.1) (2026-11-22)

### Bug Fixes

* **generator-base:** the config generator never writes githubToken to gen.config.* ([#40](https://github.com/sektek/generator-base/issues/40)) ([977df88](https://github.com/sektek/generator-base/commit/977df88b27b52484a892bd78e8fe09c95e7d5358))
* **generator-base:** the githubToken prompt has no default, so a blank answer resolves the token at run time ([#39](https://github.com/sektek/generator-base/issues/39)) ([288ee61](https://github.com/sektek/generator-base/commit/288ee61ad7edd203e60a2fb77ab64fad2561e99a))

## [0.21.0](https://github.com/sektek/generator-base/compare/v0.20.1...v0.21.0) (2026-11-21)

### Features

* **generator-base:** devcontainer's profile prompt is asked only when base:devcontainer is requested ([#38](https://github.com/sektek/generator-base/issues/38)) ([fda70e6](https://github.com/sektek/generator-base/commit/fda70e6ad60b47f09790709fba59cd3dc5818417))

## [0.20.1](https://github.com/sektek/generator-base/compare/v0.20.0...v0.20.1) (2026-11-10)

### Bug Fixes

* **generator-base:** bump @sektek/generator to the release with PromptContext.generator ([#36](https://github.com/sektek/generator-base/issues/36)) ([96416e6](https://github.com/sektek/generator-base/commit/96416e6f6026c4360508e337ba2a369b04411878))

## [0.20.0](https://github.com/sektek/generator-base/compare/v0.19.0...v0.20.0) (2026-10-25)

### Features

* **generator-base:** the gen skill generator for driving gen non-interactively ([#35](https://github.com/sektek/generator-base/issues/35)) ([d55942a](https://github.com/sektek/generator-base/commit/d55942ac5cdaeab8b470c8fdc61152001a83b43f))

## [0.19.0](https://github.com/sektek/generator-base/compare/v0.18.3...v0.19.0) (2026-10-24)

### Features

* **generator-base:** skills selector generator with skills and scope prompts and a shared BaseSkillGenerator ([#34](https://github.com/sektek/generator-base/issues/34)) ([446f4c4](https://github.com/sektek/generator-base/commit/446f4c4b18b386376ab2183da4c5ac133ceb8fca))

## [0.18.3](https://github.com/sektek/generator-base/compare/v0.18.2...v0.18.3) (2026-10-18)

### Bug Fixes

* **generator-base:** githubToken is derived only when createRepo is true ([#33](https://github.com/sektek/generator-base/issues/33)) ([7afaa03](https://github.com/sektek/generator-base/commit/7afaa03bea52067ed61d4b5b9548d58df92c5766))

## [0.18.2](https://github.com/sektek/generator-base/compare/v0.18.1...v0.18.2) (2026-10-18)

### Bug Fixes

* **generator-base:** repoVisibility defaults to private when no license is set ([#32](https://github.com/sektek/generator-base/issues/32)) ([1f26860](https://github.com/sektek/generator-base/commit/1f26860d4db5a96e331da758bc8b6f3b97c6a209))

## [0.18.1](https://github.com/sektek/generator-base/compare/v0.18.0...v0.18.1) (2026-10-18)

### Bug Fixes

* **generator-base:** app asks for license before it asks for the git and github options ([#31](https://github.com/sektek/generator-base/issues/31)) ([8c4cbf3](https://github.com/sektek/generator-base/commit/8c4cbf3af73225acb2dd3bd4b68096b51e587e98))

## [0.18.0](https://github.com/sektek/generator-base/compare/v0.17.0...v0.18.0) (2026-10-18)

### Features

* **generator-base:** workspace brings in its composed generators' prompts through composites() ([#30](https://github.com/sektek/generator-base/issues/30)) ([562c244](https://github.com/sektek/generator-base/commit/562c2445c1f5523fe1de110508190ce5be5d437d))

## [0.17.0](https://github.com/sektek/generator-base/compare/v0.16.0...v0.17.0) (2026-10-18)

### Features

* **generator-base:** workspace declares the shared projectNamePrompt ([#29](https://github.com/sektek/generator-base/issues/29)) ([8036438](https://github.com/sektek/generator-base/commit/80364382ad7fcde86315e7f3af748c7e2b21fde2))

## [0.16.0](https://github.com/sektek/generator-base/compare/v0.15.1...v0.16.0) (2026-10-18)

### Features

* **generator-base:** app declares the shared projectNamePrompt ([#28](https://github.com/sektek/generator-base/issues/28)) ([98395fd](https://github.com/sektek/generator-base/commit/98395fd181fe00413a6afd6eb310dc055968c193))

## [0.15.1](https://github.com/sektek/generator-base/compare/v0.15.0...v0.15.1) (2026-10-11)

### Bug Fixes

* **generator-base:** repoVisibility defaults to private for UNLICENSED and public otherwise ([#27](https://github.com/sektek/generator-base/issues/27)) ([0f8ac99](https://github.com/sektek/generator-base/commit/0f8ac9925eb881ec56d7303a8af35f0ac615fadb))

## [0.15.0](https://github.com/sektek/generator-base/compare/v0.14.0...v0.15.0) (2026-10-11)

### Features

* **generator-base:** devcontainer declares the shared profilePrompt ([#25](https://github.com/sektek/generator-base/issues/25)) ([0f7b45c](https://github.com/sektek/generator-base/commit/0f7b45cea3a4ac14f50dc884ebe77be709d73722))

## [0.14.0](https://github.com/sektek/generator-base/compare/v0.13.0...v0.14.0) (2026-10-11)

### Features

* **generator-base:** github declares repoVisibility and push prompts, createRepo gated on gitInit ([#23](https://github.com/sektek/generator-base/issues/23)) ([2784b19](https://github.com/sektek/generator-base/commit/2784b1943c7d3a989f9fbda2a0d54e96bbfbf919))
* **generator-base:** readme declares the shared descriptionPrompt ([#24](https://github.com/sektek/generator-base/issues/24)) ([337a5df](https://github.com/sektek/generator-base/commit/337a5df85f60fbad686e395f61269175102273b1))

## [0.13.0](https://github.com/sektek/generator-base/compare/v0.12.1...v0.13.0) (2026-10-11)

### Features

* **generator-base:** workspace declares the shared profilePrompt ([#26](https://github.com/sektek/generator-base/issues/26)) ([c3db9de](https://github.com/sektek/generator-base/commit/c3db9de4c4579ab87ce40cc9480526116617e434))

## [0.12.1](https://github.com/sektek/generator-base/compare/v0.12.0...v0.12.1) (2026-10-11)

### Bug Fixes

* **generator-base:** devcontainer templates — workspace uses docker-in-docker 4, default drops the Docker feature and extension ([#22](https://github.com/sektek/generator-base/issues/22)) ([bd6c25c](https://github.com/sektek/generator-base/commit/bd6c25c8a2cd6b62f08fe2cf10e5b67018f0b1f0))

## [0.12.0](https://github.com/sektek/generator-base/compare/v0.11.0...v0.12.0) (2026-10-11)

### Features

* **generator-base:** config generator declares its configFile prompt ([#20](https://github.com/sektek/generator-base/issues/20)) ([dd1db08](https://github.com/sektek/generator-base/commit/dd1db0802600f8271c109b979a0ff201a9abb735))

## [0.11.0](https://github.com/sektek/generator-base/compare/v0.10.1...v0.11.0) (2026-10-10)

### Features

* **generator-base:** shared licensePrompt ([#19](https://github.com/sektek/generator-base/issues/19)) ([30b1c28](https://github.com/sektek/generator-base/commit/30b1c28fee01f7f39feac8ed3280a284e0fc21ad))

## [0.10.1](https://github.com/sektek/generator-base/compare/v0.10.0...v0.10.1) (2026-09-24)

### Bug Fixes

* **workspace:** compose @sektek/base:config, matching AppGenerator ([#18](https://github.com/sektek/generator-base/issues/18)) ([8e49131](https://github.com/sektek/generator-base/commit/8e49131fd19d4ef45bc078566ca5f46a37a6e20c))

## [0.10.0](https://github.com/sektek/generator-base/compare/v0.9.0...v0.10.0) (2026-09-23)

### Features

* **generator-base): app/workspace set destinationMode(:** newProjectDir ([#16](https://github.com/sektek/generator-base/issues/16)) ([dfe112e](https://github.com/sektek/generator-base/commit/dfe112ef795e068cb99e4d0e12b0521910bb79fc))

## [0.9.0](https://github.com/sektek/generator-base/compare/v0.8.3...v0.9.0) (2026-09-19)

### Features

* **generator-base:** license consumes shared authorPrompt via PromptBuilder ([#15](https://github.com/sektek/generator-base/issues/15)) ([d8ae243](https://github.com/sektek/generator-base/commit/d8ae243e2548b1db2d08b838a24b2eb7d338a259))

## [0.8.3](https://github.com/sektek/generator-base/compare/v0.8.2...v0.8.3) (2026-09-19)

### Bug Fixes

* **generator-base:** composites()-driven taskInitializing + github's includeGitHub-gated prompts() ([#14](https://github.com/sektek/generator-base/issues/14)) ([e257370](https://github.com/sektek/generator-base/commit/e2573703b1e885f1f015d96c6d568bd6716b6ec6))

## [0.8.2](https://github.com/sektek/generator-base/compare/v0.8.1...v0.8.2) (2026-09-13)

### Bug Fixes

* **generator-base:** skip GitHub repo creation when gitInit is declined ([#13](https://github.com/sektek/generator-base/issues/13)) ([64ae68f](https://github.com/sektek/generator-base/commit/64ae68f8e59f3bd954d80401b18010fe5a2f5aef)), closes [#shouldCreateRepo](https://github.com/sektek/generator-base/issues/shouldCreateRepo) [#shouldInitAndCommit](https://github.com/sektek/generator-base/issues/shouldInitAndCommit) [#shouldCreateRepo](https://github.com/sektek/generator-base/issues/shouldCreateRepo)

## [0.8.1](https://github.com/sektek/generator-base/compare/v0.8.0...v0.8.1) (2026-09-13)

### Bug Fixes

* **generator-base:** title-case the README heading instead of appname's raw casing ([#12](https://github.com/sektek/generator-base/issues/12)) ([ae09580](https://github.com/sektek/generator-base/commit/ae09580185fd9e20d39c7a8814caccef7b9b9055)), closes [Generator#determineAppname](https://github.com/sektek/Generator/issues/determineAppname) [CoreGenerator#projectSlug](https://github.com/sektek/CoreGenerator/issues/projectSlug)

## [0.8.0](https://github.com/sektek/generator-base/compare/v0.7.0...v0.8.0) (2026-09-09)

### Features

* add config sub-generator for gen.config.* files ([#10](https://github.com/sektek/generator-base/issues/10)) ([f5f6b85](https://github.com/sektek/generator-base/commit/f5f6b859ff882e515bbf1d4dd75488cfa4c4fcad))

## [0.7.0](https://github.com/sektek/generator-base/compare/v0.6.0...v0.7.0) (2026-09-08)

### Features

* add license sub-generator (SEK-88) ([#11](https://github.com/sektek/generator-base/issues/11)) ([e4e0fe3](https://github.com/sektek/generator-base/commit/e4e0fe34d3c3cce93200a03d0a4b6c8fd4295764))

## [0.6.0](https://github.com/sektek/generator-base/compare/v0.5.1...v0.6.0) (2026-09-05)

### Features

* expose GithubClient/defaultGithubClient from package root ([#9](https://github.com/sektek/generator-base/issues/9)) ([5195228](https://github.com/sektek/generator-base/commit/51952280988bba991441c5d60e5d5490bd242e1f))

## [0.5.1](https://github.com/sektek/generator-base/compare/v0.5.0...v0.5.1) (2026-09-01)

### Bug Fixes

* **lib/github:** use HTTP Basic auth for git push, not a bearer scheme ([#8](https://github.com/sektek/generator-base/issues/8)) ([e31dc1c](https://github.com/sektek/generator-base/commit/e31dc1c08475418d00915fa78b98e2c031c19406)), closes [remote.ts#push](https://github.com/sektek/remote.ts/issues/push)

## [0.5.0](https://github.com/sektek/generator-base/compare/v0.4.0...v0.5.0) (2026-08-29)

### Features

* **app:** compose git and github sub-generators ([#7](https://github.com/sektek/generator-base/issues/7)) ([ddc1145](https://github.com/sektek/generator-base/commit/ddc1145c80977df1074ace745d27ee98b8541306))

## [0.4.0](https://github.com/sektek/generator-base/compare/v0.3.0...v0.4.0) (2026-08-29)

### Features

* **git:** add git sub-generator to init and commit scaffolded projects ([#4](https://github.com/sektek/generator-base/issues/4)) ([e95ec7f](https://github.com/sektek/generator-base/commit/e95ec7f3caa1c09edd93e3584aa55bc9acff194a)), closes [#shouldInitAndCommit](https://github.com/sektek/generator-base/issues/shouldInitAndCommit)
* **github:** add github sub-generator to create and push a GitHub repo ([#5](https://github.com/sektek/generator-base/issues/5)) ([54989c6](https://github.com/sektek/generator-base/commit/54989c66a8ee96570ce782f65cf029a11d14011e)), closes [#auth](https://github.com/sektek/generator-base/issues/auth)

## [0.3.0](https://github.com/sektek/generator-base/compare/v0.2.0...v0.3.0) (2026-08-29)

### Features

* **github:** add GitHub API/token/remote helper modules ([#3](https://github.com/sektek/generator-base/issues/3)) ([ad2f6cb](https://github.com/sektek/generator-base/commit/ad2f6cb2a8169446b934454a9cdf74788611d475))

## [0.2.0](https://github.com/sektek/generator-base/compare/v0.1.0...v0.2.0) (2026-08-29)

### Features

* **lib:** add local git init/commit helpers ([#2](https://github.com/sektek/generator-base/issues/2)) ([296c6bd](https://github.com/sektek/generator-base/commit/296c6bdf65171ffca4fcd447e4e72ea83dbe8dc8))

## 0.1.0 (2026-08-23)

### Features

* extract @sektek/generator-base from workspace-generator ([25c1011](https://github.com/sektek/generator-base/commit/25c101156db773173e79baa8065cbb331c10203d))
