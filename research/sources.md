# Sources and provenance

## User-provided references

- [ARIS Brand Design](https://chatgpt.com/share/6b2f50fe-94e0-83e8-9f28-22cedaae8138?ogimg=plain) — the user's single-ear correction and the subsequent design prompt inform the [mechanical brief](single-ear-design.md). The source hosts the concept renders.

- [Augma video by VRelity](https://youtu.be/cxQgLIhVy2c) — “The Sword Art Online Augma Headset: How does it Work & Can We Make it?” (published 14 November 2021; 5:52). The available YouTube transcript and description were reviewed. The video is commentary about a fictional concept, not a hardware demonstration.
- [Shared ARIS discussion](https://chatgpt.com/share/6b2cd11d-0028-83ee-9b20-e28344968dec) — shared concept discussion. Visible user direction: retain the Augma-like final form, fit the features into the thin ARIS form, and prioritize a flawless experience while recognizing the scale of building a full OS.
- [Sketchfab model register](sketchfab-models.md) — records both Augma model pages, creators, dates, geometry metadata, and current download/license state.
- Eleven Augma-related images supplied in chat — copied to [`../references/augma/`](../references/augma/) and indexed in [Augma visual analysis](augma-visual-analysis.md). These are reference images, not original ARIS product assets.

### Video transcript notes

The notes below summarize the available transcript; they are not a replacement for the source video.

| Approx. time | Topic in video | Research note |
|---|---|---|
| 0:00–0:50 | Augma as AR, contrasted with NerveGear full dive | Useful conceptual distinction: preserve the real scene and layer digital content onto it. |
| 0:50–1:50 | Claimed brain link and sensory feedback | Fictional/speculative capability; not demonstrated by the video. |
| 1:50–2:20 | Replacing phones, TVs, and computers with virtual displays | Long-range product hypothesis, not a launch requirement. |
| 2:20–3:50 | HoloLens and other companies as AR examples | Use primary hardware documentation for present-day capability claims. |
| 3:50–5:20 | Price, form factor, and field of view | Relevant constraints to evaluate against ARIS’s thin form. |
| 5:20–5:52 | Future competition in AR and VR | Dated prediction from a 2021 video; do not treat as current roadmap information. |

The video description also lists these links. They are recorded for provenance, not as endorsed product recommendations:

- Quest 3 referral: <https://metacreator.pxf.io/Gb2vBE>
- Quest 3S referral: <https://metacreator.pxf.io/6kDJ9N>
- VRelity channel: <https://www.youtube.com/@VRelity>
- VRelity Instagram: <https://www.instagram.com/vrelity_official/>
- VRelity TikTok: <https://www.tiktok.com/@vrelity>

## External technical reference

- [Microsoft Learn: HoloLens 2 hardware](https://learn.microsoft.com/en-us/hololens/hololens2-hardware) — official hardware and sensing specifications used to distinguish present mixed-reality capabilities from the fictional Augma brain-interface claims.

## Retinal display, compute, and safety research

Checked 24 December 2026. These are technical references, not approved ARIS components.

- [QD Laser: VISIRIUM technology](https://www.qdlaser.com/module/pdf/eyeware/VISIRIUM_Technology_en.pdf) — manufacturer explanation of RGB laser/MEMS direct retinal projection and pupil alignment.
- [QD Laser: RETISSA Display II](https://www.qdlaser.com/news/394/) — manufacturer product reference for a 720p-equivalent, 60 Hz direct-retinal display with about 26° horizontal field of view; includes separate control/power equipment.
- [QD Laser: RETISSA VIEWCLEAR purchase information](https://retissa-vc.qdlaser.com/en/purchase) — current availability and fitting information; Japan-only, made to order, with an in-person trial recommended.
- [TDK: direct-retinal display demonstration](https://www.tdk.com/en/news_center/press/20261002_01.html) — company demonstration of a meta-optic mirror; current monochrome status and future full-color/mass-production goals are explicitly described.
- [Qualcomm: Snapdragon AR1 Gen 1](https://www.qualcomm.com/xr-vr-ar/products/ar-series/snapdragon-ar1-gen-1-platform) — smart-glasses compute platform reference, including single- or double-lens support and on-device AI.
- [Qualcomm: Snapdragon AR2 Gen 1](https://www.qualcomm.com/xr-vr-ar/products/ar-series/snapdragon-ar2-gen-1-platform) — distributed smart-glasses compute reference; compatibility with ARIS retinal optics is unverified.
- [FDA: frequently asked questions about lasers](https://www.fda.gov/radiation-emitting-products/laser-products-and-instruments/frequently-asked-questions-about-lasers) and [FDA: laser products and instruments](https://www.fda.gov/radiation-emitting-products/home-business-and-entertainment-products/laser-products-and-instruments) — eye exposure, classification, labeling, and product requirements context.
- [IEC TS 60825-20:2025](https://webstore.iec.ch/en/publication/67231) — standard scope for fault considerations in Class 1 laser devices directed toward eyes or face.
- [Panasonic: Pyrolytic Graphite Sheet product information](https://na.industrial.panasonic.com/products/thermal-management/lineup/thermal-management/series/70458) and [PGS technical overview](https://api.pim.na.industrial.panasonic.com/file_stream/main/fileversion/910#page=2) — thin flexible heat-spreading material and product-family data.
- [CeramTec: Aluminum Nitride substrates](https://www.ceramtec-industrial.com/en/products-applications/substrates/aln-substrates) — AlN thermal/electrical substrate properties, including a 170 W/m·K conductivity listing for Alunit AlN HP.

ARIS's current synthesis and open engineering implications are in [current technology landscape](current-technology.md). No component is marked selected or safety-approved based on these references alone.

## Research practice

Keep user goals, visual observations, external facts, and hypotheses labeled separately. Add the date checked when documenting volatile product status or pricing.

[Display supplier data, cell catalogue and fault references](../engineering/prototype-1/retinal.md)

[TDK and QD Laser PDF archive](../references/optics/README.md)

[Optical geometry literature and evidence by route](../engineering/prototype-1/geometry.md)

[Reflector, Bayfol film and TDK surface references](../engineering/prototype-1/surfaces.md)

[HOE film, guide and eye-box literature](../engineering/prototype-1/hoe.md)

[Guided HOE studies and optical safety scope](../engineering/prototype-1/guided.md)

[Product principles](vision-roadmap.md) · [Ear-EEG literature](ear-eeg.md) · [Design review sources](design-review.md)
