# Inventech E-Waste Facility — KIADB Land-Allotment Proposal
## 16-slide HTML presentation content and design specification

**Applicant:** Inventech Info Solutions Private Limited  
**Source of factual content:** *EWaste_Project_Report_Final.pdf*  
**Presentation format:** 16:9 HTML presentation, responsive to screen size and suitable for PDF export.

### Source-control rule

All project facts, figures, dates, amounts, capacities, percentages, market statements, schedules, assumptions and commitments in this specification are to be copied from the project report only. The presentation may add slide structure, headings, visual hierarchy, diagrams, and design treatments, but must not add new factual claims, calculations, commitments, or recommendations.

Where the report labels a figure as an estimate, assumption, projection, indicative value, or item requiring verification, retain that qualification visibly. Do not convert a planning assumption into a confirmed contract or commitment. Do not calculate new values from report figures. If a proposed slide element cannot be populated from the report, omit it rather than fill the gap.

---

## 1. HTML presentation design system

### Visual direction
Use a restrained industrial-enterprise style. The visual language should communicate project scope, land requirement, process, environmental controls and financial structure without adding claims beyond the report.

- **Canvas:** 16:9; reference design size 1920 × 1080; scale proportionally.
- **Background:** warm white or very light grey for content slides; deep navy for cover and closing slide.
- **Primary:** deep navy `#102A43`.
- **Secondary:** industrial teal `#087E8B`.
- **Accent:** muted green `#4C956C`, used sparingly.
- **Caution / assumption:** amber `#D99A2B`.
- **Body text:** slate `#334155`; secondary text `#64748B`.
- **Lines / surfaces:** `#D8E1E8` and `#F3F6F8`.
- **Typography:** one sans-serif family throughout (Inter, Aptos, or equivalent).
- **Numerals:** tabular numerals for amounts, capacities and ratios.
- **Imagery:** use only images that are available in the source report or supplied separately by the applicant. Do not imply that a generic facility image depicts the proposed site.
- **Charts:** label values directly and preserve source qualifiers; no derived percentages or totals.

### Reusable HTML components
Implement the slides using reusable components:

1. `SlideHeader` — slide number, title and project label.
2. `KpiCard` — report value, label and qualifier.
3. `SectionPanel` — titled content panel.
4. `ProcessStep` — process stage and report-derived description.
5. `DataBar` — report category and source value; no computed share unless explicitly stated in the report.
6. `Timeline` — report phase, schedule and activity.
7. `Table` — source values with units and period labels.
8. `SourceNote` — report section/page and any source qualification.
9. `SlideFooter` — applicant name and slide number.

### Layout and accessibility
- Use a consistent safe margin of approximately 5% of slide width and a 12-column grid.
- Keep paragraphs short; use labels, diagrams and tables.
- Use no more than two major type sizes in a content region, excluding KPI numerals.
- Maintain readable footnotes and source qualifications.
- Do not use colour alone to encode meaning.
- Use animation only for staged reveals; every slide must remain understandable when static.
- Provide a print/PDF mode that removes shadows, preserves contrast and prevents clipping.

---

# 2. Slide-by-slide specification

## Slide 1 — Cover

**Purpose:** Identify the proposal and applicant.

**On-slide content**
- KIADB Land-Allotment Proposal
- E-Waste Dismantling & Recycling Facility
- Inventech Info Solutions Private Limited
- Capacity: 6,000 MT per annum
- Project cost: ₹25.81 crore
- Term loan: ₹17.81 crore
- “Project Report” as the source document label

**Layout / HTML**
- Dark navy cover with a single large title block.
- Place capacity and project cost in two restrained KPI cards.
- Use an industrial image only if it is included in the report or separately supplied and clearly captioned as illustrative.
- Keep applicant name and report label in the footer.

**Source note:** Use the project report cover and project summary. Do not add a site address or allotment request quantity unless it appears in the report.

---

## Slide 2 — Project at a glance

**Purpose:** Present the project’s principal parameters in one view.

