# SNZ Carbon Methodology v2.0 — Handoff Note

**Purpose:** Durable context for any future chat (or future Kiki) picking up the SNZ carbon methodology rebuild. Read this first before touching any other v2.0 file.
**Last updated:** April 2026
**Status of v2.0 work:** Master Emission Factor Table verified and built; methodology document needs targeted revisions; five decisions open.

---

## What v2.0 is and why it exists

v2.0 is a complete rebuild of the SNZ carbon estimation methodology. v1.4 had four foundational problems: it used farm-gate emission factors as if they were cradle-to-consumer values (systematically understating most items), the North America adjustment multipliers were not derived from any documented methodology and several were directionally wrong, the LLM was performing carbon calculations inside the same prompt as ingredient extraction (producing non-reproducible numbers across sessions), and reports displayed three-decimal precision on a methodology with stated ±15-20% uncertainty.

v2.0 fixes all four with a three-stage architecture (LLM extraction → deterministic calculator → templated presentation), a Tier A/B/C source hierarchy grounded in Quantis/ReFED Foodservice values and AGRIBALYSE 3.1.1, per-item confidence ratings replacing the flat margin of error, and mandatory composite dish decomposition into separate sub-component rows.

## Current state of the work

**Done:**
- Audit of v1.4 lookup table identified the farm-gate vs. cradle-to-consumer error and the unjustified NA multipliers
- Decision to rebuild on AGRIBALYSE 3.1.1 + Quantis/ReFED Foodservice as the dual source foundation
- AGRIBALYSE 3.1.1 Synthèse analysis and Detail etape stage breakdowns for catering ingredients
- Cross-reference against Quantis/ReFED Oct 2024 methodology — structural alignment confirmed, key differences documented
- Six scope-area research passes (single-use waste, packaging LCA, commercial dishwashing, induction vs. Sterno, coffee, beer/wine) — results in project files
- Methodology draft document `SNZ_Carbon_Methodology_v2_0.md` written
- Methodology draft reviewed against AGRIBALYSE source — multiple errors found in Sections 1, 3, 4, 5, 12 (see "Known errors" below)
- Verified Master Emission Factor Table built directly from AGRIBALYSE 3.1.1 source CSV with 184 ingredient rows, every row carrying audit trail back to source — see `SNZ_Master_Emission_Factor_Table_v2_0.csv`
- Companion briefing document explains the table, the recalculated anchor ratios, and what changed — see `SNZ_Master_Table_v2_0_Briefing.md`

**Blocked on:**
- Five decisions from Kiki (listed below)
- Targeted revision pass on the methodology document to fix the known errors
- Engineering handoff to Scrum Master (cannot happen until methodology document is corrected)

**Not yet started:**
- Beverage methodology table (separate from food table; Section 9 of methodology document)
- Packaging emission factor table (separate; Section 7)
- Waste/circularity scoring methodology (deferred to v2.1)
- Real cost data integration for Carbon/Cost matrix (depends on product roadmap, not methodology)
- Public-facing white paper translation of the internal methodology

## Authority hierarchy among the v2.0 files

When two SNZ v2.0 files conflict, this is the order of authority:

1. **`SNZ_Master_Emission_Factor_Table_v2_0.csv`** — authoritative for every emission factor. The factors here have been verified directly against AGRIBALYSE 3.1.1 and the Quantis/ReFED source. If a value differs from anywhere else, this CSV is right.
2. **`SNZ_Master_Table_v2_0_Briefing.md`** — authoritative for the rationale behind the CSV: how anchor ratios were derived, which items changed materially, what's intentionally excluded.
3. **This handoff note** — authoritative for the project state, the open decisions, and the known errors in the methodology draft.
4. **`SNZ_Carbon_Methodology_v2_0.md`** — the methodology draft. **Treat as authoritative for architectural decisions (three-stage pipeline, decomposition rules, audit trail schema, disclosure language) but NOT for specific numerical values or anchor ratios.** Sections with known errors are listed below.

## Known errors in the methodology draft (`SNZ_Carbon_Methodology_v2_0.md`)

These need targeted revisions. The architectural decisions in the draft are sound; the specific numerical claims and several worked examples are not.

