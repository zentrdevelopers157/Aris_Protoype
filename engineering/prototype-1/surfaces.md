# ARIS Rev C | Transparent surfaces at the tip

![Original envelope and transparent carrier comparison](surfaces.svg)

**Design decision.** Preserve [Revision C](../../references/aris/worn-c.md) as the control. None of these three technologies, confined below the pupil in the example, supplies the forward ray. A transparent carrier could keep the white body and single ear loop unchanged, but it changes the physical envelope. No extension has been adopted.

## What could fit where?

| Technology | Inside the existing tip | If a clear carrier is allowed | Main evidence gap |
|---|---|---|---|
| Partial reflector | Fold a prepared image within the housing. The final exit stays low. | A tilted, partially reflecting surface can redirect display light and pass the scene. A flat plate provides no focusing power. | Tilt consumes depth. Check double reflections, reduced scene contrast, edge visibility and flatness. |
| Reflective volume holographic optical element (HOE) | A recorded film can redirect selected incident light at the exit. Changing the diffraction angle cannot relocate the exit. | A custom pattern on a thin clear support could direct a prepared beam toward the pupil without the same mechanical tilt as a flat mirror. | Require efficiency across field, wavelengths, gaze and temperature. Check colour shifts, distortion, stray orders and sealing. |
| Reflective metasurface | A patterned surface can shape the outgoing wavefront within the aperture. The last free-space segment still starts low. | A designed phase pattern could fold the path on a clear carrier. | Require spectral and angular performance, polarization response, transmission, edge scatter, yield and sample availability. |

## Evidence and procurement

* [Thorlabs plate illustration, p. 5](https://www.thorlabs.com/catalogpages/Obsolete/2016/CM1-PBS25-980.pdf) shows the secondary reflection problem. [Edmund’s 5 mm cube](https://www.edmundoptics.com/p/5mm-vis-non-polarizing-cube-beamsplitter/7065/) already exceeds the 4 mm internal depth. A cube illustrates splitting but is a poor wearable candidate.
* [Covestro Bayfol HX200, p. 1](https://solutions.covestro.com/-/media/covestro/solution-center/products/datasheets/imported/bayfol/bayfol-hx200_en_86194384-20033146-20033738.pdf) lists a 16 µm photopolymer on a 60 µm substrate, plus removable cover. The resulting 76 µm starting stack still needs a recorded optical function, protection and mechanical support. [Holographic mirror array research](https://ieeexplore.ieee.org/abstract/document/9137259) illustrates the optical principle.
* [TDK’s demonstration](https://www.tdk.com/en/news_center/press/20261002_01.html) reports a 150 nm mirror, about 80% visible transmission and monochrome operation embedded in a lens. Transmission of ambient light does not tell us the fraction of display light delivered to the eye. No freestanding RGB patch or complete tip assembly is verified. See the [TDK and QD archive](../../references/optics/README.md).
* [Near-eye display review](https://www.nature.com/articles/s41377-021-00658-8) covers combiners and Maxwellian systems. Pupil steering addresses motion within the supported field.

## Size the gap before choosing material

The [explorer](explorer.html) assumes a projected vertical slice. At 12 mm drop and a 4 mm tall exit, the upper edge is 10 mm below centre. A 4 mm pupil reaches 2 mm below centre. The remaining gap is **8 mm** even for one grazing parallel ray. Reaching the pupil centre requires a 10 mm rise. Neither threshold guarantees a readable image.

At a nominal 20 mm forward distance, ±2 mm vertical drift, a full 4 mm pupil and a centred 10° vertical field, the projected active height is 4 + 4 + 40 tan(5°) = 11.50 mm. Its bottom edge is 5.75 mm below centre. A vertical carrier needs 4.25 mm of clear neck followed by 11.50 mm active height, or **15.75 mm above the opening**. With an equally wide field and lateral allowance, the projected active square is 11.5 × 11.5 mm. A tilted surface requires more physical area. A tracked narrow pupil changes the footprint but cannot eliminate the forward-ray gap.

This midplane model uses the 4 mm internal depth as a hypothetical vertical opening. The actual outer contour, lateral offset, pupil position and usable exit height need CAD measurements. Directional angles in the earlier study refer to a single plane. Do not extrapolate them across the whole 14 mm box.

## Mass and compactness

For an illustrative 11.5 × 15.75 × 0.5 mm rectangular carrier at an assumed density of 1.2 g/cm³, the bare support is about 0.109 g. This excludes mounting, protection, optical films, scanner and adjustment. A 0.38 g source plus this support would leave about 2.51 g of the 3 g trial mass, despite the source width conflict. The support sits outside the 14 × 5 × 4 mm box. The 20% battery option frees rear space only.

## First decision experiment

1. Retain the no-extension control. Measure pupil-relative opening height, lateral offset and forward distance on C1 and C2 with inert fixtures. Reject forward access if the projected aperture misses the pupil. Keep an audio or lower-field task available.
2. Only as a comparison, model a clear carrier on the same tip in CAD. Use passive dummy parts on a headform to check edge obstruction, eyelid clearance, carrier flex and removal. Treat a visible edge or protrusion as a design change.
3. If an extension becomes acceptable, use a partial reflector as the comparison baseline and request a custom HOE feasibility plot. Keep the metasurface as a supplier research option. Ask all three for installed dimensions, mass, scene transmission and ghost images, field by pupil position, colour response, source compatibility and complete assembly safety evidence.
4. Require qualified artificial-eye evaluation before any powered wearer assessment. A changed reflector alters exposure. [IEC fault considerations](https://webstore.iec.ch/en/publication/67231) cover only part of that assessment.

**Acceptance question:** can a forward target and cue coincide through the entire measured fit range while the real target remains legible? Record registration error, dropout, ambient contrast, tint and thermal drift. No physical results are available yet.