**On-slide content**
- Applicant name and CIN
- Project: collection, dismantling, segregation and pre-processing of e-waste
- Installed capacity: 6,000 MT per annum
- Land area: 1.95 acres (about 7,891 sq.m)
- Capacity utilisation: 40% in Year 1, rising to 90% by Year 5 and held thereafter
- Total project cost: ₹25.81 crore
- Means of finance: promoter equity ₹8.00 crore (land in kind, as stated in the report) and term loan ₹17.81 crore

**Layout / HTML**
- Left: concise project description.
- Right: six KPI cards in a 2 × 3 grid.
- Add a visible “as stated in project report” qualifier to the land-in-kind item.

**Source note:** Project report, project summary. Preserve the report’s land-in-kind description; do not recast it as cash equity.

---

## Slide 3 — Applicant profile

**Purpose:** Present the applicant credentials reported in the document.

**On-slide content**
- Inventech Info Solutions Private Limited
- CIN: U72200KA2010PTC052372
- Incorporated: 05 February 2010
- Registered office: Jayanagar, Bengaluru, Karnataka
- Include only the company background, promoter details and financial figures explicitly stated in the report.

**Layout / HTML**
- Company identity panel on the left.
- On the right, use a compact table for report-listed corporate and financial particulars.
- Do not add claims about experience, certifications, clients, contracts or track record unless the report explicitly states them.

**Source note:** Promoter’s Background section. Retain the report’s period labels and “as at” dates for every financial figure.

---

## Slide 4 — Project context and regulatory framework

**Purpose:** Summarise the report’s stated rationale and regulatory context.

**On-slide content**
- Use only the market figures, EPR targets, rule references and Karnataka context stated in the report.
- Preserve the report’s source attribution and any “to be verified” note.
- Include the project’s stated relevance to authorised e-waste handling and EPR, using the report’s wording.

**Layout / HTML**
- Use a compact trend chart only for values and periods shown in the report.
- Place regulatory references in a separate text panel.
- Keep source and verification qualifications directly below the chart.

**Source note:** Introduction and Karnataka requirement sections. Do not update or supplement the report with external market data.

---

## Slide 5 — E-waste categories and proposed sourcing

**Purpose:** Show the report’s stated incoming material categories and sourcing plan.

**On-slide content**
- Include the e-waste categories described in the report.
- Show the four sourcing channels and their report-stated proportions/quantities, if presented in the report:
  - Producers / PROs
  - Bulk consumers
  - Authorised collection centres / dealers
  - Government departments / PSUs through tender or auction
- Label the sourcing mix as a projection or planning assumption where the report does so.

**Layout / HTML**
- Four source cards or a horizontal source-flow diagram.
- Use the report’s own category labels.
- Do not imply signed supply agreements or guaranteed procurement.

**Source note:** Sourcing section. Do not add suppliers, partner names, contract status or new sourcing channels.

---

## Slide 6 — Feedstock ramp-up

**Purpose:** Present the report’s annual feedstock plan against installed capacity.

**On-slide content**
- Use the annual procurement quantities and capacity-utilisation assumptions exactly as shown in the report.
- Retain the report’s year labels and units.
- Mark the series as indicative/projection data where the report does so.

**Layout / HTML**
- Use a line or column chart with annual values labelled directly.
- Add a separate capacity reference only if the report provides it.
- Avoid calculated utilisation labels or totals not printed in the report.

**Source note:** Sourcing and financial projection sections. Do not describe projected quantities as contracted supply.

---

## Slide 7 — Process flow and operating boundary

**Purpose:** Explain the facility’s proposed process and distinguish in-scope work from downstream processing.

**On-slide content**
- Receipt and sorting
- Data destruction
- Manual dismantling
- Size reduction and separation
- PCB line
- Baling, storage and dispatch
- Final refining (smelting or hydrometallurgical recovery) is carried out by authorised downstream refiners, as stated in the report.
- Hazardous residues are sent to authorised TSDFs, as stated in the report.

