# CityMETER Shophouse for Rent 0.1.1 — verification

**Release 0.1.1 (2026-12-25, cache tag `20261225-r2`):** citymeter-shell 0.7.8 (25 files; the picker lists 47 demos). `npm test`: 211 pass, 0 fail. The data files are those of release 0.1.0; everything below was recorded for that release unless it says otherwise.

Release 0.1.0 (cache tag `?v=20261225-r1`), the first release of this demo: the code of CityMETER · Office
(montri-th/office @610f14a) carried to shophouse listings with the demo hub's recipe; citymeter-shell 0.7.7.
Results are from 2026-12-25 (Asia/Bangkok), on the generated tree before any commit. Local results are not proof of a
live release: section 6 stays empty until the page is published.

## 1. Data build

- Master: CityMETER Shophouse for Rent Thailand — Research Master 2026-12-18 (`research.TH.shophouse_for_rent`), tabs `01_LISTINGS` and `02_SOURCES`, one xlsx export kept outside
  the repository: SHA-256 `71f69bbfeee520fb2f2135de8fd36fcf02ad706b90c3eb4d0abb4dfcdc3012fe`, 182,346 bytes, read 2026-12-24.
- Rows: the register holds 53 listings (13 pass the sheet's count rule, `dataset_status = verified`) ·
  7 from 3 source site(s) the sheet records as not allowing outside use are not written at all (2 of them pass) ·
  46 rows in `data/listings.json` · 1 duplicate(s) shown under the listing repeated, in no total.
- The two numbers of the headline: **45 listings in the research register · 11 pass the sheet's count rule** ·
  34 wait for a check (older 4 · street_sign 20 · needs_check 10).
- Places: 11 provinces, 12 districts; every row names its district (0 at province only). The builder stops
  on a row without a province: this export has none.
- Points (46 rows): the listing's own pin 12 (listing's map 10, research team's check 2) ·
  position not verified 22 (camera of the street image 21, road level 1) · no point 12.
  No point lies outside its row's province; no area-level reference point is in the export.
- Asking amounts: 22 of 45 listings (11 among those that pass).
- Links: 10 portal pages published; 11 held (the address of the page carries the listing's own words, or cannot be read): the
  site is named without a link. No link into street imagery.
- Rights: built with `--facts-for yes,unclear` at the owner's request (`meta.rights.override` = true, wording
  `override`). The sheet records the source right of the rows shown as: unclear 46. Never a
  permission a source gave.
- The master's own conditions before a public demo (its tab `00_README`): the right to publish checked against 02_SOURCES and a coordinate on every row.
  Where this release stands: 46 of the 46 rows shown come from sources not checked yet; 12 of the 46 rows shown have no point.
  **Not met**: the page shows every listing at the owner's request, and the sheet's line stands as written.
- For the research sheet (`data/build-report.json` `checks`; nothing is patched in `data/`):
  - `link.listing_words`: 10 — SFR-TH-ubon-001, SFR-TH-ubon-004, SFR-TH-ubon-005, SFR-TH-warin-001, SFR-TH-surin-001 …
  - `link.unreadable`: 1 — SFR-TH-roiet-003
  - `listedWithoutCoordinate`: 5 — SFR-TH-ubon-001, SFR-TH-ubon-002, SFR-TH-ubon-004, SFR-TH-lomsak-001, SFR-TH-ubon-010
  - `noCheckedDate`: 1 — SFR-TH-roiet-202
  - `sharedPoint`: 1 — SFR-TH-ubon-206 + SFR-TH-ubon-207

## 2. Tests, checker and colour parity

- `npm test`: **204 pass, 0 fail** (204 tests: the data contract and the show-all rule, rights and privacy of every row,
  points and their cue, views in Thai and English, the first finding, the area context, release consistency, publication
  hygiene, and the tests the demo kind carries — camera, massing, building join, map style, shell).
- `node <hub>/scripts/check-new-demo.mjs . --family <another demo>`: all 10 checks pass.

```
PASS files        14 files
PASS shell        24 files of citymeter-shell 0.7.7
PASS discovery    robots noindex, nofollow
PASS languages    citymeter:languages = th en
PASS versions     versions {"package":"0.1.0","designIntent":"0.1.0","brief":"0.1.0"} · cache tags in index.html 20261225-r1 · releaseTag 20261225-r1 · delivery.cacheTag ?v=20261225-r1
PASS identity     citymeter-shophouse-rent · Shophouse for Rent · https://montri-th.github.io/shophouserent/ · citymeter-shophouserent-theme
PASS trend        uses ./shell/trend.js · own files 0 · context sets population
PASS trend-files  no file of its own
PASS hygiene      no spreadsheet, no private id
PASS budget       107 files on the portal · budget 250 · assets/js/vendor/ and root .css count twice
```

- `node scripts/check-lds-parity.mjs --lds <LDS 0.9.7 file>` against the file with SHA-256 `d3085cbc0a50195f1cbf0c77b1d77c0d19b84364daf2948eb367348d65432d96`:
  **130 ok, 0 failed** (`count` and `price` LUTs, anchors, scale versions, `dataState`, series fills, theme tokens, cue order).

## 3. Privacy checks from outside the tree

A script kept outside the repository read the public master export and every file of this tree, and found:

- none of the 2 telephone-like strings the master holds (as written, and as bare digits);
- none of the 7 ids of rows whose source allows no outside use, and none of the 6 names and hosts of
  their sites; the rows of the file are exactly the 46 rows of the master whose source may be shown;
- no text of a column the method never publishes (titles, addresses, notes, reasons, terms: 206 cells looked for, also inside
  the decoded links);
- nothing in a data row that reads as a telephone number, an e-mail address, a LINE id or a social account.

The research team's private contact files were not opened. `tests/data.test.js` repeats the pattern checks on every run.

## 4. Local render (before publication)

Playwright + headless Chrome + MapLibre GL JS 5.6.2 in the build container, this tree served beside CityMETER ·
Administrative Area. The page asked for 3 outside hosts (s3.amazonaws.com, tiles.openfreemap.org, unpkg.com): each was answered inside the harness
(the MapLibre bytes of the npm package, an empty basemap, a flat terrain tile) and nothing else could leave the machine.
So these frames check layout, copy and data — **not** the basemap, the 3D buildings or the building a pin is joined to.

| view | what | size · theme · language | ready (ms) | console errors | failed local requests | i18n missing |
|---|---|---|---|---|---|---|
| `th-desktop-light` | first screen | 1440 × 900 · light · th | 1,424 | 0 | 0 | 0 |
| `en-desktop-dark` | first screen | 1440 × 900 · dark · en | 3,619 | 0 | 0 | 0 |
| `th-phone-light` | first screen | 393 × 740 · light · th | 953 | 0 | 0 | 0 |
| `en-phone-dark` | first screen | 393 × 740 · dark · en | 1,314 | 0 | 0 | 0 |
| `x-th-area` | a district | 1440 × 900 · light · th | 1,987 | 0 | 0 | 0 |
| `x-en-area` | a district | 1440 × 900 · light · en | 4,032 | 0 | 0 | 0 |
| `x-th-listing` | a listing with its own pin | 1440 × 900 · light · th | 4,147 | 0 | 0 | 0 |
| `x-en-listing` | a listing with its own pin | 1440 × 900 · dark · en | 5,215 | 0 | 0 | 0 |
| `x-th-listed` | filter: passes the count rule | 1440 × 900 · light · th | 3,345 | 0 | 0 | 0 |
| `x-th-review` | filter: waits for a check | 1440 × 900 · dark · th | 4,517 | 0 | 0 | 0 |
| `x-en-review-phone` | filter: waits for a check, sheet open | 393 × 740 · light · en | 4,623 | 0 | 0 | 0 |
| `x-th-unverified` | a listing whose position is not verified | 1440 × 900 · light · th | 4,034 | 0 | 0 | 0 |
| `x-en-unverified-phone` | a listing whose position is not verified, sheet open | 393 × 740 · light · en | 3,455 | 0 | 0 | 0 |
| `x-th-duplicate` | a duplicate listing | 1440 × 900 · light · th | 5,412 | 0 | 0 | 0 |
| `x-en-duplicate-parent` | the listing a duplicate repeats | 1440 × 900 · dark · en | 3,394 | 0 | 0 | 0 |
| `x-th-nopoint` | a listing without a point | 1440 × 900 · light · th | 3,038 | 0 | 0 | 0 |
| `x-th-all-areas` | every area in focus | 1440 × 900 · light · th | 2,280 | 0 | 0 | 0 |
| `x-en-price` | the asking-amount measure | 1440 × 900 · light · en | 2,769 | 0 | 0 | 0 |
| `x-th-phone-area-full` | a district, sheet open | 393 × 740 · light · th | 4,627 | 0 | 0 | 0 |
| `x-th-table` | the table | 1440 × 900 · light · th | 4,030 | 0 | 0 | 0 |
| `x-en-chart` | the comparison chart | 1440 × 900 · light · en | 3,616 | 0 | 0 | 0 |
| `x-th-chart` | the comparison chart | 1440 × 900 · dark · th | 2,617 | 0 | 0 | 0 |
| `x-en-chart-phone` | the comparison chart | 393 × 740 · light · en | 1,556 | 0 | 0 | 0 |
| `x-th-phone-sheet` | first screen, sheet open | 393 × 740 · light · th | 3,046 | 0 | 0 | 0 |
| `x-en-phone-listing` | a listing with its own pin | 393 × 740 · dark · en | 892 | 0 | 0 | 0 |
| `x-th-province` | a province | 1440 × 900 · dark · th | 842 | 0 | 0 | 0 |
| `x-en-help` | the help dialog | 1440 × 900 · light · en | 912 | 0 | 0 | 0 |

- 27 views, all ready (slowest 5,412 ms: `x-th-duplicate`), no page error, no failed local request, no horizontal overflow,
  no clipped text, no text under 12 px, `window.__citymeterI18n.missing` empty on every English view.
- First screen, Thai: “45 รายการในทะเบียนวิจัย · 11 ผ่านเกณฑ์นับของชีต · 34 รอตรวจ 19 จาก 45 อยู่ใน อำเภอเมืองอุบลราชธานี อุบลราชธานี”.
- First screen, English: “45 listings in the research register · 11 pass the sheet’s count rule · 34 wait for a check 19 of 45 are in Mueang Ubon Ratchathani, Ubon Ratchathani”.
- Every view was looked at as an image — the four required views (Thai desktop light, English desktop dark, Thai 393 px
  light, English 393 px dark) at full size, the others at full size or on contact sheets: the headline gives both numbers,
  every listing carries its status, a position the sheet has not verified is the hollow mark with its label in the legend
  and in the listing, a duplicate sits under the listing it repeats, and the area's context (people in the civil register) shows for the
  country, a province and a district.
- Names that stay in Thai on the English page: road names, as the research sheet writes them (2 seen in these views).

## 5. Not verified

- The live page: nothing is published. `npm run handoff:manifest` and `npm run verify:live` were not run.
- The basemap, the 3D city, terrain and the join of a pin to an OpenStreetMap building: the tile hosts are not reachable
  in the build container (section 4).
- A real phone, touch gestures, Safari and Firefox; a keyboard-only walk and a screen-reader pass of this release.
- The area's context on the live site: here it was read from a local copy of CityMETER · Administrative Area.
- The listings themselves: no listing page and no street image was opened for this build; statuses, amounts and points are
  the research sheet's, as read on 2026-12-24.
- The right to publish from each source: the research sheet has not checked it (section 1).
- The family menu and the hub: this demo is not in the list of demos of citymeter-shell 0.7.7 (`js/shell/datasets.js`), so no other
  demo's menu leads here yet; the hub page was not opened.

## 6. Live release

Not published.
