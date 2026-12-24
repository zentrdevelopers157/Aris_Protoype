# Current technology landscape for ARIS P1

**Research question:** can a monocular Augma-form device use direct retinal projection, keep compute onboard, and preserve privacy in a first integrated prototype?

## Direct retinal projection

Direct retinal projection (DRP) is a real display approach: a low-power RGB laser beam is scanned through MEMS optics and directed through the pupil to form the image on the retina. This differs from a conventional waveguide HUD, which forms a virtual screen at an optical distance in front of the eye. QD Laser documents the DRP principle and notes that alignment with the pupil is important; its material also says that eye tracking could broaden the viewing range. See [QD Laser VISIRIUM technology](https://www.qdlaser.com/module/pdf/eyeware/VISIRIUM_Technology_en.pdf).

### Existing evidence

- QD Laser’s RETISSA Display II product description gives a direct-retinal RGB laser/MEMS system with 720p-equivalent output at 60 Hz and about 26° horizontal field of view. It uses an HDMI input and separate power/control equipment, so it is a technology reference rather than a confirmed ARIS-fit engine. [QD Laser product information](https://www.qdlaser.com/news/394/)
- QD Laser’s current RETISSA VIEWCLEAR ordering page says the product is Japan-only, made to order, recommends an in-person trial because retinal appearance varies by person, and estimates roughly three months to delivery. This establishes an active retinal-display product family, not a drop-in ARIS development module. [VIEWCLEAR purchase information](https://retissa-vc.qdlaser.com/en/purchase)
- TDK announced a direct-retinal smart-glasses demonstration using a 150 nm meta-optic mirror embedded in a lens, with about 80% visible-light transmission. TDK states that the present mirror supports monochrome and that it aims to demonstrate full color and reach mass production within the next few years. Treat this as a promising prototype direction, not presently orderable full-color ARIS optics. [TDK DRP demonstration](https://www.tdk.com/en/news_center/press/20261002_01.html)

## Compute platforms

- Qualcomm Snapdragon AR1 Gen 1 is designed for smart glasses, supports single- or double-lens display output, and includes on-device AI capabilities. It is a platform reference; the public material does not confirm a ready-to-buy development module integrated with retinal projection optics. [Qualcomm AR1 Gen 1](https://www.qualcomm.com/xr-vr-ar/products/ar-series/snapdragon-ar1-gen-1-platform)
- Qualcomm Snapdragon AR2 Gen 1 is designed around distributed processing inside the glasses and can also use a host such as a phone or laptop. It is relevant for splitting heat and board area, but ARIS P1’s confirmed runtime rule is that its core experience must execute onboard without a host. [Qualcomm AR2 Gen 1](https://www.qualcomm.com/xr-vr-ar/products/ar-series/snapdragon-ar2-gen-1-platform)
- Keep display-engine compatibility, camera inputs, driver interfaces, thermal design, security support, and developer-kit availability as sourcing gates. A general smart-glasses SoC does not automatically drive a retinal-scanning optical engine.

## Safety and privacy constraints

- The FDA explains that the eye can focus laser energy onto a small retinal spot and that laser products carry applicable classification, labeling, and compliance obligations. Use a sealed vendor optical engine with documented laser classification and fault behavior; do not prototype by exposing or hand-aligning an unverified retinal laser path. [FDA laser safety FAQ](https://www.fda.gov/radiation-emitting-products/laser-products-and-instruments/frequently-asked-questions-about-lasers), [FDA laser product requirements](https://www.fda.gov/radiation-emitting-products/home-business-and-entertainment-products/laser-products-and-instruments)
- IEC TS 60825-20:2025 specifically covers fault considerations for Class 1 laser devices directed toward the eyes or face. The compliance route must be set with a qualified optical/laser safety engineer and the target markets; this note is not a compliance determination. [IEC TS 60825-20:2025](https://webstore.iec.ch/en/publication/67231)
- Direct retinal projection can reduce image visibility to bystanders, as TDK states for its demonstration, but display privacy is only one part of privacy. Cameras, microphones, gaze, location, and AI processing need separate controls and retention rules.

## Feasibility conclusion

P1 can prove the experience and modular architecture now, but the available public evidence does not show a ready-to-integrate, full-color retinal engine that simultaneously fits the thin ARIS silhouette and supports an all-onboard compute/power package. Treat the optical engine, eye alignment, vendor access, safety evidence, and mass/thermal budget as the critical path. Prototype a benchtop optical path first, then integrate only after the engine’s interface and safety documentation are known.

## Source distinctions

- **Commercial/product references:** QD Laser’s documented RETISSA systems.
- **Emerging prototype:** TDK’s monochrome meta-optic DRP demonstration, with future full-color/mass-production goals.
- **Compute references:** Qualcomm AR1/AR2 platform families; neither is evidence that the optical subsystem is solved.
- **ARIS decisions:** monocular direct retinal display, compute onboard, privacy first, and the Augma-like outer form.
