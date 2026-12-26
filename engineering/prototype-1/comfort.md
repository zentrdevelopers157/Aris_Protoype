# Revision C | Comfort and retention

![Right rear concept showing the open end behind the free ear](../../references/aris/right-c.png)

[Left and rear views](../../references/aris/worn-c.md) · [Thermal materials](thermal-management.md) · [Mass budget](mass-budget.csv) · [Trial sheet](fit-trials.csv)

The illustration assumes a left-ear unit. The free end rests on the upper rear of the head and stops before the right ear. The visible gap is intentional. Exact placement depends on head shape. No fit or temperature data exists yet.

## What holds the device

| Contact | Intended function | Watch for |
|---|---|---|
| Left loop | A broad saddle above and behind the ear locates the arm vertically. Relieve the lobe and avoid pinching the ear rim. | A narrow ridge can carry most of the load. Map the contact patch. |
| Rear arc | A shaped, slightly flexible band follows the skull. Its elastic return supplies gentle inward force. | The high arc may climb when the wearer nods. Check displacement relative to the head. |
| Right end | A broad, rounded, compliant pad distributes the opposing force and resists rotation. Keep the last section flexible and free of electronics. | A pointed or stiff end can dig in. Hair can slide under a stationary pad. |
| Cheek and eyelid | Maintain air clearance throughout motion. | Reject contact during expressions or refitting. |

[Smulders and colleagues](https://research.tudelft.nl/files/139835258/1_s2.0_S0003687022002423_main.pdf) mapped regional differences in pressure discomfort. Their findings support exploring rear scalp contact. They do not set an ARIS clamping force or predict all-day comfort.

## Grip without rubbing

Static grip helps prevent slip. Repeated sliding causes rubbing. Use contour first, then the lowest spring force that controls motion. Compare smooth washable elastomer and fabric-faced compliant liners with rounded, flush edges. Keep seams off pressure zones. Check sweat, hair pulling during removal and pad cleaning. A softer pad can compress over time and change alignment.

Average pressure equals contact force divided by actual contact area. At an illustrative 1 N, increasing contact from 200 to 400 square millimetres reduces average pressure from 5 to 2.5 kPa. These are arithmetic examples only. Measure peak pressure separately because edge loading can dominate.

## Compact packaging

Keep the front arm stiff with a tapered hollow section. Reserve the tip for the optical exit and only the parts required there. Compare a short rigid electronics section beside the loop with one farther back on the arc. Keep flex zones clear of rigid cells. Count fasteners, cables, adhesive and pads. Avoid ballast. Moving a 5 g dummy from 80 to 20 mm ahead of the support reduces its forward moment from 400 to 100 g·mm while keeping mass constant. Check lateral roll separately.

## Heat path and controls

~~~mermaid
flowchart LR
 A[Compute] --> B[Interface pad] --> C[Insulated graphite spreader] --> D[Air-facing shell]
 E[Contact sensors] --> F[Power controller]
 G[Cell and chip sensors] --> F
 F --> H[Reduce inference rate]
 H --> I[Stop on persistent overtemperature]
~~~

Keep the spreader clear of the cell, the pressure pads and the flexible end. Measure heat on the inside even when the outer shell feels cool. Hair or a cushion can block cooling. Shorten camera and inference duty cycles between requests. Preserve the capture indicator and optical interlock during throttling.

## Comparison sequence

1. On a headform compare A, the pictured high arc, with B, a slightly lower return following the rear skull contour. Match mass and centre of mass. Measure opening force at several head widths, contact area and pressure peaks. Reject pinch points or unstable retention before wear.
2. Use blunt unpowered mockups with a soft dummy tip. Compare both orders across head sizes and hair types. Record three refits, then talking, smiling, turns, nods and walking. Record discomfort by location at baseline, 5 and 15 minutes. Stop for pain, numbness, pinching or eye proximity. Record any readjustments.
3. Track the tip relative to a head reference, including angular drift. Compare the worst motion and refit error with the optical supplier's alignment envelope when available. Until then rank variants only. If both slip, revise curvature or size before adding force.
4. Separately run an instrumented thermal headform with representative loads at idle, repeated recognition and sustained operation. Record ambient, time series, peak and steady temperatures at chip, cell, outer shell, loop and rear pad. Repeat with partial airflow obstruction. Check throttle and shutdown on the bench. Set contact limits with a qualified reviewer for the intended duration and materials before powered wear.
5. Prefer the lightest layout that meets clearance, alignment, thermal and wearer comfort criteria. Report failures individually. Averages can hide one painful contact point.
