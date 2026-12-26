# ARIS | Retinal display and power study

[Revision C](../../references/aris/worn-c.md) · [C1/C2 dimensions](dimensions.md) · [Scenario data](battery-scenarios.csv)

**Proposed for both bands.** Reserve the rear space for display electronics. Keep the source, scanner and relay together in a supplier-supported optical assembly until a vendor demonstrates a split design. No complete assembly has cleared the geometry, power, sourcing and eye-safety checks.

![Cell reallocation and optical package comparison](retinal.svg)

## How a pixel reaches the eye

~~~mermaid
flowchart TD
 A[Local compositor] --> B[Video and scan controller]
 B --> C[RGB intensity modulation]
 B --> D[MEMS mirror timing]
 C --> E[Combined light]
 E --> F[Scanning mirror]
 D --> F
 F --> G[Relay optics and exit pupil]
 G --> H[Wearer pupil]
 H --> I[Retinal image]
 J[Independent fault monitoring] --> K[Hardware emission inhibit]
 K --> C
~~~

The controller varies red, green and blue intensity in sync with the position of a tiny moving mirror. Successive positions form the image. Relay optics place the scanned light where the pupil can accept it. When the eye rotates or the arm shifts, part or all of the image can disappear. The region where the image remains usable is the eye box. See [ST scanning principle](https://www.st.com/content/dam/technology-tour-2017/session-1_track-6_mems-micro-actuators.pdf) and [QD Laser VISIRIUM](https://www.qdlaser.com/module/pdf/eyeware/VISIRIUM_Technology_en.pdf).

The low tip has to deliver a usable image with the wearer looking forward. A window pointing upward does not establish image position, field of view or pupil access. Request a ray diagram referenced to the pupil, including the lower lid and cheek clearance. A combiner in front of the eye would conflict with the current open-face brief.

## What suppliers actually document

| Reference | Evidence and access | ARIS decision |
|---|---|---|
| [QD Laser VIEWCLEAR](https://retissa-vc.qdlaser.com/en/spec/) | Complete retinal scanner, approximately 60° horizontal, 60 Hz, 81 × 120 × 20 mm, 230 g. [Ordering terms](https://retissa-vc.qdlaser.com/en/purchase) describe Japan-only sales. | Benchmark only. Whole unit exceeds 60 g. The 5 V / 1 A rating cannot predict average engine power. Ask about OEM access. |
| [TDK RGB source](https://www.tdk.com/en/news_center/press/20221013_01.html) | Demonstration module, 10.8 × 5.5 × 2.6 mm and 0.38 g. No confirmed sample access. | 0.154 cm³. Straight orientation exceeds the 5 mm tip width. Only 2.62 g of the 3 g allocation would remain for everything else at the tip. |
| [ams OSRAM / ST / Dispelix LaSAR](https://ams-osram.com/ko/news/press-releases/ams-osram-vegalas%E2%84%A2-rgb-laser-module-prototype-demonstrates-a-0.7cm%C2%B3-light-engine-for-smart-glasses-that-fits-in-standard-consumer-fashion-frames) | Reference projection engine, 10 × 11 × 6 mm with waveguide architecture. | 0.660 cm³ by dimensions, 2.36 times the tip volume. Also exceeds the junction's 5 mm depth. Useful packaging benchmark only. |
| [Bosch Light Drive](https://www.bosch-sensortec.com/zh/news/smartglasses.html) | Announced system under 10 g using a holographic element embedded in eyewear. | Incompatible with the open front. Published upper bound cannot prove 3 g fit. |
| [TDK meta-optic demonstrator](https://www.tdk.com/en/news_center/press/20261002_01.html) | Monochrome mirror integrated in a lens. | Monitor for future development. No confirmed standalone lens-free engine. |

## Packaging decision

| Location | Available box | Constraint |
|---|---|---|
| Free tip | 14 × 5 × 4 mm | Keep as exit aperture and final relay candidate. Compare an inert 14 × 6 × 4 mm gauge only if the exterior can change. This still does not prove complete engine fit. |
| Ear junction | 20 × 10 × 5 mm | Already allocated to sensors. A supplier-supported relay down the arm would displace those parts. Verify optical tolerances under flex. |
| Rear bay | 12.4 × 16 × 4 mm released | Candidate for video interface or supervisory logic if the supplier allows the cable run. Keep fast scan control and safety functions where the engine supplier requires. Account for board, connectors, heat and cell isolation. |

Keep the 60 g trial total. Weigh the actual protected cell, divider, flex and electronics together against the original 12 g cell allowance. A volume saving gives no automatic mass credit. A 3.72 g saving would require the original 12 g to scale exactly with volume, which is unverified. Repeat the balance study after any relocation.

## Battery tradeoff

Original 2.560 cm³ of 8.832 becomes 1.7664 cm³. At constant cross-section the new cell envelope is 27.6 × 16 × 4 mm. That releases 0.7936 cm³ before partitions. Even a 1 mm divider consumes 0.064 cm³. Keep heat-generating drivers away from the cell.

[PowerStream](https://www.powerstream.com/wp/li-pol/) gives 350 Wh/L as a general cell reference. Assume the entire box achieves that density, 3.7 V nominal and 80% usable energy after losses and reserve. These optimistic estimates exclude packing losses. Minutes = box cm³ × 0.35 × 0.8 × 60 / average system watts.

| Battery share | Nominal energy | Approx. capacity | 0.5 W | 1 W | 2 W |
|---|---:|---:|---:|---:|---:|
| 28.99% | 0.896 Wh | 242 mAh | 86 min | 43 min | 21.5 min |
| 20% | 0.618 Wh | 167 mAh | 59 min | 29.7 min | 14.8 min |

A 30-minute example permits about 0.99 W average for the entire device at 20%. Subtract measured compute, sensor and control loads to obtain the display allowance. Check peak current independently. The same catalogue lists PGEB-A331030-PCB at 70 mAh and 30 × 10 × 3.7 mm. It misses the 27.6 mm length. A 40 × 11.04 × 4 mm alternative leaves a narrow 4.96 mm strip. Verify tolerances, protection, swelling, leads and discharge rating before considering it. At 70 mAh the same 1 W calculation yields only 12.4 minutes if discharge is supported.

## Before committing hardware

1. Request sealed evaluation-unit access, drawings, mass split, eye relief, eye box versus gaze, usable field, resolution, driver placement, idle/active/peak power, thermal limits, cable rules, SDK, price and lead time.
2. Require product-specific safety evidence covering nominal use and faults, including stopped scanning and loss of alignment. [IEC TS 60825-20](https://webstore.iec.ch/en/publication/67231) addresses faults separately from nominal emission. A product classification does not transfer to a modified assembly.
3. Use inert gauges for fit and an ordinary monitor for the UI. Have qualified personnel evaluate a documented enclosed engine on an instrumented artificial eye before any wearer exposure. Compare measured eye-box margin against C1 and C2 motion.
4. If the tip cannot accommodate a supplier engine, preserve both battery options and reconsider the front geometry before purchasing parts. Regenerate the diagram and scenarios with node retinal.cjs beside zones.csv.


[Updated 2025 source dimensions, open-view limits and 2026 agreement](open-view.md)
