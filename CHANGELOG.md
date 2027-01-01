# Changelog

### v8.102.0 (2027-01-01)

**New features**:

- \[MINOR] feat: add atomic file writing (● [436e3d3](https://github.com/corejslib/core/commit/436e3d3e6); 👬 zdm)

- \[MINOR] feat: add write options and abort handling to atomic writes (● [41937a1](https://github.com/corejslib/core/commit/41937a154); 👬 zdm)

**Code refactoring**:

- \[PATCH] refactor: extract external resource atomic writes to fs module (● [89cc645](https://github.com/corejslib/core/commit/89cc645b4); 👬 zdm)

- \[PATCH] refactor: simplify atomic temporary file handling (● [732c380](https://github.com/corejslib/core/commit/732c38084); 👬 zdm)

Compare with the previous release: [v8.101.2...v8.102.0](https://github.com/corejslib/core/compare/v8.101.2...v8.102.0)

### v8.101.2 (2026-12-29)

**Other changes**:

- build(deps): upgrade adm-zip to 0.7.0 (● [01dc777](https://github.com/corejslib/core/commit/01dc777ca); 👬 zdm)

Compare with the previous release: [v8.101.1...v8.101.2](https://github.com/corejslib/core/compare/v8.101.1...v8.101.2)

### v8.101.1 (2026-12-29)

**Bug fixes**:

- \[PATCH] fix: normalize env config before merging (● [298e555](https://github.com/corejslib/core/commit/298e55537); 👬 zdm)

- \[PATCH] fix: resolve environment variables recursively and detect cycles (● [8675540](https://github.com/corejslib/core/commit/867554042); 👬 zdm)

**Code refactoring**:

- \[PATCH] refactor: simplify environment config loading (● [c5d64f8](https://github.com/corejslib/core/commit/c5d64f8aa); 👬 zdm)

Compare with the previous release: [v8.101.0...v8.101.1](https://github.com/corejslib/core/compare/v8.101.0...v8.101.1)

### v8.101.0 (2026-12-29)

**New features**:

- \[MINOR] feat: add configurable environment interpolation and merging (● [fac40c0](https://github.com/corejslib/core/commit/fac40c0c4); 👬 zdm)

**Bug fixes**:

- \[PATCH] fix: resolve environment configuration and cache handling issues (● [d54873f](https://github.com/corejslib/core/commit/d54873ffc); 👬 zdm)

**Code refactoring**:

- \[PATCH] refactor: expose environment preparation helper (● [4fb8e3b](https://github.com/corejslib/core/commit/4fb8e3b14); 👬 zdm)

Compare with the previous release: [v8.100.0...v8.101.0](https://github.com/corejslib/core/compare/v8.100.0...v8.101.0)

### v8.100.0 (2026-12-29)

**New features**:

- \[MINOR] feat: add configurable user environment merging (● [b7192d1](https://github.com/corejslib/core/commit/b7192d161); 👬 zdm)

**Bug fixes**:

- \[PATCH] fix: prepare environment values consistently (● [620be11](https://github.com/corejslib/core/commit/620be112b); 👬 zdm)

- \[PATCH] fix: preserve env config values while merging environment variables (● [7fc1b36](https://github.com/corejslib/core/commit/7fc1b3652); 👬 zdm)

**Code refactoring**:

- \[PATCH] refactor: clarify environment variable merging (● [b0d27dd](https://github.com/corejslib/core/commit/b0d27dd93); 👬 zdm)

Compare with the previous release: [v8.99.1...v8.100.0](https://github.com/corejslib/core/compare/v8.99.1...v8.100.0)

### v8.99.1 (2026-12-27)

**Bug fixes**:

- \[PATCH] fix: normalize ffprobe stream and tag metadata (● [72f5aeb](https://github.com/corejslib/core/commit/72f5aeb82); 👬 zdm)

- \[PATCH] fix: report ffmpeg probe failures with stderr (● [2715f6e](https://github.com/corejslib/core/commit/2715f6e51); 👬 zdm)

Compare with the previous release: [v8.99.0...v8.99.1](https://github.com/corejslib/core/compare/v8.99.0...v8.99.1)

### v8.99.0 (2026-12-21)

**New features**:

- \[MINOR] feat: enhance semantic version increment behavior (● [b516b94](https://github.com/corejslib/core/commit/b516b94d2); 👬 zdm)

**Bug fixes**:

- \[PATCH] fix: align semantic version test expectations (● [5b67695](https://github.com/corejslib/core/commit/5b67695b2); 👬 zdm)

- \[PATCH] fix: enforce semantic version parsing and comparison rules (● [1446b87](https://github.com/corejslib/core/commit/1446b8744); 👬 zdm)

- \[PATCH] fix: improve git command handling and parsing (● [f1c6ef5](https://github.com/corejslib/core/commit/f1c6ef5b1); 👬 zdm)

**Code refactoring**:

- \[PATCH] refactor: replace var declarations with let (● [40f03c0](https://github.com/corejslib/core/commit/40f03c030); 👬 zdm)

- \[PATCH] refactor: replace var with let in version increment method (● [bae9029](https://github.com/corejslib/core/commit/bae902968); 👬 zdm)

Compare with the previous release: [v8.98.0...v8.99.0](https://github.com/corejslib/core/compare/v8.98.0...v8.99.0)

### v8.98.0 (2026-12-20)

**New features**:

- \[MINOR] feat: add accept header support (● [d317772](https://github.com/corejslib/core/commit/d31777278); 👬 zdm)

**Bug fixes**:

- \[PATCH] fix: align accept header fields with content types (● [3440989](https://github.com/corejslib/core/commit/3440989e4); 👬 zdm)

**Code refactoring**:

- \[PATCH] refactor: remove webpack server helper (● [3a4759c](https://github.com/corejslib/core/commit/3a4759c31); 👬 zdm)

Compare with the previous release: [v8.97.0...v8.98.0](https://github.com/corejslib/core/compare/v8.97.0...v8.98.0)

### v8.97.0 (2026-12-19)

**New features**:

- \[MINOR] feat: add configurable connection timeout for port checks (● [f3cdc72](https://github.com/corejslib/core/commit/f3cdc7211); 👬 zdm)

**Bug fixes**:

- \[PATCH] fix: harden smtp command and header handling (● [b7ce8a6](https://github.com/corejslib/core/commit/b7ce8a6c8); 👬 zdm)

- \[PATCH] fix: improve socket connection handling and error recovery (● [e9fe1f2](https://github.com/corejslib/core/commit/e9fe1f2ab); 👬 zdm)

- \[PATCH] fix: prevent upgrading direct TLS smtp sockets twice (● [f76705e](https://github.com/corejslib/core/commit/f76705eea); 👬 zdm)

- \[PATCH] fix: support tls connections over unix sockets (● [2c716b5](https://github.com/corejslib/core/commit/2c716b5ce); 👬 zdm)

**Code refactoring**:

- \[PATCH] refactor: clarify tls option handling (● [037b64a](https://github.com/corejslib/core/commit/037b64a9f); 👬 zdm)

- \[PATCH] refactor: statically import TLS connection helper (● [a63aa2d](https://github.com/corejslib/core/commit/a63aa2da1); 👬 zdm)

Compare with the previous release: [v8.96.0...v8.97.0](https://github.com/corejslib/core/compare/v8.96.0...v8.97.0)

### v8.96.0 (2026-12-19)

**New features**:

- \[MINOR] feat: add changelog string generation for git releases (● [f975cc5](https://github.com/corejslib/core/commit/f975cc530); 👬 zdm)

- \[MINOR] feat: add configurable release status in changelog strings (● [093861c](https://github.com/corejslib/core/commit/093861c0c); 👬 zdm)

- \[MINOR] feat: add released state to git releases (● [f4f151d](https://github.com/corejslib/core/commit/f4f151d16); 👬 zdm)

- \[MINOR] feat: limit changelog commit subjects with maxCommits (● [c2cccd2](https://github.com/corejslib/core/commit/c2cccd286); 👬 zdm)

Compare with the previous release: [v8.95.2...v8.96.0](https://github.com/corejslib/core/compare/v8.95.2...v8.96.0)

### v8.95.2 (2026-12-17)

**Bug fixes**:

- \[PATCH] fix: fix ansi hl style (● [d25c8f2](https://github.com/corejslib/core/commit/d25c8f2e2); 👬 zdm)

- \[PATCH] fix: fix ansi styles (● [aa6932f](https://github.com/corejslib/core/commit/aa6932f1e); 👬 zdm)

- \[PATCH] fix: fix benchmark report (● [62b91a6](https://github.com/corejslib/core/commit/62b91a67d); 👬 zdm)

- \[PATCH] fix: remove ansi dark label (● [31cf7b4](https://github.com/corejslib/core/commit/31cf7b4fa); 👬 zdm)

Compare with the previous release: [v8.95.1...v8.95.2](https://github.com/corejslib/core/compare/v8.95.1...v8.95.2)

### v8.95.1 (2026-12-17)

**Bug fixes**:

- \[PATCH] fix: apply ansi header formatting to markdown table titles (● [829c82d](https://github.com/corejslib/core/commit/829c82def); 👬 zdm)

**Code refactoring**:

- \[PATCH] refactor: centralize cli table header styling (● [257880a](https://github.com/corejslib/core/commit/257880ac4); 👬 zdm)

Compare with the previous release: [v8.95.0...v8.95.1](https://github.com/corejslib/core/compare/v8.95.0...v8.95.1)

### v8.95.0 (2026-12-16)

**New features**:

- \[MINOR] feat: add service metadata (● [bd6de3e](https://github.com/corejslib/core/commit/bd6de3e78); 👬 zdm)

Compare with the previous release: [v8.94.1...v8.95.0](https://github.com/corejslib/core/compare/v8.94.1...v8.95.0)

### v8.94.1 (2026-12-15)

**Bug fixes**:

- \[PATCH] fix: fix external resource storage (● [5d9a296](https://github.com/corejslib/core/commit/5d9a2966c); 👬 zdm)

Compare with the previous release: [v8.94.0...v8.94.1](https://github.com/corejslib/core/compare/v8.94.0...v8.94.1)

### v8.94.0 (2026-12-15)

**New features**:

- \[MINOR] feat: add versioned external resource links (● [dbe41cd](https://github.com/corejslib/core/commit/dbe41cdf5); 👬 zdm)

**Bug fixes**:

- \[PATCH] fix: handle cross-device resource directory backups (● [35fd4b9](https://github.com/corejslib/core/commit/35fd4b9b9); 👬 zdm)

- \[PATCH] fix: support external resources on file systems without links (● [8dba00b](https://github.com/corejslib/core/commit/8dba00b8e); 👬 zdm)

Compare with the previous release: [v8.93.0...v8.94.0](https://github.com/corejslib/core/compare/v8.93.0...v8.94.0)

### v8.93.0 (2026-12-14)

**New features**:

- \[MINOR] feat: add lifecycle management to proxy server (● [5467edc](https://github.com/corejslib/core/commit/5467edc38); 👬 zdm)

**Code refactoring**:

- \[PATCH] refactor: rename server hostname option and getter to address (● [b54ec47](https://github.com/corejslib/core/commit/b54ec4791); 👬 zdm)

- \[PATCH] refactor: replace proxy hostname with address (● [972e433](https://github.com/corejslib/core/commit/972e433f1); 👬 zdm)

Compare with the previous release: [v8.92.0...v8.93.0](https://github.com/corejslib/core/compare/v8.92.0...v8.93.0)

### v8.92.0 (2026-12-14)

**New features**:

- \[MINOR] feat: expose hostname and listen result metadata (● [65fc100](https://github.com/corejslib/core/commit/65fc10050); 👬 zdm)

**Code refactoring**:

- \[PATCH] refactor: rename host parameter to hostname (● [b054026](https://github.com/corejslib/core/commit/b05402666); 👬 zdm)

- \[PATCH] refactor: rename server address option to hostname (● [e4a4840](https://github.com/corejslib/core/commit/e4a484038); 👬 zdm)

- \[PATCH] refactor: update HTTP server test setup (● [0285fb2](https://github.com/corejslib/core/commit/0285fb267); 👬 zdm)

Compare with the previous release: [v8.91.2...v8.92.0](https://github.com/corejslib/core/compare/v8.91.2...v8.92.0)

### v8.91.2 (2026-12-13)

**Code refactoring**:

- \[PATCH] refactor: streamline http server listen results (● [a550116](https://github.com/corejslib/core/commit/a550116a1); 👬 zdm)

Compare with the previous release: [v8.91.1...v8.91.2](https://github.com/corejslib/core/compare/v8.91.1...v8.91.2)

### v8.91.1 (2026-12-13)

**Bug fixes**:

- \[PATCH] fix: await unix socket chmod and standardize listen results (● [b918666](https://github.com/corejslib/core/commit/b91866667); 👬 zdm)

Compare with the previous release: [v8.91.0...v8.91.1](https://github.com/corejslib/core/compare/v8.91.0...v8.91.1)

### v8.91.0 (2026-12-13)

**New features**:

- \[MINOR] feat: add env async / sync load methods, add env name option (● [06da340](https://github.com/corejslib/core/commit/06da34074); 👬 zdm)

**Bug fixes**:

- \[PATCH] fix: fix load env configs order (● [939fbb9](https://github.com/corejslib/core/commit/939fbb921); 👬 zdm)

Compare with the previous release: [v8.90.0...v8.91.0](https://github.com/corejslib/core/compare/v8.90.0...v8.91.0)

### v8.90.0 (2026-12-11)

**New features**:

- \[MINOR] feat: add service discovery CLI options (● [d0b84d5](https://github.com/corejslib/core/commit/d0b84d5fe); 👬 zdm)

- \[MINOR] feat: add zapi version command (● [3ffb2f9](https://github.com/corejslib/core/commit/3ffb2f9fd); 👬 zdm)

**Bug fixes**:

- \[PATCH] fix: fix default zapi ports (● [dd7419a](https://github.com/corejslib/core/commit/dd7419a4e); 👬 zdm)

Compare with the previous release: [v8.89.0...v8.90.0](https://github.com/corejslib/core/compare/v8.89.0...v8.90.0)

### v8.89.0 (2026-12-10)

**New features**:

- \[MINOR] feat: add distinct markdown heading styles (● [ec93071](https://github.com/corejslib/core/commit/ec9307184); 👬 zdm)

Compare with the previous release: [v8.88.0...v8.89.0](https://github.com/corejslib/core/compare/v8.88.0...v8.89.0)

### v8.88.0 (2026-12-10)

**New features**:

- \[MINOR] feat: add lifecycle manager custom inspection (● [00f3725](https://github.com/corejslib/core/commit/00f37257c); 👬 zdm)

**Bug fixes**:

- \[PATCH] fix: remove http server .nginxAddress (● [c204b5c](https://github.com/corejslib/core/commit/c204b5c7f); 👬 zdm)

Compare with the previous release: [v8.87.2...v8.88.0](https://github.com/corejslib/core/compare/v8.87.2...v8.88.0)

### v8.87.2 (2026-12-10)

**Bug fixes**:

- \[PATCH] fix: correct abort signal getter typo (● [317d643](https://github.com/corejslib/core/commit/317d643a4); 👬 zdm)

Compare with the previous release: [v8.87.1...v8.87.2](https://github.com/corejslib/core/compare/v8.87.1...v8.87.2)

### v8.87.1 (2026-12-10)

**Bug fixes**:

- \[PATCH] fix: distinguish worker and process exit logs (● [dd2d3ba](https://github.com/corejslib/core/commit/dd2d3ba72); 👬 zdm)

- \[PATCH] fix: use data field for event arguments (● [33c81dd](https://github.com/corejslib/core/commit/33c81dddf); 👬 zdm)

**Code refactoring**:

- \[PATCH] refactor: remove max listeners overrides (● [8433e2f](https://github.com/corejslib/core/commit/8433e2fd6); 👬 zdm)

- \[PATCH] refactor: remove max listeners support (● [eef6e8d](https://github.com/corejslib/core/commit/eef6e8da6); 👬 zdm)

Compare with the previous release: [v8.87.0...v8.87.1](https://github.com/corejslib/core/compare/v8.87.0...v8.87.1)

### v8.87.0 (2026-12-09)

**New features**:

- \[MINOR] feat: add destroy controller .abortSignal (● [2399d45](https://github.com/corejslib/core/commit/2399d4588); 👬 zdm)

Compare with the previous release: [v8.86.2...v8.87.0](https://github.com/corejslib/core/compare/v8.86.2...v8.87.0)

### v8.86.2 (2026-12-07)

**Code refactoring**:

- \[PATCH] refactor: remove redundant blank lines (● [49f82c8](https://github.com/corejslib/core/commit/49f82c89c); 👬 zdm)

Compare with the previous release: [v8.86.1...v8.86.2](https://github.com/corejslib/core/compare/v8.86.1...v8.86.2)

### v8.86.1 (2026-12-07)

**Bug fixes**:

- \[PATCH] fix: prevent empty lines when removing html nodes (● [e41b8c8](https://github.com/corejslib/core/commit/e41b8c857); 👬 zdm)

- \[PATCH] fix: trim rendered markdown output (● [a04dcdc](https://github.com/corejslib/core/commit/a04dcdc68); 👬 zdm)

Compare with the previous release: [v8.86.0...v8.86.1](https://github.com/corejslib/core/compare/v8.86.0...v8.86.1)

### v8.86.0 (2026-12-06)

**New features**:

- \[MINOR] feat: improve markdown terminal formatting (● [583325e](https://github.com/corejslib/core/commit/583325eb0); 👬 zdm)

Compare with the previous release: [v8.85.1...v8.86.0](https://github.com/corejslib/core/compare/v8.85.1...v8.86.0)

### v8.85.1 (2026-12-06)

**Bug fixes**:

- \[PATCH] fix: prevent concurrent external resource updates (● [7366120](https://github.com/corejslib/core/commit/736612017); 👬 zdm)

Compare with the previous release: [v8.85.0...v8.85.1](https://github.com/corejslib/core/compare/v8.85.0...v8.85.1)

### v8.85.0 (2026-12-06)

**New features**:

- \[MINOR] feat: add styles for markdown icons and blockquotes (● [a444d85](https://github.com/corejslib/core/commit/a444d85cc); 👬 zdm)

**Bug fixes**:

- \[PATCH] fix: preserve template interpolations and alert labels (● [9f3e129](https://github.com/corejslib/core/commit/9f3e129b0); 👬 zdm)

- \[PATCH] fix: update markdown alert icons and spacing (● [b5d003c](https://github.com/corejslib/core/commit/b5d003c26); 👬 zdm)

Compare with the previous release: [v8.84.0...v8.85.0](https://github.com/corejslib/core/compare/v8.84.0...v8.85.0)

### v8.84.0 (2026-12-05)

**New features**:

- \[MINOR] feat: add rejected encodings support (● [1965dbd](https://github.com/corejslib/core/commit/1965dbdf2); 👬 zdm)

- \[MINOR] feat: add stale field support to www-authenticate headers (● [45a21ed](https://github.com/corejslib/core/commit/45a21ed02); 👬 zdm)

- \[MINOR] feat: add token68 support to www-authenticate headers (● [2551dbb](https://github.com/corejslib/core/commit/2551dbbcc); 👬 zdm)

- \[MINOR] feat: initialize worker instances through init method (● [436ad80](https://github.com/corejslib/core/commit/436ad8090); 👬 zdm)

- \[MINOR] feat: make sqlite transactions async (● [b4e4849](https://github.com/corejslib/core/commit/b4e4849b9); 👬 zdm)

- \[MINOR] feat: rename env.root to env.rootDir (● [49fb487](https://github.com/corejslib/core/commit/49fb48745); 👬 zdm)

- \[MINOR] feat: track explicitly rejected transfer encodings (● [5bd4c09](https://github.com/corejslib/core/commit/5bd4c0910); 👬 zdm)

**Bug fixes**:

- \[PATCH] fix: avoid assigning invalid rfc5987 filenames (● [952e5c4](https://github.com/corejslib/core/commit/952e5c42c); 👬 zdm)

- \[PATCH] fix: correct cache-control directive decoding (● [934ef92](https://github.com/corejslib/core/commit/934ef921e); 👬 zdm)

- \[PATCH] fix: correct header value handling and name lookups (● [0271927](https://github.com/corejslib/core/commit/02719279b); 👬 zdm)

- \[PATCH] fix: correctly parse if-range HTTP dates (● [9543c98](https://github.com/corejslib/core/commit/9543c98f9); 👬 zdm)

- \[PATCH] fix: correctly parse range header values (● [ab8bbe8](https://github.com/corejslib/core/commit/ab8bbe8ca); 👬 zdm)

- \[PATCH] fix: handle cookie serialization edge cases (● [c7f2daf](https://github.com/corejslib/core/commit/c7f2daf86); 👬 zdm)

- \[PATCH] fix: handle invalid header characters and folded lines (● [c5d0b55](https://github.com/corejslib/core/commit/c5d0b55a6); 👬 zdm)

- \[PATCH] fix: handle RFC-compliant HTTP line breaks and header whitespace (● [27f2721](https://github.com/corejslib/core/commit/27f272128); 👬 zdm)

- \[PATCH] fix: harden cookie header parsing (● [7af5b17](https://github.com/corejslib/core/commit/7af5b174f); 👬 zdm)

    Use a null-prototype cookie map and safely decode cookie names and values.

- \[PATCH] fix: harden structured header parsing (● [7305142](https://github.com/corejslib/core/commit/730514282); 👬 zdm)

- \[PATCH] fix: improve header parsing and value validation (● [61c4049](https://github.com/corejslib/core/commit/61c40490c); 👬 zdm)

- \[PATCH] fix: improve HTTP cookie parsing and path matching (● [20de004](https://github.com/corejslib/core/commit/20de00416); 👬 zdm)

- \[PATCH] fix: normalize content type fields and encode boundaries (● [d5141f7](https://github.com/corejslib/core/commit/d5141f7a7); 👬 zdm)

- \[PATCH] fix: parse accept-ranges header values correctly (● [2c329a8](https://github.com/corejslib/core/commit/2c329a8a5); 👬 zdm)

- \[PATCH] fix: pass options to custom inspect calls (● [1cc8d65](https://github.com/corejslib/core/commit/1cc8d6542); 👬 zdm)

- \[PATCH] fix: preserve malformed cookie URI components (● [5baeab1](https://github.com/corejslib/core/commit/5baeab1e1); 👬 zdm)

- \[PATCH] fix: preserve malformed location header uri values (● [179e102](https://github.com/corejslib/core/commit/179e10249); 👬 zdm)

- \[PATCH] fix: preserve string parameters and support bare authentication schemes (● [ef93584](https://github.com/corejslib/core/commit/ef9358491); 👬 zdm)

- \[PATCH] fix: reject invalid content-length header values (● [804a9df](https://github.com/corejslib/core/commit/804a9df38); 👬 zdm)

- \[PATCH] fix: support isWeak when building ETag headers (● [0bc8878](https://github.com/corejslib/core/commit/0bc8878d5); 👬 zdm)

- \[PATCH] fix: support unsatisfied content-range headers (● [379b5af](https://github.com/corejslib/core/commit/379b5af45); 👬 zdm)

- \[PATCH] fix: update cookie redirect tests for encoded paths (● [c7f2fb1](https://github.com/corejslib/core/commit/c7f2fb1c2); 👬 zdm)

- \[PATCH] fix: use weak etag field consistently (● [5c78176](https://github.com/corejslib/core/commit/5c7817635); 👬 zdm)

- \[PATCH] fix: validate header lines and safely store headers (● [8a02aa7](https://github.com/corejslib/core/commit/8a02aa76f); 👬 zdm)

**Code refactoring**:

- \[PATCH] refactor: rename git root directory API to cwd (● [b167f6c](https://github.com/corejslib/core/commit/b167f6c51); 👬 zdm)

- \[PATCH] refactor: rename git root property to rootDir (● [bb954df](https://github.com/corejslib/core/commit/bb954df42); 👬 zdm)

- \[PATCH] refactor: rename shared mutex cluster identifiers to namespaces (● [f0ff53b](https://github.com/corejslib/core/commit/f0ff53b53); 👬 zdm)

- \[PATCH] refactor: reuse a shared header parser instance (● [aa8a93b](https://github.com/corejslib/core/commit/aa8a93b32); 👬 zdm)

- \[PATCH] refactor: simplify header mutation logic (● [e3d6e59](https://github.com/corejslib/core/commit/e3d6e5991); 👬 zdm)

**Other changes**:

- chore: update cookie header tests (● [fd2ff58](https://github.com/corejslib/core/commit/fd2ff588b); 👬 zdm)

Compare with the previous release: [v8.83.0...v8.84.0](https://github.com/corejslib/core/compare/v8.83.0...v8.84.0)

### v8.83.0 (2026-12-04)

**New features**:

- \[MINOR] feat: add browser markdown and yaml template helpers (● [491125f](https://github.com/corejslib/core/commit/491125f3c); 👬 zdm)

- \[MINOR] feat: add shared template tag helpers (● [f1067dd](https://github.com/corejslib/core/commit/f1067dd2b); 👬 zdm)

**Bug fixes**:

- \[PATCH] fix: allow valid Windows drive letter prefixes in paths (● [a9b6a3d](https://github.com/corejslib/core/commit/a9b6a3d28); 👬 zdm)

- \[PATCH] fix: correct glob traversal and ignore handling (● [ec77a86](https://github.com/corejslib/core/commit/ec77a8668); 👬 zdm)

- \[PATCH] fix: handle invalid paths and close file handles reliably (● [e651642](https://github.com/corejslib/core/commit/e65164281); 👬 zdm)

- \[PATCH] fix: preserve removal errors in rmDirEntries (● [487f404](https://github.com/corejslib/core/commit/487f4044d); 👬 zdm)

- \[PATCH] fix: prevent infinite glob traversal through symlink loops (● [a6945e0](https://github.com/corejslib/core/commit/a6945e060); 👬 zdm)

Compare with the previous release: [v8.82.2...v8.83.0](https://github.com/corejslib/core/compare/v8.82.2...v8.83.0)

### v8.82.2 (2026-12-03)

**Bug fixes**:

- \[PATCH] fix: prevent glob patterns from blocking traversal roots (● [63efb9b](https://github.com/corejslib/core/commit/63efb9ba8); 👬 zdm)

Compare with the previous release: [v8.82.1...v8.82.2](https://github.com/corejslib/core/compare/v8.82.1...v8.82.2)

### v8.82.1 (2026-12-03)

**Bug fixes**:

- \[PATCH] fix: avoid denied lookup when search patterns are unavailable (● [f91320b](https://github.com/corejslib/core/commit/f91320b02); 👬 zdm)

Compare with the previous release: [v8.82.0...v8.82.1](https://github.com/corejslib/core/compare/v8.82.0...v8.82.1)

### v8.82.0 (2026-12-03)

**New features**:

- \[MINOR] feat: add async TmpDir.new() (● [c190195](https://github.com/corejslib/core/commit/c190195e5); 👬 zdm)

**Bug fixes**:

- \[PATCH] fix: fix benchmark table margin (● [3c3bc8c](https://github.com/corejslib/core/commit/3c3bc8cad); 👬 zdm)

- \[PATCH] fix: fix markdown table renderer (● [bfceac7](https://github.com/corejslib/core/commit/bfceac74d); 👬 zdm)

- \[PATCH] fix: fix table column margin colculation (● [a079d18](https://github.com/corejslib/core/commit/a079d18d0); 👬 zdm)

**Code refactoring**:

- \[PATCH] refactor: remove base64 web stream implementation (● [80dddc0](https://github.com/corejslib/core/commit/80dddc053); 👬 zdm)

Compare with the previous release: [v8.81.2...v8.82.0](https://github.com/corejslib/core/compare/v8.81.2...v8.82.0)

### v8.81.2 (2026-12-02)

**Bug fixes**:

- \[PATCH] fix: fix glob api (● [595a256](https://github.com/corejslib/core/commit/595a256ad), [42ae5ca](https://github.com/corejslib/core/commit/42ae5cac7), [a856eff](https://github.com/corejslib/core/commit/a856effe5), [6c320f8](https://github.com/corejslib/core/commit/6c320f87c), [25df096](https://github.com/corejslib/core/commit/25df0960a), [c53a3eb](https://github.com/corejslib/core/commit/c53a3ebf3), [0e9e9b4](https://github.com/corejslib/core/commit/0e9e9b43a); 👬 zdm)

- \[PATCH] fix: fix tar compression detector (● [823ab69](https://github.com/corejslib/core/commit/823ab69d9), [4c4c249](https://github.com/corejslib/core/commit/4c4c24926), [56af01b](https://github.com/corejslib/core/commit/56af01b81); 👬 zdm)

- \[PATCH] fix: remove HTML nodes from rendered markdown (● [1034240](https://github.com/corejslib/core/commit/1034240d9); 👬 zdm)

Compare with the previous release: [v8.81.1...v8.81.2](https://github.com/corejslib/core/compare/v8.81.1...v8.81.2)

### v8.81.1 (2026-12-02)

**Bug fixes**:

- \[PATCH] fix: set executable archive entry modes directly (● [7313d23](https://github.com/corejslib/core/commit/7313d23a8); 👬 zdm)

Compare with the previous release: [v8.81.0...v8.81.1](https://github.com/corejslib/core/compare/v8.81.0...v8.81.1)

### v8.81.0 (2026-12-02)

**New features**:

- \[MINOR] feat: add patterns initializer and factory constructor (● [25bcd94](https://github.com/corejslib/core/commit/25bcd94b3); 👬 zdm)

- \[MINOR] feat: support custom glob options for tar creation (● [df5eae8](https://github.com/corejslib/core/commit/df5eae866); 👬 zdm)

**Bug fixes**:

- \[PATCH] fix: update nvim eslint snippets (● [599da7a](https://github.com/corejslib/core/commit/599da7a8e); 👬 zdm)

**Code refactoring**:

- \[PATCH] refactor: inline tar entry resolution in createTar (● [d03be06](https://github.com/corejslib/core/commit/d03be0610); 👬 zdm)

- \[PATCH] refactor: remove synchronous tar APIs (● [2c22921](https://github.com/corejslib/core/commit/2c2292119); 👬 zdm)

- \[PATCH] refactor: reorder tar input helpers (● [e2aaecf](https://github.com/corejslib/core/commit/e2aaecf04); 👬 zdm)

- \[PATCH] refactor: simplify tar extraction options (● [037c6b9](https://github.com/corejslib/core/commit/037c6b938); 👬 zdm)

- \[PATCH] refactor: simplify tar option handling (● [a999b0f](https://github.com/corejslib/core/commit/a999b0f4d); 👬 zdm)

- \[PATCH] refactor: use web streams for tar input handling (● [289ee0b](https://github.com/corejslib/core/commit/289ee0bed); 👬 zdm)

Compare with the previous release: [v8.80.3...v8.81.0](https://github.com/corejslib/core/compare/v8.80.3...v8.81.0)

### v8.80.3 (2026-12-01)

**Other changes**:

- chore: lint (● [681ab82](https://github.com/corejslib/core/commit/681ab82f6); 👬 zdm)

- chore(metadata): remove nenv executable entry (● [7126d72](https://github.com/corejslib/core/commit/7126d72d2); 👬 zdm)

Compare with the previous release: [v8.80.2...v8.80.3](https://github.com/corejslib/core/compare/v8.80.2...v8.80.3)

### v8.80.2 (2026-11-30)

**Code refactoring**:

- \[PATCH] refactor: update tar module import (● [fa9157a](https://github.com/corejslib/core/commit/fa9157a21); 👬 zdm)

Compare with the previous release: [v8.80.1...v8.80.2](https://github.com/corejslib/core/compare/v8.80.1...v8.80.2)

### v8.80.1 (2026-11-30)

**Code refactoring**:

- \[PATCH] refactor: refactor tar api (● [538343f](https://github.com/corejslib/core/commit/538343f2c); 👬 zdm)

Compare with the previous release: [v8.80.0...v8.80.1](https://github.com/corejslib/core/compare/v8.80.0...v8.80.1)

### v8.80.0 (2026-11-29)

**New features**:

- \[MINOR] feat: add proxy protocol parsing to readable streams (● [83fe875](https://github.com/corejslib/core/commit/83fe87553); 👬 zdm)

- \[MINOR] feat: add web base64 stream encoders and decoders (● [5e30961](https://github.com/corejslib/core/commit/5e30961c3); 👬 zdm)

**Bug fixes**:

- \[PATCH] fix: harden ip address parsing and formatting (● [f48e5a7](https://github.com/corejslib/core/commit/f48e5a7ed); 👬 zdm)

- \[PATCH] fix: harden proxy connection handling (● [a561dc3](https://github.com/corejslib/core/commit/a561dc33a); 👬 zdm)

- \[PATCH] fix: prevent reads after stream end and improve length errors (● [7d8777e](https://github.com/corejslib/core/commit/7d8777eaa); 👬 zdm)

- \[PATCH] fix: rename external resource files synchronously (● [edae393](https://github.com/corejslib/core/commit/edae393dd); 👬 zdm)

- \[PATCH] fix: retry transient windows rename failures (● [3f69d92](https://github.com/corejslib/core/commit/3f69d92de); 👬 zdm)

- \[PATCH] fix: validate proxy protocol address data (● [81e06e1](https://github.com/corejslib/core/commit/81e06e1e5); 👬 zdm)

- \[PATCH] fix: validate proxy protocol address families (● [b0173e3](https://github.com/corejslib/core/commit/b0173e3c3); 👬 zdm)

**Code refactoring**:

- \[PATCH] refactor: delegate proxy protocol parsing to socket (● [862aedc](https://github.com/corejslib/core/commit/862aedcc7); 👬 zdm)

Compare with the previous release: [v8.79.1...v8.80.0](https://github.com/corejslib/core/compare/v8.79.1...v8.80.0)

### v8.79.1 (2026-11-29)

**Bug fixes**:

- \[PATCH] fix: handle missing and corrupted external resource indexes (● [484aa9b](https://github.com/corejslib/core/commit/484aa9bf3); 👬 zdm)

- \[PATCH] fix: prevent stale external resource index fields (● [fdd545b](https://github.com/corejslib/core/commit/fdd545b68); 👬 zdm)

- \[PATCH] fix: replace external resources atomically (● [972da73](https://github.com/corejslib/core/commit/972da731b); 👬 zdm)

- \[PATCH] fix: write external resource index atomically (● [bf80f69](https://github.com/corejslib/core/commit/bf80f699a); 👬 zdm)

**Code refactoring**:

- \[PATCH] refactor: replace temporary resource helpers with native filesystem operations (● [9e86116](https://github.com/corejslib/core/commit/9e861168e); 👬 zdm)

Compare with the previous release: [v8.79.0...v8.79.1](https://github.com/corejslib/core/compare/v8.79.0...v8.79.1)

### v8.79.0 (2026-11-28)

**New features**:

- \[MINOR] feat: add proxy server proxy protocol v2 support (● [33472f9](https://github.com/corejslib/core/commit/33472f93a); 👬 zdm)

**Code refactoring**:

- \[PATCH] refactor: rename cproxy client to zproxy (● [fc9910a](https://github.com/corejslib/core/commit/fc9910ab5); 👬 zdm)

Compare with the previous release: [v8.78.0...v8.79.0](https://github.com/corejslib/core/compare/v8.78.0...v8.79.0)

### v8.78.0 (2026-11-27)

**New features**:

- \[MINOR] feat: add ALPN protocol name format validation (● [61ef85c](https://github.com/corejslib/core/commit/61ef85c1c); 👬 zdm)

Compare with the previous release: [v8.77.1...v8.78.0](https://github.com/corejslib/core/compare/v8.77.1...v8.78.0)

### v8.77.1 (2026-11-27)

**Bug fixes**:

- \[PATCH] fix: account for node indentation in markdown rendering widths (● [574d93b](https://github.com/corejslib/core/commit/574d93b1b); 👬 zdm)

Compare with the previous release: [v8.77.0...v8.77.1](https://github.com/corejslib/core/compare/v8.77.0...v8.77.1)

### v8.77.0 (2026-11-27)

**New features**:

- \[MINOR] feat: increase default markdown and table width to 100 (● [1462844](https://github.com/corejslib/core/commit/14628449f); 👬 zdm)

**Bug fixes**:

- \[PATCH] fix: fix markdown codeblock (● [43077e0](https://github.com/corejslib/core/commit/43077e074), [0f4b6ea](https://github.com/corejslib/core/commit/0f4b6ea26), [b699185](https://github.com/corejslib/core/commit/b69918599), [278ccaa](https://github.com/corejslib/core/commit/278ccaa37), [bdea1d4](https://github.com/corejslib/core/commit/bdea1d4c3), [21ba1bb](https://github.com/corejslib/core/commit/21ba1bb29), [a346087](https://github.com/corejslib/core/commit/a34608740); 👬 zdm)

Compare with the previous release: [v8.76.0...v8.77.0](https://github.com/corejslib/core/compare/v8.76.0...v8.77.0)

### v8.76.0 (2026-11-26)

**New features**:

- \[MINOR] feat: add zapi short commands (● [cfe13eb](https://github.com/corejslib/core/commit/cfe13eb68); 👬 zdm)

**Bug fixes**:

- \[PATCH] fix: fix cli help layout (● [5252cd7](https://github.com/corejslib/core/commit/5252cd7d4); 👬 zdm)

- \[PATCH] fix: fix install-google-chorme cli (● [444d9e7](https://github.com/corejslib/core/commit/444d9e735); 👬 zdm)

- \[PATCH] fix: fix markdown heading style (● [18bb79d](https://github.com/corejslib/core/commit/18bb79d74), [1729eb3](https://github.com/corejslib/core/commit/1729eb366); 👬 zdm)

- \[PATCH] fix: remove .js extension from sctip name in cli help (● [5c2c9bc](https://github.com/corejslib/core/commit/5c2c9bc1d); 👬 zdm)

Compare with the previous release: [v8.75.6...v8.76.0](https://github.com/corejslib/core/compare/v8.75.6...v8.76.0)

### v8.75.6 (2026-11-26)

**Code refactoring**:

- \[PATCH] refactor: rename validatePort to validateIpPort (● [8159770](https://github.com/corejslib/core/commit/81597704f); 👬 zdm)

Compare with the previous release: [v8.75.5...v8.75.6](https://github.com/corejslib/core/compare/v8.75.5...v8.75.6)

### v8.75.5 (2026-11-25)

**Bug fixes**:

- \[PATCH] fix: normalize cli help section spacing (● [9ce111e](https://github.com/corejslib/core/commit/9ce111e37); 👬 zdm)

Compare with the previous release: [v8.75.4...v8.75.5](https://github.com/corejslib/core/compare/v8.75.4...v8.75.5)

### v8.75.4 (2026-11-25)

**Bug fixes**:

- \[PATCH] fix: correct markdown heading stripping (● [382d04c](https://github.com/corejslib/core/commit/382d04c33); 👬 zdm)

Compare with the previous release: [v8.75.3...v8.75.4](https://github.com/corejslib/core/compare/v8.75.3...v8.75.4)

### v8.75.3 (2026-11-25)

**Bug fixes**:

- \[PATCH] fix: trim markdown heading values (● [c69d335](https://github.com/corejslib/core/commit/c69d33524); 👬 zdm)

Compare with the previous release: [v8.75.2...v8.75.3](https://github.com/corejslib/core/compare/v8.75.2...v8.75.3)

### v8.75.2 (2026-11-25)

**Code refactoring**:

- \[PATCH] refactor: simplify createRelease parameter handling (● [fcb5ec5](https://github.com/corejslib/core/commit/fcb5ec5ea); 👬 zdm)

Compare with the previous release: [v8.75.1...v8.75.2](https://github.com/corejslib/core/compare/v8.75.1...v8.75.2)

### v8.75.1 (2026-11-25)

No changes since the previous release.

Compare with the previous release: [v8.75.0...v8.75.1](https://github.com/corejslib/core/compare/v8.75.0...v8.75.1)

### v8.75.0 (2026-11-25)

**New features**:

- \[MINOR] feat: highlight negated boolean options in help (● [4576373](https://github.com/corejslib/core/commit/4576373d7); 👬 zdm)

Compare with the previous release: [v8.74.1...v8.75.0](https://github.com/corejslib/core/compare/v8.74.1...v8.75.0)

### v8.74.1 (2026-11-25)

**Bug fixes**:

- \[PATCH] fix: clarify boolean option help text and default handling (● [97ba3e2](https://github.com/corejslib/core/commit/97ba3e29b); 👬 zdm)

- \[PATCH] fix: exclude false boolean defaults from CLI help (● [80984ca](https://github.com/corejslib/core/commit/80984ca73); 👬 zdm)

**Other changes**:

- build(deps): upgrade uws to 20.72.0 (● [de6cd89](https://github.com/corejslib/core/commit/de6cd8986); 👬 zdm)

Compare with the previous release: [v8.74.0...v8.74.1](https://github.com/corejslib/core/compare/v8.74.0...v8.74.1)

### v8.74.0 (2026-11-24)

**New features**:

- \[MINOR] feat: add optional tag for cli arguments (● [0e29506](https://github.com/corejslib/core/commit/0e2950695); 👬 zdm)

- \[MINOR] feat: improve CLI help formatting and boolean values (● [8e42e21](https://github.com/corejslib/core/commit/8e42e2174); 👬 zdm)

- \[MINOR] feat: validate command titles and option descriptions (● [3a8c61b](https://github.com/corejslib/core/commit/3a8c61be0); 👬 zdm)

**Bug fixes**:

- \[PATCH] fix: correct CLI help text formatting (● [9eaa828](https://github.com/corejslib/core/commit/9eaa8287e); 👬 zdm)

- \[PATCH] fix: improve cli help usage and spec error handling (● [6ce1b60](https://github.com/corejslib/core/commit/6ce1b60ef); 👬 zdm)

- \[PATCH] fix: improve cli title and option validation (● [6333e78](https://github.com/corejslib/core/commit/6333e7862); 👬 zdm)

- \[PATCH] fix: rename API call arguments option to parameters (● [ef39ddd](https://github.com/corejslib/core/commit/ef39ddded); 👬 zdm)

- \[PATCH] fix: render command titles as markdown in CLI help (● [af70fe1](https://github.com/corejslib/core/commit/af70fe105); 👬 zdm)

**Code refactoring**:

- \[PATCH] refactor: refactor cli (● [2f164ac](https://github.com/corejslib/core/commit/2f164aca2), [8d14900](https://github.com/corejslib/core/commit/8d149003f), [59958a1](https://github.com/corejslib/core/commit/59958a121), [c8df68c](https://github.com/corejslib/core/commit/c8df68c5c), [b432830](https://github.com/corejslib/core/commit/b43283063), [73d0c95](https://github.com/corejslib/core/commit/73d0c954c), [4b9023b](https://github.com/corejslib/core/commit/4b9023b85), [61afaec](https://github.com/corejslib/core/commit/61afaec93), [d66e882](https://github.com/corejslib/core/commit/d66e8829b), [8448f8d](https://github.com/corejslib/core/commit/8448f8dfc), [ff9f4d8](https://github.com/corejslib/core/commit/ff9f4d87e), [eae9648](https://github.com/corejslib/core/commit/eae964856), [1677e5d](https://github.com/corejslib/core/commit/1677e5d16), [4a3107a](https://github.com/corejslib/core/commit/4a3107adf), [cfc0da8](https://github.com/corejslib/core/commit/cfc0da8bd), [66a45f6](https://github.com/corejslib/core/commit/66a45f62b), [f7e02aa](https://github.com/corejslib/core/commit/f7e02aa41), [116eb2b](https://github.com/corejslib/core/commit/116eb2ba5), [a2b0212](https://github.com/corejslib/core/commit/a2b02122d), [63b4867](https://github.com/corejslib/core/commit/63b4867c4), [8bbd8b3](https://github.com/corejslib/core/commit/8bbd8b336), [651f463](https://github.com/corejslib/core/commit/651f46388); 👬 zdm)

- \[PATCH] refactor: remove redundant cli option defaults (● [782f5f6](https://github.com/corejslib/core/commit/782f5f6ec); 👬 zdm)

**Other changes**:

- docs: add missing punctuation to API arguments description (● [f0ed1e3](https://github.com/corejslib/core/commit/f0ed1e3bb); 👬 zdm)

- docs: clarify second short option help text (● [8fc7045](https://github.com/corejslib/core/commit/8fc704518); 👬 zdm)

- style: add punctuation to CLI text (● [8c52e82](https://github.com/corejslib/core/commit/8c52e82f2); 👬 zdm)

- style: capitalize help option tags (● [ad6af6c](https://github.com/corejslib/core/commit/ad6af6ccb); 👬 zdm)

- style: improve aliases display formatting (● [dbe0b8f](https://github.com/corejslib/core/commit/dbe0b8fe0); 👬 zdm)

- style: improve CLI help text (● [7ad8292](https://github.com/corejslib/core/commit/7ad829234); 👬 zdm)

Compare with the previous release: [v8.73.2...v8.74.0](https://github.com/corejslib/core/compare/v8.73.2...v8.74.0)

### v8.73.2 (2026-11-23)

**Code refactoring**:

- \[PATCH] refactor: clarify negated option variable names (● [1abe63f](https://github.com/corejslib/core/commit/1abe63f3c); 👬 zdm)

**Other changes**:

- docs: capitalize CLI option descriptions (● [bd6ff55](https://github.com/corejslib/core/commit/bd6ff5507); 👬 zdm)

- docs: clarify version and help option descriptions (● [9de30e7](https://github.com/corejslib/core/commit/9de30e78d); 👬 zdm)

- docs: update CLI option descriptions (● [28a721f](https://github.com/corejslib/core/commit/28a721f23); 👬 zdm)

- docs: update zapi command descriptions (● [fa73afb](https://github.com/corejslib/core/commit/fa73afb90); 👬 zdm)

Compare with the previous release: [v8.73.1...v8.73.2](https://github.com/corejslib/core/compare/v8.73.1...v8.73.2)

### v8.73.1 (2026-11-23)

**Bug fixes**:

- \[PATCH] fix: correct cli option help formatting (● [6a6385d](https://github.com/corejslib/core/commit/6a6385d10); 👬 zdm)

- \[PATCH] fix: correct reserved SQL event handling (● [3368a55](https://github.com/corejslib/core/commit/3368a55e8); 👬 zdm)

- \[PATCH] fix: exclude system events from remote subscriptions (● [7ff1c9a](https://github.com/corejslib/core/commit/7ff1c9a2b); 👬 zdm)

- \[PATCH] fix: fix api local events (● [2e02115](https://github.com/corejslib/core/commit/2e0211561); 👬 zdm)

- \[PATCH] fix: fix sql local events (● [1d78700](https://github.com/corejslib/core/commit/1d787004c); 👬 zdm)

**Code refactoring**:

- \[PATCH] refactor: refactor cli (● [f4032a9](https://github.com/corejslib/core/commit/f4032a9bf), [73e7eaa](https://github.com/corejslib/core/commit/73e7eaadd), [e960f43](https://github.com/corejslib/core/commit/e960f434b), [e5c2df9](https://github.com/corejslib/core/commit/e5c2df9e9), [a9043f1](https://github.com/corejslib/core/commit/a9043f132); 👬 zdm)

- \[PATCH] refactor: remove docker /var/run/docker.sock (● [667e29a](https://github.com/corejslib/core/commit/667e29a27); 👬 zdm)

**Other changes**:

- chore: add class name (● [fa77eaf](https://github.com/corejslib/core/commit/fa77eaffa); 👬 zdm)

- style: simplify PostgreSQL protocol version comment (● [56611af](https://github.com/corejslib/core/commit/56611af64); 👬 zdm)

Compare with the previous release: [v8.73.0...v8.73.1](https://github.com/corejslib/core/compare/v8.73.0...v8.73.1)

### v8.73.0 (2026-11-22)

**New features**:

- \[MINOR] feat: add session reload browser event (● [8944b68](https://github.com/corejslib/core/commit/8944b687a); 👬 zdm)

Compare with the previous release: [v8.72.0...v8.73.0](https://github.com/corejslib/core/compare/v8.72.0...v8.73.0)

### v8.72.0 (2026-11-22)

**New features**:

- \[MINOR] feat: add recursive support to rmDirEntries (● [3154858](https://github.com/corejslib/core/commit/3154858e0); 👬 zdm)

Compare with the previous release: [v8.71.1...v8.72.0](https://github.com/corejslib/core/compare/v8.71.1...v8.72.0)

### v8.71.1 (2026-11-22)

**Bug fixes**:

- \[PATCH] fix: keep event synchronization loop active (● [d8c1341](https://github.com/corejslib/core/commit/d8c134143); 👬 zdm)

Compare with the previous release: [v8.71.0...v8.71.1](https://github.com/corejslib/core/compare/v8.71.0...v8.71.1)

### v8.71.0 (2026-11-21)

**New features**:

- \[MINOR] feat: add ansi and unicode-aware text wrapping (● [0d16b24](https://github.com/corejslib/core/commit/0d16b2460); 👬 zdm)

- \[MINOR] feat: add cli help markdown (● [7e5f672](https://github.com/corejslib/core/commit/7e5f67295), [31395b9](https://github.com/corejslib/core/commit/31395b97b), [871dd44](https://github.com/corejslib/core/commit/871dd442b), [4df0894](https://github.com/corejslib/core/commit/4df0894a5), [b70318c](https://github.com/corejslib/core/commit/b70318cce), [03277eb](https://github.com/corejslib/core/commit/03277ebcd); 👬 zdm)

- \[MINOR] feat: expand ANSI text styles and underline colors (● [d85bfc8](https://github.com/corejslib/core/commit/d85bfc86d); 👬 zdm)

- \[MINOR] feat: improve table width and ANSI hyperlink handling (● [d88fbc9](https://github.com/corejslib/core/commit/d88fbc9f0); 👬 zdm)

- \[MINOR] feat: preserve active ANSI styles across wrapped lines (● [bcfe9db](https://github.com/corejslib/core/commit/bcfe9db10); 👬 zdm)

- \[MINOR] feat: reopen styles after nested ANSI close codes (● [dad2928](https://github.com/corejslib/core/commit/dad2928fc); 👬 zdm)

**Bug fixes**:

- \[PATCH] fix: fix threads api (● [2666b62](https://github.com/corejslib/core/commit/2666b62b7); 👬 zdm)

- \[PATCH] fix: harden ansi color and sequence handling (● [599f06d](https://github.com/corejslib/core/commit/599f06ddf); 👬 zdm)

- \[PATCH] fix: preserve formatting in markdown headings (● [07634f8](https://github.com/corejslib/core/commit/07634f802), [7690d3d](https://github.com/corejslib/core/commit/7690d3da5); 👬 zdm)

- \[PATCH] fix: prevent starting an existing thread twice (● [f5bd604](https://github.com/corejslib/core/commit/f5bd6042b); 👬 zdm)

**Code refactoring**:

- \[PATCH] refactor: reorganize threads destroy method (● [967c9b2](https://github.com/corejslib/core/commit/967c9b207); 👬 zdm)

**Other changes**:

- style: change markdown heading ANSI styling (● [3ac78d7](https://github.com/corejslib/core/commit/3ac78d714); 👬 zdm)

Compare with the previous release: [v8.70.1...v8.71.0](https://github.com/corejslib/core/compare/v8.70.1...v8.71.0)

### v8.70.1 (2026-11-20)

**Bug fixes:**

- \[PATCH] fix: fix zapi (● [6c10e63](https://github.com/corejslib/core/commit/6c10e63e2); 👬 zdm)

- \[PATCH] fix: fix zapi patterns (● [4021e47](https://github.com/corejslib/core/commit/4021e47a0); 👬 zdm)

- \[PATCH] fix: resolve schema methods by versioned path (● [09301c2](https://github.com/corejslib/core/commit/09301c272); 👬 zdm)

    Avoid logging empty emits sections when listing methods.

Compare with the previous release: [v8.70.0...v8.70.1](https://github.com/corejslib/core/compare/v8.70.0...v8.70.1)

### v8.70.0 (2026-11-19)

**New features:**

- \[MINOR] feat: support cap_add in compose schema (● [b439408](https://github.com/corejslib/core/commit/b439408a2); 👬 zdm)

**Bug fixes:**

- \[PATCH] fix: require at least one capability item in compose schema (● [d637fe5](https://github.com/corejslib/core/commit/d637fe5bc); 👬 zdm)

Compare with the previous release: [v8.69.0...v8.70.0](https://github.com/corejslib/core/compare/v8.69.0...v8.70.0)

### v8.69.0 (2026-11-19)

**New features:**

- \[MINOR] feat: add wait-for-disconnect support to APIs (● [7b92b77](https://github.com/corejslib/core/commit/7b92b7749); 👬 zdm)

**Bug fixes:**

- \[PATCH] fix: call the correctly named disconnect event waiter (● [756cb70](https://github.com/corejslib/core/commit/756cb70a3); 👬 zdm)

- \[PATCH] fix: correct waitDisconnect method name (● [d8113b3](https://github.com/corejslib/core/commit/d8113b3d1); 👬 zdm)

- \[PATCH] fix: return immediately when already disconnected (● [0c6283b](https://github.com/corejslib/core/commit/0c6283bd2); 👬 zdm)

Compare with the previous release: [v8.68.0...v8.69.0](https://github.com/corejslib/core/compare/v8.68.0...v8.69.0)

### v8.68.0 (2026-11-19)

**New features:**

- \[MINOR] feat: support timeouts when waiting for lifecycle and synchronization events (● [921824d](https://github.com/corejslib/core/commit/921824d6f); 👬 zdm)

Compare with the previous release: [v8.67.1...v8.68.0](https://github.com/corejslib/core/compare/v8.67.1...v8.68.0)

### v8.67.1 (2026-11-17)

**Bug fixes:**

- \[PATCH] fix: resynchronize local version after disconnect (● [309c483](https://github.com/corejslib/core/commit/309c483d6); 👬 zdm)

**Other changes:**

- docs: format docker connection commands as shell code blocks (● [e077fc4](https://github.com/corejslib/core/commit/e077fc45f); 👬 zdm)

Compare with the previous release: [v8.67.0...v8.67.1](https://github.com/corejslib/core/compare/v8.67.0...v8.67.1)

### v8.67.0 (2026-11-17)

**New features:**

- \[MINOR] feat: support optional service discovery filters (● [43399ed](https://github.com/corejslib/core/commit/43399edf1); 👬 zdm)

Compare with the previous release: [v8.66.0...v8.67.0](https://github.com/corejslib/core/compare/v8.66.0...v8.67.0)

### v8.66.0 (2026-11-17)

**New features:**

- \[MINOR] feat: add custom inspection output for ApiClient (● [2e8227b](https://github.com/corejslib/core/commit/2e8227b10); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: destructure uri in delete service argument (● [ef76d20](https://github.com/corejslib/core/commit/ef76d2034); 👬 zdm)

Compare with the previous release: [v8.65.5...v8.66.0](https://github.com/corejslib/core/compare/v8.65.5...v8.66.0)

### v8.65.5 (2026-11-16)

**Bug fixes:**

- \[PATCH] fix: fix functions optional param (● [0c2e780](https://github.com/corejslib/core/commit/0c2e78029); 👬 zdm)

Compare with the previous release: [v8.65.4...v8.65.5](https://github.com/corejslib/core/compare/v8.65.4...v8.65.5)

### v8.65.4 (2026-11-14)

**Code refactoring:**

- \[PATCH] refactor: rename path folder option to directory (● [af9a891](https://github.com/corejslib/core/commit/af9a8910b); 👬 zdm)

Compare with the previous release: [v8.65.3...v8.65.4](https://github.com/corejslib/core/compare/v8.65.3...v8.65.4)

### v8.65.3 (2026-11-14)

**Bug fixes:**

- \[PATCH] fix: distinguish root paths from absolute paths (● [96d0416](https://github.com/corejslib/core/commit/96d04161e); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: centralize path and port validation (● [190850c](https://github.com/corejslib/core/commit/190850c91); 👬 zdm)

Compare with the previous release: [v8.65.2...v8.65.3](https://github.com/corejslib/core/compare/v8.65.2...v8.65.3)

### v8.65.2 (2026-11-14)

**Other changes:**

- docs: add Sasl type reference (● [fe869cb](https://github.com/corejslib/core/commit/fe869cba1); 👬 zdm)

Compare with the previous release: [v8.65.1...v8.65.2](https://github.com/corejslib/core/compare/v8.65.1...v8.65.2)

### v8.65.1 (2026-11-13)

**Code refactoring:**

- \[PATCH] refactor: centralize service discovery hostname lookup (● [8f8a91c](https://github.com/corejslib/core/commit/8f8a91cc5); 👬 zdm)

    Use `ServiceDiscovery.hostname` across API clients and PostgreSQL, and retain registered service paths verbatim.

Compare with the previous release: [v8.65.0...v8.65.1](https://github.com/corejslib/core/compare/v8.65.0...v8.65.1)

### v8.65.0 (2026-11-13)

**New features:**

- \[MINOR] feat: add zapi service discovery (● [8294f54](https://github.com/corejslib/core/commit/8294f540a), [c6abf90](https://github.com/corejslib/core/commit/c6abf9041); 👬 zdm)

**Bug fixes:**

- \[PATCH] fix: fix cli command parser (● [50cb365](https://github.com/corejslib/core/commit/50cb3654d), [3c3d5e6](https://github.com/corejslib/core/commit/3c3d5e638); 👬 zdm)

- \[PATCH] fix: point default URLs at server roots (● [2f19711](https://github.com/corejslib/core/commit/2f197113a); 👬 zdm)

Compare with the previous release: [v8.64.3...v8.65.0](https://github.com/corejslib/core/compare/v8.64.3...v8.65.0)

### v8.64.3 (2026-11-13)

**Code refactoring:**

- \[PATCH] refactor: clarify NFC normalization function names (● [34484de](https://github.com/corejslib/core/commit/34484dea2); 👬 zdm)

Compare with the previous release: [v8.64.2...v8.64.3](https://github.com/corejslib/core/compare/v8.64.2...v8.64.3)

### v8.64.2 (2026-11-12)

**Bug fixes:**

- \[PATCH] fix: quote SQLite schema identifiers consistently (● [7ed230a](https://github.com/corejslib/core/commit/7ed230a79); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: clarify PostgreSQL array codec names (● [cde4010](https://github.com/corejslib/core/commit/cde401049); 👬 zdm)

- \[PATCH] refactor: simplify SQL identifier quoting and LIKE pattern escaping (● [332f4c5](https://github.com/corejslib/core/commit/332f4c58d); 👬 zdm)

- \[PATCH] refactor: simplify SQL string quoting (● [a80e93b](https://github.com/corejslib/core/commit/a80e93b11); 👬 zdm)

Compare with the previous release: [v8.64.1...v8.64.2](https://github.com/corejslib/core/compare/v8.64.1...v8.64.2)

### v8.64.1 (2026-11-12)

**Code refactoring:**

- \[PATCH] refactor: hoist uppercase regexp in text normalization (● [7643120](https://github.com/corejslib/core/commit/764312011); 👬 zdm)

Compare with the previous release: [v8.64.0...v8.64.1](https://github.com/corejslib/core/compare/v8.64.0...v8.64.1)

### v8.64.0 (2026-11-12)

**New features:**

- \[MINOR] feat: add NFC-normalized lowercase string helper (● [2589ed4](https://github.com/corejslib/core/commit/2589ed4ab); 👬 zdm)

- \[MINOR] feat: add sql normalize text functions (● [8ccfa97](https://github.com/corejslib/core/commit/8ccfa9798), [eb7ab77](https://github.com/corejslib/core/commit/eb7ab7785); 👬 zdm)

**Bug fixes:**

- \[PATCH] fix: remove sqlite time_hires function (● [b8f78ad](https://github.com/corejslib/core/commit/b8f78adbd); 👬 zdm)

**Other changes:**

- chore: apply small code optimization (● [89f00d8](https://github.com/corejslib/core/commit/89f00d83e); 👬 zdm)

Compare with the previous release: [v8.63.1...v8.64.0](https://github.com/corejslib/core/compare/v8.63.1...v8.64.0)

### v8.63.1 (2026-11-11)

**Bug fixes:**

- \[PATCH] fix: avoid logging PostgreSQL parameter encoding errors (● [491ae9b](https://github.com/corejslib/core/commit/491ae9b3a); 👬 zdm)

- \[PATCH] fix: fix api request abort (● [4401ef8](https://github.com/corejslib/core/commit/4401ef806); 👬 zdm)

- \[PATCH] fix: handle PostgreSQL ArrayBuffer values (● [1144848](https://github.com/corejslib/core/commit/11448484b); 👬 zdm)

- \[PATCH] fix: return sqlite query errors without logging (● [fdd66b2](https://github.com/corejslib/core/commit/fdd66b207); 👬 zdm)

- \[PATCH] fix: return sqlite query preparation errors as results (● [f1f154e](https://github.com/corejslib/core/commit/f1f154e87); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: reuse empty named-parameter object for SQLite queries (● [12928d6](https://github.com/corejslib/core/commit/12928d6fb); 👬 zdm)

Compare with the previous release: [v8.63.0...v8.63.1](https://github.com/corejslib/core/compare/v8.63.0...v8.63.1)

### v8.63.0 (2026-11-11)

**New features:**

- \[MINOR] feat: add shared mutex wait method (● [a35a2d6](https://github.com/corejslib/core/commit/a35a2d6f2); 👬 zdm)

**Other changes:**

- style: clarify lock-state branches in mutex wait (● [ec06fe5](https://github.com/corejslib/core/commit/ec06fe5a0); 👬 zdm)

Compare with the previous release: [v8.62.6...v8.63.0](https://github.com/corejslib/core/compare/v8.62.6...v8.63.0)

### v8.62.6 (2026-11-10)

**Code refactoring:**

- \[PATCH] refactor: separate string query handling from value quoting (● [34f78be](https://github.com/corejslib/core/commit/34f78be8e); 👬 zdm)

Compare with the previous release: [v8.62.5...v8.62.6](https://github.com/corejslib/core/compare/v8.62.5...v8.62.6)

### v8.62.5 (2026-11-10)

**Bug fixes:**

- \[PATCH] fix: fix sql query builder (● [91d7ed5](https://github.com/corejslib/core/commit/91d7ed526), [606f73f](https://github.com/corejslib/core/commit/606f73f4c), [3922830](https://github.com/corejslib/core/commit/392283032), [a9857f8](https://github.com/corejslib/core/commit/a9857f858), [6d4eafd](https://github.com/corejslib/core/commit/6d4eafd90), [5afadad](https://github.com/corejslib/core/commit/5afadadf0), [d569ad1](https://github.com/corejslib/core/commit/d569ad17b); 👬 zdm)

- \[PATCH] fix: preserve ILIKE in SQLite queries (● [6137146](https://github.com/corejslib/core/commit/613714682); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: centralize SQL value quoting (● [27cc121](https://github.com/corejslib/core/commit/27cc121e1); 👬 zdm)

- \[PATCH] refactor: streamline SQL quoting and database selection (● [02b1806](https://github.com/corejslib/core/commit/02b1806d1); 👬 zdm)

Compare with the previous release: [v8.62.4...v8.62.5](https://github.com/corejslib/core/compare/v8.62.4...v8.62.5)

### v8.62.4 (2026-11-09)

**Bug fixes:**

- \[PATCH] fix: omit GitHub tokens from external resource requests (● [2327b34](https://github.com/corejslib/core/commit/2327b3478); 👬 zdm)

Compare with the previous release: [v8.62.3...v8.62.4](https://github.com/corejslib/core/compare/v8.62.3...v8.62.4)

### v8.62.3 (2026-11-09)

**Bug fixes:**

- \[PATCH] fix: set websocket host header through dispatcher (● [a6b4b78](https://github.com/corejslib/core/commit/a6b4b78e5); 👬 zdm)

Compare with the previous release: [v8.62.2...v8.62.3](https://github.com/corejslib/core/compare/v8.62.2...v8.62.3)

### v8.62.2 (2026-11-09)

**Bug fixes:**

- \[PATCH] fix: omit authorization header when GitHub token is unset (● [b66b88f](https://github.com/corejslib/core/commit/b66b88fdf); 👬 zdm)

Compare with the previous release: [v8.62.1...v8.62.2](https://github.com/corejslib/core/compare/v8.62.1...v8.62.2)

### v8.62.1 (2026-11-09)

**Bug fixes:**

- \[PATCH] fix: prefix GitHub token in authorization headers (● [1425d2d](https://github.com/corejslib/core/commit/1425d2d54); 👬 zdm)

Compare with the previous release: [v8.62.0...v8.62.1](https://github.com/corejslib/core/compare/v8.62.0...v8.62.1)

### v8.62.0 (2026-11-09)

**New features:**

- \[MINOR] feat: support authenticated external resource downloads (● [32a38bf](https://github.com/corejslib/core/commit/32a38bfc4); 👬 zdm)

Compare with the previous release: [v8.61.0...v8.62.0](https://github.com/corejslib/core/compare/v8.61.0...v8.62.0)

### v8.61.0 (2026-11-09)

**New features:**

- \[MINOR] feat: add named hostname-aware service discovery (● [e326cbb](https://github.com/corejslib/core/commit/e326cbb45); 👬 zdm)

    Add the absolute-path format and update service registration, removal, and events to use named services with hostname data.

- \[MINOR] feat: pass discovered hostnames to service connections (● [e7c07e5](https://github.com/corejslib/core/commit/e7c07e5c5); 👬 zdm)

- \[MINOR] feat: set host header for websocket connections (● [9f03906](https://github.com/corejslib/core/commit/9f0390643); 👬 zdm)

**Bug fixes:**

- \[PATCH] fix: forward configured hostname to transport requests (● [00e4855](https://github.com/corejslib/core/commit/00e48550b); 👬 zdm)

- \[PATCH] fix: preserve configured hostnames for connections (● [fd3fce2](https://github.com/corejslib/core/commit/fd3fce23f); 👬 zdm)

- \[PATCH] fix: store hostname in connections manager (● [acc680f](https://github.com/corejslib/core/commit/acc680fa8); 👬 zdm)

- \[PATCH] fix: use the resolved hostname for PostgreSQL TLS servername (● [c60dd74](https://github.com/corejslib/core/commit/c60dd74a9); 👬 zdm)

Compare with the previous release: [v8.60.0...v8.61.0](https://github.com/corejslib/core/compare/v8.60.0...v8.61.0)

### v8.60.0 (2026-11-08)

**New features:**

- \[MINOR] feat: support build-level image dependencies (● [d1b72f2](https://github.com/corejslib/core/commit/d1b72f283); 👬 zdm)

**Bug fixes:**

- \[PATCH] fix: apply microsecond and nanosecond interval units (● [cf039f6](https://github.com/corejslib/core/commit/cf039f6f5); 👬 zdm)

- \[PATCH] fix: fix interval add / subtract (● [f51f0cd](https://github.com/corejslib/core/commit/f51f0cd62); 👬 zdm)

- \[PATCH] fix: remove depends_on from compose file (● [ee95556](https://github.com/corejslib/core/commit/ee955561d); 👬 zdm)

Compare with the previous release: [v8.59.0...v8.60.0](https://github.com/corejslib/core/compare/v8.59.0...v8.60.0)

### v8.59.0 (2026-11-06)

**New features:**

- \[MINOR] feat: add ISO duration string serialization for intervals (● [9b0147f](https://github.com/corejslib/core/commit/9b0147f64); 👬 zdm)

- \[MINOR] feat: parse ISO 8601 duration strings (● [a8a8631](https://github.com/corejslib/core/commit/a8a86316b); 👬 zdm)

- \[MINOR] feat: support Interval values in SQL databases (● [40f72d5](https://github.com/corejslib/core/commit/40f72d57c); 👬 zdm)

**Bug fixes:**

- \[PATCH] fix: disambiguate positive interval components after negatives (● [c6c42a3](https://github.com/corejslib/core/commit/c6c42a31e); 👬 zdm)

- \[PATCH] fix: fix interval duration parser (● [287c4e7](https://github.com/corejslib/core/commit/287c4e720); 👬 zdm)

- \[PATCH] fix: parse Temporal.Duration via its ISO string (● [d0774f1](https://github.com/corejslib/core/commit/d0774f1e8); 👬 zdm)

- \[PATCH] fix: preserve signed components in duration strings (● [f48bc10](https://github.com/corejslib/core/commit/f48bc103a); 👬 zdm)

- \[PATCH] fix: update sql types (● [2937ca8](https://github.com/corejslib/core/commit/2937ca84a), [3601258](https://github.com/corejslib/core/commit/360125833), [87fcf28](https://github.com/corejslib/core/commit/87fcf280c); 👬 zdm)

**Other changes:**

- style: rename vars (● [37fd8cb](https://github.com/corejslib/core/commit/37fd8cb3b); 👬 zdm)

Compare with the previous release: [v8.58.1...v8.59.0](https://github.com/corejslib/core/compare/v8.58.1...v8.59.0)

### v8.58.1 (2026-11-05)

**Bug fixes:**

- \[PATCH] fix: use valid-to date for certificate expiration (● [0d8cb9a](https://github.com/corejslib/core/commit/0d8cb9a88); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: centralize Temporal value detection (● [b144777](https://github.com/corejslib/core/commit/b144777ef); 👬 zdm)

Compare with the previous release: [v8.58.0...v8.58.1](https://github.com/corejslib/core/compare/v8.58.0...v8.58.1)

### v8.58.0 (2026-11-05)

**New features:**

- \[MINOR] feat: add HTTP date conversion helpers and cache timezone validation (● [bf16e70](https://github.com/corejslib/core/commit/bf16e7094); 👬 zdm)

- \[MINOR] feat: decode HTTP dates as Temporal instants (● [e16bc59](https://github.com/corejslib/core/commit/e16bc59ad); 👬 zdm)

- \[MINOR] feat: encode dates as MessagePack timestamps (● [809affe](https://github.com/corejslib/core/commit/809affe28); 👬 zdm)

    Support multiple constructors per extension and encode `Date` using the timestamp extension. Renumber Temporal extensions accordingly.

- \[MINOR] feat: migrate date handling to Temporal (● [7f44d7f](https://github.com/corejslib/core/commit/7f44d7f14); 👬 zdm)

- \[MINOR] feat: support Temporal values for HTTP dates (● [2784b5b](https://github.com/corejslib/core/commit/2784b5b3c); 👬 zdm)

    Validate HTTP-date strings and use Temporal.Instant for cookie expiration and header date parsing.

**Bug fixes:**

- \[PATCH] fix: compare expiration epoch milliseconds (● [0b20231](https://github.com/corejslib/core/commit/0b202318f); 👬 zdm)

- \[PATCH] fix: compare modified dates by epoch milliseconds (● [44b4947](https://github.com/corejslib/core/commit/44b4947fc); 👬 zdm)

- \[PATCH] fix: compare monitoring mark dates by epoch milliseconds (● [7455b1e](https://github.com/corejslib/core/commit/7455b1ee6); 👬 zdm)

- \[PATCH] fix: compare temporal timestamps by epoch milliseconds (● [26b357b](https://github.com/corejslib/core/commit/26b357bc2); 👬 zdm)

- \[PATCH] fix: decode PostgreSQL boolean strings (● [7fbbc19](https://github.com/corejslib/core/commit/7fbbc19e9); 👬 zdm)

    Support PostgreSQL boolean values returned as strings or buffers.

- \[PATCH] fix: encode supported Temporal values correctly (● [ad52fd6](https://github.com/corejslib/core/commit/ad52fd691); 👬 zdm)

- \[PATCH] fix: encode Temporal SQL parameters and reject unsupported types (● [be2aaf6](https://github.com/corejslib/core/commit/be2aaf6f7); 👬 zdm)

- \[PATCH] fix: fix file size (● [91437fb](https://github.com/corejslib/core/commit/91437fb8b); 👬 zdm)

- \[PATCH] fix: fix sqlite dbh (● [392d922](https://github.com/corejslib/core/commit/392d922b4), [934cfef](https://github.com/corejslib/core/commit/934cfef19), [f2e67e1](https://github.com/corejslib/core/commit/f2e67e129), [1b0fef3](https://github.com/corejslib/core/commit/1b0fef3ed), [d56d5d1](https://github.com/corejslib/core/commit/d56d5d1dd), [5ff3bd7](https://github.com/corejslib/core/commit/5ff3bd7b6), [5d08e60](https://github.com/corejslib/core/commit/5d08e6080), [a02cfd1](https://github.com/corejslib/core/commit/a02cfd16a); 👬 zdm)

- \[PATCH] fix: handle interval defaults and certificate validity dates (● [50fd2a9](https://github.com/corejslib/core/commit/50fd2a9da); 👬 zdm)

- \[PATCH] fix: handle Temporal objects consistently (● [298b5aa](https://github.com/corejslib/core/commit/298b5aad6); 👬 zdm)

    Generalize Temporal instance checks while preserving specialized handling for date-time values and durations.

- \[PATCH] fix: handle Temporal values in SQLite parameters (● [00d71c1](https://github.com/corejslib/core/commit/00d71c11e); 👬 zdm)

- \[PATCH] fix: ignore invalid PO revision dates (● [4166cc5](https://github.com/corejslib/core/commit/4166cc536); 👬 zdm)

- \[PATCH] fix: parse HTTP last-modified dates with helper (● [ff9741d](https://github.com/corejslib/core/commit/ff9741d8d); 👬 zdm)

- \[PATCH] fix: quote temporal array values with double quotes (● [ccf26ec](https://github.com/corejslib/core/commit/ccf26ec72); 👬 zdm)

- \[PATCH] fix: read parsed last-modified dates from resource responses (● [843c039](https://github.com/corejslib/core/commit/843c0398f); 👬 zdm)

- \[PATCH] fix: rename crypto keyring (● [e70f233](https://github.com/corejslib/core/commit/e70f233cf); 👬 zdm)

- \[PATCH] fix: restrict temporal handling to supported types (● [2fb87cb](https://github.com/corejslib/core/commit/2fb87cb8c); 👬 zdm)

- \[PATCH] fix: serialize supported Temporal values correctly (● [0830988](https://github.com/corejslib/core/commit/08309885f); 👬 zdm)

- \[PATCH] fix: use file mtimeNs (● [82430c0](https://github.com/corejslib/core/commit/82430c0d5); 👬 zdm)

- \[PATCH] fix: use strict ISO dates for release tags (● [5c1d9be](https://github.com/corejslib/core/commit/5c1d9bef0); 👬 zdm)

- \[PATCH] fix: validate temporal header values safely (● [ed5fe35](https://github.com/corejslib/core/commit/ed5fe35f6); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: consolidate Temporal instance checks (● [d359633](https://github.com/corejslib/core/commit/d35963377); 👬 zdm)

- \[PATCH] refactor: remove redundant nesting in PostgreSQL value conversion (● [48b7a37](https://github.com/corejslib/core/commit/48b7a3761); 👬 zdm)

- \[PATCH] refactor: use Date.now for epoch millisecond timestamps (● [248c8e4](https://github.com/corejslib/core/commit/248c8e454); 👬 zdm)

- \[PATCH] refactor: use instants for interval date comparisons (● [6889862](https://github.com/corejslib/core/commit/688986239); 👬 zdm)

- \[PATCH] refactor: use shared HTTP date formatter (● [97b0e04](https://github.com/corejslib/core/commit/97b0e0482); 👬 zdm)

- \[PATCH] refactor: use Temporal for image creation timestamps (● [3d331db](https://github.com/corejslib/core/commit/3d331db78); 👬 zdm)

- \[PATCH] refactor: use Temporal instants for current timestamps (● [6bcbc25](https://github.com/corejslib/core/commit/6bcbc253e); 👬 zdm)

**Other changes:**

- chore: update code style (● [9f3f304](https://github.com/corejslib/core/commit/9f3f304e4); 👬 zdm)

- style: simplify SQLite value handling branches (● [bad4118](https://github.com/corejslib/core/commit/bad411814); 👬 zdm)

- style: suppress Temporal preference lint for Date interop (● [4c752c3](https://github.com/corejslib/core/commit/4c752c3de); 👬 zdm)

Compare with the previous release: [v8.57.0...v8.58.0](https://github.com/corejslib/core/compare/v8.57.0...v8.58.0)

### v8.57.0 (2026-11-03)

**New features:**

- \[MINOR] feat: add aes256 wrap / unwrap functions (● [93ba2b9](https://github.com/corejslib/core/commit/93ba2b94f); 👬 zdm)

**Bug fixes:**

- \[PATCH] fix: derive SSH secrets with HKDF using a stable key id (● [be8f74d](https://github.com/corejslib/core/commit/be8f74d6f); 👬 zdm)

**Other changes:**

- docs: add PostgreSQL temporal type examples as comments (● [4a22736](https://github.com/corejslib/core/commit/4a2273653); 👬 zdm)

Compare with the previous release: [v8.56.0...v8.57.0](https://github.com/corejslib/core/compare/v8.56.0...v8.57.0)

### v8.56.0 (2026-11-03)

**New features:**

- \[MINOR] feat: normalize CSV row inputs consistently (● [66481c7](https://github.com/corejslib/core/commit/66481c7e2); 👬 zdm)

- \[MINOR] feat: support end-of-stream CSV parsing and streaming options (● [d07b138](https://github.com/corejslib/core/commit/d07b1384c); 👬 zdm)

**Bug fixes:**

- \[PATCH] fix: align ECDSA hashing and omit subject key identifier from CSRs (● [da444a4](https://github.com/corejslib/core/commit/da444a497); 👬 zdm)

- \[PATCH] fix: encode certificate attributes and key usage correctly (● [dde1f7a](https://github.com/corejslib/core/commit/dde1f7adc); 👬 zdm)

    Normalize certificate domains and reject CSRs without domains. Use RFC-compliant attribute string encodings and correct key usage bits.

- \[PATCH] fix: fix cunked stream (● [4a18f56](https://github.com/corejslib/core/commit/4a18f56f5); 👬 zdm)

- \[PATCH] fix: ignore all whitespace in hex input (● [ab9809f](https://github.com/corejslib/core/commit/ab9809fc6); 👬 zdm)

- \[PATCH] fix: stringify CSV chunks directly (● [67f684e](https://github.com/corejslib/core/commit/67f684e3b); 👬 zdm)

- \[PATCH] fix: validate base64 input and safely flush decoder data (● [39c5fb9](https://github.com/corejslib/core/commit/39c5fb9af); 👬 zdm)

Compare with the previous release: [v8.55.2...v8.56.0](https://github.com/corejslib/core/compare/v8.55.2...v8.56.0)

### v8.55.2 (2026-11-02)

**Bug fixes:**

- \[PATCH] fix: encode certificate as base64 (● [5f6c999](https://github.com/corejslib/core/commit/5f6c9994a); 👬 zdm)

Compare with the previous release: [v8.55.1...v8.55.2](https://github.com/corejslib/core/compare/v8.55.1...v8.55.2)

### v8.55.1 (2026-11-02)

**Bug fixes:**

- \[PATCH] fix: replace Buffer.fromString with Buffer.from (● [6bce369](https://github.com/corejslib/core/commit/6bce369b2); 👬 zdm)

    Log PostgreSQL disconnect events.

**Code refactoring:**

- \[PATCH] refactor: use string conversion for CSR base64url encoding (● [2459ee0](https://github.com/corejslib/core/commit/2459ee071); 👬 zdm)

**Other changes:**

- chore: remove debug logging from postgres disconnect handler (● [ed79fa6](https://github.com/corejslib/core/commit/ed79fa69b); 👬 zdm)

Compare with the previous release: [v8.55.0...v8.55.1](https://github.com/corejslib/core/compare/v8.55.0...v8.55.1)

### v8.55.0 (2026-11-02)

**New features:**

- \[MINOR] feat: allow encryption without a secret ID (● [e34e800](https://github.com/corejslib/core/commit/e34e8003c); 👬 zdm)

- \[MINOR] feat: support secret KeyObjects for stream encryption (● [98bc536](https://github.com/corejslib/core/commit/98bc53659); 👬 zdm)

**Bug fixes:**

- \[PATCH] fix: encode stream crypto string values as buffers (● [9952bb4](https://github.com/corejslib/core/commit/9952bb410); 👬 zdm)

- \[PATCH] fix: fix Buffer.fromBase64 (● [18e6689](https://github.com/corejslib/core/commit/18e6689b3), [aef32f2](https://github.com/corejslib/core/commit/aef32f209), [94fdb7c](https://github.com/corejslib/core/commit/94fdb7c9f); 👬 zdm)

- \[PATCH] fix: fix toMessagePack under node return Buffer (● [549ad15](https://github.com/corejslib/core/commit/549ad15d7); 👬 zdm)

- \[PATCH] fix: remove hardcoded secret ID from decryption (● [1ea3e97](https://github.com/corejslib/core/commit/1ea3e975f); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: gate read-only test flag on warning setting (● [9133893](https://github.com/corejslib/core/commit/9133893d4); 👬 zdm)

Compare with the previous release: [v8.54.0...v8.55.0](https://github.com/corejslib/core/compare/v8.54.0...v8.55.0)

### v8.54.0 (2026-11-02)

**New features:**

- \[MINOR] feat: rename stream encryptor cipher option to algorithm (● [ff075c9](https://github.com/corejslib/core/commit/ff075c923); 👬 zdm)

- \[MINOR] feat: support cipher metadata lookup for encryption algorithms (● [96491c3](https://github.com/corejslib/core/commit/96491c388); 👬 zdm)

**Bug fixes:**

- \[PATCH] fix: convert numeric values to byte strings (● [10263e4](https://github.com/corejslib/core/commit/10263e4ae); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: update crypto stream imports (● [b9f3c29](https://github.com/corejslib/core/commit/b9f3c29fd); 👬 zdm)

Compare with the previous release: [v8.53.1...v8.54.0](https://github.com/corejslib/core/compare/v8.53.1...v8.54.0)

### v8.53.1 (2026-11-01)

**Bug fixes:**

- \[PATCH] fix: return the parsed CLI instance (● [6b22ece](https://github.com/corejslib/core/commit/6b22ece8c); 👬 zdm)

Compare with the previous release: [v8.53.0...v8.53.1](https://github.com/corejslib/core/compare/v8.53.0...v8.53.1)

### v8.53.0 (2026-11-01)

**New features:**

- \[MINOR] feat: export initEncryption from crypto module (● [92d1ccb](https://github.com/corejslib/core/commit/92d1ccbb5); 👬 zdm)

**Bug fixes:**

- \[PATCH] fix: correct stream crypto initialization and validation (● [d455d28](https://github.com/corejslib/core/commit/d455d28e1); 👬 zdm)

- \[PATCH] fix: enforce Argon2 v19 and parallelism 4 defaults (● [15a91e2](https://github.com/corejslib/core/commit/15a91e2e2); 👬 zdm)

- \[PATCH] fix: fix cli short options parser (● [96a8b22](https://github.com/corejslib/core/commit/96a8b2269), [97545ab](https://github.com/corejslib/core/commit/97545ab67), [6cdaad2](https://github.com/corejslib/core/commit/6cdaad2ff), [86a374b](https://github.com/corejslib/core/commit/86a374bbc), [0c7f833](https://github.com/corejslib/core/commit/0c7f8339d); 👬 zdm)

- \[PATCH] fix: update sql constants (● [1c9bfd6](https://github.com/corejslib/core/commit/1c9bfd633); 👬 zdm)

- \[PATCH] fix: validate password hash options and verification (● [3c4977f](https://github.com/corejslib/core/commit/3c4977f78); 👬 zdm)

    Correct the PBKDF2-SHA512 preset and scrypt parallelism, validate algorithm parameters, and tighten hash verification and update handling.

**Code refactoring:**

- \[PATCH] refactor: move sasl module to crypto (● [c26eb08](https://github.com/corejslib/core/commit/c26eb08a6); 👬 zdm)

- \[PATCH] refactor: refactor encryption (● [1ff97d2](https://github.com/corejslib/core/commit/1ff97d2d4), [4a77302](https://github.com/corejslib/core/commit/4a77302b3), [4f360c7](https://github.com/corejslib/core/commit/4f360c7d8), [30eb84c](https://github.com/corejslib/core/commit/30eb84cf8), [32b06f4](https://github.com/corejslib/core/commit/32b06f498), [251b30a](https://github.com/corejslib/core/commit/251b30a06), [b85e768](https://github.com/corejslib/core/commit/b85e768cf), [6129ade](https://github.com/corejslib/core/commit/6129aded0), [9833a47](https://github.com/corejslib/core/commit/9833a47de), [9bdc428](https://github.com/corejslib/core/commit/9bdc428cd), [2ab89fe](https://github.com/corejslib/core/commit/2ab89fedb), [b96070a](https://github.com/corejslib/core/commit/b96070a48); 👬 zdm)

- \[PATCH] refactor: refactor phc (● [358cddf](https://github.com/corejslib/core/commit/358cddfe2), [df4a7b7](https://github.com/corejslib/core/commit/df4a7b7b7), [7c8da6a](https://github.com/corejslib/core/commit/7c8da6ace), [4756c41](https://github.com/corejslib/core/commit/4756c41e3), [b25bf72](https://github.com/corejslib/core/commit/b25bf724d); 👬 zdm)

- \[PATCH] refactor: rename phc.id to .algorithm (● [9e0e582](https://github.com/corejslib/core/commit/9e0e58223); 👬 zdm)

- \[PATCH] refactor: use library message-pack module (● [34821e1](https://github.com/corejslib/core/commit/34821e139); 👬 zdm)

Compare with the previous release: [v8.52.3...v8.53.0](https://github.com/corejslib/core/compare/v8.52.3...v8.53.0)

### v8.52.3 (2026-10-30)

**Bug fixes:**

- \[PATCH] fix: compare normalized cron task update fields (● [3ec9dc4](https://github.com/corejslib/core/commit/3ec9dc45d); 👬 zdm)

- \[PATCH] fix: fix cioher info (● [6c05496](https://github.com/corejslib/core/commit/6c054963d); 👬 zdm)

- \[PATCH] fix: improve SQL query error diagnostics (● [4ef5272](https://github.com/corejslib/core/commit/4ef5272c0); 👬 zdm)

Compare with the previous release: [v8.52.2...v8.52.3](https://github.com/corejslib/core/compare/v8.52.2...v8.52.3)

### v8.52.2 (2026-10-30)

**Bug fixes:**

- \[PATCH] fix: correct cron scheduling and timeout handling (● [07a6f6c](https://github.com/corejslib/core/commit/07a6f6c92); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: clarify SQL schema cron identifier (● [9f48982](https://github.com/corejslib/core/commit/9f4898201); 👬 zdm)

- \[PATCH] refactor: use native base64 encoding APIs (● [61ad2e1](https://github.com/corejslib/core/commit/61ad2e11a); 👬 zdm)

Compare with the previous release: [v8.52.1...v8.52.2](https://github.com/corejslib/core/compare/v8.52.1...v8.52.2)

### v8.52.1 (2026-10-29)

**Code refactoring:**

- \[PATCH] refactor: use Buffer hex conversion methods (● [4747465](https://github.com/corejslib/core/commit/4747465b6); 👬 zdm)

- \[PATCH] refactor: use iterator helpers for collection conversion (● [fc5b4b0](https://github.com/corejslib/core/commit/fc5b4b01c); 👬 zdm)

- \[PATCH] refactor: use Iterator.concat for iterable merging (● [b234a36](https://github.com/corejslib/core/commit/b234a36c1); 👬 zdm)

- \[PATCH] refactor: use native Uint8Array hex conversions (● [74a6b18](https://github.com/corejslib/core/commit/74a6b1893); 👬 zdm)

**Other changes:**

- build(deps): remove temporal polyfill dependency (● [65cb40f](https://github.com/corejslib/core/commit/65cb40f05); 👬 zdm)

- chore(metadata): raise minimum supported node.js and npm versions (● [0e4356f](https://github.com/corejslib/core/commit/0e4356ff4); 👬 zdm)

- docs: update zip FIXME target to node 28 (● [c3b51ed](https://github.com/corejslib/core/commit/c3b51ed32); 👬 zdm)

Compare with the previous release: [v8.52.0...v8.52.1](https://github.com/corejslib/core/compare/v8.52.0...v8.52.1)

### v8.52.0 (2026-10-28)

**New features:**

- \[MINOR] feat: add sql query inspect (● [032db8c](https://github.com/corejslib/core/commit/032db8c63); 👬 zdm)

- \[MINOR] feat: expose sql.id() method (● [a895dfb](https://github.com/corejslib/core/commit/a895dfb07); 👬 zdm)

**Bug fixes:**

- \[PATCH] fix: fix sql query generator (● [337e6a3](https://github.com/corejslib/core/commit/337e6a3e6); 👬 zdm)

- \[PATCH] fix: preserve whitespace in SQL template queries (● [200110d](https://github.com/corejslib/core/commit/200110d6c); 👬 zdm)

Compare with the previous release: [v8.51.0...v8.52.0](https://github.com/corejslib/core/compare/v8.51.0...v8.52.0)

### v8.51.0 (2026-10-28)

**New features:**

- \[MINOR] feat: add Unix socket path helper (● [f1ea4db](https://github.com/corejslib/core/commit/f1ea4db28); 👬 zdm)

- \[MINOR] feat: support path and abort signal in tryConnect (● [b3440a7](https://github.com/corejslib/core/commit/b3440a702); 👬 zdm)

**Bug fixes:**

- \[PATCH] fix: use provided port when creating PostgreSQL socket path (● [14d1cf1](https://github.com/corejslib/core/commit/14d1cf178); 👬 zdm)

- \[PATCH] fix: use SASL method in initial response (● [4622f89](https://github.com/corejslib/core/commit/4622f8945); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: rename PostgreSQL appName to clientName (● [2f9e776](https://github.com/corejslib/core/commit/2f9e77624); 👬 zdm)

**Other changes:**

- docs: document SASL authentication module (● [d7de5cd](https://github.com/corejslib/core/commit/d7de5cd0c); 👬 zdm)

Compare with the previous release: [v8.50.3...v8.51.0](https://github.com/corejslib/core/compare/v8.50.3...v8.51.0)

### v8.50.3 (2026-10-27)

**Code refactoring:**

- \[PATCH] refactor: initialize large-object handlers lazily (● [463ef00](https://github.com/corejslib/core/commit/463ef0077); 👬 zdm)

- \[PATCH] refactor: organize PostgreSQL connection getters (● [9780bee](https://github.com/corejslib/core/commit/9780bee64); 👬 zdm)

- \[PATCH] refactor: rename connection lock methods to lockShared (● [9318a3d](https://github.com/corejslib/core/commit/9318a3dad); 👬 zdm)

- \[PATCH] refactor: restructure SASL authentication methods (● [b603535](https://github.com/corejslib/core/commit/b60353547); 👬 zdm)

Compare with the previous release: [v8.50.2...v8.50.3](https://github.com/corejslib/core/compare/v8.50.2...v8.50.3)

### v8.50.2 (2026-10-26)

**Code refactoring:**

- \[PATCH] refactor: use shared sleep utility for thread connections (● [bc32e72](https://github.com/corejslib/core/commit/bc32e72c2); 👬 zdm)

Compare with the previous release: [v8.50.1...v8.50.2](https://github.com/corejslib/core/compare/v8.50.1...v8.50.2)

### v8.50.1 (2026-10-26)

**Bug fixes:**

- \[PATCH] fix: enforce transaction lifecycle and callback constraints (● [33aeb66](https://github.com/corejslib/core/commit/33aeb6647); 👬 zdm)

    Track transaction callbacks explicitly, handle nested transactions with savepoints, and destroy connections left in an open transaction.

**Code refactoring:**

- \[PATCH] refactor: reorganize PostgreSQL protocol constants (● [8b4d6ab](https://github.com/corejslib/core/commit/8b4d6ab2f); 👬 zdm)

Compare with the previous release: [v8.50.0...v8.50.1](https://github.com/corejslib/core/compare/v8.50.0...v8.50.1)

### v8.50.0 (2026-10-26)

**New features:**

- \[MINOR] feat: add explicit exclusive connection locking (● [aec889b](https://github.com/corejslib/core/commit/aec889b1d); 👬 zdm)

- \[MINOR] feat: expose connection exclusivity state (● [64f9afa](https://github.com/corejslib/core/commit/64f9afa38); 👬 zdm)

- \[MINOR] feat: support PostgreSQL 3.2 and query cancellation (● [d4e3202](https://github.com/corejslib/core/commit/d4e32028e); 👬 zdm)

**Bug fixes:**

- \[PATCH] fix: avoid returning connections destroyed during creation (● [0f8410a](https://github.com/corejslib/core/commit/0f8410acd); 👬 zdm)

    Retry connection selection when creation-time destruction leaves no registered connection.

- \[PATCH] fix: cap concurrent exclusive connection locks (● [fbb2586](https://github.com/corejslib/core/commit/fbb258650); 👬 zdm)

- \[PATCH] fix: correct cron scheduling and expression parsing (● [f3d33a7](https://github.com/corejslib/core/commit/f3d33a781); 👬 zdm)

- \[PATCH] fix: correct event listener cleanup and watcher notifications (● [d2d4f08](https://github.com/corejslib/core/commit/d2d4f08c4); 👬 zdm)

    Handle symbol event names, distinguish omitted names from falsy names, and isolate errors from forwarded watchers.

- \[PATCH] fix: decrement host request count when destroying connection (● [46c807c](https://github.com/corejslib/core/commit/46c807c98); 👬 zdm)

- \[PATCH] fix: detect uncommitted transactions before ending thread (● [6c85b1e](https://github.com/corejslib/core/commit/6c85b1ec5); 👬 zdm)

    Reorder connection factory parameters to place the manager first.

- \[PATCH] fix: handle absolute and long-running timeout targets (● [6b62881](https://github.com/corejslib/core/commit/6b628811e); 👬 zdm)

- \[PATCH] fix: isolate PostgreSQL cron task connections (● [4a86421](https://github.com/corejslib/core/commit/4a86421d8); 👬 zdm)

- \[PATCH] fix: manage PostgreSQL events connection lifecycle (● [4227e37](https://github.com/corejslib/core/commit/4227e37d9); 👬 zdm)

- \[PATCH] fix: move re-registered listeners to end of dispatch order (● [e83d067](https://github.com/corejslib/core/commit/e83d067e1); 👬 zdm)

- \[PATCH] fix: reject results from unclosed transactions (● [14f219f](https://github.com/corejslib/core/commit/14f219fa0); 👬 zdm)

    Use private symbols for internal PostgreSQL query options to prevent user-controlled flags.

- \[PATCH] fix: require exclusive lock before starting transactions (● [d56c8aa](https://github.com/corejslib/core/commit/d56c8aa24); 👬 zdm)

- \[PATCH] fix: retry failed thread connections (● [ab20cb6](https://github.com/corejslib/core/commit/ab20cb6bf); 👬 zdm)

- \[PATCH] fix: update host counters when destroying connections (● [5dc091e](https://github.com/corejslib/core/commit/5dc091eb7); 👬 zdm)

- \[PATCH] fix: wait for idle connections when acquiring exclusive locks (● [d8ba0b6](https://github.com/corejslib/core/commit/d8ba0b61d); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: cache event list before removing once listeners (● [cdaf4e6](https://github.com/corejslib/core/commit/cdaf4e659); 👬 zdm)

- \[PATCH] refactor: manage external connections through callbacks (● [51585cd](https://github.com/corejslib/core/commit/51585cd1b); 👬 zdm)

- \[PATCH] refactor: refactor connection manager (● [170f18c](https://github.com/corejslib/core/commit/170f18c3d), [ce74497](https://github.com/corejslib/core/commit/ce744976f); 👬 zdm)

- \[PATCH] refactor: remove API connection lock counter (● [ee7d0c6](https://github.com/corejslib/core/commit/ee7d0c69b); 👬 zdm)

- \[PATCH] refactor: remove event connection PID tracking (● [a116d2f](https://github.com/corejslib/core/commit/a116d2f9e); 👬 zdm)

- \[PATCH] refactor: replace thread and request counters with numbers (● [47a2283](https://github.com/corejslib/core/commit/47a2283e4); 👬 zdm)

Compare with the previous release: [v8.49.0...v8.50.0](https://github.com/corejslib/core/compare/v8.49.0...v8.50.0)

### v8.49.0 (2026-10-25)

**New features:**

- \[MINOR] feat: add absolute file path format (● [d227f08](https://github.com/corejslib/core/commit/d227f081b); 👬 zdm)

    Adjust PostgreSQL connection defaults and convert idle timeouts to milliseconds.

- \[MINOR] feat: add PostgreSQL idle timeout and large object read defaults (● [a33fe16](https://github.com/corejslib/core/commit/a33fe161f); 👬 zdm)

**Bug fixes:**

- \[PATCH] fix: fix connection declaration (● [e201100](https://github.com/corejslib/core/commit/e201100a1); 👬 zdm)

- \[PATCH] fix: handle service-discovery host configuration (● [9b08ea7](https://github.com/corejslib/core/commit/9b08ea70a); 👬 zdm)

- \[PATCH] fix: use numeric milliseconds for PostgreSQL idle timeout (● [d918d2c](https://github.com/corejslib/core/commit/d918d2c3d); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: rename database handler class variable (● [fb45926](https://github.com/corejslib/core/commit/fb45926e4); 👬 zdm)

Compare with the previous release: [v8.48.0...v8.49.0](https://github.com/corejslib/core/compare/v8.48.0...v8.49.0)

### v8.48.0 (2026-10-24)

**New features:**

- \[MINOR] feat: add PostgreSQL start and stop methods (● [afd18a3](https://github.com/corejslib/core/commit/afd18a3ca); 👬 zdm)

- \[MINOR] feat: expose listener limits and abort signal (● [1cfbb56](https://github.com/corejslib/core/commit/1cfbb5610); 👬 zdm)

- \[MINOR] feat: wire database start and stop to cron lifecycle (● [145ce6a](https://github.com/corejslib/core/commit/145ce6a34); 👬 zdm)

    Remove debug logging and start the schema cron through `start()` and `stop()`; omit cron startup from initialization.

**Bug fixes:**

- \[PATCH] fix: await transaction completion before disposing stream (● [cba360b](https://github.com/corejslib/core/commit/cba360bfc); 👬 zdm)

- \[PATCH] fix: check listeners and forward payload for remote events (● [86c03aa](https://github.com/corejslib/core/commit/86c03aad4); 👬 zdm)

- \[PATCH] fix: correct SQLite schema migration handling and lock loading (● [19f9fec](https://github.com/corejslib/core/commit/19f9fecb0); 👬 zdm)

- \[PATCH] fix: generate ON and HAVING clauses correctly (● [90d2f68](https://github.com/corejslib/core/commit/90d2f68e7); 👬 zdm)

    Handle null values safely and use prototype-free lookup objects.

- \[PATCH] fix: handle bigint and escaped values in SQL types (● [12bd7a2](https://github.com/corejslib/core/commit/12bd7a2b1); 👬 zdm)

- \[PATCH] fix: handle waitConnect result as a boolean (● [61a27ea](https://github.com/corejslib/core/commit/61a27ea3e); 👬 zdm)

- \[PATCH] fix: make schema migrations transaction-safe (● [3ad4fc0](https://github.com/corejslib/core/commit/3ad4fc026); 👬 zdm)

- \[PATCH] fix: pass limit values through unchanged (● [990690a](https://github.com/corejslib/core/commit/990690adb); 👬 zdm)

- \[PATCH] fix: reject empty SQL IN value lists (● [8a9cd25](https://github.com/corejslib/core/commit/8a9cd25ee); 👬 zdm)

- \[PATCH] fix: validate schema versions and propagate lock query errors (● [22643bb](https://github.com/corejslib/core/commit/22643bbdf); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: organize cron lifecycle methods (● [5e7be8b](https://github.com/corejslib/core/commit/5e7be8bdc); 👬 zdm)

**Other changes:**

- style: remove redundant blank line in large object write loop (● [8040e4c](https://github.com/corejslib/core/commit/8040e4c40); 👬 zdm)

Compare with the previous release: [v8.47.1...v8.48.0](https://github.com/corejslib/core/compare/v8.47.1...v8.48.0)

### v8.47.1 (2026-10-24)

**Bug fixes:**

- \[PATCH] fix: fix connection declaration (● [28603de](https://github.com/corejslib/core/commit/28603de76); 👬 zdm)

Compare with the previous release: [v8.47.0...v8.47.1](https://github.com/corejslib/core/compare/v8.47.0...v8.47.1)

### v8.47.0 (2026-10-24)

**New features:**

- \[MINOR] feat: add JSON container support to browser API (● [29db875](https://github.com/corejslib/core/commit/29db87533); 👬 zdm)

- \[MINOR] feat: refactor connections (● [df8af83](https://github.com/corejslib/core/commit/df8af83b8); 👬 zdm)

Compare with the previous release: [v8.46.0...v8.47.0](https://github.com/corejslib/core/compare/v8.46.0...v8.47.0)

### v8.46.0 (2026-10-23)

**New features:**

- \[MINOR] feat: add JSON and custom inspect output for git commits and footers (● [a82f316](https://github.com/corejslib/core/commit/a82f31654); 👬 zdm)

- \[MINOR] feat: add reserved connections setting (● [378839c](https://github.com/corejslib/core/commit/378839c82); 👬 zdm)

- \[MINOR] feat: add thread-level lifecycle controls (● [6af7a16](https://github.com/corejslib/core/commit/6af7a16da); 👬 zdm)

**Bug fixes:**

- \[PATCH] fix: destroy connections through lifecycle manager (● [bbeabe8](https://github.com/corejslib/core/commit/bbeabe897); 👬 zdm)

- \[PATCH] fix: fix cli help layout (● [8a01aec](https://github.com/corejslib/core/commit/8a01aec35); 👬 zdm)

- \[PATCH] fix: force-destroy lifecycle manager on connection removal (● [cc6a4b9](https://github.com/corejslib/core/commit/cc6a4b989); 👬 zdm)

- \[PATCH] fix: handle websocket close during connection setup (● [a15fc45](https://github.com/corejslib/core/commit/a15fc4561); 👬 zdm)

- \[PATCH] fix: initialize subscription state before broadcasting connection (● [e08a65a](https://github.com/corejslib/core/commit/e08a65abf); 👬 zdm)

- \[PATCH] fix: parse commit footers by complete blocks (● [9cb7ee5](https://github.com/corejslib/core/commit/9cb7ee55f); 👬 zdm)

- \[PATCH] fix: preserve lifecycle manager idle timeout when locking connections (● [861ab09](https://github.com/corejslib/core/commit/861ab09a0); 👬 zdm)

- \[PATCH] fix: preserve reserved connections during acquisition (● [c78b6fc](https://github.com/corejslib/core/commit/c78b6fc1a); 👬 zdm)

- \[PATCH] fix: send queued requests after websocket connects (● [870dd9a](https://github.com/corejslib/core/commit/870dd9a3c); 👬 zdm)

- \[PATCH] fix: serialize commit footers in debug output (● [596ddc5](https://github.com/corejslib/core/commit/596ddc582); 👬 zdm)

- \[PATCH] fix: serialize git footers with toJSON (● [5bee334](https://github.com/corejslib/core/commit/5bee334a4); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: rename active request counter to active thread counter (● [f4062e0](https://github.com/corejslib/core/commit/f4062e0a5); 👬 zdm)

- \[PATCH] refactor: rename local event map to lifecycle events (● [fa30164](https://github.com/corejslib/core/commit/fa301648c); 👬 zdm)

**Other changes:**

- build(deps): upgrade pkijs to v4.0.0 (● [6f2443f](https://github.com/corejslib/core/commit/6f2443f84); 👬 zdm)

- docs: correct eslint suppression directives (● [1ce9005](https://github.com/corejslib/core/commit/1ce9005bc); 👬 zdm)

Compare with the previous release: [v8.45.0...v8.46.0](https://github.com/corejslib/core/compare/v8.45.0...v8.46.0)

### v8.45.0 (2026-10-21)

**New features:**

- \[MINOR] feat: enhance event listener and forwarding behavior (● [c296b39](https://github.com/corejslib/core/commit/c296b3941); 👬 zdm)

- \[MINOR] feat: expose whether the connection manager has hosts (● [aec4510](https://github.com/corejslib/core/commit/aec451093); 👬 zdm)

- \[MINOR] feat: support callback forwarding and improve event dispatch (● [26ecd93](https://github.com/corejslib/core/commit/26ecd93d4); 👬 zdm)

    Add synchronous callback chaining through forwarded emitters, once-listener cleanup, and safer listener management.

**Bug fixes:**

- \[PATCH] fix: allow unlimited event listeners when maxListeners is zero (● [a86b24e](https://github.com/corejslib/core/commit/a86b24e23); 👬 zdm)

- \[PATCH] fix: contain event callback failures (● [9c036fc](https://github.com/corejslib/core/commit/9c036fcf5); 👬 zdm)

    Catch watcher errors so they do not interrupt notification, and invoke event listeners through a local reference.

- \[PATCH] fix: skip undefined event forwarder results (● [bbd6e52](https://github.com/corejslib/core/commit/bbd6e52ce); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: avoid unnecessary async waits during event dispatch (● [f6532f8](https://github.com/corejslib/core/commit/f6532f81b); 👬 zdm)

    Compact listener entries in place and snapshot forwarding targets during runs.

- \[PATCH] refactor: iterate event listeners without copying collections (● [44f5dd1](https://github.com/corejslib/core/commit/44f5dd189); 👬 zdm)

- \[PATCH] refactor: optimize event listener dispatch and compaction (● [6c3720b](https://github.com/corejslib/core/commit/6c3720bc7); 👬 zdm)

- \[PATCH] refactor: revise event listener handling (● [f56fb89](https://github.com/corejslib/core/commit/f56fb8971); 👬 zdm)

**Other changes:**

- style: prevent useless-spread autofix in event iteration (● [638d303](https://github.com/corejslib/core/commit/638d303db); 👬 zdm)

- style: remove redundant comments (● [ec09fe4](https://github.com/corejslib/core/commit/ec09fe4d4); 👬 zdm)

Compare with the previous release: [v8.44.0...v8.45.0](https://github.com/corejslib/core/compare/v8.44.0...v8.45.0)

### v8.44.0 (2026-10-20)

**New features:**

- \[MINOR] feat: add customizable idle timeout callback (● [e710a74](https://github.com/corejslib/core/commit/e710a7409); 👬 zdm)

- \[MINOR] feat: add runtime idle timeout configuration (● [95374a0](https://github.com/corejslib/core/commit/95374a022); 👬 zdm)

    Add a setter that updates the idle timeout and restarts the timer when started.

- \[MINOR] feat: expose connection idle timeout (● [9d6c64c](https://github.com/corejslib/core/commit/9d6c64c22); 👬 zdm)

- \[MINOR] feat: expose idle timeout configuration on API connections (● [ed27f04](https://github.com/corejslib/core/commit/ed27f04e2); 👬 zdm)

**Bug fixes:**

- \[PATCH] fix: allow shared persistent event connections (● [8a786ab](https://github.com/corejslib/core/commit/8a786abf4); 👬 zdm)

- \[PATCH] fix: prevent idle timeouts from stopping locked connections (● [0a695d9](https://github.com/corejslib/core/commit/0a695d916); 👬 zdm)

- \[PATCH] fix: stop API connections when idle (● [034d4bb](https://github.com/corejslib/core/commit/034d4bb97); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: access websocket factory through API client (● [48d9151](https://github.com/corejslib/core/commit/48d9151d0); 👬 zdm)

Compare with the previous release: [v8.43.1...v8.44.0](https://github.com/corejslib/core/compare/v8.43.1...v8.44.0)

### v8.43.1 (2026-10-20)

**Other changes:**

- style: clarify resource operation logs (● [ddd64e2](https://github.com/corejslib/core/commit/ddd64e262); 👬 zdm)

Compare with the previous release: [v8.43.0...v8.43.1](https://github.com/corejslib/core/compare/v8.43.0...v8.43.1)

### v8.43.0 (2026-10-19)

**New features:**

- \[MINOR] feat: add a delay after disconnect event (● [3eaa300](https://github.com/corejslib/core/commit/3eaa30069); 👬 zdm)

Compare with the previous release: [v8.42.2...v8.43.0](https://github.com/corejslib/core/compare/v8.42.2...v8.43.0)

### v8.42.2 (2026-10-19)

**Bug fixes:**

- \[PATCH] fix: await service discovery results (● [a9ebe64](https://github.com/corejslib/core/commit/a9ebe643a); 👬 zdm)

Compare with the previous release: [v8.42.1...v8.42.2](https://github.com/corejslib/core/compare/v8.42.1...v8.42.2)

### v8.42.1 (2026-10-19)

**Bug fixes:**

- \[PATCH] fix: guard attachment check against null values (● [5c4fb15](https://github.com/corejslib/core/commit/5c4fb1535); 👬 zdm)

- \[PATCH] fix: return true when already connected in waitConnect (● [34392f7](https://github.com/corejslib/core/commit/34392f7bb); 👬 zdm)

Compare with the previous release: [v8.42.0...v8.42.1](https://github.com/corejslib/core/compare/v8.42.0...v8.42.1)

### v8.42.0 (2026-10-19)

**New features:**

- \[MINOR] feat: add service discovery options to AI APIs and remove Nginx API (● [f6fc2f3](https://github.com/corejslib/core/commit/f6fc2f38f); 👬 zdm)

**Bug fixes:**

- \[PATCH] fix: prepare JSON-RPC request payloads with JsonContainer (● [851d7a8](https://github.com/corejslib/core/commit/851d7a82b); 👬 zdm)

Compare with the previous release: [v8.41.0...v8.42.0](https://github.com/corejslib/core/compare/v8.41.0...v8.42.0)

### v8.41.0 (2026-10-19)

**New features:**

- \[MINOR] feat: expose API client connection status (● [0fa1f15](https://github.com/corejslib/core/commit/0fa1f159b); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: rename service discovery client to service discovery (● [ca13624](https://github.com/corejslib/core/commit/ca13624e8); 👬 zdm)

Compare with the previous release: [v8.40.0...v8.41.0](https://github.com/corejslib/core/compare/v8.40.0...v8.41.0)

### v8.40.0 (2026-10-19)

**New features:**

- \[MINOR] feat: add custom inspect output for uploads (● [ee0140f](https://github.com/corejslib/core/commit/ee0140fe1); 👬 zdm)

- \[MINOR] feat: expose connection lifecycle state (● [7877b4f](https://github.com/corejslib/core/commit/7877b4fb6); 👬 zdm)

- \[MINOR] feat: expose uploaded bytes and status text (● [2d32ad7](https://github.com/corejslib/core/commit/2d32ad745); 👬 zdm)

- \[MINOR] feat: support disabling API versioning (● [c90c18d](https://github.com/corejslib/core/commit/c90c18d13); 👬 zdm)

    Accept `false` as an API client version and leave method paths unversioned.

- \[MINOR] feat: use JSON-RPC headers for multipart requests and responses (● [526fec8](https://github.com/corejslib/core/commit/526fec8c1); 👬 zdm)

**Bug fixes:**

- \[PATCH] fix: accept responses with any content type (● [ed796c6](https://github.com/corejslib/core/commit/ed796c679); 👬 zdm)

- \[PATCH] fix: add .po headers (● [faaf6d5](https://github.com/corejslib/core/commit/faaf6d5ad); 👬 zdm)

- \[PATCH] fix: clean up connection lifecycle and refresh request authorization (● [257d139](https://github.com/corejslib/core/commit/257d1398f); 👬 zdm)

- \[PATCH] fix: correct browser API client connection and cache handling (● [63bf127](https://github.com/corejslib/core/commit/63bf127b2); 👬 zdm)

- \[PATCH] fix: correct upload size tracking and progress reporting (● [bdc83a9](https://github.com/corejslib/core/commit/bdc83a95d); 👬 zdm)

- \[PATCH] fix: emit correctly named stop event (● [ccffa16](https://github.com/corejslib/core/commit/ccffa166d); 👬 zdm)

- \[PATCH] fix: fix api attacment field name (● [0b4daeb](https://github.com/corejslib/core/commit/0b4daeb8b); 👬 zdm)

- \[PATCH] fix: fix api download (● [d8caf6a](https://github.com/corejslib/core/commit/d8caf6a84); 👬 zdm)

- \[PATCH] fix: fix api token header (● [b4b5ab8](https://github.com/corejslib/core/commit/b4b5ab810); 👬 zdm)

- \[PATCH] fix: handle synchronous upload completion and abort races (● [aabe25b](https://github.com/corejslib/core/commit/aabe25bb8); 👬 zdm)

- \[PATCH] fix: handle upload abort signals consistently (● [95a94d0](https://github.com/corejslib/core/commit/95a94d08f); 👬 zdm)

- \[PATCH] fix: honor fetchOptions in object-form API calls (● [fe069af](https://github.com/corejslib/core/commit/fe069aff6); 👬 zdm)

- \[PATCH] fix: parse JSON responses without the JSON-RPC marker (● [ea0540b](https://github.com/corejslib/core/commit/ea0540b56); 👬 zdm)

- \[PATCH] fix: pass whisper header timeout through fetch options (● [ab7af2d](https://github.com/corejslib/core/commit/ab7af2d11); 👬 zdm)

- \[PATCH] fix: preserve request headers in uploads (● [7fd561d](https://github.com/corejslib/core/commit/7fd561d1a); 👬 zdm)

- \[PATCH] fix: prevent uploads on destroyed connections (● [cba2c4e](https://github.com/corejslib/core/commit/cba2c4e89); 👬 zdm)

- \[PATCH] fix: request JSON responses from API (● [ea55646](https://github.com/corejslib/core/commit/ea55646e2); 👬 zdm)

- \[PATCH] fix: serialize normalized PO header names (● [80b32fe](https://github.com/corejslib/core/commit/80b32fe43); 👬 zdm)

- \[PATCH] fix: stop sending the JSON-RPC method header (● [aa2b072](https://github.com/corejslib/core/commit/aa2b0721c); 👬 zdm)

- \[PATCH] fix: use WebSocket close status for connection results (● [74c7b88](https://github.com/corejslib/core/commit/74c7b883e); 👬 zdm)

- \[PATCH] fix: validate service discovery paths and omit empty ports (● [d77d398](https://github.com/corejslib/core/commit/d77d398d5); 👬 zdm)

- \[PATCH] fix: wake start waiters when service restarts (● [185b014](https://github.com/corejslib/core/commit/185b0145b); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: cache JSON-RPC response header (● [4ba4f90](https://github.com/corejslib/core/commit/4ba4f9009); 👬 zdm)

**Other changes:**

- style: reorder upload progress setter (● [28646ed](https://github.com/corejslib/core/commit/28646ed05); 👬 zdm)

Compare with the previous release: [v8.39.6...v8.40.0](https://github.com/corejslib/core/compare/v8.39.6...v8.40.0)

### v8.39.6 (2026-10-18)

**Bug fixes:**

- \[PATCH] fix: skip version prefix for falsy API versions (● [268a06b](https://github.com/corejslib/core/commit/268a06b31); 👬 zdm)

Compare with the previous release: [v8.39.5...v8.39.6](https://github.com/corejslib/core/compare/v8.39.5...v8.39.6)

### v8.39.5 (2026-10-18)

**Bug fixes:**

- \[PATCH] fix: fix api method path (● [6d930b4](https://github.com/corejslib/core/commit/6d930b4e2); 👬 zdm)

Compare with the previous release: [v8.39.4...v8.39.5](https://github.com/corejslib/core/compare/v8.39.4...v8.39.5)

### v8.39.4 (2026-10-18)

**Code refactoring:**

- \[PATCH] refactor: split browser API modules (● [aade193](https://github.com/corejslib/core/commit/aade193d0); 👬 zdm)

Compare with the previous release: [v8.39.3...v8.39.4](https://github.com/corejslib/core/compare/v8.39.3...v8.39.4)

### v8.39.3 (2026-10-16)

**Code refactoring:**

- \[PATCH] refactor: rename waitStarted to waitStart (● [7f44efc](https://github.com/corejslib/core/commit/7f44efc74); 👬 zdm)

**Other changes:**

- docs: remove obsolete connection wait comment (● [2c0fe16](https://github.com/corejslib/core/commit/2c0fe16ff); 👬 zdm)

Compare with the previous release: [v8.39.2...v8.39.3](https://github.com/corejslib/core/compare/v8.39.2...v8.39.3)

### v8.39.2 (2026-10-16)

**Bug fixes:**

- \[PATCH] fix: pass wait signals through options objects (● [de1e097](https://github.com/corejslib/core/commit/de1e0979c); 👬 zdm)

- \[PATCH] fix: prevent optional libraries from linking dynamically (● [2fb607b](https://github.com/corejslib/core/commit/2fb607baa); 👬 zdm)

    Verify static archives for optional apt libraries and their pkg-config dependencies before enabling them; exclude libmvec from runtime dependency checks.

**Other changes:**

- build(deps): statically link libsamplerate for rubberband (● [f2742fd](https://github.com/corejslib/core/commit/f2742fde2); 👬 zdm)

Compare with the previous release: [v8.39.1...v8.39.2](https://github.com/corejslib/core/compare/v8.39.1...v8.39.2)

### v8.39.1 (2026-10-16)

**Bug fixes:**

- \[PATCH] fix: correct LifecycleManager spelling (● [7a9e048](https://github.com/corejslib/core/commit/7a9e04878); 👬 zdm)

Compare with the previous release: [v8.39.0...v8.39.1](https://github.com/corejslib/core/compare/v8.39.0...v8.39.1)

### v8.39.0 (2026-10-16)

**New features:**

- \[MINOR] feat: add GPU support to Linux FFmpeg builds (● [a5c964c](https://github.com/corejslib/core/commit/a5c964ce8); 👬 zdm)

- \[MINOR] feat: add list entry reordering and detach cleanup (● [be45d40](https://github.com/corejslib/core/commit/be45d4061); 👬 zdm)

    Add methods to move entries to either end of a list, and clear entry references when they are removed.

- \[MINOR] feat: add optional GPU codec support to Windows FFmpeg builds (● [b84012c](https://github.com/corejslib/core/commit/b84012c2a); 👬 zdm)

- \[MINOR] feat: add sorting to List (● [2b69b6d](https://github.com/corejslib/core/commit/2b69b6d26); 👬 zdm)

    Add a sort method with a configurable comparator and place undefined values last.

- \[MINOR] feat: add thread lifecycle manager (● [1d2f166](https://github.com/corejslib/core/commit/1d2f16603); 👬 zdm)

- \[MINOR] feat: stop activity controller after idle timeout (● [7854c88](https://github.com/corejslib/core/commit/7854c88b4); 👬 zdm)

    Add configurable idle timeout and emit activity-count updates when activity begins or ends.

**Bug fixes:**

- \[PATCH] fix: handle typed arrays and partial stream delimiters (● [f288548](https://github.com/corejslib/core/commit/f288548b2); 👬 zdm)

    Normalize non-Buffer views and copy the unprocessed tail to avoid retaining or aliasing caller memory. Keep the line-boundary state accurate when a partial delimiter is pending.

- \[PATCH] fix: keep indexed list keys and values in list order (● [a09870a](https://github.com/corejslib/core/commit/a09870a45); 👬 zdm)

- \[PATCH] fix: make clear chainable and sort large lists safely (● [6b76276](https://github.com/corejslib/core/commit/6b762765c); 👬 zdm)

    Return the list from `clear()` and avoid spreading undefined entries into `push()`.

- \[PATCH] fix: recognize completed EOL tokens with buffered data (● [57b9e2e](https://github.com/corejslib/core/commit/57b9e2e59); 👬 zdm)

- \[PATCH] fix: stop returning the underlying list result from deque clear (● [a39b262](https://github.com/corejslib/core/commit/a39b2622a); 👬 zdm)

- \[PATCH] fix: use service URIs in discovery client (● [5122c65](https://github.com/corejslib/core/commit/5122c65a3); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: move existing entries through push and unshift (● [f6800c4](https://github.com/corejslib/core/commit/f6800c467); 👬 zdm)

- \[PATCH] refactor: remove list sorting and clarify entry moves (● [1c7cfe5](https://github.com/corejslib/core/commit/1c7cfe56d); 👬 zdm)

- \[PATCH] refactor: remove reverse iteration from collections (● [bc2ccb1](https://github.com/corejslib/core/commit/bc2ccb132); 👬 zdm)

- \[PATCH] refactor: replace activity controller with lifecycle manager (● [515d84b](https://github.com/corejslib/core/commit/515d84b21); 👬 zdm)

**Other changes:**

- build: avoid libbluray symbol collisions in static builds (● [cb9d3d8](https://github.com/corejslib/core/commit/cb9d3d801); 👬 zdm)

Compare with the previous release: [v8.38.0...v8.39.0](https://github.com/corejslib/core/compare/v8.38.0...v8.39.0)

### v8.38.0 (2026-10-14)

**New features:**

- \[MINOR] feat: add lifecycle callback setters (● [caffd7c](https://github.com/corejslib/core/commit/caffd7c5a); 👬 zdm)

- \[MINOR] feat: add lifecycle states and activity events (● [29898b0](https://github.com/corejslib/core/commit/29898b0ef); 👬 zdm)

    Expose controller state and idle status, and emit lifecycle and idle events.

- \[MINOR] feat: emit GeoIP country resource updates (● [821fc2b](https://github.com/corejslib/core/commit/821fc2bf0); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: align GeoIP imports and initialization (● [151b745](https://github.com/corejslib/core/commit/151b745e7); 👬 zdm)

- \[PATCH] refactor: store GeoIP database path on instance (● [f4bc808](https://github.com/corejslib/core/commit/f4bc808f7); 👬 zdm)

Compare with the previous release: [v8.37.0...v8.38.0](https://github.com/corejslib/core/compare/v8.37.0...v8.38.0)

### v8.37.0 (2026-10-13)

**New features:**

- \[MINOR] feat: allow configuring MessagePack binary decoding (● [d59e2bc](https://github.com/corejslib/core/commit/d59e2bc2f); 👬 zdm)

**Bug fixes:**

- \[PATCH] fix: correct UUID version bits and v7 counter initialization (● [67c9fb1](https://github.com/corejslib/core/commit/67c9fb1a3); 👬 zdm)

- \[PATCH] fix: fix random values get buffer (● [6a31c01](https://github.com/corejslib/core/commit/6a31c01f0); 👬 zdm)

- \[PATCH] fix: sort cli command aliases (● [34d3c30](https://github.com/corejslib/core/commit/34d3c301e); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: compose the encoder internally (● [8b1e29a](https://github.com/corejslib/core/commit/8b1e29a1a); 👬 zdm)

    Delegate `toMessagePack` to a lazily initialized `Encoder` instead of extending it.

- \[PATCH] refactor: rename buffer length configuration to generic length (● [d9e0482](https://github.com/corejslib/core/commit/d9e048239); 👬 zdm)

- \[PATCH] refactor: rename message buffer size options to byte lengths (● [5a09263](https://github.com/corejslib/core/commit/5a09263aa); 👬 zdm)

- \[PATCH] refactor: rename random byte offset field (● [c638645](https://github.com/corejslib/core/commit/c638645a8); 👬 zdm)

- \[PATCH] refactor: rename random values byte length to length (● [e46ebc0](https://github.com/corejslib/core/commit/e46ebc073); 👬 zdm)

- \[PATCH] refactor: use Uint8Array as the random buffer backing store (● [037435b](https://github.com/corejslib/core/commit/037435b53); 👬 zdm)

Compare with the previous release: [v8.36.0...v8.37.0](https://github.com/corejslib/core/compare/v8.36.0...v8.37.0)

### v8.36.0 (2026-10-12)

**New features:**

- \[MINOR] feat: support environment-specific MessagePack binary decoding (● [70988cd](https://github.com/corejslib/core/commit/70988cd14); 👬 zdm)

Compare with the previous release: [v8.35.2...v8.36.0](https://github.com/corejslib/core/compare/v8.35.2...v8.36.0)

### v8.35.2 (2026-10-12)

**Bug fixes:**

- \[PATCH] fix: decode Uint8Array extensions correctly (● [a7d885f](https://github.com/corejslib/core/commit/a7d885f29); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: unify Buffer and Uint8Array MessagePack extensions (● [6264830](https://github.com/corejslib/core/commit/62648306b); 👬 zdm)

Compare with the previous release: [v8.35.1...v8.35.2](https://github.com/corejslib/core/compare/v8.35.1...v8.35.2)

### v8.35.1 (2026-10-12)

**Other changes:**

- docs: note cyclic dependency alternatives in external resource imports (● [d7cca66](https://github.com/corejslib/core/commit/d7cca6601); 👬 zdm)

Compare with the previous release: [v8.35.0...v8.35.1](https://github.com/corejslib/core/compare/v8.35.0...v8.35.1)

### v8.35.0 (2026-10-12)

**New features:**

- \[MINOR] feat: bundle uWebSockets as an external resource (● [d361531](https://github.com/corejslib/core/commit/d36153154); 👬 zdm)

    Add a build workflow for uWebSockets binaries, load the packaged binary at runtime, and remove the npm dependency.

- \[MINOR] feat: implement ANSI utilities (● [541b8fc](https://github.com/corejslib/core/commit/541b8fc3d); 👬 zdm)

Compare with the previous release: [v8.34.0...v8.35.0](https://github.com/corejslib/core/compare/v8.34.0...v8.35.0)

### v8.34.0 (2026-10-12)

**New features:**

- \[MINOR] feat: support attach: attachment references (● [6513f55](https://github.com/corejslib/core/commit/6513f55c0); 👬 zdm)

**Bug fixes:**

- \[PATCH] fix: change attachment IDs to shorter attach prefix (● [b8e1251](https://github.com/corejslib/core/commit/b8e1251ed); 👬 zdm)

    This updates generated upload attachment identifiers from "attachment:" to "attach:" in both browser and standard API clients.

**Other changes:**

- docs: clarify attachment examples in zapi usage (● [b8071e6](https://github.com/corejslib/core/commit/b8071e6e1); 👬 zdm)

Compare with the previous release: [v8.33.0...v8.34.0](https://github.com/corejslib/core/compare/v8.33.0...v8.34.0)

### v8.33.0 (2026-10-11)

**New features:**

- \[MINOR] feat: add JSON-RPC request IDs for HTTP calls (● [f09f099](https://github.com/corejslib/core/commit/f09f09955); 👬 zdm)

- \[MINOR] feat: add zapi attachments (● [655217e](https://github.com/corejslib/core/commit/655217ee1); 👬 zdm)

- \[MINOR] feat: parse API call arguments as JSON5 (● [b8313cc](https://github.com/corejslib/core/commit/b8313ccd4); 👬 zdm)

- \[MINOR] feat: support file arguments in API calls (● [e9b03f3](https://github.com/corejslib/core/commit/e9b03f3ea); 👬 zdm)

- \[MINOR] feat: support file messages in API calls (● [8576c11](https://github.com/corejslib/core/commit/8576c11db); 👬 zdm)

- \[MINOR] feat: wrap upload payloads in JSON-RPC requests (● [fe09797](https://github.com/corejslib/core/commit/fe0979770); 👬 zdm)

    Include request IDs and params in upload data, and correct request ID creation across API clients.

**Bug fixes:**

- \[PATCH] fix: correct websocket utility import path (● [d8af952](https://github.com/corejslib/core/commit/d8af95263); 👬 zdm)

- \[PATCH] fix: parse CLI call arguments as JSON array (● [fa343fb](https://github.com/corejslib/core/commit/fa343fbe3); 👬 zdm)

    Updated the zapi call command to accept a single JSON arguments value, normalize it to an array when needed, and pass it directly to the API client instead of parsing each item separately. Also refreshed the command description and argument schema to match the new interface.

- \[PATCH] fix: support writing with explicit offsets in MessageBuffer (● [b11ef8e](https://github.com/corejslib/core/commit/b11ef8e46); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: add api utils (● [bd8e0f1](https://github.com/corejslib/core/commit/bd8e0f193); 👬 zdm)

- \[PATCH] refactor: mark API client helpers as protected (● [3e3d2d3](https://github.com/corejslib/core/commit/3e3d2d306); 👬 zdm)

Compare with the previous release: [v8.32.0...v8.33.0](https://github.com/corejslib/core/compare/v8.32.0...v8.33.0)

### v8.32.0 (2026-10-10)

**New features:**

- \[MINOR] feat: add ArrayBuffer-backed binary decoding (● [0b41c19](https://github.com/corejslib/core/commit/0b41c19ca); 👬 zdm)

    This adds safe copying helpers for ArrayBuffer and Uint8Array reads in MessageBuffer, exposes readArrayBuffer(), and updates binary decoding to use ArrayBuffer-backed values.

- \[MINOR] feat: add offset-based MessageBuffer reads (● [751eabe](https://github.com/corejslib/core/commit/751eabe3e); 👬 zdm)

- \[MINOR] feat: export MessagePack class from message-pack module (● [f95275e](https://github.com/corejslib/core/commit/f95275e16); 👬 zdm)

**Bug fixes:**

- \[PATCH] fix: allow MessageBuffer subclasses to grow buffers safely (● [859905c](https://github.com/corejslib/core/commit/859905c9c); 👬 zdm)

- \[PATCH] fix: avoid ArrayBuffer wrapping in MessagePack decoding (● [02be779](https://github.com/corejslib/core/commit/02be77951); 👬 zdm)

- \[PATCH] fix: correct message pack extension handling (● [9ae8961](https://github.com/corejslib/core/commit/9ae8961f6); 👬 zdm)

    Update the browser message pack extension logic to encode and decode Temporal.Instant values directly, and simplify Buffer extension handling to use raw bytes instead of the view helper exports.

- \[PATCH] fix: correct Uint8Array buffer slicing for message reads (● [073dfc9](https://github.com/corejslib/core/commit/073dfc9e2); 👬 zdm)

    The change fixes a bug in `MessageBuffer` by removing the custom `copyBytes` helper and using `Uint8Array.prototype.slice.call(...).buffer` directly when reading bytes. This preserves the intended behavior of returning a copied ArrayBuffer instead of a view while aligning with the explicit Buffer/Uint8Array semantics noted in the code.

- \[PATCH] fix: decode MessagePack binary buffers from ArrayBuffer (● [99be24f](https://github.com/corejslib/core/commit/99be24fd9); 👬 zdm)

- \[PATCH] fix: encode undefined as an empty extension payload (● [5f03135](https://github.com/corejslib/core/commit/5f03135b4); 👬 zdm)

- \[PATCH] fix: fix bigint extension encoding and decoding buffers (● [3014917](https://github.com/corejslib/core/commit/3014917d7); 👬 zdm)

    The message pack bigint extension was using string conversion directly instead of writing/reading binary buffer data. This change adds binary-aware encoding/decoding, marks the extension as binary, and defines its size so bigint values serialize correctly in the browser message pack implementation.

- \[PATCH] fix: fix recirsive messagepack encoder (● [fa76234](https://github.com/corejslib/core/commit/fa76234d8); 👬 zdm)

- \[PATCH] fix: handle invalid MsgPack BigInt decoding (● [5c697bf](https://github.com/corejslib/core/commit/5c697bf8d); 👬 zdm)

- \[PATCH] fix: handle Temporal values as binary in message pack (● [65ad52d](https://github.com/corejslib/core/commit/65ad52d75); 👬 zdm)

    Encode Temporal objects using their string representation, size the encoded payload from the string length, and decode them from binary buffers to preserve the original Temporal values.

- \[PATCH] fix: handle undefined extension payloads (● [2c3b076](https://github.com/corejslib/core/commit/2c3b07677); 👬 zdm)

    Encode undefined MessagePack extension payloads as empty bytes instead of rejecting them, and update extension validation to allow undefined values.

- \[PATCH] fix: preserve copy semantics in message buffer reset (● [d1e92aa](https://github.com/corejslib/core/commit/d1e92aa08); 👬 zdm)

    - ensure the browser buffer reset returns an actual copied Uint8Array instead of a view
    - optimize Node buffer reset for larger typed arrays while keeping small values on-heap
    - re-export MessagePack from the main message buffer module

- \[PATCH] fix: preserve leading BOM in MessageBuffer (● [2ed0af8](https://github.com/corejslib/core/commit/2ed0af870); 👬 zdm)

    Use TextDecoder with ignoreBOM to keep a leading U+FEFF instead of stripping it in the browser implementation, and add a fast path for longer UTF-8 strings in the Node MessageBuffer while preserving the same BOM behavior and invalid UTF-8 replacement semantics.

- \[PATCH] fix: remove unused reset parameter (● [f92bfdc](https://github.com/corejslib/core/commit/f92bfdc27); 👬 zdm)

    This change removes the unused `copy` argument from `MessageBuffer.reset()` without altering behavior.

- \[PATCH] fix: reuse message buffers after clear (● [d6b2653](https://github.com/corejslib/core/commit/d6b265305); 👬 zdm)

    The message buffer now keeps a configurable max buffer size and reuses oversized buffers instead of forcing reallocation after clear(). The encoder also initializes its buffer with a bounded max size to improve reuse across messages.

- \[PATCH] fix: support binary extension encoding without explicit size (● [583a60f](https://github.com/corejslib/core/commit/583a60faf); 👬 zdm)

- \[PATCH] fix: validate offset handling and bigint reads (● [def63b7](https://github.com/corejslib/core/commit/def63b798); 👬 zdm)

    This change adds offset bounds checks, preserves explicit read offsets without advancing buffer state, and fixes bigint/string/byte-array reads to honor custom positions while keeping default offset behavior consistent.

**Code refactoring:**

- \[PATCH] refactor: align Uint8Array handling in message buffer (● [12c7840](https://github.com/corejslib/core/commit/12c7840f9); 👬 zdm)

    - rename the local buffer variable in MessageBuffer to match the Uint8Array API
    - pass the truncated result directly when encoding binary extensions

- \[PATCH] refactor: improve MessageBuffer internals and default buffer size (● [4a953c1](https://github.com/corejslib/core/commit/4a953c163); 👬 zdm)

- \[PATCH] refactor: rename message buffer byte accessors (● [118c065](https://github.com/corejslib/core/commit/118c0652a); 👬 zdm)

- \[PATCH] refactor: rename message buffer variables (● [3364ef3](https://github.com/corejslib/core/commit/3364ef3c0); 👬 zdm)

- \[PATCH] refactor: simplify MessageBuffer byte handling (● [2842586](https://github.com/corejslib/core/commit/284258665); 👬 zdm)

- \[PATCH] refactor: standardize MessageBuffer byte access naming (● [e9854ba](https://github.com/corejslib/core/commit/e9854ba91); 👬 zdm)

Compare with the previous release: [v8.31.3...v8.32.0](https://github.com/corejslib/core/compare/v8.31.3...v8.32.0)

### v8.31.3 (2026-10-10)

**Bug fixes:**

- \[PATCH] fix: prefer known locale plural expressions over PO headers (● [959a6cd](https://github.com/corejslib/core/commit/959a6cd2e); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: clarify MessagePack stream class names (● [ab42881](https://github.com/corejslib/core/commit/ab42881a4); 👬 zdm)

    Rename the stream module and encoder/decoder classes to use “MessagePack.”

Compare with the previous release: [v8.31.2...v8.31.3](https://github.com/corejslib/core/compare/v8.31.2...v8.31.3)

### v8.31.2 (2026-10-09)

**Code refactoring:**

- \[PATCH] refactor: use message buffer writer to finalize PostgreSQL messages (● [cf344fe](https://github.com/corejslib/core/commit/cf344fe70); 👬 zdm)

Compare with the previous release: [v8.31.1...v8.31.2](https://github.com/corejslib/core/compare/v8.31.1...v8.31.2)

### v8.31.1 (2026-10-09)

**Bug fixes:**

- \[PATCH] fix: correct Temporal module import casing (● [f8dde27](https://github.com/corejslib/core/commit/f8dde27d1); 👬 zdm)

Compare with the previous release: [v8.31.0...v8.31.1](https://github.com/corejslib/core/compare/v8.31.0...v8.31.1)

### v8.31.0 (2026-10-09)

**New features:**

- \[MINOR] feat: add browser message buffer (● [1378338](https://github.com/corejslib/core/commit/13783383d); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: remove singular translation status getter (● [d918e93](https://github.com/corejslib/core/commit/d918e933e); 👬 zdm)

Compare with the previous release: [v8.30.1...v8.31.0](https://github.com/corejslib/core/compare/v8.30.1...v8.31.0)

### v8.30.1 (2026-10-07)

**Bug fixes:**

- \[PATCH] fix: process old messages when extracted messages are absent (● [3bde5e7](https://github.com/corejslib/core/commit/3bde5e7ae); 👬 zdm)

- \[PATCH] fix: read extracted messages from serialized PO files (● [bf5f44f](https://github.com/corejslib/core/commit/bf5f44f28); 👬 zdm)

**Other changes:**

- style: write PO references one per line (● [912acd2](https://github.com/corejslib/core/commit/912acd246); 👬 zdm)

Compare with the previous release: [v8.30.0...v8.30.1](https://github.com/corejslib/core/compare/v8.30.0...v8.30.1)

### v8.30.0 (2026-10-07)

**New features:**

- \[MINOR] feat: make PO files iterable (● [f0f8fdb](https://github.com/corejslib/core/commit/f0f8fdbc4); 👬 zdm)

**Bug fixes:**

- \[PATCH] fix: fix iterator (● [c45f872](https://github.com/corejslib/core/commit/c45f872e2), [531ea63](https://github.com/corejslib/core/commit/531ea63cb); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: simplify activity controller callback configuration (● [4d0b433](https://github.com/corejslib/core/commit/4d0b43355); 👬 zdm)

- \[PATCH] refactor: update po messages sorter (● [c786ce5](https://github.com/corejslib/core/commit/c786ce5c3); 👬 zdm)

Compare with the previous release: [v8.29.1...v8.30.0](https://github.com/corejslib/core/compare/v8.29.1...v8.30.0)

### v8.29.1 (2026-10-07)

**Code refactoring:**

- \[PATCH] refactor: rename activity lifecycle callbacks (● [14d3fef](https://github.com/corejslib/core/commit/14d3fefed); 👬 zdm)

Compare with the previous release: [v8.29.0...v8.29.1](https://github.com/corejslib/core/compare/v8.29.0...v8.29.1)

### v8.29.0 (2026-10-07)

**New features:**

- \[MINOR] feat: add activity controller onExternalStop() (● [dda04bc](https://github.com/corejslib/core/commit/dda04bc18); 👬 zdm)

- \[MINOR] feat: add activity controller waitStarted() (● [1421f42](https://github.com/corejslib/core/commit/1421f4224); 👬 zdm)

- \[MINOR] feat: add deleteDisabledMessages (● [4302c7f](https://github.com/corejslib/core/commit/4302c7f67); 👬 zdm)

- \[MINOR] feat: add hash getter for PO files (● [72734e2](https://github.com/corejslib/core/commit/72734e2bd); 👬 zdm)

    - add a SHA-256 hash getter for PO file contents
    - return the instance from setRevisionDate
    - stop memoizing toString output so it regenerates from current state

- \[MINOR] feat: add revision date support (● [6e22329](https://github.com/corejslib/core/commit/6e22329c1); 👬 zdm)

- \[MINOR] feat: add template PO file loader (● [6ef6943](https://github.com/corejslib/core/commit/6ef6943d8); 👬 zdm)

    Set the language and plural-form metadata for PO files created from a template,
    reusing the shared language initialization logic.

- \[MINOR] feat: add tryConnect() function (● [5e8e43b](https://github.com/corejslib/core/commit/5e8e43ba5); 👬 zdm)

**Bug fixes:**

- \[PATCH] fix: preserve spaces in PO source references (● [36f241c](https://github.com/corejslib/core/commit/36f241c9a); 👬 zdm)

- \[PATCH] fix: sort PO file headers before serialization (● [380d016](https://github.com/corejslib/core/commit/380d0167f); 👬 zdm)

- \[PATCH] fix: synchronize PO revision dates and reject invalid headers (● [08d5b86](https://github.com/corejslib/core/commit/08d5b86f2); 👬 zdm)

    Document the renamed `net.isPortFree` method and new `net.tryConnect` method.

**Code refactoring:**

- \[PATCH] refactor: rename activity controller setters (● [821e7c0](https://github.com/corejslib/core/commit/821e7c0bb); 👬 zdm)

- \[PATCH] refactor: rename disabled message state to obsolete (● [c5b9d3d](https://github.com/corejslib/core/commit/c5b9d3da0); 👬 zdm)

- \[PATCH] refactor: rename portIsFree to isPortFree (● [aee5903](https://github.com/corejslib/core/commit/aee590322); 👬 zdm)

- \[PATCH] refactor: rename proxy finalization registry to objects registry (● [91dd533](https://github.com/corejslib/core/commit/91dd5335a); 👬 zdm)

**Other changes:**

- style: fix comments (● [900d2e0](https://github.com/corejslib/core/commit/900d2e06d); 👬 zdm)

Compare with the previous release: [v8.28.1...v8.29.0](https://github.com/corejslib/core/compare/v8.28.1...v8.29.0)

### v8.28.1 (2026-10-05)

**Bug fixes:**

- \[PATCH] fix: correct counter wait and destroy lifecycle (● [8ea0930](https://github.com/corejslib/core/commit/8ea0930cb); 👬 zdm)

    Fix waiter cleanup and destroy checks in Counter so aborting waits resolve cleanly and the instance tears down only when safe.

- \[PATCH] fix: correct signal waiting-thread cleanup (● [1eab936](https://github.com/corejslib/core/commit/1eab93697); 👬 zdm)

    - fix destroyability checks for empty waiting-thread queues
    - rename the empty-state helper and correct abort cleanup flow
    - ensure promise resolvers are removed from waiting threads before destruction

- \[PATCH] fix: correct ThreadsPool validation and destroy flow (● [6059122](https://github.com/corejslib/core/commit/6059122a3); 👬 zdm)

    - fix maxWaitingThreads and maxRunningThreads validation error messages
    - simplify event watcher to call destroyIfPossible when the pool is destroyable
    - correct paused and queue comment typos

- \[PATCH] fix: ensure nginx proxy updates use monotonic versioning (● [868589b](https://github.com/corejslib/core/commit/868589b64); 👬 zdm)

- \[PATCH] fix: ensure websocket waitConnect returns connection state (● [f4f4082](https://github.com/corejslib/core/commit/f4f40823f); 👬 zdm)

    Return true when no persistent connection is required or when already connected. Await the opened connection signal and resolve with the actual connection state so aborted waits do not incorrectly report success.

- \[PATCH] fix: guard destroy/init race and ignore unpaired activity end (● [9ee3fc8](https://github.com/corejslib/core/commit/9ee3fc8b9); 👬 zdm)

    Handle async initialization before destroy and avoid decrementing the active request counter when no activity is active.

- \[PATCH] fix: guard service discovery reads during remote updates (● [fa06a12](https://github.com/corejslib/core/commit/fa06a1231); 👬 zdm)

- \[PATCH] fix: handle concurrent activity start and stop (● [79abf07](https://github.com/corejslib/core/commit/79abf074e); 👬 zdm)

    Coordinate start and stop abort signals, and return the correct state when either operation is aborted or fails.

- \[PATCH] fix: handle mutex lock aborts and destroy cleanup (● [a3373fc](https://github.com/corejslib/core/commit/a3373fc15); 👬 zdm)

- \[PATCH] fix: handle stale mutex unlocks and finalize lock state (● [771aff4](https://github.com/corejslib/core/commit/771aff468); 👬 zdm)

- \[PATCH] fix: reject waiting threads when pausing or destroying pool (● [080f912](https://github.com/corejslib/core/commit/080f91206); 👬 zdm)

- \[PATCH] fix: release waiting consumers for queued results (● [d5cf5f3](https://github.com/corejslib/core/commit/d5cf5f3f4); 👬 zdm)

- \[PATCH] fix: return connection status from waitConnect (● [41592bb](https://github.com/corejslib/core/commit/41592bb8f); 👬 zdm)

- \[PATCH] fix: return true from waitConnect (● [6b3ef83](https://github.com/corejslib/core/commit/6b3ef83e0); 👬 zdm)

- \[PATCH] fix: stop proxy updates when connection wait fails (● [789a608](https://github.com/corejslib/core/commit/789a60892); 👬 zdm)

- \[PATCH] fix: wait for reconnect before retrying mutex operations (● [d978f17](https://github.com/corejslib/core/commit/d978f1787); 👬 zdm)

**Other changes:**

- build: switch Windows FFmpeg build to UCRT toolchain (● [a1af61e](https://github.com/corejslib/core/commit/a1af61edc); 👬 zdm)

    Add UCRT-based mingw detection with Debian trixie fallback, remove conflicting msvcrt toolchains, and validate the produced ffmpeg/ffprobe binaries do not import msvcrt.dll.

- build: update Win32 ffmpeg build dependencies (● [0955961](https://github.com/corejslib/core/commit/095596183); 👬 zdm)

    Update the Win32 FFmpeg build script to use the new build directory name and refresh the bundled dependency versions for zlib, libjxl, openjpeg, rav1e, libtheora, openh264, vid.stab, srt, and libxml2.

Compare with the previous release: [v8.28.0...v8.28.1](https://github.com/corejslib/core/compare/v8.28.0...v8.28.1)

### v8.28.0 (2026-10-03)

**New features:**

- \[MINOR] feat: add short aliases for API CLI options (● [99e39d3](https://github.com/corejslib/core/commit/99e39d30e); 👬 zdm)

Compare with the previous release: [v8.27.1...v8.28.0](https://github.com/corejslib/core/compare/v8.27.1...v8.28.0)

### v8.27.1 (2026-10-03)

**Bug fixes:**

- \[PATCH] fix: reconcile services when initializing discovery client (● [6d9b2cf](https://github.com/corejslib/core/commit/6d9b2cf0b); 👬 zdm)

Compare with the previous release: [v8.27.0...v8.27.1](https://github.com/corejslib/core/compare/v8.27.0...v8.27.1)

### v8.27.0 (2026-10-03)

**New features:**

- \[MINOR] feat: add service discovery client (● [6542e52](https://github.com/corejslib/core/commit/6542e5252); 👬 zdm)

    This adds a service discovery client for registering local services, syncing them with the API, and merging remote service data while emitting add/delete events for discovered services.

Compare with the previous release: [v8.26.2...v8.27.0](https://github.com/corejslib/core/compare/v8.26.2...v8.27.0)

### v8.26.2 (2026-09-30)

**Bug fixes:**

- \[PATCH] fix: fix substring (● [3a87a84](https://github.com/corejslib/core/commit/3a87a8436); 👬 zdm)

Compare with the previous release: [v8.26.1...v8.26.2](https://github.com/corejslib/core/compare/v8.26.1...v8.26.2)

### v8.26.1 (2026-09-30)

**Bug fixes:**

- \[PATCH] fix: fix acme (● [1c8ec2e](https://github.com/corejslib/core/commit/1c8ec2e3d), [b3edc70](https://github.com/corejslib/core/commit/b3edc70d3), [e1a652c](https://github.com/corejslib/core/commit/e1a652ce4), [765fba8](https://github.com/corejslib/core/commit/765fba87f), [147b1da](https://github.com/corejslib/core/commit/147b1daa8), [cca2d34](https://github.com/corejslib/core/commit/cca2d3448), [2fdc6ac](https://github.com/corejslib/core/commit/2fdc6ac62), [6b2eb1d](https://github.com/corejslib/core/commit/6b2eb1dfe), [95f8c55](https://github.com/corejslib/core/commit/95f8c55c1), [d877268](https://github.com/corejslib/core/commit/d877268b7), [66349cb](https://github.com/corejslib/core/commit/66349cbc8), [d498ce3](https://github.com/corejslib/core/commit/d498ce3f9), [831d388](https://github.com/corejslib/core/commit/831d38824), [77f6017](https://github.com/corejslib/core/commit/77f60176d), [9ff3101](https://github.com/corejslib/core/commit/9ff31015e); 👬 zdm)

- \[PATCH] fix: remove unneeded headers in google firebase (● [81ecef2](https://github.com/corejslib/core/commit/81ecef2d7); 👬 zdm)

**Other changes:**

- style: update code layout (● [dc86c8e](https://github.com/corejslib/core/commit/dc86c8eb3), [47d815c](https://github.com/corejslib/core/commit/47d815c27); 👬 zdm)

Compare with the previous release: [v8.26.0...v8.26.1](https://github.com/corejslib/core/compare/v8.26.0...v8.26.1)

### v8.26.0 (2026-09-29)

**New features:**

- \[MINOR] feat: add ffmpeg builder (● [f42d193](https://github.com/corejslib/core/commit/f42d19390), [08aa5e9](https://github.com/corejslib/core/commit/08aa5e907), [7412282](https://github.com/corejslib/core/commit/74122820b), [1e7638a](https://github.com/corejslib/core/commit/1e7638a71), [60c7de6](https://github.com/corejslib/core/commit/60c7de6b8), [e2f2aad](https://github.com/corejslib/core/commit/e2f2aad7f), [402f2d5](https://github.com/corejslib/core/commit/402f2d500), [117e883](https://github.com/corejslib/core/commit/117e88368), [b96f15d](https://github.com/corejslib/core/commit/b96f15d5f), [a5e25d5](https://github.com/corejslib/core/commit/a5e25d541), [1298cf1](https://github.com/corejslib/core/commit/1298cf132), [225ec6e](https://github.com/corejslib/core/commit/225ec6ef7), [9f1a768](https://github.com/corejslib/core/commit/9f1a76807), [70cbf74](https://github.com/corejslib/core/commit/70cbf742c), [0bba62d](https://github.com/corejslib/core/commit/0bba62d34), [502717f](https://github.com/corejslib/core/commit/502717f89), [c2066c0](https://github.com/corejslib/core/commit/c2066c070), [0b90a7e](https://github.com/corejslib/core/commit/0b90a7e1c), [913f1e7](https://github.com/corejslib/core/commit/913f1e718), [5867718](https://github.com/corejslib/core/commit/5867718d7), [06b7524](https://github.com/corejslib/core/commit/06b75244d), [b34316f](https://github.com/corejslib/core/commit/b34316fb9), [981ad40](https://github.com/corejslib/core/commit/981ad4004); 👬 zdm)

- \[MINOR] feat: add GitHub commit, reference, and tag endpoints (● [39dd8cc](https://github.com/corejslib/core/commit/39dd8cc32); 👬 zdm)

- \[MINOR] feat: add github listTags() (● [291c5d5](https://github.com/corejslib/core/commit/291c5d537); 👬 zdm)

- \[MINOR] feat: add remote tag retrieval from repositoriesfeat: add remote tag retrieval from repositories (● [8455f56](https://github.com/corejslib/core/commit/8455f5698); 👬 zdm)

- \[MINOR] feat: update external-resources export (● [e2b2c56](https://github.com/corejslib/core/commit/e2b2c5677); 👬 zdm)

**Bug fixes:**

- \[PATCH] fix: correct GitHub tag API endpoint (● [d00e96b](https://github.com/corejslib/core/commit/d00e96b6b); 👬 zdm)

- \[PATCH] fix: fix firebase api (● [a6420b0](https://github.com/corejslib/core/commit/a6420b008); 👬 zdm)

- \[PATCH] fix: fix git getRemoteTags (● [5ad6e07](https://github.com/corejslib/core/commit/5ad6e07f6); 👬 zdm)

- \[PATCH] fix: fix github api call (● [37d8503](https://github.com/corejslib/core/commit/37d8503bf); 👬 zdm)

- \[PATCH] fix: normalize FFmpeg repository names in release lookups (● [44013a5](https://github.com/corejslib/core/commit/44013a5ec); 👬 zdm)

- \[PATCH] fix: update Google Cloud Messaging topic subscriptions (● [20fc89a](https://github.com/corejslib/core/commit/20fc89aa1); 👬 zdm)

    Use the FCM per-device topic subscription API for subscribing and unsubscribing tokens.

**Other changes:**

- docs: update Firebase Cloud Messaging reference link (● [ae8c260](https://github.com/corejslib/core/commit/ae8c26031); 👬 zdm)

Compare with the previous release: [v8.25.1...v8.26.0](https://github.com/corejslib/core/compare/v8.25.1...v8.26.0)

### v8.25.1 (2026-09-27)

**Code refactoring:**

- \[PATCH] refactor: replace direct disabled and fuzzy state setters with explicit methods (● [c1f7a1f](https://github.com/corejslib/core/commit/c1f7a1f9d); 👬 zdm)

Compare with the previous release: [v8.25.0...v8.25.1](https://github.com/corejslib/core/compare/v8.25.0...v8.25.1)

### v8.25.0 (2026-09-27)

**New features:**

- \[MINOR] feat: add plural rules for more locales (● [5d6c3d7](https://github.com/corejslib/core/commit/5d6c3d797); 👬 zdm)

    Store locale plural metadata separately and use its test functions in locale and PO-file handling.

**Bug fixes:**

- \[PATCH] fix: correct Ejs sync state getter (● [68172e7](https://github.com/corejslib/core/commit/68172e704); 👬 zdm)

- \[PATCH] fix: correct PO message parsing and extraction handling (● [1411650](https://github.com/corejslib/core/commit/14116501d); 👬 zdm)

    Rename the extraction method, preserve disabled message state, validate numeric indexes with `Number.isNaN`, and safely skip empty headers.

- \[PATCH] fix: infer plural forms for known locales (● [d1cb067](https://github.com/corejslib/core/commit/d1cb067c7); 👬 zdm)

- \[PATCH] fix: load locale constants and PO files correctly (● [1c97da1](https://github.com/corejslib/core/commit/1c97da1de); 👬 zdm)

- \[PATCH] fix: load locale domains asynchronously (● [479ac62](https://github.com/corejslib/core/commit/479ac62d8); 👬 zdm)

    Use async filesystem checks and file loading when populating locale domains so .po files are read with the non-blocking path helpers.

- \[PATCH] fix: normalize plural form metadata generation (● [9197ead](https://github.com/corejslib/core/commit/9197eadcf); 👬 zdm)

- \[PATCH] fix: preserve disabled state on PO messages (● [ed4ac37](https://github.com/corejslib/core/commit/ed4ac372d); 👬 zdm)

    The PO message constructor was no longer initializing the disabled flag as a class field and instead assigned it to a public property, which breaks the internal disabled-state behavior. Restore the original field semantics and keep the disabled flag consistent.

- \[PATCH] fix: use nplurals for locale plural counts (● [485adcf](https://github.com/corejslib/core/commit/485adcfdc); 👬 zdm)

Compare with the previous release: [v8.24.1...v8.25.0](https://github.com/corejslib/core/compare/v8.24.1...v8.25.0)

### v8.24.1 (2026-09-26)

**Code refactoring:**

- \[PATCH] refactor: use synchronous renderer when available (● [2c2ae81](https://github.com/corejslib/core/commit/2c2ae8165); 👬 zdm)

Compare with the previous release: [v8.24.0...v8.24.1](https://github.com/corejslib/core/compare/v8.24.0...v8.24.1)

### v8.24.0 (2026-09-26)

**New features:**

- \[MINOR] feat: support per-render EJS options (● [1f51511](https://github.com/corejslib/core/commit/1f515118b); 👬 zdm)

- \[MINOR] feat: support synchronous rendering alongside async templates (● [bde36c1](https://github.com/corejslib/core/commit/bde36c195); 👬 zdm)

**Bug fixes:**

- \[PATCH] fix: render EJS translations synchronously (● [e44e72b](https://github.com/corejslib/core/commit/e44e72b93); 👬 zdm)

Compare with the previous release: [v8.23.0...v8.24.0](https://github.com/corejslib/core/compare/v8.23.0...v8.24.0)

### v8.23.0 (2026-09-26)

**New features:**

- \[MINOR] feat: add Japanese plural expression rules (● [68317a0](https://github.com/corejslib/core/commit/68317a07d); 👬 zdm)

Compare with the previous release: [v8.22.1...v8.23.0](https://github.com/corejslib/core/compare/v8.22.1...v8.23.0)

### v8.22.1 (2026-09-26)

**Bug fixes:**

- \[PATCH] fix: bind proxied target methods (● [9936609](https://github.com/corejslib/core/commit/993660924); 👬 zdm)

    Preserve the target as `this` when accessing functions through `GlobalProxy`.

Compare with the previous release: [v8.22.0...v8.22.1](https://github.com/corejslib/core/compare/v8.22.0...v8.22.1)

### v8.22.0 (2026-09-26)

**New features:**

- \[MINOR] feat: add strict reference and global handling to EJS (● [f2c8bc7](https://github.com/corejslib/core/commit/f2c8bc776); 👬 zdm)

**Bug fixes:**

- \[PATCH] fix: refactor ejs context (● [10b5282](https://github.com/corejslib/core/commit/10b528278), [66a09d0](https://github.com/corejslib/core/commit/66a09d0f2), [bdb1546](https://github.com/corejslib/core/commit/bdb154694); 👬 zdm)

Compare with the previous release: [v8.21.5...v8.22.0](https://github.com/corejslib/core/compare/v8.21.5...v8.22.0)

### v8.21.5 (2026-09-26)

**Bug fixes:**

- \[PATCH] fix: avoid throwing for undefined browser globals (● [3b11532](https://github.com/corejslib/core/commit/3b11532c5); 👬 zdm)

- \[PATCH] fix: fix user-agent properties (● [b376be8](https://github.com/corejslib/core/commit/b376be8c9); 👬 zdm)

- \[PATCH] fix: isolate globals in ejs templates (● [972ed74](https://github.com/corejslib/core/commit/972ed749a); 👬 zdm)

- \[PATCH] fix: preserve safe globals in template evaluation (● [534ef3c](https://github.com/corejslib/core/commit/534ef3c20); 👬 zdm)

    Expose standard globals while raising ReferenceError for undefined template variables.

**Code refactoring:**

- \[PATCH] refactor: simplify safe global lookup (● [b0e38e8](https://github.com/corejslib/core/commit/b0e38e856); 👬 zdm)

**Other changes:**

- style: lint (● [2ab98a0](https://github.com/corejslib/core/commit/2ab98a03b); 👬 zdm)

Compare with the previous release: [v8.21.4...v8.21.5](https://github.com/corejslib/core/compare/v8.21.4...v8.21.5)

### v8.21.4 (2026-09-24)

**Bug fixes:**

- \[PATCH] fix: remove npm JSON workaround (● [3af6b24](https://github.com/corejslib/core/commit/3af6b2448); 👬 zdm)

**Other changes:**

- build(deps): bump Node and npm engine requirements (● [26bd5d8](https://github.com/corejslib/core/commit/26bd5d8f2); 👬 zdm)

- build(deps): bump undici from 8.10.2 to ^8.11.2 (● [cd2e094](https://github.com/corejslib/core/commit/cd2e094b7); 👬 zdm)

Compare with the previous release: [v8.21.3...v8.21.4](https://github.com/corejslib/core/compare/v8.21.3...v8.21.4)

### v8.21.3 (2026-09-22)

**Bug fixes:**

- \[PATCH] fix: control family-wise error rate in random value tests (● [52b6493](https://github.com/corejslib/core/commit/52b6493e3); 👬 zdm)

**Other changes:**

- build(deps): pin undici to 8.10.2 (● [28f688d](https://github.com/corejslib/core/commit/28f688d43); 👬 zdm)

- chore: tighten random values statistical test threshold (● [17a0ee4](https://github.com/corejslib/core/commit/17a0ee48b); 👬 zdm)

Compare with the previous release: [v8.21.2...v8.21.3](https://github.com/corejslib/core/compare/v8.21.2...v8.21.3)

### v8.21.2 (2026-09-21)

**Bug fixes:**

- \[PATCH] fix: align browser import aliases (● [9ab51b3](https://github.com/corejslib/core/commit/9ab51b334); 👬 zdm)

- \[PATCH] fix: use namespace imports for ASN.1 and PKI modules (● [17c21d8](https://github.com/corejslib/core/commit/17c21d89f); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: switch msgpack imports to named exports (● [255c76b](https://github.com/corejslib/core/commit/255c76b36); 👬 zdm)

Compare with the previous release: [v8.21.1...v8.21.2](https://github.com/corejslib/core/compare/v8.21.1...v8.21.2)

### v8.21.1 (2026-09-20)

**Other changes:**

- style: simplify undefined checks (● [85cd7e6](https://github.com/corejslib/core/commit/85cd7e673); 👬 zdm)

Compare with the previous release: [v8.21.0...v8.21.1](https://github.com/corejslib/core/compare/v8.21.0...v8.21.1)

### v8.21.0 (2026-09-20)

**New features:**

- \[MINOR] feat: add allowPartialCommands option (● [1807aaf](https://github.com/corejslib/core/commit/1807aaf32); 👬 zdm)

    Simplify partial command matching behind a single option and return the matched command name correctly.

**Bug fixes:**

- \[PATCH] fix: ensure auto-short assignment only when enabled (● [369de9e](https://github.com/corejslib/core/commit/369de9e54); 👬 zdm)

    Avoid overwriting explicit short option values by only assigning a default
    short name when auto-short generation is enabled and no short alias is set.

- \[PATCH] fix: include short command names in alias output (● [2e010ad](https://github.com/corejslib/core/commit/2e010adb5); 👬 zdm)

- \[PATCH] fix: propagate CLI instance through option parsing (● [9d9e3d7](https://github.com/corejslib/core/commit/9d9e3d785); 👬 zdm)

- \[PATCH] fix: remove false short option from CLI schema (● [b7d13c1](https://github.com/corejslib/core/commit/b7d13c1ba); 👬 zdm)

- \[PATCH] fix: rename auto-short option flag (● [6e9b2e3](https://github.com/corejslib/core/commit/6e9b2e39d); 👬 zdm)

    - rename the CLI config/property from `optionsAutoShorts` to `allowOptionsAutoShort`
    - update option short-generation checks to reference the renamed getter consistently

- \[PATCH] fix: separate command name tracking from lookup map (● [976ea14](https://github.com/corejslib/core/commit/976ea146d); 👬 zdm)

    This change keeps command names, short names, and aliases in a dedicated map so uniqueness checks and command resolution no longer rely on the same object used for direct command lookup.

- \[PATCH] fix: separate option name and short alias tracking (● [5f9b35f](https://github.com/corejslib/core/commit/5f9b35f47); 👬 zdm)

    Store option instances by long-name and short-name separately so lookups do not collide with short aliases. This preserves unique short-option validation and correct resolution of named options.

**Code refactoring:**

- \[PATCH] refactor: remove auto-short option handling and normalize option checks (● [d3aba84](https://github.com/corejslib/core/commit/d3aba845a); 👬 zdm)

    - remove the legacy `allowOptionsAutoShort` CLI option and its getter
    - replace null-based uniqueness checks with explicit boolean handling
    - centralize negatable state tracking for boolean options and remove the auto-short assignment logic

- \[PATCH] refactor: rename internal CLI spec state to config (● [bb5cf92](https://github.com/corejslib/core/commit/bb5cf9223); 👬 zdm)

- \[PATCH] refactor: simplify cli name lookup storage (● [efb748b](https://github.com/corejslib/core/commit/efb748b7c); 👬 zdm)

    - consolidate short-name and alias registration into shared item maps
    - remove redundant lookup tables in command and option classes
    - format argument end-position guard blocks for readability

- \[PATCH] refactor: use cli instance in command resolution (● [bd0057d](https://github.com/corejslib/core/commit/bd0057de8); 👬 zdm)

Compare with the previous release: [v8.20.0...v8.21.0](https://github.com/corejslib/core/compare/v8.20.0...v8.21.0)

### v8.20.0 (2026-09-19)

**New features:**

- \[MINOR] feat: add cli commands aliases (● [f23e659](https://github.com/corejslib/core/commit/f23e659d8), [26fc742](https://github.com/corejslib/core/commit/26fc742d2); 👬 zdm)

- \[MINOR] feat: add cli optionsAutoShorts option (● [7b5046c](https://github.com/corejslib/core/commit/7b5046c47); 👬 zdm)

Compare with the previous release: [v8.19.0...v8.20.0](https://github.com/corejslib/core/compare/v8.19.0...v8.20.0)

### v8.19.0 (2026-09-19)

**New features:**

- \[MINOR] feat: add JSON replacer support to JsonContainer (● [f636ca1](https://github.com/corejslib/core/commit/f636ca15d); 👬 zdm)

**Other changes:**

- docs: add node 26 removal note (● [c3c9acf](https://github.com/corejslib/core/commit/c3c9acfc5); 👬 zdm)

Compare with the previous release: [v8.18.0...v8.19.0](https://github.com/corejslib/core/compare/v8.18.0...v8.19.0)

### v8.18.0 (2026-09-16)

**New features:**

- \[MINOR] feat: add custom inspect support for Locale (● [06c9a65](https://github.com/corejslib/core/commit/06c9a651d); 👬 zdm)

**Bug fixes:**

- \[PATCH] fix: ensure JsonContainer serializes nested values safely (● [bbc0ffa](https://github.com/corejslib/core/commit/bbc0ffa25); 👬 zdm)

    Restore option state after serialization, add recursive conversion for
    nested toJSON values, and remove the custom JSON.stringify override.

- \[PATCH] fix: handle null and null-prototype objects in plain object check (● [cdecc3d](https://github.com/corejslib/core/commit/cdecc3d14); 👬 zdm)

- \[PATCH] fix: handle plain objects in JSON conversion (● [3abf0f7](https://github.com/corejslib/core/commit/3abf0f748); 👬 zdm)

- \[PATCH] fix: preserve translation fallback in L10nt#toJSON (● [a2f6e8e](https://github.com/corejslib/core/commit/a2f6e8eca); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: use shared plain-object detection in JSON container (● [3436cfc](https://github.com/corejslib/core/commit/3436cfcd6); 👬 zdm)

Compare with the previous release: [v8.17.1...v8.18.0](https://github.com/corejslib/core/compare/v8.17.1...v8.18.0)

### v8.17.1 (2026-09-15)

**Other changes:**

- build(deps): downgrade @corejslib/utils to ^1.0.0 (● [a654bdd](https://github.com/corejslib/core/commit/a654bddaa); 👬 zdm)

- Revert "feat: add bundled utility implementations for ANSI and external resources" (● [21ec1b4](https://github.com/corejslib/core/commit/21ec1b4fc); 👬 zdm)

    This reverts commit [a2d6b0c](https://github.com/corejslib/core/commit/a2d6b0c0afb8659b28a0b79bc88317f23de2d10f).

Compare with the previous release: [v8.17.0...v8.17.1](https://github.com/corejslib/core/compare/v8.17.0...v8.17.1)

### v8.17.0 (2026-09-15)

**New features:**

- \[MINOR] feat: add bundled utility implementations for ANSI and external resources (● [a2d6b0c](https://github.com/corejslib/core/commit/a2d6b0c0a); 👬 zdm)

Compare with the previous release: [v8.16.2...v8.17.0](https://github.com/corejslib/core/compare/v8.16.2...v8.17.0)

### v8.16.2 (2026-09-15)

**Other changes:**

- chore: move app modules to app package (● [14718b7](https://github.com/corejslib/core/commit/14718b759), [8e79859](https://github.com/corejslib/core/commit/8e7985935); 👬 zdm)

Compare with the previous release: [v8.16.1...v8.16.2](https://github.com/corejslib/core/compare/v8.16.1...v8.16.2)

### v8.16.1 (2026-09-15)

**Bug fixes:**

- \[PATCH] fix: guard telegram bot availability (● [bb21683](https://github.com/corejslib/core/commit/bb21683bc); 👬 zdm)

    - check the configured Telegram bot component before enabling notifications
    - avoid dereferencing a missing telegram bot instance

**Code refactoring:**

- \[PATCH] refactor: rename AJV base class import (● [1402d40](https://github.com/corejslib/core/commit/1402d40cd); 👬 zdm)

**Other changes:**

- chore: remove stale Russian locale entries (● [26bacf0](https://github.com/corejslib/core/commit/26bacf004); 👬 zdm)

Compare with the previous release: [v8.16.0...v8.16.1](https://github.com/corejslib/core/compare/v8.16.0...v8.16.1)

### v8.16.0 (2026-09-15)

**New features:**

- \[MINOR] feat: move telegram to separate package (● [d3c40ee](https://github.com/corejslib/core/commit/d3c40eec5); 👬 zdm)

Compare with the previous release: [v8.15.2...v8.16.0](https://github.com/corejslib/core/compare/v8.15.2...v8.16.0)

### v8.15.2 (2026-09-14)

**Bug fixes:**

- \[PATCH] fix: fix sql (● [c8b4d48](https://github.com/corejslib/core/commit/c8b4d487e); 👬 zdm)

Compare with the previous release: [v8.15.1...v8.15.2](https://github.com/corejslib/core/compare/v8.15.1...v8.15.2)

### v8.15.1 (2026-09-13)

**Bug fixes:**

- \[PATCH] fix: fix patterns depth (● [f627a6c](https://github.com/corejslib/core/commit/f627a6cbc), [03d3c9e](https://github.com/corejslib/core/commit/03d3c9eab); 👬 zdm)

- \[PATCH] fix: rename pattern maxDepth to depth (● [8dec49b](https://github.com/corejslib/core/commit/8dec49b15); 👬 zdm)

Compare with the previous release: [v8.15.0...v8.15.1](https://github.com/corejslib/core/compare/v8.15.0...v8.15.1)

### v8.15.0 (2026-09-12)

**New features:**

- \[MINOR] feat: add fs .checkFsCaseSensitive() (● [d0fc269](https://github.com/corejslib/core/commit/d0fc26931); 👬 zdm)

Compare with the previous release: [v8.14.0...v8.15.0](https://github.com/corejslib/core/compare/v8.14.0...v8.15.0)

### v8.14.0 (2026-09-12)

**New features:**

- \[MINOR] feat: add fs .checkFsCaseSensitiveSync() (● [74e83b4](https://github.com/corejslib/core/commit/74e83b422); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: replace patterns caseSensitive with ignoreCase property (● [1691522](https://github.com/corejslib/core/commit/169152254); 👬 zdm)

Compare with the previous release: [v8.13.7...v8.14.0](https://github.com/corejslib/core/compare/v8.13.7...v8.14.0)

### v8.13.7 (2026-09-11)

**Bug fixes:**

- \[PATCH] fix: fix typo (● [aa87b66](https://github.com/corejslib/core/commit/aa87b66cd); 👬 zdm)

Compare with the previous release: [v8.13.6...v8.13.7](https://github.com/corejslib/core/compare/v8.13.6...v8.13.7)

### v8.13.6 (2026-09-11)

**Bug fixes:**

- \[PATCH] fix: update locales po (● [daa5d2e](https://github.com/corejslib/core/commit/daa5d2e41); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: refactor glob patterns (● [a3e2d1f](https://github.com/corejslib/core/commit/a3e2d1f56); 👬 zdm)

Compare with the previous release: [v8.13.5...v8.13.6](https://github.com/corejslib/core/compare/v8.13.5...v8.13.6)

### v8.13.5 (2026-09-07)

**Bug fixes:**

- \[PATCH] fix: fix sql select into (● [0336359](https://github.com/corejslib/core/commit/0336359e5); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: rename .install() to .update() (● [7f06d4e](https://github.com/corejslib/core/commit/7f06d4e2c); 👬 zdm)

Compare with the previous release: [v8.13.4...v8.13.5](https://github.com/corejslib/core/compare/v8.13.4...v8.13.5)

### v8.13.4 (2026-09-06)

**Code refactoring:**

- \[PATCH] refactor: use var prefixes in sql functions (● [bc3ef5d](https://github.com/corejslib/core/commit/bc3ef5d46); 👬 zdm)

Compare with the previous release: [v8.13.3...v8.13.4](https://github.com/corejslib/core/compare/v8.13.3...v8.13.4)

### v8.13.3 (2026-09-05)

**Bug fixes:**

- \[PATCH] fix: fix ejs id accessor (● [e4dd983](https://github.com/corejslib/core/commit/e4dd983b2); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: refactor mime (● [4428a5f](https://github.com/corejslib/core/commit/4428a5f93); 👬 zdm)

Compare with the previous release: [v8.13.2...v8.13.3](https://github.com/corejslib/core/compare/v8.13.2...v8.13.3)

### v8.13.2 (2026-08-30)

**Code refactoring:**

- \[PATCH] refactor: refactor mime (● [25c1afa](https://github.com/corejslib/core/commit/25c1afacd), [2217441](https://github.com/corejslib/core/commit/22174413f); 👬 zdm)

Compare with the previous release: [v8.13.1...v8.13.2](https://github.com/corejslib/core/compare/v8.13.1...v8.13.2)

### v8.13.1 (2026-08-30)

**Code refactoring:**

- \[PATCH] refactor: refactor mime (● [86a81a1](https://github.com/corejslib/core/commit/86a81a192); 👬 zdm)

- \[PATCH] refactor: rename emitSync to runCallbacks (● [910ab5d](https://github.com/corejslib/core/commit/910ab5d0f); 👬 zdm)

Compare with the previous release: [v8.13.0...v8.13.1](https://github.com/corejslib/core/compare/v8.13.0...v8.13.1)

### v8.13.0 (2026-08-30)

**New features:**

- \[MINOR] feat: add mime shebang regexps (● [0490bb2](https://github.com/corejslib/core/commit/0490bb212); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: refactor benchmarks (● [53b4456](https://github.com/corejslib/core/commit/53b44565b); 👬 zdm)

Compare with the previous release: [v8.12.4...v8.13.0](https://github.com/corejslib/core/compare/v8.12.4...v8.13.0)

### v8.12.4 (2026-08-28)

**Bug fixes:**

- \[PATCH] fix: fix filetype by shebang detection (● [b6d3c46](https://github.com/corejslib/core/commit/b6d3c4603); 👬 zdm)

Compare with the previous release: [v8.12.3...v8.12.4](https://github.com/corejslib/core/compare/v8.12.3...v8.12.4)

### v8.12.3 (2026-08-28)

**Bug fixes:**

- \[PATCH] fix: fix shebang (● [bb7bf97](https://github.com/corejslib/core/commit/bb7bf9753); 👬 zdm)

Compare with the previous release: [v8.12.2...v8.12.3](https://github.com/corejslib/core/compare/v8.12.2...v8.12.3)

### v8.12.2 (2026-08-27)

**Bug fixes:**

- \[PATCH] fix: fix global values access (● [7c13a72](https://github.com/corejslib/core/commit/7c13a72dc), [3b445e8](https://github.com/corejslib/core/commit/3b445e82d); 👬 zdm)

- \[PATCH] fix: use webcrypto (● [8c042d1](https://github.com/corejslib/core/commit/8c042d1aa); 👬 zdm)

Compare with the previous release: [v8.12.1...v8.12.2](https://github.com/corejslib/core/compare/v8.12.1...v8.12.2)

### v8.12.1 (2026-08-27)

**Bug fixes:**

- \[PATCH] fix: fix app signup (● [a29b149](https://github.com/corejslib/core/commit/a29b14900); 👬 zdm)

Compare with the previous release: [v8.12.0...v8.12.1](https://github.com/corejslib/core/compare/v8.12.0...v8.12.1)

### v8.12.0 (2026-08-27)

**New features:**

- \[MINOR] feat: add pwnedpasswords.com api (● [ac209f4](https://github.com/corejslib/core/commit/ac209f4ac), [9282683](https://github.com/corejslib/core/commit/92826839b), [79664cf](https://github.com/corejslib/core/commit/79664cf6a); 👬 zdm)

Compare with the previous release: [v8.11.2...v8.12.0](https://github.com/corejslib/core/compare/v8.11.2...v8.12.0)

### v8.11.2 (2026-08-26)

**Code refactoring:**

- \[PATCH] refactor: improve random-values performance (● [8e6b9d4](https://github.com/corejslib/core/commit/8e6b9d420); 👬 zdm)

- \[PATCH] refactor: update random-values tests (● [a5a3250](https://github.com/corejslib/core/commit/a5a325029); 👬 zdm)

Compare with the previous release: [v8.11.1...v8.11.2](https://github.com/corejslib/core/compare/v8.11.1...v8.11.2)

### v8.11.1 (2026-08-26)

**Bug fixes:**

- \[PATCH] fix: fix bugs in progress (● [b193b1a](https://github.com/corejslib/core/commit/b193b1acb), [dc0ab67](https://github.com/corejslib/core/commit/dc0ab6796), [e0b9049](https://github.com/corejslib/core/commit/e0b90499b), [7c3bdcd](https://github.com/corejslib/core/commit/7c3bdcd6e), [d3a9c39](https://github.com/corejslib/core/commit/d3a9c3991), [7d9bc87](https://github.com/corejslib/core/commit/7d9bc8704), [d379e7f](https://github.com/corejslib/core/commit/d379e7f32), [245ef41](https://github.com/corejslib/core/commit/245ef4144), [f8acb0b](https://github.com/corejslib/core/commit/f8acb0bd0), [dccd7bc](https://github.com/corejslib/core/commit/dccd7bc9c), [e3a03da](https://github.com/corejslib/core/commit/e3a03da80); 👬 zdm)

- \[PATCH] fix: fix DisposableStack usage (● [932c8ec](https://github.com/corejslib/core/commit/932c8ec11); 👬 zdm)

Compare with the previous release: [v8.11.0...v8.11.1](https://github.com/corejslib/core/compare/v8.11.0...v8.11.1)

### v8.11.0 (2026-08-25)

**New features:**

- \[MINOR] feat: add progress (● [eb5f505](https://github.com/corejslib/core/commit/eb5f505ec); 👬 zdm)

Compare with the previous release: [v8.10.2...v8.11.0](https://github.com/corejslib/core/compare/v8.10.2...v8.11.0)

### v8.10.2 (2026-08-22)

**Bug fixes:**

- \[PATCH] fix: fix ascii posix class (● [fecdbde](https://github.com/corejslib/core/commit/fecdbdeb1); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: optimize glob pattern code (● [0d1e5ea](https://github.com/corejslib/core/commit/0d1e5eaaa); 👬 zdm)

- \[PATCH] refactor: optimize glob patterns code (● [80bb58d](https://github.com/corejslib/core/commit/80bb58dd1); 👬 zdm)

**Other changes:**

- style: fix typo (● [afb68d8](https://github.com/corejslib/core/commit/afb68d8b4); 👬 zdm)

Compare with the previous release: [v8.10.1...v8.10.2](https://github.com/corejslib/core/compare/v8.10.1...v8.10.2)

### v8.10.1 (2026-08-21)

**Code refactoring:**

- \[PATCH] refactor: refactor glob api (● [c480910](https://github.com/corejslib/core/commit/c480910da); 👬 zdm)

Compare with the previous release: [v8.10.0...v8.10.1](https://github.com/corejslib/core/compare/v8.10.0...v8.10.1)

### v8.10.0 (2026-08-21)

**New features:**

- \[MINOR] feat: add glob pattern .testList() (● [5a0e172](https://github.com/corejslib/core/commit/5a0e17255); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: update xml parser (● [f6f521f](https://github.com/corejslib/core/commit/f6f521fa8); 👬 zdm)

**Other changes:**

- build(deps): add micromark-extension-frontmatter (● [c77a197](https://github.com/corejslib/core/commit/c77a197e2); 👬 zdm)

Compare with the previous release: [v8.9.3...v8.10.0](https://github.com/corejslib/core/compare/v8.9.3...v8.10.0)

### v8.9.3 (2026-08-20)

**Bug fixes:**

- \[PATCH] fix: fix glob api (● [bf097aa](https://github.com/corejslib/core/commit/bf097aa83); 👬 zdm)

Compare with the previous release: [v8.9.2...v8.9.3](https://github.com/corejslib/core/compare/v8.9.2...v8.9.3)

### v8.9.2 (2026-08-19)

**Code refactoring:**

- \[PATCH] refactor: remove markdown list indentation (● [eb7196e](https://github.com/corejslib/core/commit/eb7196e57); 👬 zdm)

Compare with the previous release: [v8.9.1...v8.9.2](https://github.com/corejslib/core/compare/v8.9.1...v8.9.2)

### v8.9.1 (2026-08-18)

**Bug fixes:**

- \[PATCH] fix: fix markdown list indentation (● [4723e43](https://github.com/corejslib/core/commit/4723e4360), [c67f9d9](https://github.com/corejslib/core/commit/c67f9d972); 👬 zdm)

Compare with the previous release: [v8.9.0...v8.9.1](https://github.com/corejslib/core/compare/v8.9.0...v8.9.1)

### v8.9.0 (2026-08-18)

**New features:**

- \[MINOR] feat: add markdown frontmatter support (● [abfc384](https://github.com/corejslib/core/commit/abfc384bc); 👬 zdm)

Compare with the previous release: [v8.8.6...v8.9.0](https://github.com/corejslib/core/compare/v8.8.6...v8.9.0)

### v8.8.6 (2026-08-18)

**Code refactoring:**

- \[PATCH] refactor: rename glob pattern options (● [b3db275](https://github.com/corejslib/core/commit/b3db27514); 👬 zdm)

Compare with the previous release: [v8.8.5...v8.8.6](https://github.com/corejslib/core/compare/v8.8.5...v8.8.6)

### v8.8.5 (2026-08-16)

**Bug fixes:**

- \[PATCH] fix: fix js-yaml tags (● [1e2a72c](https://github.com/corejslib/core/commit/1e2a72ca1); 👬 zdm)

Compare with the previous release: [v8.8.4...v8.8.5](https://github.com/corejslib/core/compare/v8.8.4...v8.8.5)

### v8.8.4 (2026-08-16)

**Code refactoring:**

- \[PATCH] refactor: refactor glob api (● [0f538dc](https://github.com/corejslib/core/commit/0f538dc92); 👬 zdm)

**Other changes:**

- style: comment fixme bug (● [1be0847](https://github.com/corejslib/core/commit/1be084732); 👬 zdm)

Compare with the previous release: [v8.8.3...v8.8.4](https://github.com/corejslib/core/compare/v8.8.3...v8.8.4)

### v8.8.3 (2026-08-06)

**Bug fixes:**

- \[PATCH] fix: fix npm dry-run mode (● [777579e](https://github.com/corejslib/core/commit/777579e20); 👬 zdm)

- \[PATCH] fix: harden environment loading (● [95783e4](https://github.com/corejslib/core/commit/95783e4a3); 👬 zdm)

Compare with the previous release: [v8.8.2...v8.8.3](https://github.com/corejslib/core/compare/v8.8.2...v8.8.3)

### v8.8.2 (2026-08-04)

**Other changes:**

- chore: rename capi to zapi (● [4f68a61](https://github.com/corejslib/core/commit/4f68a6188); 👬 zdm)

- chore: rename ccli to zcli (● [ac783ec](https://github.com/corejslib/core/commit/ac783ece3), [b6328d0](https://github.com/corejslib/core/commit/b6328d07c), [b209861](https://github.com/corejslib/core/commit/b209861db); 👬 zdm)

Compare with the previous release: [v8.8.1...v8.8.2](https://github.com/corejslib/core/compare/v8.8.1...v8.8.2)

### v8.8.1 (2026-08-04)

**Other changes:**

- style: lint (● [d0ecb66](https://github.com/corejslib/core/commit/d0ecb66ff), [fa8b6a5](https://github.com/corejslib/core/commit/fa8b6a5ef), [d87252c](https://github.com/corejslib/core/commit/d87252c84), [71e030e](https://github.com/corejslib/core/commit/71e030e2d); 👬 zdm)

Compare with the previous release: [v8.8.0...v8.8.1](https://github.com/corejslib/core/compare/v8.8.0...v8.8.1)

### v8.8.0 (2026-08-03)

**New features:**

- \[MINOR] feat: add File .extname, .dirname (● [a52a445](https://github.com/corejslib/core/commit/a52a44533); 👬 zdm)

Compare with the previous release: [v8.7.3...v8.8.0](https://github.com/corejslib/core/compare/v8.7.3...v8.8.0)

### v8.7.3 (2026-08-03)

**Other changes:**

- build: update dependabot config (● [d05780d](https://github.com/corejslib/core/commit/d05780d6e); 👬 zdm)

- chore(metadata): update package metadata (● [acf0be6](https://github.com/corejslib/core/commit/acf0be6ef); 👬 zdm)

Compare with the previous release: [v8.7.2...v8.7.3](https://github.com/corejslib/core/compare/v8.7.2...v8.7.3)

### v8.7.2 (2026-08-03)

**Other changes:**

- chore(metadata): update package metadata (● [0feb169](https://github.com/corejslib/core/commit/0feb169f1); 👬 zdm)

Compare with the previous release: [v8.7.1...v8.7.2](https://github.com/corejslib/core/compare/v8.7.1...v8.7.2)

### v8.7.1 (2026-08-02)

**Bug fixes:**

- \[PATCH] fix: fix npm api pack (● [a75da72](https://github.com/corejslib/core/commit/a75da7274); 👬 zdm)

Compare with the previous release: [v8.7.0...v8.7.1](https://github.com/corejslib/core/compare/v8.7.0...v8.7.1)

### v8.7.0 (2026-08-02)

**New features:**

- \[MINOR] feat: rename softvisio proxy to cproxy (● [4d8bc89](https://github.com/corejslib/core/commit/4d8bc897b); 👬 zdm)

Compare with the previous release: [v8.6.0...v8.7.0](https://github.com/corejslib/core/compare/v8.6.0...v8.7.0)

### v8.6.0 (2026-08-01)

**New features:**

- \[MINOR] feat: add env .isDocker (● [a4566f8](https://github.com/corejslib/core/commit/a4566f820); 👬 zdm)

**Bug fixes:**

- \[PATCH] fix: rename sapi to capi (● [14b5bb1](https://github.com/corejslib/core/commit/14b5bb12a); 👬 zdm)

**Other changes:**

- chore: rename softvisio to corejslib (● [209c8bf](https://github.com/corejslib/core/commit/209c8bf6a); 👬 zdm)

- docs: update (● [2fc3c88](https://github.com/corejslib/core/commit/2fc3c889a); 👬 zdm)

Compare with the previous release: [v8.5.2...v8.6.0](https://github.com/corejslib/core/compare/v8.5.2...v8.6.0)

### v8.5.2 (2026-08-01)

**Bug fixes:**

- \[PATCH] fix: update package keywords (● [0a7e868](https://github.com/corejslib/core/commit/0a7e868fb); 👬 zdm)

Compare with the previous release: [v8.5.1...v8.5.2](https://github.com/corejslib/core/compare/v8.5.1...v8.5.2)

### v8.5.1 (2026-07-30)

**Bug fixes:**

- \[PATCH] fix: fix Numeric static round (● [a76b1c0](https://github.com/corejslib/core/commit/a76b1c0bb), [5e947e3](https://github.com/corejslib/core/commit/5e947e38d), [215c54e](https://github.com/corejslib/core/commit/215c54eaa); 👬 zdm)

Compare with the previous release: [v8.5.0...v8.5.1](https://github.com/corejslib/core/compare/v8.5.0...v8.5.1)

### v8.5.0 (2026-07-30)

**New features:**

- \[MINOR] feat: add Numeric constructor .radix option (● [12470f2](https://github.com/corejslib/core/commit/12470f234), [afaf9df](https://github.com/corejslib/core/commit/afaf9df49); 👬 zdm)

**Bug fixes:**

- \[PATCH] fix: parse Numeric strings contained \_ sep (● [8b754b6](https://github.com/corejslib/core/commit/8b754b601); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: add new Numeric modulo modes (● [3ede987](https://github.com/corejslib/core/commit/3ede9879a); 👬 zdm)

- \[PATCH] refactor: add new Numeric rounding modes (● [2254515](https://github.com/corejslib/core/commit/225451530); 👬 zdm)

- \[PATCH] refactor: move math module to Numeric static (● [636386a](https://github.com/corejslib/core/commit/636386a43); 👬 zdm)

- \[PATCH] refactor: rename Numeric roundMode to roundingMode (● [c58c2d0](https://github.com/corejslib/core/commit/c58c2d076); 👬 zdm)

- \[PATCH] refactor: update Numeric .ceil() signature (● [539a1fc](https://github.com/corejslib/core/commit/539a1fc28), [c397eea](https://github.com/corejslib/core/commit/c397eeaea); 👬 zdm)

- \[PATCH] refactor: update Numeric .floor() signature (● [fec2118](https://github.com/corejslib/core/commit/fec2118c5); 👬 zdm)

- \[PATCH] refactor: update Numeric .round method (● [19c444e](https://github.com/corejslib/core/commit/19c444ef5), [eec9788](https://github.com/corejslib/core/commit/eec9788dd); 👬 zdm)

- \[PATCH] refactor: update Numeric .round() signature (● [d8f1993](https://github.com/corejslib/core/commit/d8f1993b3); 👬 zdm)

- \[PATCH] refactor: update Numeric .truncate() signature (● [bbbce4e](https://github.com/corejslib/core/commit/bbbce4ed0); 👬 zdm)

Compare with the previous release: [v8.4.8...v8.5.0](https://github.com/corejslib/core/compare/v8.4.8...v8.5.0)

### v8.4.8 (2026-07-29)

**Bug fixes:**

- \[PATCH] fix: fix Numecit precision calculation (● [2511705](https://github.com/corejslib/core/commit/251170585), [b1acf7c](https://github.com/corejslib/core/commit/b1acf7c1c), [c454e54](https://github.com/corejslib/core/commit/c454e5435); 👬 zdm)

Compare with the previous release: [v8.4.7...v8.4.8](https://github.com/corejslib/core/compare/v8.4.7...v8.4.8)

### v8.4.7 (2026-07-29)

**Bug fixes:**

- \[PATCH] fix: fix Number.bigint (● [f7e692a](https://github.com/corejslib/core/commit/f7e692a31); 👬 zdm)

Compare with the previous release: [v8.4.6...v8.4.7](https://github.com/corejslib/core/compare/v8.4.6...v8.4.7)

### v8.4.6 (2026-07-28)

**Code refactoring:**

- \[PATCH] refactor: add optimizations to Numeric constructor (● [79b0f28](https://github.com/corejslib/core/commit/79b0f28f9); 👬 zdm)

Compare with the previous release: [v8.4.5...v8.4.6](https://github.com/corejslib/core/compare/v8.4.5...v8.4.6)

### v8.4.5 (2026-07-28)

**Bug fixes:**

- \[PATCH] fix: fix Numeric .isInteger (● [937845a](https://github.com/corejslib/core/commit/937845abf); 👬 zdm)

- \[PATCH] fix: fix Numeric fractional digits (● [ff9022a](https://github.com/corejslib/core/commit/ff9022a23); 👬 zdm)

Compare with the previous release: [v8.4.4...v8.4.5](https://github.com/corejslib/core/compare/v8.4.4...v8.4.5)

### v8.4.4 (2026-07-28)

**Bug fixes:**

- \[PATCH] fix: fix Numeric constructor (● [638ff11](https://github.com/corejslib/core/commit/638ff1171); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: optimize Interval (● [70127ac](https://github.com/corejslib/core/commit/70127acec); 👬 zdm)

Compare with the previous release: [v8.4.3...v8.4.4](https://github.com/corejslib/core/compare/v8.4.3...v8.4.4)

### v8.4.3 (2026-07-28)

**Bug fixes:**

- \[PATCH] fix: fix access to privale props (● [743fd0b](https://github.com/corejslib/core/commit/743fd0b80); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: optimize Interval (● [5ea7d54](https://github.com/corejslib/core/commit/5ea7d5440), [98cfd9d](https://github.com/corejslib/core/commit/98cfd9dd1), [e01ad8e](https://github.com/corejslib/core/commit/e01ad8ee1), [1c5c430](https://github.com/corejslib/core/commit/1c5c4304c), [4d4c5b2](https://github.com/corejslib/core/commit/4d4c5b28d); 👬 zdm)

Compare with the previous release: [v8.4.2...v8.4.3](https://github.com/corejslib/core/compare/v8.4.2...v8.4.3)

### v8.4.2 (2026-07-28)

**Bug fixes:**

- \[PATCH] fix: fix numeric scale compare (● [90dd183](https://github.com/corejslib/core/commit/90dd18315), [b9b34be](https://github.com/corejslib/core/commit/b9b34bece), [9ca4b20](https://github.com/corejslib/core/commit/9ca4b20a0), [1cf31ad](https://github.com/corejslib/core/commit/1cf31ad66); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: cache Numeric compareRank (● [c37b7a9](https://github.com/corejslib/core/commit/c37b7a9c4); 👬 zdm)

- \[PATCH] refactor: cache Numeric sign (● [3ac0618](https://github.com/corejslib/core/commit/3ac06181c); 👬 zdm)

Compare with the previous release: [v8.4.1...v8.4.2](https://github.com/corejslib/core/compare/v8.4.1...v8.4.2)

### v8.4.1 (2026-07-28)

**Code refactoring:**

- \[PATCH] refactor: refactor numeric (● [dc6e100](https://github.com/corejslib/core/commit/dc6e10081), [7286ad6](https://github.com/corejslib/core/commit/7286ad60d); 👬 zdm)

Compare with the previous release: [v8.4.0...v8.4.1](https://github.com/corejslib/core/compare/v8.4.0...v8.4.1)

### v8.4.0 (2026-07-24)

**New features:**

- \[MINOR] feat: add ip-ranges getRandomAddress() method (● [f8f76d3](https://github.com/corejslib/core/commit/f8f76d330); 👬 zdm)

**Bug fixes:**

- \[PATCH] fix: fix digital-size (● [c739a0e](https://github.com/corejslib/core/commit/c739a0e52); 👬 zdm)

- \[PATCH] fix: fix ip address v4 parser (● [6758b74](https://github.com/corejslib/core/commit/6758b7415); 👬 zdm)

- \[PATCH] fix: fix ip range constructor (● [af174e1](https://github.com/corejslib/core/commit/af174e1b3); 👬 zdm)

- \[PATCH] fix: fix random-values (● [4b4ddf4](https://github.com/corejslib/core/commit/4b4ddf42f), [4ea33ee](https://github.com/corejslib/core/commit/4ea33eee8), [63f6d9c](https://github.com/corejslib/core/commit/63f6d9c63); 👬 zdm)

- \[PATCH] fix: fix streaming-splitter.js (● [01189ed](https://github.com/corejslib/core/commit/01189edf1); 👬 zdm)

Compare with the previous release: [v8.3.0...v8.4.0](https://github.com/corejslib/core/compare/v8.3.0...v8.4.0)

### v8.3.0 (2026-07-23)

**New features:**

- \[MINOR] feat: add Range .compare() (● [a090765](https://github.com/corejslib/core/commit/a09076525); 👬 zdm)

**Bug fixes:**

- \[PATCH] fix: fix avl cmp (● [32ec4d4](https://github.com/corejslib/core/commit/32ec4d4ea); 👬 zdm)

- \[PATCH] fix: fix ip ranges api (● [5a0ab2e](https://github.com/corejslib/core/commit/5a0ab2e9a); 👬 zdm)

Compare with the previous release: [v8.2.2...v8.3.0](https://github.com/corejslib/core/compare/v8.2.2...v8.3.0)

### v8.2.2 (2026-07-19)

**Bug fixes:**

- \[PATCH] fix: fix subnets getter (● [fac6248](https://github.com/corejslib/core/commit/fac624875); 👬 zdm)

Compare with the previous release: [v8.2.1...v8.2.2](https://github.com/corejslib/core/compare/v8.2.1...v8.2.2)

### v8.2.1 (2026-07-19)

**Code refactoring:**

- \[PATCH] refactor: remove http server .beginWrite() (● [98f8740](https://github.com/corejslib/core/commit/98f874081); 👬 zdm)

Compare with the previous release: [v8.2.0...v8.2.1](https://github.com/corejslib/core/compare/v8.2.0...v8.2.1)

### v8.2.0 (2026-07-19)

**New features:**

- \[MINOR] feat: add big ranges (● [2b28ac8](https://github.com/corejslib/core/commit/2b28ac834); 👬 zdm)

- \[MINOR] feat: add ranges .hasIntersectingRanges property (● [3c54251](https://github.com/corejslib/core/commit/3c542510b); 👬 zdm)

- \[MINOR] feat: add segmented-tree module (● [05be862](https://github.com/corejslib/core/commit/05be8621f), [096d7ae](https://github.com/corejslib/core/commit/096d7ae36), [36295a5](https://github.com/corejslib/core/commit/36295a5a2), [8c0f04e](https://github.com/corejslib/core/commit/8c0f04e83), [2a97dbe](https://github.com/corejslib/core/commit/2a97dbe80), [90114c5](https://github.com/corejslib/core/commit/90114c536), [720d349](https://github.com/corejslib/core/commit/720d349f7), [839d1e2](https://github.com/corejslib/core/commit/839d1e209), [b1c16d5](https://github.com/corejslib/core/commit/b1c16d522), [3df72dc](https://github.com/corejslib/core/commit/3df72dc5b), [3ddccbc](https://github.com/corejslib/core/commit/3ddccbcef), [a2bb84c](https://github.com/corejslib/core/commit/a2bb84c1c), [084628a](https://github.com/corejslib/core/commit/084628a12); 👬 zdm)

**Bug fixes:**

- \[PATCH] fix: fix ip ranges search (● [cd4bb16](https://github.com/corejslib/core/commit/cd4bb169b), [c2a1485](https://github.com/corejslib/core/commit/c2a1485dd), [90ed8c1](https://github.com/corejslib/core/commit/90ed8c161); 👬 zdm)

- \[PATCH] fix: fix npm api (● [afeafd9](https://github.com/corejslib/core/commit/afeafd9f1); 👬 zdm)

**Code refactoring:**

- \[PATCH] refactor: migrate to teleproto (● [86aaa01](https://github.com/corejslib/core/commit/86aaa0195); 👬 zdm)

- \[PATCH] refactor: refactor avl tree (● [c08931f](https://github.com/corejslib/core/commit/c08931f9b), [b543e6d](https://github.com/corejslib/core/commit/b543e6d79); 👬 zdm)

- \[PATCH] refactor: refactor ip ranges (● [1eabb1d](https://github.com/corejslib/core/commit/1eabb1d6d), [2409837](https://github.com/corejslib/core/commit/2409837ae), [826d82d](https://github.com/corejslib/core/commit/826d82dc4), [ed01706](https://github.com/corejslib/core/commit/ed0170674), [55f393d](https://github.com/corejslib/core/commit/55f393dea); 👬 zdm)

- \[PATCH] refactor: refactor ranges (● [77288fc](https://github.com/corejslib/core/commit/77288fcab), [f86e8d2](https://github.com/corejslib/core/commit/f86e8d2df); 👬 zdm)

- \[PATCH] refactor: use http server .beginWrite() (● [6d60f34](https://github.com/corejslib/core/commit/6d60f34a0); 👬 zdm)

- \[PATCH] refactor: use result.setMeta() (● [250a1b2](https://github.com/corejslib/core/commit/250a1b2d9); 👬 zdm)

- \[PATCH] refactor: use segmented tree in ranges (● [b3b94d6](https://github.com/corejslib/core/commit/b3b94d66f); 👬 zdm)

**Other changes:**

- build(deps): bunp adm-zip@^0.6.0 (● [f40d3ea](https://github.com/corejslib/core/commit/f40d3ea4e); 👬 zdm)

- build(deps): bunp npm@>=12.0.1 (● [30e00d6](https://github.com/corejslib/core/commit/30e00d6e4), [8548be3](https://github.com/corejslib/core/commit/8548be376); 👬 zdm)

- style: lint (● [a0cef18](https://github.com/corejslib/core/commit/a0cef185c), [e1a6a1c](https://github.com/corejslib/core/commit/e1a6a1c82); 👬 zdm)

Compare with the previous release: [v8.1.8...v8.2.0](https://github.com/corejslib/core/compare/v8.1.8...v8.2.0)

### v8.1.8 (2026-07-09)

**Bug fixes:**

- \[PATCH] fix: unpin npm\@11 (● [47b8c07](https://github.com/corejslib/core/commit/47b8c0723); 👬 zdm)

Compare with the previous release: [v8.1.7...v8.1.8](https://github.com/corejslib/core/compare/v8.1.7...v8.1.8)

### v8.1.7 (2026-07-09)

**Bug fixes:**

- \[PATCH] fix: unpin npm\@11 (● [2062ea3](https://github.com/corejslib/core/commit/2062ea307); 👬 zdm)

Compare with the previous release: [v8.1.6...v8.1.7](https://github.com/corejslib/core/compare/v8.1.6...v8.1.7)

### v8.1.6 (2026-07-09)

**Bug fixes:**

- \[PATCH] fix: pin npm\@11 (● [af534d0](https://github.com/corejslib/core/commit/af534d04e); 👬 zdm)

Compare with the previous release: [v8.1.5...v8.1.6](https://github.com/corejslib/core/compare/v8.1.5...v8.1.6)

### v8.1.5 (2026-07-09)

**Bug fixes:**

- \[PATCH] fix: fix npm api (● [15f2f3a](https://github.com/corejslib/core/commit/15f2f3aca); 👬 zdm)

Compare with the previous release: [v8.1.4...v8.1.5](https://github.com/corejslib/core/compare/v8.1.4...v8.1.5)

### v8.1.4 (2026-07-09)

**Bug fixes:**

- \[PATCH] fix: fix npm api (● [b74936b](https://github.com/corejslib/core/commit/b74936b90); 👬 zdm)

Compare with the previous release: [v8.1.3...v8.1.4](https://github.com/corejslib/core/compare/v8.1.3...v8.1.4)

### v8.1.3 (2026-07-09)

**Bug fixes:**

- \[PATCH] fix: fix npm api (● [2115ea8](https://github.com/corejslib/core/commit/2115ea818); 👬 zdm)

Compare with the previous release: [v8.1.2...v8.1.3](https://github.com/corejslib/core/compare/v8.1.2...v8.1.3)

### v8.1.2 (2026-07-09)

**Bug fixes:**

- \[PATCH] fix: fix npm api (● [d4e575a](https://github.com/corejslib/core/commit/d4e575a75); 👬 zdm)

Compare with the previous release: [v8.1.1...v8.1.2](https://github.com/corejslib/core/compare/v8.1.1...v8.1.2)

### v8.1.1 (2026-07-09)

**Bug fixes:**

- \[PATCH] fix: fix npm api (● [4ce8280](https://github.com/corejslib/core/commit/4ce82801a); 👬 zdm)

**Other changes:**

- build: update engines (● [b3bd996](https://github.com/corejslib/core/commit/b3bd996b1); 👬 zdm)

Compare with the previous release: [v8.1.0...v8.1.1](https://github.com/corejslib/core/compare/v8.1.0...v8.1.1)

### v8.1.0 (2026-07-08)

**New features:**

- \[MINOR] feat: add ip ranges iterator (● [8c3b97a](https://github.com/corejslib/core/commit/8c3b97a01); 👬 zdm)

Compare with the previous release: [v8.0.0...v8.1.0](https://github.com/corejslib/core/compare/v8.0.0...v8.1.0)

### v8.0.0 (2026-07-06)

**Migration notes:**

See the list of the breaking changes below for details.

**Breaking changes:**

- \[MAJOR] feat!: bump major release (● [dc3cb51](https://github.com/corejslib/core/commit/dc3cb518f); 👬 zdm)

**Other changes:**

- style: refactor code (● [99ddb1c](https://github.com/corejslib/core/commit/99ddb1cc9); 👬 zdm)

Compare with the previous release: [v7.235.4...v8.0.0](https://github.com/corejslib/core/compare/v7.235.4...v8.0.0)