**Section 1 — "What this methodology improves over v1.4":** The general critique of v1.4 is correct, but two specific number claims are wrong. The cited "AGRIBALYSE bread 0.69" doesn't exist (actual range 0.776-0.84). The cited "AGRIBALYSE potato 0.49" doesn't exist (actual range 0.707-0.788). The directional points hold but the specific values backing them need to come from the actual AGRIBALYSE source.

**Section 3 — Tier A Quantis values:** The Quantis Foodservice values themselves are all verified correct (beef 27.181, chicken 4.386, pork 5.540, etc.). But the inline comparison commentary contains the same wrong AGRIBALYSE references as Section 1 (bread 0.69, potato 0.49). The "Beef matches AGRIBALYSE almost exactly" note needs to specify *which* AGRIBALYSE beef cuts (the cluster at 28.9-29.1).

**Section 4 — Tier B adjustment ratios:** This is the most extensively wrong section. The cited AGRIBALYSE base values are systematically off:
- Chicken breast cited 6.82, actual 5.58
- Pork tenderloin cited 10.14, actual 6.58
- Cheddar cited 6.18, actual 6.65
- Butter 82% cited 7.79, actual 7.94
- Mussels cited 0.51, actual 5.33 (off by ~10×)
- Oysters cited 0.65, actual 5.33 (off by ~8×)
- Lobster 20.35, crab 17.10 — neither exists in AGRIBALYSE 3.1.1 Synthèse
- Quinoa cited 1.26, actual 5.85
- Veal 35.8 cited as "premium beef proxy" — actual veal cuts cluster at 18.6-23.3

The corrected anchor ratios are in the briefing document and the verified table. The pork ratio is now 0.842 (was 0.546), chicken 0.786 (was 0.643), cheese 1.547 (was 1.664). All Section 4 sub-tables need to be replaced from the verified CSV.

**Section 4 — Tier B framing:** Beyond the numerical errors, the conceptual framing of Tier B needs revision. The current text presents `SNZ_value = AGRIBALYSE_base × (Quantis_analog / AGRIBALYSE_analog)` as if it were a precise analog adjustment. It is actually a coarse upward adjustment toward the US context, calibrated against the closest available analog. The cheese-ratio-applied-to-butter case is the clearest example: cheese has 217% mass conversion + heavy processing, butter has different mass balance and less processing energy, so the ratio mechanically does not transfer 1:1. Section 4 needs an honesty paragraph acknowledging this assumption and downgrading some Tier B confidence ratings (butter, cream, sour cream → Low-Medium, not Medium). A v2.1 stage-aware adjustment using AGRIBALYSE Detail etape should be flagged as the proper fix.

**Section 5 — Worked example (Chicken Parmesan):** The arithmetic is roughly right but the example doesn't apply the Section 6 service/waste multipliers, which it should per the audit trail requirement. It also uses mozzarella 7.67 (Tier B derived from a wrong base); the corrected value is 7.378 from the verified table, or arguably should use Quantis cheese 10.286 directly. Pick one and update the example to be internally consistent with whatever service type the example is supposed to represent.

**Section 9 — Beverage methodology:** Two arithmetic errors. (a) The fountain soda calculation says "AGRIBALYSE cola 0.51 minus packaging 0.40 = 0.10," implying packaging is 78% of bottled cola carbon, which is too high. Actual aluminum can carbon is 0.085-0.110 per Section 7, so packaging is roughly 47% of total and bulk fountain liquid should be ~0.27, not 0.10. (b) Wine 750 ml domestic glass shows "1.20 + 0.32 = 1.22," which is an addition error (should be 1.52 or the components are wrong).

**Section 11 — Vulnerability #8 (cheese ratio):** The vulnerability is correctly identified but the language is too soft ("may be too aggressive"). It should be stronger: the underlying mechanism doesn't transfer from cheese to fluid dairy.

**Section 12 — AI processing carbon:** Update grid factor from 0.4 to current EPA eGRID (eGRID 2023 ≈ 363 g/kWh, refresh annually). Acknowledge prompt caching reduces effective token cost. Frame the 0.0003 kWh/1k tokens estimate as ±0.5 order of magnitude.

**Section 13 — Implementation handoff:** Add a requirement that every Master Table row include `source_row_id` (Code AGB or Quantis line) for audit. This is now satisfied by the verified CSV, which has `agribalyse_code` as a column.

**Appendix A — Decision 5 ("Use 1.66 cheese ratio"):** The decision rationale is preserved but the number changes to 1.547. Update.

