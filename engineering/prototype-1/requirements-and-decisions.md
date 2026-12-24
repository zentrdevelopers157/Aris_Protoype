# Prototype 1 requirements and decisions

Use this as the live decision record. `TBD` entries are intentionally not guessed.

## Requirements to set

| ID | Requirement | Target | Status |
|---|---|---|---|
| P1-R01 | Primary wearer and fit range | TBD | Open |
| P1-R02 | Demonstration scenario | TBD | Open |
| P1-R03 | Wearable mass and balance limit | TBD | Open |
| P1-R04 | Monocular or binocular display | TBD | Open |
| P1-R05 | Minimum usable FOV / eye box | TBD | Open |
| P1-R06 | Indoor/outdoor lighting conditions | TBD | Open |
| P1-R07 | Session runtime | TBD | Open |
| P1-R08 | Compute location: on-device, tethered, or companion | TBD | Open |
| P1-R09 | Primary input and fallback | TBD | Open |
| P1-R10 | Privacy/sensing indication and stop control | TBD | Open |
| P1-R11 | AI response latency target | TBD | Open |
| P1-R12 | Required comfort and task-completion test | TBD | Open |

## Decision log

| Date | Decision | Rationale | Owner | Evidence / follow-up |
|---|---|---|---|---|
| 2026-12-24 | Preserve the Augma-inspired thin silhouette as the ARIS form direction. | User-set product direction. | ARIS team | Validate with original CAD and fit mockup. |
| 2026-12-24 | P1 prioritizes a flawless core experience over a complete OS. | User direction; keeps first prototype scope focused. | ARIS team | Choose and validate one P1 scenario. |
| 2026-12-24 | Treat the two Sketchfab models as view-only references until licensing changes. | API says non-downloadable and returns no license identifier. | ARIS team | Ask creators or use independent geometry. |

## Risks to track

- **Optics versus silhouette:** available display engines may not fit the desired thin form.
- **Weight and balance:** temple-mounted mass can cause discomfort or movement.
- **Field of view and legibility:** overlays may be too small or too occlusive.
- **Thermal and runtime:** compute and battery may exceed the available frame volume.
- **Recognition reliability:** wrong object/place identification can damage trust.
- **Privacy:** always-available cameras or microphones need clear sensing state and user control.
- **Source rights:** reference meshes are not currently downloadable and have no exposed license identifier.
