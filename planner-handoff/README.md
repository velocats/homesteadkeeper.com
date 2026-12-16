# Planner handoff

Everything Codex needs to add a free printable-planner page to this Astro site.

- **`CODEX_PROMPT.md`** — the task. Give this to Codex. It is self-contained and tailored to
  this repo (Astro, `src/pages`, `Layout.astro`, `site.ts`, `global.css`, the existing form).
- **`assets/`** — ship-ready files:
  - `Homestead-Keeper-Planner.pdf` — the final 32-page printable (goes in `public/planner/`).
  - `preview/*.png` — page previews for the on-page gallery.
  - `qr.png` — QR to homesteadkeeper.com (optional).
- **`content/`** — the source copy for every section, in the planner voice (human, no em-dashes).
- **`build/`** — the generator that produced the PDF (`build_planner.py` + `img/`) and the
  fully self-contained `planner-full.html`. Only needed if the planner copy changes.

Design source of truth for the planner itself lives with the app repo at
`HomesteadKeeper/HOMESTEAD_PLANNER_SPEC.md` and `HomesteadKeeper/planner/`.

## Free planner expansion · initiative plan

**Phases 1–6 approved. Phase 7 published and verified, notification delivery unconfirmed, 16 December 2026.** The handoff above describes the original edition. This section is the working plan for its successor. The owner’s seven-phase brief governs approvals. Keep access free and registration-free. Preserve /planner/, /planner/Homestead-Keeper-Planner.pdf and all five existing printable pages and PDFs.

### Phase 7 · Published 16 December 2026