**Appendix A — Decision 8 ("Keep AGRIBALYSE 3.1.1, not 3.2"):** The "wait for stable LCA software implementations" rationale is now stale (3.2 has been stable since late 2024). Either commit to migration with a target date or reframe the version pin as a deliberate choice.

## Five open decisions blocking final v2.0 sign-off

These need Kiki's input. They are listed in the briefing document but reproduced here so they don't get lost.

**Decision 1 — Beef ground 15% fat: AGB 17.5 or Quantis beef 27.181 as proxy?**
Context: AGRIBALYSE has ground beef 15% MG raw at 17.5 (Code 6260, DQR 3.05), which is dramatically lower than whole-muscle beef cuts at 28.9. The 17.5 figure likely reflects different mass-balance assumptions in the underlying AGB model. Ground beef appears on most catering BEOs.
Recommendation: use Quantis beef 27.181 with a note explaining the AGB ground beef figure may understate. The risk of using 17.5 is that event totals will be distorted downward whenever ground beef appears.

**Decision 2 — Bivalves (mussels, oysters): AGB 5.33 or rope-cultured paper value ~0.5-1.0?**
Context: The methodology draft cited 0.51 for mussels and 0.65 for oysters, which appear to come from a non-AGRIBALYSE source (likely a rope-cultured bivalve LCA paper using a narrower farm-gate boundary). AGRIBALYSE 3.1.1 has both at 5.33 with the cradle-to-consumer boundary that is consistent with the rest of the SNZ table.
Recommendation: use AGB 5.33 as the default. If a vendor confirms sustainably-sourced rope-cultured bivalves, add a separate row `mussels_rope_cultured` and `oysters_rope_cultured` with explicit citation to the underlying paper, not labeled as AGRIBALYSE.

**Decision 3 — Quinoa: AGB 5.85 or US-grown adjustment?**
Context: AGRIBALYSE quinoa raw is 5.85, which models long-distance South American (Bolivian/Peruvian) transport. US-grown quinoa exists (Colorado, Pacific Northwest) and would have a lower factor, but isn't separately modeled in AGB.
Recommendation: use AGB 5.85 as the default for v2.0; flag for sourcing-specific factor in v2.1 when AGRIBALYSE Detail etape stage substitution is implemented.

**Decision 4 — Produce category ratio: 1.5 or 1.61?**
Context: The methodology draft suggested 1.5 as the produce category ratio for Tier B produce items not directly in Quantis. The verified average from five Quantis/AGB pairs (apple, potato, carrot, lettuce, tomato) is 1.61.
Recommendation: use 1.61 since it's derived from data, not assumption.

**Decision 5 — Cheese ratio applied to butter, cream, sour cream: keep for v2.0 or replace?**
Context: The mechanism is questionable (cheese has 217% mass conversion + heavy processing; butter has different mass balance and less processing energy). The ratio likely overstates butter and cream carbon. The proper fix is stage-aware adjustment using AGRIBALYSE Detail etape, isolating the transformation stage and substituting US grid for French grid only there.
Recommendation: keep the cheese-ratio approach for v2.0 with the Low-Medium confidence flag and explicit vulnerability note in the table; address with stage-aware adjustment in v2.1.

## Files in the project (current state)

**Authoritative for v2.0:**
- `SNZ_Master_Emission_Factor_Table_v2_0.csv` — verified ingredient table, 184 rows
- `SNZ_Master_Table_v2_0_Briefing.md` — companion explanation
- `SNZ_Carbon_Methodology_v2_0_Handoff_Note.md` — this document

**Methodology draft (with known errors — see above):**
- `SNZ_Carbon_Methodology_v2_0.md`

**Source data:**
- `agribalyse31synthese.csv` — AGRIBALYSE 3.1.1 Synthèse, primary LCA source
- `AGRIBALYSE3_1_1_produits_alimentaires.xlsx` — full AGRIBALYSE workbook including Detail etape (lifecycle stage breakdowns) needed for v2.1 stage-aware adjustments
- `Quantis_Methodology_for_ReFED_Emissions_Factors_Oct2024.pdf` — Quantis/ReFED methodology document
- `Impact_Calculator_Methodology_Sep2024.pdf` — ReFED Impact Calculator methodology
- `quantisghgmethodologyvfinal20201103.pdf` — original 2020 Quantis methodology
- `Go_to_the_ReFED_Insights_Engine_Impact_Calculator.md` — Perplexity research extract containing the verified Quantis Foodservice per-item factors

