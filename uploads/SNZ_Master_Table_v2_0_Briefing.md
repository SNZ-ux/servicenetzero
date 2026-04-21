# SNZ Master Emission Factor Table v2.0 — Briefing

**Companion document to:** `SNZ_Master_Emission_Factor_Table_v2_0.csv`
**Purpose:** Explain how the table was built, what changed from the methodology draft, and what the engineering team needs to know to implement it.
**Status:** Draft for Kiki review before handoff to Scrum Master.

---

## What this table is

A version-controlled CSV containing 184 ingredient rows that map common catering BEO items to emission factors derived from authoritative sources. Every row carries an audit trail back to its source: the AGRIBALYSE 3.1.1 row (with Code AGB), the Quantis Foodservice anchor, the adjustment ratio applied, and the AGRIBALYSE Data Quality Rating.

This is the artifact Section 13 of the methodology document specifies as deliverable #1. It is meant to be the single source of truth for the deterministic calculator. No emission factor lives anywhere else in the codebase.

## Source of every number

**Tier A (39 rows) — Quantis Foodservice direct.** These come from the ReFED Quantis 2020 spreadsheet, "Foodservice" column, kg CO₂e per kg of food. Every Tier A value was verified against the Quantis source documented in the project research file. The Quantis Foodservice column represents cumulative cradle-to-foodservice emissions calculated with WFLDB 3.9 farm data, US grid electricity for processing, US transport distances, and IPCC AR6 GWP100. When Quantis covers an ingredient directly, this is the highest-defensibility option and is used without modification.

**Tier B (76 rows) — AGRIBALYSE × Quantis-derived adjustment ratio.** For ingredients where Quantis has a close analog but not the specific item, the AGRIBALYSE 3.1.1 raw value is multiplied by an anchor ratio derived from the Quantis/AGRIBALYSE pair for the analog. The ratios are recalculated below using verified AGRIBALYSE values, and several differ materially from the methodology draft.

**Tier C (69 rows) — AGRIBALYSE 3.1.1 direct.** For ingredients with no Quantis analog (specialty cuts, lamb, most seafood, dried legumes, niche oils, regional specialties), the AGRIBALYSE Synthèse value is used as-is, with confidence ratings calibrated to AGRIBALYSE's own DQR.

## Anchor ratios — recalculated from verified AGRIBALYSE values

These differ from the methodology draft because the draft cited several incorrect AGRIBALYSE base values. All AGRIBALYSE values below were pulled directly from the AGRIBALYSE 3.1.1 Synthèse CSV in the project files, restricted to raw entries.

| Category | Quantis Foodservice | AGRIBALYSE 3.1.1 anchor (Code AGB) | Verified anchor value | Ratio | Methodology draft ratio | Direction of change |
|---|---|---|---|---|---|---|
| Cheese | 10.286 | Cheddar (12726) | 6.65 | **1.547** | 1.664 | Lower |
| Pork | 5.540 | Porc, filet, maigre, cru (28201) | 6.58 | **0.842** | 0.546 | Higher |
| Chicken | 4.386 | Poulet, filet, sans peau, cru (36017) | 5.58 | **0.786** | 0.643 | Higher |
| Bread | 1.891 | Pain courant français, 400g (7012) | 0.776 | **2.437** | (implied 2.74) | Lower |
| Rice | 1.665 | Riz blanc, cru (9100) | 2.01 | **0.828** | 0.61 | Higher |
| Pasta | 2.443 | Pâtes sèches standard, crues (9810) | 1.98 | **1.234** | (n/a) | n/a |
| Apple | 0.827 | Pomme, pulpe, crue (13050) | 0.408 | **2.027** | 2.08 | ≈ same |
| Potato | 0.848 | Pomme de terre, sans peau, crue (4008) | 0.788 | **1.076** | 1.73 | Lower |
| Carrot | 0.893 | Carotte, crue (20009) | 0.396 | **2.255** | (n/a) | n/a |
| Lettuce | 1.158 | Laitue, crue (20031) | 0.868 | **1.334** | 1.05 | Higher |
| Tomato | 1.020 | Tomate, crue (20047_1) | 0.750 | **1.360** | 1.46 | ≈ same |
| Eggs | 2.932 | Oeuf, cru (22000) | 1.88 | **1.560** | (n/a) | n/a |
| Olive oil | 1.841 | Huile d'olive vierge extra (17270) | 1.63 | **1.129** | (n/a) | n/a |
| Milk | 2.827 | Lait entier, pasteurisé (19024) | 1.46 | **1.936** | (n/a) | n/a |
| **Produce category avg** | | (apple, potato, carrot, lettuce, tomato avg) | | **1.610** | 1.5 | Higher |

