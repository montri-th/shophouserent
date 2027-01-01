# CityMETER Shophouse for Rent 0.3.0 — verification

**Release 0.3.6 (2027-01-01, cache tag `20270101-r5`):** citymeter-shell 0.16.0. The menu lists Condo for Sale, Condo for Rent and House for Sale, a link to a condominium or an estate of theirs opens it, and the list of what opens, grows or closes near a place names the place itself “here”. Where the basemap maps no building, the grey CityMETER building under the coloured one of the open place is no longer drawn: it flickered through it. Otherwise this page looks and works as before. This demo's own tests pass.

**Release 0.3.5 (2027-01-01, cache tag `20270101-r4`):** citymeter-shell 0.15.0. A map that cannot start says why in plain words, a part of the page whose files a site does not hold leaves itself out, the market section says where a register does not reach, and a new block in it lists what opens, grows or closes near the place, each row with its year and the page it was read from. Otherwise this page looks and works as before. This demo's own tests pass.

**Release 0.3.4 (2027-01-01, cache tag `20270101-r1`):** citymeter-shell 0.14.0. The line under the answer that says use is counted also names the page of terms of use of the data. Otherwise shared code only: this page looks and works as before. This demo's own tests pass.

**Release 0.3.3 (2026-12-31, cache tag `20261231-r7`):** citymeter-shell 0.13.0. Shared code only: this page looks and works as before. This demo's own tests pass.

**Release 0.3.2 (2026-12-31, cache tag `20261231-r5`):** citymeter-shell 0.12.0: how much the page is used is counted in totals, without knowing who; a line under the answer says what is counted and turns it off. No data file changes. This demo's own tests pass.

**Release 0.3.1 (2026-12-31, cache tag `20261231-r1`):** citymeter-shell 0.11.0: a name typed opens what it means, every view has a short link to send, a place can be kept and set beside another, and the market section says its findings as cards with the people who live round a point. No data file changes. This demo's own tests pass.

**Release 0.3.0 (2026-12-30, cache tag `20261230-r1`):** the research sheet of 30 December: 1,272 listings in 63 provinces, 1,087 of them checked, 568 with a price per unit. 437 rows from 22 sites that ask for permission first, or whose terms could not be read, are not in the file. Every listing seen on a site carries the site's name and a link to its own page (1,259 of 1,280 rows; the rest are signs seen in street imagery). This demo's own tests pass (303 / 303), and the demo hub's check of a new demo passes.

**Release 0.2.7 (2026-12-26, cache tag `20261226-r1`):** citymeter-shell 0.10.1: the dataset picker lists Non-bank, in Location. No data file changes. This demo's own tests pass.

**Release 0.2.5 (2026-12-25, cache tag `20261225-r8`):** no link to GitHub on the page or in the documents it opens. No data file changes; this demo's own tests pass. The record of release 0.2.4 follows.

**Release 0.2.3 (2026-12-25, cache tag `20261225-r6`):** citymeter-shell 0.8.2: the dataset picker also lists Road Accessibility, in Living. No page module, data file or asset changes; this demo's own tests pass. The record of release 0.2.2 follows.

**Release 0.2.2 (2026-12-25, cache tag `20261225-r5`):** citymeter-shell 0.8.1: the dataset picker also lists Resident, in Living. No page module, data file or asset changes; this demo's own tests pass. The record of release 0.2.1 follows.

**Release 0.2.1 (2026-12-25, cache tag `20261225-r4`):** citymeter-shell 0.8.0 (23 files in `js/shell/`, `subareas.css` and the shared test; the page does not use the new parts yet). `npm test`: 275 pass, 0 fail. The data files and the page are those of release 0.2.0; everything below was recorded for that release unless it says otherwise.

Release 0.2.0 (cache tag `?v=20261225-r3`). Results are from 2026-12-25 (Asia/Bangkok), on the tree of the release before it was
committed. Local results are not proof of a live release: section 6 stays open until the page is published and looked at.

## 1. Data build

