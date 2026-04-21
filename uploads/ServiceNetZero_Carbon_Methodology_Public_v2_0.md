# How ServiceNetZero Calculates Carbon

**A guide to the methodology behind every SNZ report**

Version 2.0 · Last updated April 2026

---

## Why we wrote this document

Most carbon calculators tell you a number. We think you deserve to know how that number was made.

This document explains, in plain language, how ServiceNetZero estimates the carbon footprint of catering events. It covers where our emission factors come from, how we handle the parts of the supply chain we don't have perfect data for, what our reports can and can't legitimately claim, and what we're working on improving. If you're a sustainability lead reviewing SNZ for your organization, an event planner who wants to understand what the numbers mean, or a procurement team validating our claims against your own carbon accounting practices — this is for you.

We've structured it so you can read the first three sections in five minutes and get the gist, or read all of it in twenty and have a complete picture. Section 8 is the part most carbon tools never publish: the things we know our methodology can't yet do well, and what we're doing about them. We think publishing that section openly is the difference between a tool you should trust and a tool that's hiding the seams.

If you have questions, find an error, or want to understand a specific part of the methodology in more depth, contact us at [contact email]. We update this document when the methodology changes, and the version number at the top of this page always tells you which version produced the report you're looking at.

---

## Section 1 — What an SNZ carbon report can and cannot tell you

We want to be direct about this up front, because it shapes how you should read every number we produce.

### What our reports are good for

- **Comparing two of your own events** to see which was lower carbon and why. This is the strongest use case for SNZ. When the same methodology is applied to two events, the comparison is meaningful even when the absolute numbers carry uncertainty.
- **Tracking your own carbon trend over time** as you make operational changes. If you switch from disposable to china service, swap one beef entree for a plant-based option, or reduce buffet over-preparation, our reports will show the direction and approximate magnitude of the change.
- **Identifying which ingredients drive most of your event's carbon.** Catering carbon is highly concentrated — usually two or three items account for most of the footprint. SNZ reports rank ingredients so you can see where the leverage actually is.
- **Modeling substitutions before you make them.** "What if I swap chicken for plant-based protein?" is a question we can answer with reasonable confidence because both ingredients are calculated under the same methodology.
- **Understanding the structure of catering carbon** at a category level — proteins vs. dairy vs. produce vs. beverages vs. packaging. Most operators are surprised by which categories dominate their footprint.

### What our reports are not designed for

