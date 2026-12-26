# C1 and C2 | First fit fixtures

![Matched profiles and rear arc](comparison.svg)

All values are proposed inputs for unpowered mockups. Neither the art nor an existing part supplies a scale. Use the [NIOSH headforms](https://archive.cdc.gov/www_cdc_gov/niosh/npptl/topics/respirators/headforms/default.html) as a starting geometry set. Check actual ear and eye landmarks separately. The illustrations share a schematic profile and vertical scale. Do not print them as cutting templates.

## Fixture dimensions

| Feature | Starting value | Adjustment |
|---|---|---|
| Head fixture | 155 mm wide × 195 mm front to back | Sweep width from 145 to 165 mm on a jig. No population fit claim. |
| Rear centreline at back of skull | C1 +40 mm, C2 0 mm relative to upper loop datum | Change curvature while keeping developed length equal. Check end contact in both. |
| Rear arc | 240 mm along curve, 20 mm high | 10 mm deep at rigid bays plus 2 mm removable liner. Taper the last 30 mm into a free pad. |
| Ear loop | 52 mm wide × 78 mm high outside, 40 × 66 opening | 6 mm nominal rim, adjust for actual pinna and liner. Junction locally thicker. |
| Forward arm | 100 mm projected from front of loop to tip, including 18 mm tip | Compare 90, 100 and 110 mm blunt substitutes. Start with 6 × 4 mm hollow shaft and 1 mm wall. |
| Optical endpoint | Below the eye with no facial support | Locate on a headform. Eyelid and cheek motion set clearance. No powered exposure. |

The 240 mm arc follows a curved path, so adding it to arm length would overstate overall depth. Measure outer width, length and height on each fitted fixture before enclosure CAD.

## Where the space goes

| Zone | Outside mm | Trial box mm | cm³ | Trial g |
|---|---|---|---:|---:|
| Optical exit and relay | 18 × 8 × 7 | 14 × 5 × 4 | 0.280 | 3 |
| Junction sensors and input | 24 × 14 × 9 | 20 × 10 × 5 | 1.000 | 5 |
| Processor, RAM and flash | 44 × 20 × 10 | 40 × 16 × 4 | 2.560 | 9 |
| Protected cell allocation | 44 × 20 × 10 | 40 × 16 × 4 | 2.560 | 12 |
| Power, privacy and safety electronics | 42 × 20 × 10 | 38 × 16 × 4 | 2.432 | 5 |
| Frame, liners, flexes, spreader and fasteners | Distributed | No electronics credit | — | 26 |
| **Total per fixture** | | | **8.832** | **60** |

The five boxes cannot be pooled. The full retinal engine, driver and optional audio have no confirmed home. Hold the board layout until supplier drawings establish their size. The mass column distributes dummy weights for balance studies. Weigh the empty structure first. If it exceeds 26 g, record the overrun instead of quietly reducing payload.

Subtract two 1 mm walls from each axis, then subtract the total axis allowances in [zones.csv](zones.csv). Rear bays allow 2 mm each in length and height and 4 mm in depth. At an assumed 80 mm local inner radius, a 40 mm straight span consumes about 2.54 mm of depth from curvature alone, leaving about 1.46 mm for other depth allowances. Check both curvatures, connectors, cell expansion, heat interfaces and wire turns in section. Keep cells and boards rigid. The shaft lumen is reserved for routing.

Reducing rear bay depth by 1 mm loses 1.888 cm³ across the three bays and leaves only 3 mm box depth. Keep the present thickness until the component stack is known.

## Flexibility and retention

Use interchangeable unpowered bands. Keep rigid islands out of the 12, 15 and 53 mm flex sections. Start with two candidate strip thicknesses, 0.8 and 1.0 mm, at equal width and material. For a rectangular strip bending through thickness, stiffness scales with thickness cubed. The thicker strip is about 1.95 times as stiff locally. Curvature, joints and liners change whole-band behavior.

1. On a fixture record unloaded contact span. Open to 145, 155 and 165 mm if within elastic range. Record reaction force on loading and unloading and residual opening after release. Calculate effective stiffness as change in force divided by change in span in N/mm. No wearer force limit has been established.
2. Compare C1 and C2 with the same strip first, then repeat with the second strip. Match mass and fore-aft balance. Record vertical centre of mass separately. A raised band can change it. Compare pad contact area and edge pressure at each width.
3. Follow the [comfort protocol](comfort.md) and [trial sheet](fit-trials.csv). Check tip drift, repeated fit, right-ear clearance, upward slip and neck contact. Keep the spreader on the air-facing rigid section away from the cell. Compare contact temperatures on a thermal fixture at matched workload.
4. Reject contact at the cheek or eyelid, pinching, permanent deformation or inadequate retention. Rank remaining options by drift, pressure and user comfort. Optical tolerance and thermal review remain open.

Run `node packaging.cjs` in this directory to regenerate the [box worksheet](zones.csv) and comparison SVG. Update this narrative when assumptions change. The [module budget](mass-budget.csv) remains the record for actual part estimates.
