# ARIS | How small can the clear tab be?

![Matched rendering of bare and clear-tab tips](../../references/aris/hoe-comparison.png)

A and B are matched AI visualizations of the [Revision C design](../../references/aris/worn-c.md). The tab in B appears slightly below the pupil centre. Use the diagram below for intended placement. A remains the baseline.

![Four projected sizes](hoe-sizes.svg)

## Smallest candidate for an inert mockup

Start with **4 mm wide × 12 mm exposed height**, centred in front of the pupil in the example. Place a 3.40 mm square active region around the forward line. This leaves only 0.30 mm per side and 0.30 mm above the active area for edge finishing. Those margins are assumptions. A rounded end must preserve the clear corners or increase the height. A mounting foot below the opening is extra. The outward-facing clear stem should emerge from the top of the leaf-shaped tip. Keep the arm, loop and rear band unchanged. Do not assume the carrier can withstand impact or flex.

At 0.5 mm assumed thickness and 1.2 g/cm³ density, this simple rectangular support occupies 24 mm³ and weighs about 0.029 g before bonding, coating, retention and protection. It sits outside the 3 g tip budget's original spatial envelope. Count all added mass against the 3 g allowance. Compare with a 7 × 14 mm dummy before committing to fabrication.

## Why this is a conditional lower estimate

The 12 mm drop, 4 mm opening and 20 mm forward offset are hypothetical. The top edge starts 10 mm below forward. Reaching the lower edge of a 4 mm pupil takes 8 mm at nominal fit and gives a grazing ray only. Reaching the pupil centre takes 10 mm. Neither gives a field of view by itself.

For a flat carrier normal to gaze, take a square field and the same allowance on both axes. Projected active span = sampled pupil width + twice the shift allowance + 2 × distance × tan(full field / 2). Exposed rise = 10 mm + half the span. This estimates ray coverage for a distant image. It cannot predict resolution, brightness or diffraction efficiency.

| Case | Sampled width | Shift per axis | Full field per axis | Active square | Rise |
|---|---:|---:|---:|---:|---:|
| Narrow beam | 1 mm | ±0.5 mm | 4° | 3.40 mm | 11.70 mm |
| Full pupil | 4 mm | ±0.5 mm | 4° | 6.40 mm | 13.20 mm |
| Wider field | 4 mm | ±2 mm | 10° | 11.50 mm | 15.75 mm |

Use 7 × 14 mm for the full-pupil dummy. The smallest option assumes the optical engine can maintain a narrow pupil sample. No supplier has confirmed that for ARIS. With ±2 mm shift the same narrow option needs 6.40 mm active width. Reducing carrier thickness cannot recover that margin.

## How the hologram would work

A volume holographic optical element (HOE) contains a recorded pattern of refractive-index changes. For a designed incoming wave and colour, that pattern diffracts light toward the eye. Much of the other scene light can pass through. The film needs a prepared image and a matched optical design. It has no pixels or independent light source.

~~~mermaid
flowchart LR
 A[Local AI cue] --> B[Sealed image engine]
 B --> C[Relay or guided feed]
 C --> D[Recorded HOE region]
 E[Real scene] --> D
 D --> F[Eye]
~~~

**The hidden packaging problem is the feed.** A point directly under a vertical tab would illuminate it almost edge-on. A free-space reflective HOE needs a suitable incident angle and clear beam footprint, likely requiring an offset or folded relay. A guided option would carry light up a transparent substrate and diffract it out near the pupil. This adds an input coupler, propagation and alignment constraints. Neither path is established in the current tip. Evaluate guided delivery first if keeping the narrow silhouette is mandatory.

The [Bayfol HX200 datasheet](https://solutions.covestro.com/-/media/covestro/solution-center/products/datasheets/imported/bayfol/bayfol-hx200_en_86194384-20033146-20033738.pdf) describes recording material. A [two-HOE prototype](https://pubmed.ncbi.nlm.nih.gov/34809022/) illustrates the extra optics used for eye-box expansion. [Reflection volume holograms in a planar guide](https://www.researchgate.net/profile/Hiroshi-Mukawa/publication/245414281_A_full-color_eyewear_display_using_planar_waveguides_with_reflection_volume_holograms/links/5e9efd3da6fdcca7892c94cc/A-full-color-eyewear-display-using-planar-waveguides-with-reflection-volume-holograms.pdf) demonstrate the guided approach at eyewear scale.

## What would settle the size

1. Compare bare, 4 × 12 and 7 × 14 mm passive shapes on C1 and C2 headforms. Record lateral and vertical drift, lid clearance, refit error, tipping and visible edges. Do not use hard projecting prototypes near a wearer's eye.
2. Request supplier plots of optical efficiency versus angle and wavelength, scene transmission, haze, false images, minimum border and installed mass. A single-colour arrow is the proposed first task. Multiple colours may require different grating responses.
3. Compare optical field corners, pupil dropout and cue registration in a qualified artificial-eye lab with a sealed engine. Use the [safety and decision gates](open-view.md). If usable shift is smaller than measured motion, enlarge the aperture or abandon the narrow option.

[Calculation data](hoe-sizes.csv) · [Rebuild with node hoe-study.cjs](hoe-study.cjs) · [Surface comparison](surfaces.md)