The pork ratio change is the most consequential. The methodology draft used 0.546, derived from a wrong AGRIBALYSE base of 10.14. The actual AGRIBALYSE value for raw pork tenderloin is 6.58 (verified, Code 28201, DQR 2.85), which gives a corrected ratio of 0.842. This means SNZ pork values are now ~54% higher than the draft methodology would have produced — pork tenderloin moves from a draft 5.54 down to a verified 5.54 (coincidentally identical because we now use Quantis directly), but pork shoulder moves from a draft 4.91 to a corrected 5.71.

The chicken ratio change is similar: draft 0.643 was based on a wrong AGRIBALYSE base of 6.82. Corrected ratio 0.786 means non-breast chicken cuts are ~22% higher than the draft would have produced.

## Items that changed materially from the methodology draft

**Beef ground, 15% fat:** Methodology draft cited 33.58 kg CO₂e/kg. Verified AGRIBALYSE value is **17.5** (Code 6260, DQR 3.05). This is a 47% downward correction. The 17.5 figure is itself surprisingly low compared to whole-muscle beef cuts at 28.9, likely reflecting different mass-balance assumptions for ground product in the underlying AGRIBALYSE model. Flagged in the table notes — recommend using Quantis beef 27.181 if generic ground beef is being used as a proxy for "beef" in event totals, since the AGB ground beef figure may understate.

**Mussels:** Methodology draft cited 0.51. Verified AGRIBALYSE value is **5.33** (Code 10014, DQR 2.24). The 0.51 figure appears to come from a non-AGRIBALYSE source — likely a rope-cultured bivalve LCA paper using a narrower farm-gate boundary. AGRIBALYSE uses cradle-to-consumer including processing, packaging, and transport, which is structurally consistent with the rest of the SNZ table. The table now uses 5.33 with a note explaining the boundary choice. If you want to retain the lower number for sustainably-sourced rope-cultured bivalves specifically, that should be a separate row with explicit citation to the underlying paper, not labeled as "AGRIBALYSE."

**Oysters:** Same correction — 5.33, not 0.65.

**Quinoa:** Methodology draft cited 1.26 (which becomes 1.89 with the 1.5 ratio). Verified AGRIBALYSE value is **5.85** (Code 9340_1, DQR 3.90). AGRIBALYSE models long-distance South American transport, which is realistic for catering. US-grown quinoa would be lower; flagged for sourcing-specific factor in v2.1.

**Lobster, crab, scallops (excluding scallops which exist):** Methodology draft cited values for lobster (20.35) and crab (17.10) labeled "AGRIBALYSE." Neither item exists in AGRIBALYSE 3.1.1 Synthèse. Scallops do exist (9.89, Code 10045, not 6.67 as cited). Lobster and crab have been removed from the table — they need real source attribution before they go back in. Langoustine is in AGRIBALYSE at 39.20 (very high; reflects fuel-intensive trawling) and is included.

**Mushrooms:** Methodology draft used Quantis mushrooms (5.096), which is correct. AGRIBALYSE Synthèse only contains morels for raw mushrooms (Code 20105, 6.17), not button mushrooms. Quantis is the only good source for cultivated catering mushrooms; this is correctly Tier A.