- **Formal Scope 3 emissions inventories or regulatory ESG reporting.** SNZ reports are operational intelligence, not certified carbon accounting. If your organization is filing under CDP, SBTi, or a regulatory framework like CSRD, our numbers are useful for internal targeting but you'll need verified third-party LCA data for external disclosure.
- **Carbon offset calculation or verified emissions reductions.** The same applies — claims you intend to monetize need verified data, not estimates.
- **Direct comparison against another carbon tool that uses different LCA methodology.** Different databases use different system boundaries, different time horizons, and different geographic baselines. A 5 kg CO₂e/kg chicken value from one tool and a 4 kg value from another don't mean one is wrong — they mean they're measuring slightly different things. Stick with one methodology when comparing.
- **Per-ingredient claims at high precision.** Our reports show numbers, but the methodology behind those numbers carries real uncertainty (we'll explain how much in Section 7). When we display "4.4 kg CO₂e/kg" for chicken, that's our best estimate with uncertainty around it — not a precise measurement.

### The most important sentence in this document

**Relative comparisons between events and ingredients are more reliable than absolute totals.** If you take one thing away from this guide, take that. Use SNZ to compare, to rank, to see trends, and to identify levers. Be more cautious about treating any single absolute number as a measurement of truth.

---

## Section 2 — Where our emission factors come from

Every ingredient in an SNZ report has its carbon footprint calculated using a "factor" — a number representing kilograms of CO₂ equivalent per kilogram of food. We use three sources for these factors, in priority order, and we tell you on each report which source was used for each ingredient.

### Source 1 — Quantis/ReFED Foodservice values (we call this Tier A)

For most common catering ingredients — beef, chicken, pork, dairy, eggs, bread, rice, pasta, common produce, coffee, chocolate — we use emission factors developed by Quantis, a sustainability consulting firm, for the ReFED Insights Engine. ReFED is a US nonprofit that publishes openly available data on food waste and food carbon. Their methodology is documented publicly and updated periodically. The "Foodservice" column of their dataset represents the cumulative emissions of producing, processing, packaging, and transporting food to the point where a foodservice operator receives it — which is exactly the boundary our reports need.

Quantis values reflect the US supply chain specifically: US grid electricity for processing, US transportation distances, US production practices for the major commodities. This makes them the most defensible source we know of for catering operations in North America.

When we use a Quantis value, the report labels the row "Tier A" and "High confidence." These factors are what most of your SNZ report's carbon total comes from, on a typical menu. We verify every Tier A value against the official ReFED source and reproduce it exactly without adjustment.

### Source 2 — AGRIBALYSE adjusted toward US conditions (Tier B)

For ingredients where Quantis doesn't have a direct factor but does have a close analog, we use AGRIBALYSE — the French government's lifecycle assessment database, maintained by ADEME (the French agency for ecological transition) and INRAE (the French national research institute for agriculture). AGRIBALYSE is one of the most comprehensive food LCA databases in the world and covers thousands of ingredients that Quantis doesn't.

The catch is that AGRIBALYSE represents French production conditions, not US ones. US and French agriculture differ in feed systems, processing energy intensity, transport distances, and grid carbon intensity. Using AGRIBALYSE directly would systematically misrepresent US catering operations.

So for these ingredients, we apply an adjustment. We take the AGRIBALYSE value and multiply it by a ratio derived from a closely related ingredient where we have both a Quantis US value and an AGRIBALYSE French value. For example: AGRIBALYSE has many specific cheeses (parmesan, gruyere, brie, camembert) that Quantis doesn't cover individually. Quantis does have a single "cheese" factor at 10.286 kg CO₂e/kg. AGRIBALYSE's reference cheddar is at 6.65. The ratio between them is 1.547. We apply that ratio to the other AGRIBALYSE cheeses to estimate their US-context values.

When we use this approach, the report labels the row "Tier B" and "Medium confidence." We disclose both the AGRIBALYSE source row (with its database code) and the adjustment ratio applied, so you can audit the calculation directly against the underlying databases.

This approach has real limits. The ratio we derive from one ingredient doesn't perfectly transfer to another, even within the same category. (A specific example: applying the cheese ratio to butter is an approximation — cheese and butter share supply chains but have different processing intensities. We mark these cases with lower confidence ratings and discuss them in Section 8.) We use Tier B because it's more honest than ignoring US-vs-French differences entirely, not because we think it's perfect.

### Source 3 — AGRIBALYSE direct, no adjustment (Tier C)

For ingredients where Quantis has no analog at all — specialty cuts, lamb, most seafood, dried legumes, niche oils, regional specialties — we use the AGRIBALYSE value directly without adjustment. We're explicit on the report when we do this. Tier C ingredients carry "Lower" or "Medium-Low" confidence because we have less ability to verify how well French production data represents your US-sourced product.

For most catering events, Tier C ingredients are a small share of the total. A typical menu is dominated by Tier A and Tier B ingredients with a few Tier C items for specialty dishes. The report will show you the full breakdown so you can see which part of your total comes from which tier.

### How to read tier and confidence labels on your report

Every ingredient row in an SNZ report carries two small badges: a tier label (A, B, or C) and a confidence rating (High, Medium-High, Medium, Medium-Low, or Low). These tell you, at a glance, how much to trust that specific number.

A report dominated by Tier A High-confidence rows (which is typical for events with mainstream menus) is more defensible in absolute terms than a report with many Tier C Low-confidence rows. Both are useful for comparisons against your own other events, but the high-Tier-A report is also reasonable to use for absolute footprint estimates with the caveats in Section 7. The high-Tier-C report should be treated more strictly as "directional only."

A small "confidence distribution" indicator on each report summarizes this for the entire event in one glance: "73% High · 22% Medium · 5% Low confidence" tells you that most of the event's carbon came from high-confidence factors and a small share from less certain ones. We include this because we believe you should be able to calibrate your own trust without having to read every row.

---

## Section 3 — How we handle complex dishes

A "Caesar Salad" or a "Chicken Parmesan" isn't an ingredient — it's a recipe with several ingredients in it, each with its own carbon footprint. To calculate the carbon of these dishes accurately, we have to break them down into their components.

We do this consistently and visibly. When your report includes a composite dish, it appears as a header row with the dish name, and each component appears as an indented sub-row showing the component name, its quantity, its emission factor, and its carbon contribution. The total for the dish is the sum of its components.

For example, a Chicken Parmesan entree on a typical catering menu would appear as:

```
Chicken Parmesan
   Chicken breast        — 200 g per guest
   Mozzarella cheese     — 35 g per guest
   Marinara sauce        — 100 g per guest
                          [dish total]
```

This approach has two benefits over the alternative of treating each composite dish as a single "Chicken Parmesan" line item with one blended factor. First, it's auditable — you can see exactly which component contributes how much carbon, and you can trace each component back to its source in the SNZ Master Emission Factor Table. Second, it makes substitution recommendations meaningful. If we recommend you swap the chicken portion for a legume protein, you can see the specific carbon change for that swap rather than getting a vague estimate.

### When the BEO doesn't specify quantities

Catering BEOs sometimes specify exact quantities ("12 lbs chicken breast, 5 lbs mozzarella") and sometimes don't ("Chicken Parmesan for 41 guests"). When quantities are specified, we use the specified weights directly. When they're not, we use standard culinary portion estimates from foodservice yield tables — for example, 200 g of chicken per plated portion, 35 g of cheese per Italian-style entree, 100 g of marinara per portion. These are operational defaults from typical catering recipes, not LCA-derived figures.

We always tell you which is which on the report. Each ingredient row carries a small badge showing whether the quantity came from your BEO directly or from our portion estimation table. This is part of the audit trail — you can see at a glance which numbers are operator-confirmed and which are SNZ estimates.

### Garnishes and very small components

We ignore garnishes that are less than approximately 10 g per serving (parsley, microgreens, edible flowers, citrus zest, sprinkled herbs). These are below the noise floor of our methodology, and including them would create the false impression that we're tracking carbon to a precision we can't actually deliver. We do count sauces, cooking fats, dressings, and any component that contributes meaningfully to either flavor or carbon — even when the BEO doesn't list them explicitly, because butter sauces and cream sauces and oil-based dressings are real carbon contributors that change the picture if ignored.

---

## Section 4 — Service type, portions, and waste

The same menu can produce very different total carbon depending on how it's served. A plated dinner uses one portion size; a buffet uses larger portions because guests serve themselves; a family-style service has its own dynamics. We adjust for this with service multipliers.

### Service multipliers

We apply these multipliers to the base portion when calculating total event carbon:

| Service type | Portion adjustment | Waste factor | Combined multiplier |
|---|---|---|---|
| Plated | 1.00 | 1.05 | 1.05 |
| Family-style | 1.15 | 1.10 | 1.27 |
| Buffet | 1.20 | 1.15 | 1.38 |
| Pickup / delivery | 1.20 | 1.20 | 1.44 |
| Box lunch | 1.00 | 1.05 | 1.05 |
| Hors d'oeuvres / passed | 1.00 | 1.10 | 1.10 |

The portion adjustment reflects that buffet and family-style guests serve themselves and typically take more food than a plated portion. The waste factor accounts for over-preparation and post-service waste — buffets waste more because trays need to look full throughout service, pickup waste rises with handling complexity, and so on. These factors are operational estimates from foodservice industry practice, not measured at your specific operation.

If you have actual waste data for your operation — invoice-level food purchase data combined with post-event waste audits — those numbers would be more accurate than our defaults. We're working toward an integration that would let operators provide this data directly. Until then, the multipliers above are our best estimate.

### Why this matters

The same chicken parmesan menu served as a plated dinner vs. as a buffet has roughly 30% more total carbon in the buffet version, almost entirely because of the larger portions and higher waste factor. This is an area where operational decisions you make have a measurable carbon impact, and SNZ reports surface it directly.

---

## Section 5 — Packaging, serviceware, and operational carbon

Food carbon is the largest part of most catering events, but it's not the only part. Single-use serviceware, hot-holding fuel, and other operational elements have their own carbon footprints that we track separately.

### What's included in our packaging calculations

For each event, we calculate the carbon of single-use plates, cups, cutlery, napkins, and serving vessels based on their material type and quantity. We use emission factors from ecoinvent 3.9.1 (a peer-reviewed life cycle assessment database widely used in industry) and Franklin Associates LCA studies for North American context. The factors cover the full lifecycle of the packaging material from raw extraction through end-of-life.

The most common comparisons we present:

- **Disposable plastic place setting:** approximately 0.085 kg CO₂e per guest
- **Compostable PLA / wood place setting:** approximately 0.048 kg CO₂e per guest (about 44% less than disposable plastic)
- **China place setting (per use, including commercial dishwashing energy):** approximately 0.009 kg CO₂e per guest (about 89% less than disposable)

For a 100-guest event, switching from disposable plastic to china saves roughly 7.6 kg CO₂e — meaningful but not enormous compared to food carbon. Compostable serviceware sits in the middle. The labor cost of china (more attendants needed) is a real tradeoff but doesn't affect the carbon calculation.

### Hot-holding: Sterno vs. induction

For events using chafing dishes to keep food warm during buffet service, the choice of heat source has a surprisingly large impact. Sterno (methanol-based chafing fuel) produces approximately 6× more carbon per service hour than electric induction warmers running on US grid electricity. For a typical four-station buffet running three hours, switching from Sterno to induction saves around 2.4 kg CO₂e per event.

When your event uses Sterno, our reports flag induction as a substitution opportunity with the calculated savings. When you're already using induction, we note it as a credit.

### Beverages and packaging format

Beverages are an area where the container often contributes more carbon than the liquid itself. Wine in a 750 ml glass bottle, for example, contributes more carbon from the glass than from the wine itself for many wines. The biggest beverage levers are:

- **Draft beer (kegs)** is approximately 5× lower carbon per liter than bottled beer due to keg reusability
- **Bag-in-box wine** cuts packaging carbon by approximately 5× vs. glass bottles
- **Bulk coffee from urns** is roughly equivalent to drip-brewed cup-by-cup; the format choice matters less than the volume
- **Coffee waste is the largest variable** — a half-full urn that gets dumped doubles the per-cup carbon

Our reports show beverage carbon broken down by liquid content vs. packaging format so you can see which lever is available.

### What we don't count

We don't currently track:

- **Refrigeration energy at the catering operation** (the walk-in coolers running before and after your event)
- **Staff transportation to and from the venue**
- **Venue-level energy** (HVAC, lighting, etc.)
- **Linen laundering** (for events using cloth napkins and tablecloths)

These are real carbon contributors but they're outside the scope of "what changes when you change your menu," which is what SNZ is designed to inform. They're typically handled at the venue or catering company level rather than the event level.

---

## Section 6 — Our own carbon footprint

Every SNZ report discloses how much carbon was emitted in generating that report itself. We do this because we believe a tool that asks customers to measure their carbon should measure its own.

### How we calculate it

SNZ reports are generated using a large language model (LLM) for the ingredient extraction step and a deterministic calculator for the carbon math. The LLM step consumes computational energy, which we estimate based on the number of tokens processed and the energy intensity of LLM inference on US grid electricity.

The current calculation:

- Approximately 0.0003 kWh of energy per 1,000 tokens of LLM processing
- US grid carbon intensity of approximately 0.363 kg CO₂e per kWh (EPA eGRID 2023, refreshed annually)
- Plus a small constant for data storage (~0.04 g per report)

The result is typically 1-3 grams of CO₂ equivalent per report. We display this on every report alongside an everyday comparison so you can calibrate the magnitude — for context, a typical SNZ report's AI carbon is about the same as running a 10W LED bulb for a few minutes.

### Why we're transparent about this

Two reasons. First, intellectual honesty: we shouldn't ask customers to track carbon they emit while quietly emitting our own without disclosure. Second, accountability: by publishing per-session carbon usage, we commit ourselves to making the platform more efficient over time. As we improve prompt caching, reduce redundant computations, and optimize the LLM steps, the per-report carbon should trend downward. If it ever trends upward, that's a regression we need to investigate and fix.

The energy estimate for LLM inference is itself approximate — published estimates for frontier model inference vary by roughly an order of magnitude depending on model size, batch efficiency, and how training amortization is counted. We treat the absolute number as an order-of-magnitude estimate and focus on the trend over time as the more meaningful signal.

---

## Section 7 — Confidence, uncertainty, and what the numbers mean

This section is where most carbon tools either hide or wave their hands. We're going to be specific.

### Per-item confidence ratings

Every ingredient row in an SNZ report carries a confidence rating: High, Medium-High, Medium, Medium-Low, or Low. These ratings reflect our judgment about how much to trust that specific number, based on:

- Whether we have a Quantis direct factor (highest confidence) or a Tier B adjustment or a Tier C AGRIBALYSE direct value
- The Data Quality Rating (DQR) score from AGRIBALYSE for ingredients we sourced from there — AGRIBALYSE itself rates its own data on a 1-to-5 scale, and we incorporate that rating into our confidence assessment
- Whether we used a proxy substitution (e.g., heavy cream as a stand-in for mascarpone, when mascarpone isn't in our database)
- The structural similarity between the analog ingredient and the target ingredient when applying a Tier B adjustment

A High-confidence rating means the factor comes from a direct, US-context source that we've verified against the original. A Low-confidence rating means we're using a proxy or an adjustment that involves more inference. Both are useful, but they should be trusted differently when reading a report.

### Why we don't quote a single margin of error

Older versions of SNZ reports quoted a flat ±15-20% margin of error across all numbers. We removed that because it was misleading in two directions. A direct lookup of romaine lettuce from Quantis is more certain than ±15-20%. A composite estimate of tiramisu decomposed into mascarpone-via-cream-cheese-proxy plus eggs plus flour plus coffee plus sugar carries much more uncertainty than ±20%. Quoting one number for both makes us look more confident about composite estimates than we should be, and less confident about direct lookups than we should be.

The honest answer is that uncertainty varies by ingredient, by data source, and by how many proxy steps were involved. Per-item confidence ratings give you the right level of detail without falsely implying one number applies to everything. If you need a rough rule of thumb: a typical SNZ event total has uncertainty in the range of ±10-25% depending on the menu composition, with high-Tier-A reports at the lower end and high-Tier-C reports at the higher end.

### Why relative comparisons are more reliable than absolute totals

Most of the uncertainty in a carbon estimate comes from the underlying emission factor itself — how that factor was measured, what assumptions went into it, what region it represents. When you compare two events using the same factors and the same methodology, the uncertainty in the factors largely cancels out. If chicken is consistently overestimated by 10% in our data, and both your events have similar chicken usage, the comparison still tells you which event was lower-carbon and by roughly how much.

This is why we say comparisons are more reliable than absolute totals. The number "142 kg CO₂e for this event" carries meaningful uncertainty. The statement "this event was 18% lower carbon than your previous similar event, primarily because of the protein swap" carries much less. Use SNZ for the second kind of statement when you can.

### What we round and why

We round numbers in our reports to magnitudes appropriate to their uncertainty. A total event carbon of 142 kg is shown as "142," not "141.847." A per-ingredient factor of 4.4 kg CO₂e/kg is shown as "4.4," not "4.386." Three-decimal-place precision implies a level of certainty our methodology doesn't support, and false precision is a credibility problem we'd rather avoid than create.

---

## Section 8 — What we know we don't do well yet

This is the section most carbon tools never publish. We're publishing it because honest carbon accounting requires being explicit about limitations, not just confident about strengths.

These are areas where our methodology has known gaps. We're working on each of them and we'll update this document as they're addressed.

### Seafood needs better US-specific data

Most of our seafood factors come from AGRIBALYSE because Quantis only directly covers tilapia and tuna. AGRIBALYSE represents European fishing and aquaculture practices, which differ from US sources for many species. For salmon, cod, halibut, and most shellfish, our absolute carbon numbers carry more uncertainty than we'd like. We're flagging this because catering events with significant seafood content should be read with appropriate caution on the absolute totals (relative comparisons between different seafood choices are still meaningful).

What would close this gap: targeted use of US-specific seafood LCAs from sources like NOAA, FAO, and academic aquaculture studies. We're researching this for a future methodology update.

### Some dairy adjustments are coarser than we'd like

Our Tier B adjustment for items like butter, heavy cream, and sour cream uses a ratio derived from cheese — because Quantis covers cheese as a single category but doesn't break out the individual dairy products. The mechanism is approximate: cheese has different processing intensity than fluid dairy, and the ratio doesn't transfer perfectly. We've flagged these items with lower confidence ratings to reflect this, and we're working on a more precise approach using stage-by-stage adjustments from the AGRIBALYSE detailed lifecycle data. For now, butter and cream values in SNZ reports should be read as estimates, not measurements.

### Our grid intensity assumption is national, not regional

We use a single US national average grid carbon intensity (~363 g CO₂e per kWh, from EPA eGRID 2023) for all events. In reality, grid carbon varies dramatically by region: events in the Pacific Northwest run on a grid roughly 4× cleaner than the national average, while events in some coal-heavy regions run on a grid roughly 2× more carbon-intensive. For ingredients where processing electricity dominates the lifecycle (frozen foods, baked goods, some beverages), this creates a meaningful uncertainty in either direction. A future SNZ release will let you specify the event location and apply the appropriate regional grid factor.

### We don't yet score waste circularity

Our packaging carbon calculations count the embodied emissions in single-use materials, but we don't currently score the waste outcome — whether the items are recyclable, compostable, or destined for landfill. A complete sustainability picture for catering events should include both. We're working on a Material Circularity Score that would complement the carbon score by tracking total grams of single-use material per guest and the weighted average end-of-life fate. This will come in a future methodology version.

### Cost data isn't integrated yet

Our reports identify high-carbon ingredients but don't currently combine carbon data with ingredient-level cost data, because most operators don't have invoice-level cost data flowing into a system we can read from. When invoice integration becomes available, our reports will show carbon-vs-cost tradeoffs for each substitution recommendation rather than just carbon savings. Until then, our recommendations focus on carbon impact and note that operators should consider cost separately.

### Coffee origin and sourcing certifications

Coffee is one of the highest-leverage beverages in most catering operations because it appears at almost every event and the per-cup carbon varies widely by origin and sourcing practice. Sustainably-sourced certified coffee (Rainforest Alliance, Fair Trade, organic) can have roughly 1/3 the carbon of conventional coffee from the same origin. Our current methodology uses a single average factor for brewed coffee and doesn't distinguish sourcing — which means operators using sustainable coffee aren't getting credit for it in our calculations. Future versions will let operators specify sourcing certifications and apply the appropriate factors.

### Composite dishes depend on portion estimates

When a BEO names a dish but doesn't specify the weights of each component, we use standard culinary portion estimates. Real portions vary by chef, presentation style, and operator. Our portion estimates are good enough for relative comparisons and trend analysis, but they're estimates — when high precision matters, providing explicit ingredient weights to your SNZ pipeline gives a more accurate result.

### A few specific items we're still working on

A handful of catering ingredients aren't well-represented in either Quantis or AGRIBALYSE and require ongoing research before we add them confidently:

- **American lobster, Dungeness crab, and some Pacific seafood species** that aren't in either database
- **Wild Pacific salmon** as distinct from farmed Atlantic salmon (the carbon profiles differ significantly)
- **Specialty grains** like farro, freekeh, and millet
- **Fermented soy products** like miso and tamari

When your menu includes one of these items, our reports will tell you we used a proxy or omitted the item from the carbon total, and the proxy choice will be visible on the row. We don't silently substitute or fabricate values for ingredients we don't have data for.

---

## Section 9 — How we update this methodology

This is version 2.0 of the SNZ methodology, published in April 2026. It replaces an earlier version that used different emission factor sources and had less rigorous source documentation. We expect to update the methodology approximately annually as our underlying data sources update, our research closes the gaps in Section 8, and our customers help us identify ingredients and edge cases we hadn't accounted for.

When we publish a new version of the methodology, we'll update this document and version-stamp it. Reports generated under older versions will continue to render correctly, and they'll display the methodology version they were calculated under so you can always tell which version produced which number.

### What triggers a methodology update

- **Annual refresh of underlying data sources.** EPA eGRID releases updated US grid carbon intensity figures roughly annually. AGRIBALYSE and ReFED publish updates to their databases on their own schedules. We monitor these releases and incorporate updates when they're available and stable.
- **Closing one of the gaps in Section 8.** When we develop a defensible approach to one of the limitations we've documented (for example, a regional grid intensity model, or a more precise stage-by-stage dairy adjustment), we incorporate it into a methodology update.
- **New ingredient coverage.** When we add factors for ingredients that weren't previously covered (lobster, miso, regional specialties), the additions are documented in the methodology change log.
- **Customer-identified errors or gaps.** If you find an error in our methodology or an ingredient we should be covering but aren't, please tell us. We treat customer feedback as the most valuable input to methodology improvement, and material corrections are incorporated into the next version with credit (if you'd like) or anonymously (if you'd prefer).

### What does NOT trigger a silent update

We don't change emission factors for individual ingredients between methodology versions. If chicken's factor changes, that's a methodology version update — it affects every report SNZ produces and we tell you about it. We don't quietly tune numbers to make outputs look better or to satisfy specific customers. The methodology either stands as published or we publish a new version explaining what changed and why.

### Comparing across methodology versions

If you have SNZ reports from multiple methodology versions and you're comparing them, be aware that some of the apparent change between versions reflects methodology updates rather than operational changes. Trend reports generated by SNZ flag this explicitly when the comparison crosses a version boundary, and break out the operational change separately from the methodology change so you can interpret each one correctly.

---

## Section 10 — Sources and further reading

The primary sources we use:

**Quantis / ReFED Insights Engine** — The Quantis-developed emission factors for the ReFED Impact Calculator are publicly available at [ReFED's website](https://insights-engine.refed.org/impact-calculator). The methodology document is published by Quantis (most recent version: October 2024). We use the "Foodservice" column of their dataset for our Tier A factors.

**AGRIBALYSE 3.1.1** — The French government's lifecycle assessment database for food, maintained by ADEME and INRAE. The full database is publicly available at [AGRIBALYSE's website](https://agribalyse.ademe.fr/). We use the Synthèse (summary) tab for Tier B and Tier C factors, with the Detail Etape (lifecycle stage breakdown) tab for the stage-aware adjustments we're developing for v2.1.

**EPA eGRID** — The US Environmental Protection Agency's Emissions and Generation Resource Integrated Database, the authoritative source for US grid carbon intensity. We use the most recent annual release for our AI processing carbon calculation and (in future versions) for regional grid adjustments to processing-stage emissions.

**ecoinvent 3.9.1** — A widely-used commercial LCA database. We use ecoinvent factors for packaging materials, supplemented by Franklin Associates LCA studies for North American context.

**EPA WARM** — The Waste Reduction Model, used as the underlying data source for our future Material Circularity Score (Section 8).

For peer-reviewed research, our packaging factors draw on work by the Glass Packaging Institute, the Aluminum Association, NAPCOR (National Association for PET Container Resources), and various peer-reviewed lifecycle assessment studies. For coffee, we draw on research from origin-specific LCA studies and the International Coffee Organization. For beer and wine, we use published industry LCA studies that account for packaging format differences.

If you'd like specific source citations for any particular factor in your report, contact us — every emission factor in our database is traceable back to its source through the audit trail we maintain internally, and we're happy to share the specific reference for any item you're investigating.

---

## A note on what this document is trying to do

We could have written a shorter methodology document. Most carbon tools do — usually a paragraph or two on the homepage saying "we use lifecycle assessment data to calculate emissions" without specifying what data, what boundaries, what limitations. The shorter approach is easier to write and easier to read, but it doesn't give customers what they need to actually evaluate the tool.

We chose to write a longer document because we think the right relationship between a carbon tool and the people using it is one where the people can independently verify the claims being made. Section 1 tells you what we can legitimately claim. Section 2 tells you where the numbers come from. Section 3 explains how we handle the parts of catering that don't map cleanly to LCA categories. Section 7 is honest about uncertainty. Section 8 is honest about limitations.

If something in this document doesn't make sense, contradicts something on your report, or seems wrong, please tell us. The goal isn't to defend the methodology — it's to make it correct, and customer scrutiny is one of the most reliable ways we have of finding things to improve.

---

**ServiceNetZero · Carbon intelligence for catering and foodservice**

Methodology v2.0 · April 2026
For questions or corrections: [contact email]