**Layout / HTML**
- Horizontal six-step process flow.
- Use a visually distinct downstream boundary after pre-processing.
- Keep downstream refining outside the facility boundary.

**Source note:** Technology section. Do not add process stages, recovery technology or treatment claims not stated in the report.

---

## Slide 8 — Plant and machinery

**Purpose:** Present the equipment groups and report-stated budget.

**On-slide content**
- Shredders, granulators, separators, balers and PCB line
- Pollution-control equipment, including the report-listed ETP, scrubbers, bag filters and online monitoring
- Electricals, DG set and fire-safety systems
- Vehicles and material handling
- IT, tracking and data-destruction systems
- Use the report’s budget amounts and units where shown.
- Preserve the report’s statement that makes, capacities and specifications will be finalised based on supplier quotations.

**Layout / HTML**
- Equipment-group matrix with a compact amount column.
- Do not add brands, model numbers, throughput ratings or specifications absent from the report.

**Source note:** Technology / plant and machinery section.

---

## Slide 9 — Material balance and recovered fractions

**Purpose:** Explain the report’s material-flow assumption and the intended destination of outputs.

**On-slide content**
- Use the report’s stated material-balance assumption, with the word “assumption” visible.
- List recovered fractions stated in the report.
- Show authorised downstream recyclers/refiners as the destination for recovered fractions.
- Show authorised TSDF as the destination for hazardous residues.

**Layout / HTML**
- Use a simple input-to-output flow diagram.
- Label every share/quantity with the report’s qualifier.
- Do not derive or add yield percentages, residue quantities or product revenue splits.

**Source note:** Technology and material-balance sections. If the report does not state a figure for a fraction, show only its name.

---

## Slide 10 — Land requirement and area statement

**Purpose:** Present the report’s land requirement and site-area schedule.

**On-slide content**
- Land area: 1.95 acres (about 7,891 sq.m), as stated in the report.
- Include the report’s area statement for covered buildings, other structures, ground coverage and open areas.
- Include functional-area names and dimensions only as given in the report.
- Preserve the report’s “schematic” or “assumed” qualifier for plot dimensions.

**Layout / HTML**
- Left: simplified area schedule table.
- Right: schematic block diagram based only on the report’s area statement.
- Label the graphic “schematic—not a surveyed site plan” if the source describes the dimensions as assumed/schematic.
- Do not create a new plot layout, road access, orientation, setback or traffic plan.

**Source note:** Economic size / land requirements and layout sections.

---

## Slide 11 — Environmental safeguards and residue handling

**Purpose:** Present the environmental and safety provisions stated in the report.

**On-slide content**
- Include the report-listed pollution-control equipment and relevant design provisions.
- Include the report’s hazardous-waste storage and disposal arrangements.
- Include the report’s stated handling of batteries and other regulated fractions, if present.
- Preserve all qualifications and approval dependencies in the source.

**Layout / HTML**
- Two-column layout: “On-site provisions” and “Handling / destination stated in report.”
- Use only report-listed items; do not add new mitigation measures or claim compliance/approval has already been obtained.

**Source note:** Technology, layout, regulatory approvals and waste-handling sections.

---

## Slide 12 — Manpower and utilities

**Purpose:** Present the report’s staffing and utility requirements.

**On-slide content**
- Use the report’s employee table with its role labels and year/phase columns.
- Use the report’s electricity and water values, with units and qualifiers.
- Keep connected load, running load, maximum demand and contract demand distinct if all are shown in the report.
- Preserve any stated assumptions about shifts or utilisation.

**Layout / HTML**
- Left: staffing table or role-group chart.
- Right: utilities KPI cards with a small supporting table.
- Do not calculate totals or derived per-employee/per-tonne figures.

**Source note:** Manpower, electricity and water requirements section.

---

## Slide 13 — Regulatory approvals and implementation schedule

**Purpose:** Show the approvals and implementation sequence described in the report.