**Scope-area research files (for sections beyond food factors):**
- `Lifecycle_GHG_Emission_Factors_for_Food_Service_Packaging.md`
- `Lifecycle_Greenhouse_Gas_Emission_Factors_for_Beer_and_Wine__Domestic_vs__Imports_and_Packaging_Formats.md`
- `Lifecycle_GHG_Emission_Factors_for_Brewed_Coffee_in_US_Food_Service.md`
- `Induction_vs__Sterno_Chafing_Fuel__Energy___Carbon_Footprint_Comparison_for_Catering_Buffet_Service.md`
- `Energy__Water__and_Carbon_Footprint_of_Commercial_Dishwashing_in_US_Food_Service_Operations.md`
- `Quantifying_Food_Service_Event_Packaging_Waste__Methodologies__Scoring_Systems__and_EPA_WARM_Emission_Factors.md`

**Legacy / superseded:**
- `SNZ_Carbon_Lookup_v1_5.xlsx` — v1.4/1.5 lookup table being replaced. Do not use as a source for any factor; this is the file v2.0 was built to replace.

**Product context (not directly relevant to methodology but useful for understanding output format):**
- `SNZ_Demo_Product_Spec_v3_1.pdf`
- `SNZ_Demo_Spec_Addendum_10.docx`
- `general_report_template.html`, `comparative_report_template.html`, `trend_report_template.html`
- `Base44_Session_Carbon_Tracker.txt`

## Next actions (in order)

1. **Get Kiki's decisions on the five open items above.** Cannot finalize the table without these.
2. **Apply decisions to the verified CSV.** Regenerate `SNZ_Master_Emission_Factor_Table_v2_0.csv` with any value updates (most decisions affect specific rows, not the structure).
3. **Revise the methodology document to fix the known errors.** Targeted edits to Sections 1, 3, 4, 5, 9, 11, 12, 13, and Appendix A. The architecture (Section 2) and most other sections are fine.
4. **Build the substitution lookup logic.** Section 10 of the methodology specifies the substitution categories; implementation is straightforward against the corrected table.
5. **Hand off to Scrum Master.** When the methodology document is corrected and the table is final, the engineering team can implement the deterministic calculator. Handoff package = corrected methodology document + final CSV + briefing.
6. **Tackle the beverages and packaging tables.** These are referenced in the methodology document but the lookup data is in the scope-area research files, not yet consolidated into structured CSVs like the food table.
7. **Address report-level fixes.** Composite dish row decomposition in templates, audit trail display, per-item confidence ratings, elimination of false precision in the rendered HTML.

## Things to watch for in any future session

- **False precision creep.** The verified CSV stores three decimal places for internal consistency but display rounding rules (Section 13.3 of the methodology) must apply at render time. Three-decimal display in user-facing reports is a regression.
- **The North America adjustment is no longer the biggest vulnerability.** v1.4's biggest problem was the unjustified flat NA multipliers. v2.0 replaces this with the Tier A/B/C structure. The new biggest vulnerability is the Tier B ratio mechanism for items where the analog is structurally different from the target (butter from cheese, etc.). This is documented in the table and in Section 11 of the methodology, and the proper fix is the v2.1 stage-aware adjustment.
- **Composite dish blended rates are forbidden.** v1.4's Finance Dept Town Hall report showed beef tenderloin at 26.39 kg CO₂e/kg as a single row representing a blended dish — that number does not exist in any source and was an LLM confabulation. Every composite dish in v2.0 must decompose into separate sub-component rows with each component's individual factor visible. This is non-negotiable per Section 5 of the methodology.
- **Don't accept "v1.4 said X" as a reason to do anything.** The v1.4 lookup table is being replaced wholesale. Any reference to v1.4 values in a future conversation should be treated as the thing being fixed, not as a constraint.
- **The disclosure language in Section 14 is the most important sentence in the entire methodology.** "Relative comparisons between events and ingredients are more reliable than absolute totals." Don't soften this. SNZ's value proposition depends on this honesty.
- **AI processing carbon is part of every report.** Don't drop it. The platform measures what it asks customers to measure. If per-session token usage trends upward over time as features are added, that's a regression and needs investigation.