- Master: CityMETER Shophouse for Rent Thailand — Research Master 2026-12-18 (`research.TH.shophouse_for_rent`), tabs `01_LISTINGS`, `02_SOURCES` and, of `17_SV_VIEW`, the camera's point and heading. One xlsx export kept outside the repository: SHA-256 `075e54436a07567e2792ec9bdd5875791469a6e2dd13c5f0f64739323b4647e0`, 192,851 bytes, read 2026-12-25.
- `scripts/build-data.py … --facts-for yes,unclear`, strict (no `--interim`): passes. It stops on a value without a rule, an amount that is a text but not one number, a price per unit that differs from the sheet's by more than 1 baht, and a row whose source right is not recorded: none in this export.
- 82 rows in the register · 10 not written (sources that allow no outside use, 3 sources) · 0 left out (page gone) · 72 rows written, 1 of them a duplicate · 71 listings counted: 11 pass the sheet's count rule, 60 wait (older 4, street_sign 20, needs_check 36).
- Price: 49 listings state an amount · 40 have a price per unit (units stated 33 · counted in a photograph 0 · frontage ÷ 4 m 7) · 9 keep a whole amount for unknown units · a price in 17 of 22 provinces and 29 of 34 districts.
- Dates: listed 4 · updated 4 · sv_image 20 · page_live 42 · checked 1 · groups fresh 25 · live 42 · older 4.
- Points (rows written): pin 15 · not a pin 33 · no point 24 — by what the point is: camera 21 · landmark 7 · listing_map 13 · named_road 4 · road 1 · team_check 2. Cameras with a heading: 21.
- The documents that carry figures are written from the data by `scripts/build-docs.mjs`; `tests/release.test.js` fails while they are out of step.

## 2. Tests and checks

- `npm test` (node --test): 255 pass, 0 fail.
- Hub checker (`check-new-demo.mjs . --family <a sibling demo>`): all 11 checks pass; 122 files on the portal (budget 250).
- `scripts/check-lds-parity.mjs` against the approved LDS 0.9.7 file: 130 ok, 0 failed.
- A mutation run on an earlier tree of this release (before the comparison block was added): 11 of 11 deliberate breaks were caught. Not repeated on the final tree.

## 3. Listings tied to a building

Measured with the page's own module (`js/listing-building.js`) on CityMETER Building V4 tiles round every row that may be tied (a street camera with its heading, or the listing's own pin). OpenStreetMap buildings could not be read where this was built; the page reads OpenStreetMap first, so the live share can differ.

- 36 rows may be tied: camera 21 · pin inside a footprint 7 · nearest footprint within 25 m of the pin 6 · none 2 → 34 of 36 tied.
- Never tied by rule: 12 rows with an approximate position (road, named_road, landmark, coarse) and 24 rows without a point.
- Tied to none: SFR-TH-yala-201 (the sign was not found again); SFR-TH-chonburi-002 (no footprint within 25 m of the pin).
- Rays longer than 30 m (worth a look in the sheet): SFR-TH-chumphon-202 56.2 m.
- Agreement where a row has two kinds of evidence (camera and its own pin): 1 of 1 give the same building.

## 4. Rendered pages

- Harness: Playwright with the pinned MapLibre 5.6.2 bytes, software WebGL, the page served beside its two sibling demos. The basemap host is not reachable there: no roads and no OpenStreetMap buildings in the pictures; CityMETER Building V4 tiles are real.
- Looked at: country, one province, one district and one listing with its building, in Thai 1440×900 (light; dark rendered and spot-checked) and English 393×740; before the last data round also the chart, the table, the help, the count measure, a street-camera row, a row with a whole amount, a row whose sign was lost and a duplicate.
- Checked by script on every view: no page error, no failed request for a file of the site, no horizontal overflow, no clipped text, no text under 12 px, no Thai left on an English page outside a name marked as Thai, no price tag or area label over another or over a control.
- An opened building is framed with its surroundings: the camera stops at zoom 17.6 (a row of 15–45 m then takes about 7–12 % of a 1,037 px wide map, about a fifth to a third of a phone's width; measured on the pictures by eye).
- Limits: software rendering leaves a strip without map as tall as an opaque tray over the canvas (an artefact of the harness); animation was off (reduced motion).

## 5. Not verified

- OpenStreetMap buildings, roads and place names under the data (not reachable from the build machine).
- The live page, a real phone, a screen reader.
- The right to publish from each source: the research sheet still records every source shown as not checked (72 of 72 rows); the page shows the facts at the owner's request and says so.
- The house number of any building a listing is tied to.

## 6. Live release

Open: fill in after publishing (`npm run verify:live`, then the live page in both languages on a desktop and a phone).