Revision 5afe4a9 on main was deployed by [GitHub Pages](https://github.com/velocats/homesteadkeeper.com/actions/runs/49906768738) at 21:16 UTC. The 74-page build passed the CSS audit with three existing legacy printable color warnings.

- [Complete Homestead Planner](https://homesteadkeeper.com/planner/) · [59-page PDF](https://homesteadkeeper.com/planner/Homestead-Keeper-Planner.pdf)
- [Household Preparedness Planner](https://homesteadkeeper.com/planner/household-preparedness/) · [26-page PDF](https://homesteadkeeper.com/planner/household-preparedness-planner.pdf)
- [Seven-page Companion Guide](https://homesteadkeeper.com/planner/planner-companion-guide.pdf) · [13 individual printables](https://homesteadkeeper.com/planner/#focused-logs)

**Production verification.** All 67 sitemap URLs returned the new navigation and correct canonical URLs, including all 58 pre-launch entries. Verified robots and sitemap index, homepage, mobile menu, 15 resource pages at widths from 320 to 1440 px, expanded previews, download controls and published privacy wording. All 16 public PDFs matched the local files byte for byte, including both working planners’ guide links, App Store targets and decoded QR destinations.

**Notification follow-up.** One mobile download click on Household Preparedness was labeled [TEST - launch verification, exclude from counts]. The PDF matched. The browser initiated one FormSubmit notification but received no response. A separate OPTIONS connectivity check also timed out. Check the support mailbox before any further testing. Email delivery remains unconfirmed.

**After launch.** Configure Apple campaigns when approved links are available. After Preparedness and Operating Manual ship publicly, verify the released UI, feature availability and Free/Pro limits before refreshing the website, planner closing pages and related worksheet copy.

### Phase 6 · Website and downloads

**Local preview.** Run `npm run build` then `npm run preview -- --host 127.0.0.1 --port 4321`. Start at [Free Planners](http://127.0.0.1:4321/planner/) or [Household Preparedness](http://127.0.0.1:4321/planner/household-preparedness/). Local previews suppress email notifications.

**Permanent routes** under `https://homesteadkeeper.com/planner/`:

- Existing index and `Homestead-Keeper-Planner.pdf` (59 pages). Preserve the original download and focused-logs anchors.
- New `household-preparedness/` and `household-preparedness-planner.pdf` (26 pages). Both planner pages and PDF introductions link to `planner-companion-guide.pdf` (7 worked examples). The guide URL was verified in production.
- Each worksheet slug has a trailing-slash landing page and a sibling PDF with the same slug plus `.pdf`. Existing slugs are `egg-production-log`, `equipment-maintenance-log`, `homestead-maintenance-checklist`, `garden-planting-harvest-log` and `farm-sitter-handoff-checklist`.
- New slugs are `emergency-water-calculator`, `emergency-water-storage-inventory`, `emergency-food-calorie-calculator`, `pantry-food-storage-inventory`, `emergency-supplies-inventory`, `inventory-restocking-worksheet`, `garden-bed-layout-planner` and `household-operating-manual`. The last includes MORE. No redirects needed.

**Discovery.** Shared PlannerLanding and src/data/printables.ts drive the new pages, gallery images and related links. Home, features, guides, printable pages and Free Planners navigation expose the collection. Titles and page text target printable homestead plans, household emergency binders, food and water calculations, inventory, garden layouts and operating instructions. No search-volume assumptions. Verified unique titles, canonical paths, CreativeWork data, social metadata, preview expansion and sitemap presence on 15 resource pages. Checked 320–1440 px widths and 16 local PDF responses. Confirmed the five prior PDFs are unchanged and worked examples remain outside working downloads. Rechecked Apple’s public 2026.12.10 listing and both QR destinations.

**Measurement.** PrintableAction sends FormSubmit the resource, action and corresponding subject once per action and resource per production page load. Removed ipify and explicit IP, URL, visitor referrer, timestamp and browser fields. Omit credentials and limit the referrer to origin. FormSubmit and hosting infrastructure still receive ordinary network metadata. The privacy page describes this. Mock requests verified payloads and deduplication without sending mail. Email delivery remains unverified. Count these as button clicks. Count direct PDF requests separately only if hosting reports them. Neither proves completion. Website App Store clicks are uninstrumented.

**Campaign decision.** Current Apple URLs have no campaign tokens. If desired, obtain Apple-generated URLs for each working PDF, each planner landing page and a worksheet landing-page group, splitting high-interest sheets as needed. The guide and standalone PDFs have website footers only. A dedicated Apple destination there would require an approved link placement. Keep QR codes matched to their edition’s badge. [Apple campaign reporting](https://developer.apple.com/help/app-store-connect/view-app-analytics/manage-campaigns/) uses provider and campaign tokens, a 24-hour first-download window and minimum reporting thresholds. Use aggregate results only.

**Publication checklist.** Completed in Phase 7. Campaign setup was deferred by owner decision. See the notification follow-up above.

### Phase 5 · Reviewed editions with Phase 6 links

| Local review PDF | Pages | Bytes |
|---|---:|---:|
| [The Complete Homestead Planner](Complete-Homestead-Planner.pdf) | 59 | 1,375,025 |
| [The Household Preparedness Planner](Household-Preparedness-Planner.pdf) | 26 | 920,384 |
| [Homestead Keeper — Planner Companion Guide](Homestead-Keeper-Planner-Companion-Guide.pdf) | 7 | 510,476 |

**Regeneration.** From the website root run `PLANNER_PYTHON=~/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python node planner-handoff/build/pilot/build.mjs` with macOS, Georgia, Node 22.23.5, the site's installed Playwright and Chrome (tested with Chromium 159). CHROME_PATH optionally selects the executable. Core Image via osascript generates the QR. bookmarks.py uses pypdf 6.21.4 to set metadata and section navigation independently of tagged headings. PLANNER_PYTHON selects the installed interpreter with pypdf and defaults to python3. The build replaces the three full PDFs in planner-handoff, writes public/planner downloads and uses Poppler pdftoppm on PATH to render local previews. Run the site build afterward. The five original printable sources retain their existing generate:logs workflow. Keep the same browser and fonts for consistent layout. Timestamps can differ.

**Shared source.** In [build/pilot](build/pilot/), editions.mjs controls page order, linked contents and audience-specific closings. content.mjs and worksheets.mjs define the worksheets. Only guide.mjs supplies Willow Lane answers. layout.mjs, print.css and landscape.mjs render all editions. The revised pilot PDFs remain historical review copies.

**Final allocation.** Complete 1–3 opening, 4–11 year and seasons, 12–15 garden, 16–20 animals, 21–24 orchard, bees and preservation, 25–31 property and equipment, 32–33 projects and money, 34–56 shared readiness, 57–58 review and notes, 59 app. Household 1–2 opening, 3–25 shared readiness, 26 app. Guide order is BED, WATER, FOOD, FEED, POWER, RESTOCK and MANUAL.

**Changes.** MORE after MANUAL adds one page to each approved working count. Reprint PANTRY, STORE and STOCK for continuation by resource, allocation and unit. Carry the prior subtotal once, then replace the calculator balance with the final total. FOOD and PANTRY support reliable weight-based nutrition data. Goals include 3/7/14/30/60/90 days and custom durations. The approved splits add ORCHARD, WOODS, SYSTEM and PET alongside TREE, LAND, POWER and FEED.

**High · calculation corrections.** RESTOCK now adds each requirement less only its confirmed overlap with earlier rows. The desired minimum applies to the same accessible pool. A 14-unit goal plus a 4-unit kit needs 14, 16 or 18 for full, half or zero overlap. Tested simultaneous kits, separate reserves and inaccessible locations independently. PET and FEED use only the allocated share of each lot. Remove animal water once only if still included in the household count.

**Medium · continuation.** PANTRY, STORE and STOCK distinguish unknown, partial, excluded and zero quantities. Changes require recalculation from the original lot through every subsequent transfer. Three-sheet checks covered an unknown opening balance, excluded lots, a resolved count and later consumption. The guide now reconciles a weighed dry-food amount with the package row.

**Navigation and verification.** Regenerated twice with identical grayscale page renders. Reviewed all 92 pages, 80 contents destinations, 23 matching shared worksheets, both QR codes, 13 distinct web destinations, metadata, tags and bookmark coverage. Minimum extracted text size 9 pt and side clearance 0.8 in. Browser access confirmed the FoodSafety.gov outage chart despite an automated HTTP 403. Public claims checked against the US App Store release 2026.12.10. Hold automated readiness, kit calculations and manual promotion pending public release verification. Some Chromium Type 3 glyphs caused font bounding-box warnings during extraction. Rendered checks and text extraction passed. Physical printing and handwriting are owner checks. Screen-reader operation and formal PDF accessibility conformance remain unverified.

### Phase 2 baseline · original proposal

The Phase 4 allocation and generated contents supersede the following proposed page numbers.

**A · The Complete Homestead Planner, 54 pages.** Page 1 cover, 2 welcome and how to start with one season, select repeats and keep a binder, 3 linked contents. Pages 4–11 year and seasons, 12–15 garden, 16–20 animals, 21–22 orchard and bees, 23 preservation, 24–28 property and maintenance, 29–30 projects and finances, 31–51 household readiness, 52–53 annual review and notes, 54 paper-to-app guide. The readiness section also serves as the everyday pantry, inventory and household operations section. Cross-list it under those headings in contents.

**B · The Household Preparedness Planner, 24 pages.** Page 1 cover, 2 welcome, linked contents and a quick start for renters, families and homeowners. Start with one likely disruption, count what is already available and choose one next action. Pages 3–5 household and goals, 6–11 food, water, animals and power, 12–16 supplies and kits, 17–22 people and instructions, 23 review, 24 optional app introduction. Skip animal or equipment pages when irrelevant.

The registry below is the detailed contents list in page order. Each ID owns one definition including prompts, units, instructions, references and optional app mapping. Editions select IDs and supply pagination, links and introductory copy. Keep IDs independent of titles, page numbers and URLs. Seasonal pages are four uses of one definition with different prompts. Individual downloads may include extra blank rows and sections. Only the instructional guide supplies answers, keyed by worksheet ID. Reuse these IDs in later subject collections.

**Print rules.** Every detached sheet needs a plain title, intended task, date, subject or location, unit key, brief instructions and any formula, assumptions and source needed on that sheet. Use names and record IDs for cross-references. Provide a blank input for every carried total. Use US Letter, white writing areas, forest green headings, light grayscale-safe rules, the barn identity, at least 0.8 inch binding clearance, 9 pt or larger labels and roughly ⅓ inch writing rows. Prefer 4–5 columns, stacked blocks for longer records, full-width notes and one large grid for maps. Add space before shrinking type. Use unobtrusive page numbers and omit recurring sales footers.

**Registry key.** Each title identifies the worksheet. The next column gives audience and problem. Layout and fields follow. Counts use named units, money uses one labeled currency, dates include year, times include am/pm or 24-hour notation. A repeat unit identifies sheets intended for reprinting. “File” means maintain one current copy and date revisions. Download ratings are editorial estimates. **Keep** preserves an existing resource, **High** recommends a standalone, **Later** is a secondary opportunity, **Book** stays in the planners initially. ★ marks a recommended companion guide entry. All working copies are blank.

App mappings describe the specific digital benefit available for part of a task. **R** = released at the Phase 1 baseline, **V** = implemented in development, public release verification required, **U** = unsupported or unverified as a customer workflow. These are internal editing notes. Only reconfirmed R claims may appear in marketing.

### Complete planner worksheets

| A | ID · worksheet | Who and why | Layout, fields and instructions | Repeat · download | App benefit |
|---|---|---|---|---|---|
| 4 | HOME · Homestead profile | Owners and caretakers locating resources | Profile blocks for address, area in acres or ha, Places, buildings, utilities, access, key contacts and map references | File · Book | R Property keeps locations and mapped areas together |
| 5 | YEAR · Annual goals and work calendar | Households coordinating a year | Three priority cards with outcome, owner, deadline and budget, then 12 month boxes for milestones and dependencies | Year · Later | R Calendar brings dated reminders together. U annual scorecard |
| 6–9 | SEASON · Spring / Summer / Fall / Winter | Anyone distributing seasonal chores | One checklist per season with task, location, owner, due and done. Spring planting and storm contacts, summer water and harvest, fall storage and backup power, winter service and supply review. Adjust to local conditions | Season · High | R recurring reminders bring seasonal work back |
| 10 | MONTH · Monthly chores | People sharing work | Week bands, task, assignee, due, repeat interval, done and carryover | Month · High | R Today surfaces overdue work |
| 11 | WEATHER · Weather and frost log | Growers comparing conditions | Log date, site, high/low °F or °C, rain in or mm, event and effect. Mark actual last spring and first fall frost | Month/site · Later | R Weather & Seasons keeps dated observations |
| 12 | GROW · Growing season and planting schedule | Growers timing multiple crops | Season dates, local frost estimates and source, crop, bed, sow, transplant and harvest windows. Shift reference date by signed weeks × 7 days using crop guidance | Season · High | R Garden supports overlapping seasons and preserves earlier layouts |
| 13 | BED · Garden bed layout ★ | Gardeners fitting crops to space | Large grid, north, scale in ft or m per square, bed dimensions, paths, crop key, spacing and planned counts. Divide dimensions by scale to draw | Bed/season · High | R reuse bed layouts and assign one crop to several beds |
| 14 | SEED · Seed inventory | Growers avoiding duplicate orders | Variety, source/year, packets or seeds on hand, needed, order quantity and sow-by note. Order positive gap in matching units | Season · High | R Inventory groups seeds and records purchases |
| 15 | CROP · Garden planting and harvest log | Growers comparing yields | Crop, variety, bed and planted count, dated planting/care log and harvest date, amount, unit, use and next-season change. Sum by unit | Planting · Keep | R Garden maintains planting and harvest history |
| 16 | HERD · Herd, flock and feeding plan | Keepers organizing groups | Group, members/IDs, head count, pen, feed type, amount per group per feeding, unit, times/day, caretaker and supply ID. Multiply by feedings/day for daily group use | Group · High | R herds group animals and feeding logs deduct linked stock |
| 17 | ANIMAL · Individual animal and health | Keepers tracking care | ID, species, breed, birth, source, group and vet, then date, weight in lb or kg, observation, care given and follow-up | Animal · High | R animal history shows weight trends and care records |
| 18 | BREED · Breeding and birth record | Breeders tracking outcomes | Dam/group, sire, service dates, expected window and source, actual birth date, offspring IDs/count, outcome and follow-up | Breeding · High | R breeding records keep due dates and outcomes together |
| 19 | YIELD · Production record | Keepers tracking milk, wool or other outputs | Producer/group, product, date, amount, unit, use or sale and notes. Total one product and unit at a time | Product/month · Later | R production reports summarize recorded output |
| 20 | EGGS · Weekly egg production | Flock keepers spotting changes | Flock, week, laying hens, seven daily rows for collected, damaged, used/sold and observations. Sum collected separately from disposition | Flock/week · Keep | R log egg counts directly against a flock |
| 21 | TREE · Orchard plan and tree record | Orchardists tracking tree performance | Block/row sketch, tree ID, variety, rootstock, planting date and pollination notes, then dated care, harvest weight/unit and next action | Tree/block · High | R Orchard ties histories to trees and layouts |
| 22 | HIVE · Apiary and hive inspection | Beekeepers scheduling follow-up | Apiary, hive ID, location, inspection date, queen signs, brood, stores, concerns, action, honey weight/unit and next visit | Hive/visit · High | R hive history and reminders preserve inspection follow-up |
| 23 | BATCH · Preservation batch record | Preservers tracing stored food | Batch ID, food, method, tested recipe/source, date, container size, yield, storage location, lot ID and review date. Transfer yield to pantry once | Batch · High | R search finds preservation batches. V calorie entry for stored batches |
| 24 | MAP · Property and infrastructure map | Owners orienting helpers | Scaled grid, north, boundaries, access, buildings, water, fences, utility symbols and proposed work. Mark approximate distances in ft or m | Site · High | R Property maps boundaries, fence lengths and acreage |
| 25 | ASSET · Equipment inventory | Owners locating records | Asset ID, name, place, model/serial, purchase date/cost, warranty end, manual location and service interval in hours or months | Location · Later | R Warranty Countdown surfaces approaching dates |
| 26 | SERVICE · Equipment maintenance log | Operators anticipating repairs | Asset, meter unit, date, hours or mileage, service, parts, cost and next due. Add interval to last reading or date per manual | Asset · Keep | R service histories and reminders reduce missed maintenance |
| 27 | MAINT · Homestead maintenance checklist | Owners coordinating upkeep | Area, system, inspection, interval, last/next date, owner, completion and materials or professional help needed | Season · Keep | R reusable checklists attach to reminders |
| 28 | LAND · Forestry, wildlife and pests | Land stewards following changes | Two logs. Woodlot/trail, job, date, firewood amount/unit and location. Species/sign, date, place, impact, response and revisit | Area/season · Later | R Forestry and Wildlife & Pests organize observations by subject |
| 29 | PROJECT · Improvement plan and expenses | Owners comparing projects | Priority, reason, scope, milestones, owner and budget, then dated material/labor, quantity, unit price, actual and receipt ID. Sum quantity × price, subtract actual from budget | Project · High | R Projects keeps costs and materials with work |
| 30 | MONEY · Annual income and expenses | Households reviewing cash flow | 12 monthly rows, income, operating costs, project costs, net and source reference. Subtract both distinct costs from income, total columns. Post project costs once | Year · High | R Cost Summary consolidates costs. U full income reconciliation |
| 52 | REVIEW · Annual homestead review | Households deciding next year’s priorities | Goal, actual result in matching units, lessons, carryover, next priority and owner | Year · Book | R Garden Season and Production reports supply review figures |
| 53 | NOTES · Reusable field notes | Anyone capturing unusual events | Ruled page with subject ID, date, observation, action, owner and follow-up date | Subject · Book | R searchable Logbook retrieves earlier entries |

### Shared household worksheets

Use the same sheets in both editions. A household can start with a pantry count and a short goal. Each optional animal, off-grid or caretaker section stands alone.

| A / B | ID · worksheet | Who and why | Layout, fields and instructions | Repeat · download | App benefit |
|---|---|---|---|---|---|
| 31 / 3 | PEOPLE · Household profile | Families and individuals estimating needs | Household counts by need group, daily routines, accessibility, dietary and power dependencies, pets/livestock separately, helpers and review date | File · Book | V Household reuses adult and child counts. U full needs profile |
| 32 / 4 | RISK · Local risks and priorities | Renters and owners choosing what to prepare for | Scenario, likely disruption, who is affected, warning source, first action, backup, owner and due date | Scenario · Later | U risk ranking. R reminders schedule the chosen actions |
| 33 / 5 | GOAL · Readiness goals and gaps | Households setting attainable targets | Choose scenario and days, then resource, daily use/unit, target, available, gap and first step. Optional columns for 30/60/90-day comparisons. Use calculation rules below | Scenario · High | V Goal shows progress for one duration. U side-by-side comparison |
| 34 / 6 | FOOD · Emergency food calculator ★ | Households estimating food coverage | Need groups, people, adjustable kcal/person/day and subtotals. Label practice row, counted kcal, unknown items, days covered, goal and gap. Include dietary fit, preparation water and cooking constraints | Goal · High | V food days update from eligible inventory and household needs |
| 35 / 7 | PANTRY · Pantry and emergency food inventory | Anyone counting usable food | Stacked lot rows for ID, item, location, date/type, units remaining, servings/unit, kcal/serving or kcal/unit, subtotal and eligibility. Carry counted kcal once to FOOD | Shelf/location · High | R search stored records. V derive a third calorie field from two valid inputs |
| 36 / 8 | WATER · Emergency water calculator ★ | Households estimating stored coverage | People, adjustable gal or L/person/day, included uses, extra daily needs, target days, known drinking water, gap, container size and number to add | Goal · High | V water coverage updates from marked drinking-water stock |
| 37 / 9 | STORE · Water storage inventory | Anyone locating containers | Container ID, location, drinking-water designation, count, actual volume each, unit, filled/purchased date, review date and allocation. Sum count × actual volume by designation | Location · High | V distinguish drinking water from other supplies |
| 38 / 10 | FEED · Pet and livestock feed and water ★ | Pet owners and livestock keepers planning continuity | Separate pet and livestock blocks, group/count, feed type, daily feed and water per animal or group, source, stock IDs, allocated amounts, days and gaps for each. Note caregiver and resupply source | Group · High | R animal feeding deducts linked stock. U customer-facing animal readiness calculations |
| 39 / 11 | POWER · Fuel and backup power ★ | Households with backup systems | Critical load, device, run hours/day, documented rate/unit and load, fuel type, usable amount, daily use, duration, gap, maintenance/test date and fallback. Separate battery Wh and W inputs | Fuel/system · High | V days by fuel type and combined purchasing needs. U battery runtime |
| 40 / 12 | STOCK · Emergency supplies and general inventory | Anyone counting essentials | Item/lot ID, category, location, quantity/unit, low trigger, desired level, date/type and last count. Reference specialized food and water lots by ID only | Location · High | R Inventory groups stock and purchases. V desired levels support restock amounts |
| 41 / 13 | ROTATE · Expiration and rotation | Anyone reviewing dated stock | ID, date as labeled, date type, condition, review-by date, action, replacement and completion. Sort by next review, update original lot after action | Review cycle · High | V Use first and expired-stock disclosure flag items for review |
| 42 / 14 | RESTOCK · Restocking priorities ★ | Shoppers deciding what to buy | ID, unit, confirmed balance, desired level, goal/kit need, gap, pack size, packs to buy, priority, owner and purchased date | Shopping trip · High | V Below desired level, Low, Use first and Check first separate actions |
| 43 / 15 | KIT · Emergency kit allocation | Families packing home, vehicle or go-bags | Kit, holder/location, stock ID, required, assigned, physically verified, missing, review date and checker. Assignments reserve existing units | Kit · High | V kit checks reveal missing items and over-allocation |
| 44 / 16 | AID · First aid and essential supplies | Households checking access | Checklist for dressings, gloves, personal supplies, prescription refill contacts and device power. Record ID, location, quantity/unit, date, replacement action and owner. No dosing | Kit/review · High | V first aid kit checks. U clinical advice |
| 45 / 17 | CONTACT · Emergency contacts and communications | Families reconnecting | Local and out-of-area contacts, phones, alternate channel, alert source, check-in time, two meeting places, responsibilities and last test | File · High | V Operating Manual stores contacts. U message delivery |
| 46 / 18 | LEAVE · Evacuation plan | Households leaving together | Official trigger/source, destinations A/B, routes, transport, accessibility, pickups, animal arrangements, kit IDs, lead and drill date | Destination · High | V printable emergency instructions. U live routing |
| 47 / 19 | STAY · Sheltering in place | Households staying home safely | Hazard, local instruction source, suitable location, supplies, accessibility, communication, power fallback, decision to reassess and official all-clear source | Hazard · High | V manual holds procedures. U hazard-specific live guidance |
| 48 / 20 | DOCS · Essential documents | Households locating records | Document type, secure original and copy locations, authorized contact, renewal and review dates. Omit passwords, full account numbers and access codes | File · Later | R Pro attachments link documents to records. U secure credential vault |
| 49 / 21 | MANUAL · Household Operating Manual ★ | Residents and helpers locating utilities | System, location/map key, normal state, approved instruction reference, authorized operator, provider phone, when to call and review date. Separate water, electrical and fuel blocks | System/site · High | V Operating Manual links records and prints selected binder sections |
| 50 / 22 | CARE · Caretaker handoff | Sitters and trusted helpers covering routines | Coverage dates, timed routine, location, supplies, current issues, exceptions, who to call, confirmation and return notes. Keep expanded farm-sitter version | Handoff · Keep | R Property Handoff report supplies current property context. V linked manual routines |
| 51 / 23 | CHECK · Readiness review and action plan | Households closing gaps | Review date, resource, goal and actual in same units, unknowns, top three actions, owner, deadline, completion, next review and practice date | Review · High | V Needs attention highlights gaps. R reminders schedule follow-up |

### Calculation and counting rules

Include the applicable rules on each printable. Use one dated scenario and one unit per subtotal. Distinguish US gal and L, lb and kg, packages and servings. Convert before summing (1 US gal ≈ 3.785 L, 1 lb ≈ 0.454 kg). Preserve precision until display. Record zero only after counting. Mark missing inputs “?” and exclusions with a reason.

1. **Count once.** Give each physical lot one ID and one primary count in PANTRY, STORE or STOCK. Feed and fuel use STOCK. A preservation batch records production, then its remaining balance lives in PANTRY. KIT, AID, POWER, FEED and rotation sheets reference those IDs. Split a shared supply into allocations totaling at most the confirmed balance. A kit is a location or reservation within that balance. For an evacuation count only accessible stock. Reconcile moves, use and purchases at the primary record.
2. **Coverage.** For constant daily use, requirement = daily use × chosen days. Coverage = eligible stock ÷ daily use. Gap = max(0, requirement − eligible stock). Show whole days rounded down and purchases rounded up to the next available pack. For varying use sum daily requirements by period and count fully covered days in order. A known zero rate means no planned use. Unknown need or wholly unknown stock means coverage unknown. Partial known stock gives a lower bound on coverage and an upper bound on the gap. Flag unresolved entries before shopping. Compare 30, 60 or 90 days independently or enter any positive whole days. These are optional planning horizons. The development app uses Custom for 60 days.
3. **Food.** Sum people × their chosen daily kcal by group. Require a value for every included group. For each eligible lot use units remaining × kcal/unit, where kcal/unit = servings/unit × kcal/serving. Use the package total directly when supplied. Resolve conflicting labels before counting. A separate rough servings estimate divides compatible portions by planned portions/day. Keep it separate from calorie coverage. Identify foods that cannot be prepared or eaten in this scenario. Calorie totals alone do not establish nutritional adequacy.
4. **Water and animals.** Multiply people by selected daily water volume, then add only needs outside that allowance. CDC’s starting point is at least one US gallon per person daily for three days, with two weeks if feasible. Adjust to circumstances. Count only designated available drinking water toward drinking needs. Divide a positive gap by filled container volume and round up. For each animal group use caretaker or veterinarian estimates for the conditions. Multiply per-head feed and water rates by count once, or use the group totals directly. Calculate each compatible feed and water supply separately. Assign only each group’s share. Deduct that share from the people’s balance only if included there. Report the limiting supply.
5. **Power.** Sum hours/day × documented fuel/hour at the expected load for each fuel separately. Count a generator once across simultaneous loads. Use measured or manual values, with separate scenarios for different loads. For batteries, daily Wh = sum of W × hours/day by load. Divide usable delivered Wh by daily Wh for approximate days without recharge. Respect manufacturer limits and local guidance. Give no fuel storage or wiring instructions. Include the CDC carbon monoxide warning on detachable copies.
6. **Restock.** Low level triggers review. Desired level sets a target. Kit shortage = max(0, kit requirement − assigned usable amount). Reassign available stock first. Within each accessible pool sum the portions of requirements not already covered. Separate reserves and simultaneous independent uses have zero overlap. Apply the desired minimum to the resulting total. Subtract usable stock once. Resolve over-allocation and incompatible units before purchase. Prioritize immediate dependencies, then dated needs, then routine refills. Review past-date or questionable items separately against product guidance. Never infer usability from an app setting.

### Worked examples and downloads

Use **Willow Lane**, a fictional two-adult household with hens, for seven linked examples. These values illustrate arithmetic and recordkeeping only. All completed entries, calculations with fictional inputs and sample diagrams belong exclusively in the optional **Homestead Keeper — Planner Companion Guide**. Keep both working planners and every individual worksheet blank. Retain instructions, formulas, units, adjustable assumptions and sources. A single mention in each introduction is optional. Omit guide references from the worksheets. No application demo data is needed.

| ID | Example to show |
|---|---|
| FOOD | Chosen needs 1,900 + 2,100 = 4,000 kcal/day. A lot of 6 packages × 4 servings × 150 kcal = 3,600 kcal. Other eligible lots total 16,400 kcal. Together 5 days, leaving 8,000 kcal toward 7 days. |
| WATER | 2 people × 1 US gal/day × 7 days = 14 gal. 10 gal on hand includes 2 in a kit. Coverage 5 days, gap 4 gal or two 2-gal containers. Animal water is separate. |
| FEED | Four hens, observed group use 1 lb/day and 0.5 US gal/day. Separate stock of 6 lb and 4 gal gives 6 and 8 days. Seven-day gaps are 1 lb and 0 gal. |
| POWER | Illustrative manual rate 0.5 US gal/hour × 2 hours/day = 1 gal/day. 4 usable gal covers 4 days, leaving a 3-gal planning gap for a week. |
| RESTOCK | 10 gal includes 2 packed. Kit target 4, household goal 14, desired total 16. Move 2 into the kit from existing stock. Buy 6 gal to reach 16, of which 4 meet the household gap. |
| BED | Draw a 4 × 8 ft bed as 4 × 8 squares at 1 ft per square. Mark north, a path outside the bed and two labeled 4 × 4 ft crop blocks. |
| MANUAL | Water service, map W1, utility closet beside laundry. If a leak appears, call the property manager and refer to the posted provider instructions. Record who is authorized, backup contact and review date. |

**Standalone priorities** reflect expected usefulness and fit with existing resources. Search volume remains unverified.

1. WATER + STORE, FOOD + PANTRY, STOCK + RESTOCK, BED and MANUAL. Offer the calculator or form alone with an optional companion log.
2. FEED, KIT, ROTATE, GOAL + CHECK, POWER and CONTACT. Include a pet-only path and a livestock version using the same fields.
3. Remaining High entries as demand warrants. Keep all five existing downloads available throughout. Preserve the two-page farm sitter edition with additional space for locations and current issues.

**Acquisition and release checks.** Reserve a few contextual tips for BED, HERD and SERVICE in A. In B, describe relevant inventory or reminder benefits. Close A with transferring one plant or animal record and B with scheduling one review. Both closing pages should have a verified website link, App Store link and QR, with Pro labels for premium features. Recheck the [public listing](https://apps.apple.com/us/app/homestead-keeper-planner/id6778182157) before publication. Phase 1 found 2026.12.10 public and 2026.12.15 (30) pending verification. Hold every V benefit until confirmed in a public build, including newer local changes. Keep U benefits paper-only. Public Emergency Prep and development Preparedness use different names. Phase 1 found animal readiness deferred and no standalone serving-duration workflow in the customer interface.

### Source notes for the relevant sheets

Use compact source names with clickable references on each affected sheet, including separate downloads. Recheck current guidance when writing and during QA. These sources inform planning. Worksheet arithmetic and Willow Lane inputs are editorial examples.

- PEOPLE, GOAL, WATER, STORE and KIT use [CDC emergency water storage](https://www.cdc.gov/water-emergency/about/how-to-create-and-store-an-emergency-water-supply.html) and [Ready.gov supply checklist](https://www.ready.gov/sites/default/files/documents/files/checklist3.pdf).
- FOOD, PANTRY and ROTATE use [FDA label servings](https://www.fda.gov/food/nutrition-facts-label/serving-size-nutrition-facts-label), [USDA shelf-stable date labels](https://ask.fsis.usda.gov/article/Is-the-dating-of-shelf-stable-foods-required-by-federal-law) and [FoodSafety.gov outage guidance](https://www.foodsafety.gov/food-safety-charts/food-safety-during-power-outage).
- FEED, CARE and LEAVE use [Ready.gov pet planning](https://www.ready.gov/sites/default/files/2023-06/ready.gov_prepare-pets-for-disasters.pdf) and [Penn State Extension livestock response plans](https://extension.psu.edu/building-an-emergency-response-plan-for-livestock-producers).
- POWER and MANUAL use [CDC carbon monoxide guidance](https://www.cdc.gov/natural-disasters/psa-toolkit/avoiding-carbon-monoxide-poisoning.html), equipment manuals and local utility instructions. Record shutoff locations and authorization, leaving operation to provider guidance.
- RISK, CONTACT, LEAVE, STAY, DOCS and CHECK use the [Red Cross household plan](https://www.redcross.org/get-help/how-to-prepare-for-emergencies/make-a-plan.html) and local emergency management instructions. AID uses the [Red Cross first aid kit list](https://www.redcross.org/get-help/how-to-prepare-for-emergencies/anatomy-of-a-first-aid-kit.html).

### Decisions and remaining gates

- **Launch complete.** Publication was explicitly approved. Remaining follow-ups are recorded under Phase 7.

### Phase 3 · Revised design pilots

- [Working pilot](Homestead-Keeper-Pilot.pdf) · **6 US Letter pages**. Cover, BED, WATER, FOOD, MANUAL and app invitation. Pages 2–5 are reusable blank forms. The full-width crop key now holds five crops, water storage has five rows, and food has three household groups and five inventory lines. The map keeps its 26 × 15 grid. MANUAL remains a repeatable system or routine sheet indexed from CARE.
- [Homestead Keeper — Planner Companion Guide](Homestead-Keeper-Companion-Guide-Pilot.pdf) · **4 US Letter pages**. One completed Willow Lane sheet per ID in the same order. The garden diagram and calculation walkthroughs show how to enter and interpret values. MANUAL illustrates the map key, approved responsibilities and escalation contacts. The guide is optional instructional material. It has independent pagination and no dedicated cover sheet.

**Print system.** Georgia headings, Inter labels, barn mark, farm line art, white fields, 0.8-inch side margins and 22–24 pt writing rows. Only the guide uses blue italic entries and shaded walkthrough panels. Keep printed source titles and domains alongside clickable links. A4 is feasible with centered scaling at about 97% before printer margins. Native A4 would require a separate fit check.