**Veal:** Methodology draft cited 35.8 as a "premium beef proxy." Verified AGRIBALYSE veal raw cuts cluster at **18.6–23.3** depending on cut (filet 23.2, escalope 23.2, épaule 18.6). Roast veal (Veau, rôti, cru) is 29.0. The 35.8 figure does not appear in AGRIBALYSE Synthèse. Table now uses verified per-cut values.

**Duck:** Methodology draft cited 4.91 as "AGRIBALYSE." Verified AGRIBALYSE has multiple raw duck entries: Canard cuisse 4.68, Canard viande et peau 7.59, Canard viande 8.06, Canard magret (fattened breast for foie gras production) 14.6. The 4.91 figure does not exist. Table now uses cut-specific values.

**Butter:** Methodology draft cited AGRIBALYSE 7.79. Verified value is **7.94** (Code 16400, "Beurre à 82% MG, doux," DQR 1.09). With the corrected cheese ratio of 1.547, SNZ butter becomes **12.28**, not the 12.96 in the draft. But the deeper issue is the cheese-ratio-applied-to-butter logic itself — see vulnerability note in the table and in my earlier methodology review. Butter is flagged as Low-Medium confidence rather than the draft's Medium.

## Items that did NOT change materially

The Quantis Tier A values for beef (27.181), chicken breast (4.386), pork (5.540), bread (1.891), rice (1.665), pasta (2.443), apple (0.827), banana (1.072), potato (0.848), carrot (0.893), eggs (2.932), milk (2.827), cheese (10.286), chocolate (12.383), olive oil (1.841), and the sectoral aggregates were all verified against the Quantis source and match. The Quantis Foodservice column in the source spreadsheet is reproduced exactly. **The Tier A backbone of the methodology is solid and does not require revision.**

## Confidence ratings

I've recalibrated several confidence ratings from the draft:

- **Butter, cream, sour cream → Low-Medium** (was Medium): the cheese ratio mechanism is questionable for these items. The cheese ratio reflects 217% mass conversion + grid intensity for cheese processing. Butter has different mass balance and lower processing energy. The ratio likely overstates these items.
- **Bivalves (mussels, oysters) → Medium** (was draft's "Medium" but for the wrong number): the AGB value is more defensible than the draft 0.51, but still has system-boundary differences from US-source LCAs.
- **Specialty seafood (cod, lotte, sole, sea bream) → Low-Medium**: AGB DQR scores 3.0+ indicate high uncertainty in the source data itself.
- **Lamb → Low-Medium**: no Quantis analog at all; AGB direct with no US adjustment. US lamb sector is very small and structurally different from EU.
- **Cooked/processed pork (ham, prosciutto, bacon) → Medium / Low-Medium**: cooking and curing change system boundaries; AGB direct used without ratio adjustment.

## Items intentionally NOT in this table (for follow-up)

These belong in v2.0 but require additional sourcing decisions before I'll add them:

1. **Lobster, crab, langoustine (American lobster specifically).** Need real source attribution. Langoustine is in AGB at 39.20 and has been added; American lobster and Dungeness crab are not in AGB.
2. **Wild salmon (sockeye, king, coho).** AGB only has farmed salmon (5.55) and trout. Wild Pacific salmon has very different LCA characteristics — typically lower for sockeye, higher for fuel-intensive king/troll fisheries. Worth a targeted research pass.
3. **Halibut, sea bass (US species), grouper, tilefish.** AGB has European white fish (cod, lotte, sea bream) which have been used as proxies but US-context catering frequently sources different species.
4. **Specialty grains: farro, freekeh, millet, amaranth.** Not in AGB Synthèse. Could use bulgur (0.949) or wheat-based proxies but should be a deliberate decision.
5. **Specialty produce: artichoke hearts (vs whole), white asparagus (in AGB but flagged separately), edamame, snap peas.** Mostly findable; defer to a follow-up pass.
6. **Miso, tamari, fermented soy products.** Not in AGB.
7. **Cocoa powder (vs chocolate bar).** AGB has cocoa powder at 29.1 which is much higher than Quantis chocolate (12.383) because the system boundaries differ (cocoa concentration). Decide which the calculator should use for "chocolate cake."
8. **Wine, beer, spirits as standalone factors.** Section 9 of the methodology handles beverages with packaging-format-specific values; that goes in a separate beverages table, not this food table.

## Implementation handoff notes

For the engineering team:

1. **Schema is final.** The CSV columns are: `category, snz_id, snz_name_en, factor_kg_co2e_per_kg, tier, source_detail, agribalyse_code, agribalyse_row_name_fr, agribalyse_base_value, quantis_anchor_used, adjustment_ratio, agribalyse_dqr, confidence, notes`. Do not drop any columns — every column is part of the audit trail.

2. **`snz_id` is the stable key.** BEO matching logic should map free-text BEO ingredient names to `snz_id` values. Build a separate `snz_id → [common_beo_names]` mapping table; do not embed BEO synonyms in this file.

3. **`factor_kg_co2e_per_kg` is unrounded internally but rendered with the methodology's display rounding rules.** The CSV stores three decimal places; the calculator must use the unrounded value for math and round only at display time (Section 13.3 of the methodology).

4. **`tier`, `confidence`, and `notes` must be propagated to the report.** The per-item confidence rating is the v2.0 replacement for the v1.4 flat ±15-20% margin. When rendering a report row, the calculator should pass through the confidence rating so the template can show it inline (e.g., "Pork tenderloin · Medium confidence · Tier B").

5. **Missing items must trigger a defined fallback.** When a BEO ingredient cannot be matched to an `snz_id`, the calculator must (a) log the unmatched item, (b) attempt category-aggregate matching to the appropriate Quantis sectoral aggregate, (c) flag the item in the report with "Sectoral proxy used — refine for accuracy." Do not silently substitute or fail.

6. **Adjustment ratios are cached, not recomputed.** The ratios in this table are baked in. The calculator does not need to recompute Quantis/AGB ratios at runtime. If a Quantis or AGRIBALYSE value changes (annual updates), the table is regenerated offline, version-controlled, and the new CSV replaces this one.

7. **Decimal precision in the CSV is presentational.** Do not interpret three-decimal precision as a confidence claim. The methodology document's Section 13.3 rounding rules apply at display time.

## What needs Kiki's decision before this is final

1. **Beef ground 15% — use AGB 17.5 or Quantis beef 27.181 as proxy?** AGB value is verifiable but counterintuitively low; Quantis is consistent with whole-muscle beef but loses the "ground vs. whole" distinction. My recommendation: use Quantis 27.181 with a note, since ground beef in catering is overwhelmingly used as a generic beef item rather than a distinct cut, and the artificially low AGB number will distort event totals.

2. **Bivalves (mussels, oysters) — use AGB 5.33 or use a cited rope-cultured value?** AGB is the consistent boundary; rope-cultured values are operationally more accurate for sustainable seafood vendors. My recommendation: use AGB for the default, add a separate row `mussels_rope_cultured` with explicit citation if a vendor confirms certification.

3. **Quinoa — use AGB 5.85 or apply a US-grown adjustment?** AGB models Bolivian/Peruvian transport. US-grown quinoa exists (Colorado, Pacific Northwest) but isn't separately modeled. My recommendation: use AGB 5.85 for the default, flag for v2.1 sourcing-specific factor.

4. **Produce category ratio — confirm 1.61?** The methodology draft suggested 1.5; verified average from five Quantis/AGB pairs is 1.61. My recommendation: use 1.61 since it's derived from data, not assumption.

5. **Cheese ratio applied to butter, cream, sour cream — keep or replace?** The mechanism is questionable. My recommendation: keep for v2.0 with the Low-Medium confidence flag and the explicit vulnerability note in the table; address in v2.1 with stage-aware adjustment using AGRIBALYSE Detail etape.

Once you give me decisions on these five items, the table is implementation-ready and I'll produce a final version with any updates baked in.
