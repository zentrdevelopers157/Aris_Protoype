# Prototype 1 requirements and decisions

Use this as the live decision record. `TBD` entries are intentionally not guessed.

## Requirements to set

| ID | Requirement | Target | Status |
|---|---|---|---|
| P1-R01 | Primary wearer and fit range | TBD | Open |
| P1-R02 | Demonstration scenario | TBD | Open |
| P1-R03 | Wearable mass and balance limit | TBD | Open |
| P1-R04 | Display type and eye count | Monocular direct retinal projection | Confirmed direction; engine TBD |
| P1-R05 | Minimum usable FOV / eye box | TBD | Open |
| P1-R06 | Indoor/outdoor lighting conditions | TBD | Open |
| P1-R07 | Session runtime | TBD | Open |
| P1-R08 | Runtime compute location | Inside ARIS; core demo does not depend on phone/PC/cloud | Confirmed direction; platform TBD |
| P1-R09 | Primary input and fallback | TBD | Open |
| P1-R10 | Privacy/sensing indication and stop control | Privacy-first; visible sensing state, user-controlled activation, local processing | Requirement; implementation TBD |
| P1-R11 | AI response latency target | TBD | Open |
| P1-R12 | Required comfort and task-completion test | TBD | Open |
| P1-R13 | Mechanical support | One ear only, with a slim forward arm and same-side rear support. No bridge or opposite attachment. | [Confirmed geometry](../../research/single-ear-design.md), fit and stability open |

## Decision log

| Date | Decision | Rationale | Owner | Evidence / follow-up |
|---|---|---|---|---|
| 2026-12-24 | Preserve the Augma-inspired thin silhouette as the ARIS form direction. | User-set product direction. | ARIS team | Validate with original CAD and fit mockup. |
| 2026-12-24 | P1 prioritizes a flawless core experience over a complete OS. | User direction; keeps first prototype scope focused. | ARIS team | Choose and validate one P1 scenario. |
| 2026-12-24 | Treat the two Sketchfab models as view-only references until licensing changes. | API says non-downloadable and returns no license identifier. | ARIS team | Ask creators or use independent geometry. |
| 2026-12-24 | P1 is monocular and targets direct retinal projection. | User-confirmed design direction. | ARIS team | Characterize available optical engines and pupil-alignment behavior. |
| 2026-12-24 | Keep runtime compute inside the ARIS device. | User-confirmed design direction; weight is a known tradeoff. | ARIS team | Partition compute/power/thermal modules and validate mass balance. |
| 2026-12-24 | Privacy is a first-order product requirement. | User-confirmed design direction. | ARIS team | Define sensor controls, local data handling, retention, and security gates. |

## Risks to track

- **Optics versus silhouette:** available display engines may not fit the desired thin form.
- **Weight and balance:** temple-mounted mass can cause discomfort or movement.
- **Field of view and legibility:** overlays may be too small or too occlusive.
- **Thermal and runtime:** compute and battery may exceed the available frame volume.
- **Recognition reliability:** wrong object/place identification can damage trust.
- **Privacy:** always-available cameras or microphones need clear sensing state and user control.
- **Source rights:** reference meshes are not currently downloadable and have no exposed license identifier.
- **Retinal optical safety:** eye-directed lasers require a documented safe optical engine, fault detection, and product-level compliance evidence.