**On-slide content**
- Include only approvals, registrations, dependencies, durations and sequence stated in the report.
- Retain “proposed,” “required,” “to be obtained,” or equivalent status language.
- Use the report’s implementation schedule as written.

**Layout / HTML**
- Two stacked timelines or a two-column approval/schedule layout.
- Distinguish reported planned steps from completed approvals.
- Do not add new approvals, assumed dates, or commitments.

**Source note:** Regulatory approvals, registrations and timelines; implementation schedule.

---

## Slide 14 — Project cost and means of finance

**Purpose:** Present the report’s project-cost table and funding structure.

**On-slide content**
- Total project cost: ₹25.81 crore.
- Include the report’s itemised project-cost heads and amounts.
- Promoter equity: ₹8.00 crore, including land in kind as described in the report.
- Term loan: ₹17.81 crore.
- Preserve the report’s loan terms and assumptions where included.

**Layout / HTML**
- Left: cost table or stacked bar using source values only.
- Right: means-of-finance table.
- Do not introduce additional funding sources, grant assumptions or revised amounts.

**Source note:** Cost of the Project and Means of Finance section.

---

## Slide 15 — Financial projections and sensitivities

**Purpose:** Summarise the financial outputs and sensitivities explicitly reported.

**On-slide content**
- Use the report’s revenue, profit after tax, DSCR, break-even and sensitivity figures exactly as presented.
- Keep the period labels and units adjacent to every value.
- Label all projections and scenarios as report projections/sensitivities.
- Include only the scenarios that appear in the report.

**Layout / HTML**
- Use a compact financial table and a separate sensitivity table.
- Avoid extrapolating between reported years or calculating additional ratios.
- Do not describe projections as guaranteed results.

**Source note:** Projected P&L, cash flow, financial ratios, break-even and notes/assumptions sections.

---

## Slide 16 — Proposal summary

**Purpose:** Close by restating the project particulars from the report.

**On-slide content**
- Applicant and project name
- Installed capacity
- Land requirement
- Total project cost
- Means of finance
- Proposed facility scope: collection, dismantling, segregation and pre-processing
- A concise closing line such as “Project particulars as submitted in the project report.”

**Layout / HTML**
- Dark navy background with a clear summary panel.
- Use only report-derived figures and descriptions.
- Do not add a new request, promise, commitment, benefit claim or approval status unless the report explicitly contains it.

**Source note:** Project summary and relevant report sections.

---

## 3. HTML implementation notes

- Create one HTML section per slide, each with a stable slide ID (`slide-01` through `slide-16`).
- Use CSS Grid for the 12-column layout and Flexbox for card rows.
- Keep all factual slide content in a data object or clearly separated content block so it can be audited against the report.
- Store source notes as visible slide footnotes or speaker notes; do not hide important qualifications.
- Build charts from source values only. Do not compute new values in JavaScript.
- Use explicit units in labels (MT/year, sq.m, kW, kVA, KLD, ₹ crore, ₹ lakh, or the unit printed in the report).
- Provide keyboard navigation, visible focus states, and a print stylesheet.
- In print mode, set each slide to one landscape page, prevent card/table splitting, and preserve source notes.
- Do not use external images or icons that imply a specific site, installed equipment, certification, approval or business relationship unless the report or applicant-supplied assets substantiate that implication.

## 4. Source audit checklist

Before generating the HTML deck, check every slide:

- [ ] Every factual statement is directly supported by the project report.
- [ ] Every number matches the report’s value, unit, period and rounding.
- [ ] Estimates, assumptions, projections and indicative figures retain their qualifiers.
- [ ] No calculated percentages, totals, ratios, extrapolations or derived quantities have been added.
- [ ] No unreported contracts, approvals, suppliers, clients, commitments or implementation dates have been introduced.
- [ ] The facility boundary remains collection, dismantling, segregation and pre-processing; downstream refining is not represented as on-site.
- [ ] The design adds structure and clarity without adding factual claims.
