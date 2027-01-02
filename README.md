# ARIS

**Single-ear spatial computer · Prototype 1 research**

## ARIS Glass OS Design Bible

**01 / Look Up** · [Our OS decisions](#glass-os-product-charter) · [Try the laptop prototype](#glass-os-005--point-pinch-and-resize)

**The real world is the home screen.** Imagine walking to meet a friend. Check the time, follow a turn, put the interface away, then ask Aris about the bridge. Success means you can describe the walk and remember the conversation.

![Four wearer concepts showing a glance at the desk, a turn in Kolkata, a quiet café and Aris by Howrah Bridge](glass-design/wearer.png)

*Generated concepts in reading order. These scenes illustrate intent. The apparent field of view, contrast, blur and ground alignment have yet to be demonstrated on the single-eye display.*

### Glass OS product charter

**Decision.** Build Glass OS as an ARIS operating system with its own interaction rules, settings, system services and native apps. Each feature must help someone finish a task and return their attention to the world. The kernel choice stays open. Embedded Linux is the first candidate to test. These are design commitments, not shipped features.

**A simple test for every feature.** What did the wearer ask for? What is the smallest useful answer? How can they undo it or leave? If the feature needs the person's attention again, who gave it permission to interrupt?

| ARIS owns | Responsibility |
|---|---|
| Home and windows | Start with a clear view. Show the dock on request. Give one app focus. Back returns one level, Home clears the view, Quiet also silences routine prompts. |
| Input and accessibility | Translate a gesture, button or voice command into the same actions. Focus highlights. Activate commits. Cancel leaves the previous state intact. No app invents a separate gesture for Back. |
| System services | Mediate sensor access, local files, notifications, battery state and updates. Enforce permissions even when Aris requests access on someone's behalf. |
| Native apps | Use shared controls, storage and permission prompts. Each app supplies its content, actions and restoration state. The system decides what can appear over reality. |
| Hardware interface | Keep device drivers behind a common interface. A new display or camera should change calibration and drivers without rewriting Notes. |

**What happens when you take a note**

```mermaid
flowchart LR
  A[Clear view] -->|Summon| B[Dock]
  B -->|Open Notes| C[Local draft]
  C -->|Edit| D{Write succeeded?}
  D -->|Yes| E[Saved on device]
  D -->|No| F[Keep draft in memory]
  F -->|Retry| D
  E -->|Home| A
  A -->|Reopen Notes| G[Restore last saved entry]
```

**Runtime rules.** Boot into a clear view with sensors off until requested. Restore preferences without reopening private content. On Home, save the draft and pause hidden drawing. If saving fails, offer Retry or explicit Discard. Let Quiet hide the warning while preserving the unsaved draft in memory. A restart can lose that draft. Under memory pressure release hidden graphics before closing saved apps. If tracking fails, freeze the interaction, cancel the grip and keep a physical or keyboard exit available.

**Settings belong to the wearer.** Quick controls provide Quiet, brightness and sensor status. Full Settings groups related decisions together.

| Group | Controls |
|---|---|
| View | Text size, contrast, placement, reduced motion and calibration preview with Revert |
| Controls | Preferred hand, pointing time, pinch practice and alternative inputs |
| Privacy | Per-app sensor access, permission history, local data removal and cloud consent |
| Attention and Aris | Allowed interruptions, companion visibility, spoken replies and memory controls |
| Device | Battery, connections, storage by app, software updates and recovery |

**First release exercise.** Build Home, Clock, Notes and Settings together. Use the laptop to test one complete journey before expanding the catalogue. Ask five first-time testers to open Notes, enter a line, return Home, reopen it, enlarge the text and enter Quiet. Watch without coaching. Record missed gestures, accidental commands, time to clear the view and whether the exact text survives a restart. Repeat offline, with a failed save and with tracking interrupted. Any silent data loss, unintended activation or inability to exit blocks expansion. Five sessions are an early usability check, not proof of universal accessibility.

### 02 / What deserves space

| Principle | Default behaviour | Check with a wearer |
|---|---|---|
| Attention | No wallpaper. Rest shows nothing. Summon one small card at a time. | Can they dismiss it in one action? |
| Exploration | Show the next useful turn. Offer a place story on request. | Can they find the turn without staring at dots? |
| Relationships | Quiet clears the view and queues ordinary messages. No face identification needed. | Can they keep talking without interruptions? |
| Independence | Aris suggests one next step. Preview recipients and content before sending. | Can they decline and continue unaided? |
| Silence | No streak penalties, autoplay, endless feed or unsolicited fairy animation. | Does the view stay clear after dismissal? |

### 03 / Visual identity and app library

![Three separate glass interface studies for launching an app, checking daily tools and approving a reply, with colour samples](glass-design/cards.svg)

**Read these as three successive views.** The orange outline means focus. A filled control with a verb invites action. A check plus a word confirms it. White rings mark the index tips and orange dots mark thumbs during training. Hide those aids when idle.

| Token | Use |
|---|---|
| Orange #FF8533 | Focus, selected action and route dots with a white rim |
| Pearl #FFF9F2 | Light strokes and primary luminous text |
| Ink #382B24 | Text on opaque simulator cards. A see-through display cannot paint darkness over sunlight. |
| Teal #047663 | Simulator confirmation with check mark. On optics use the brightest readable check and label. |
| Type and motion | Start with system sans, 24 px title and 18 px body on laptop, tabular times. Measure angular legibility on hardware. Direct manipulation follows the hand. Reduced motion removes decorative flight and fades. |

**Daylight test.** Compare one white arrow, one outlined numeral and a short label against sky, foliage and pavement. Remove fills and decorative edges first. If cues wash out, suppress unreliable guidance. Test through the actual optics before promising outdoor readability.

**Dock** · Navigate / Messages / Aris / All apps. Allow pinning and voice lookup. Open All apps as five short pages with text labels. A single Back returns to the previous page. Keep the dock closed during navigation.

| Page | Proposed entries from the sketches and discussion | First useful action |
|---|---|---|
| 1 · Quick tools | Notes, Calculator, News, Files | Capture one thought. News ends after a finite briefing. Files opens the local file explorer. |
| 2 · Around me | Maps, Clock, Weather, Messages | Start navigation, set a timer, check a timestamped forecast or draft a reply. |
| 3 · Today | Habit tracker, Task manager, Steps counter, Water counter | Check off a habit, complete a task, read a sensor estimate or log a glass with Undo. No automatic water claims. |
| 4 · Studio | Writer, Spreadsheet, Slides, Paint | Read a paragraph, check a cell, advance a slide or draw a stroke. These represent the Office tools in the sketch. File compatibility needs separate testing. |
| 5 · Library | Gallery, Browser, Settings, Blackhole | Review local media, open a saved article or change permissions. Blackhole is a working title with its function still open. |

Counters and progress in the drawing are illustrative. Only show progress against a goal the user set. Use one shared Today card for all four daily tools. Avoid loading four programs at startup. Keep full web browsing and complex office editing outside the first device build until memory tests pass.

### 04 / A window from start to finish

1. **Glance.** Request time and weather. Show stale data with its timestamp or say unavailable. Never substitute example readings for live data.
2. **Choose.** Point for 150 ms to focus. Pinch to activate a button. Focus alone never sends, deletes or buys anything.
3. **Arrange.** Pinch a blank title area to move. Hold opposite corners with two extended index fingers for 220 ms, spread to scale and lower hands to finish. Offer size presets and voice or button alternatives.
4. **Switch.** Each tab stores a document identifier and reading position. Pause hidden work, save drafts locally and restore the chosen tab. Start with one visible card on hardware. Multiple windows remain a laptop experiment.
5. **Leave.** Back closes a detail, Home clears the card and Quiet suspends ordinary prompts. If a hand disappears, freeze briefly then cancel the grip. Never treat tracking loss as confirmation.

**Modes are shortcuts to these behaviours.** Live gives a glance, Explore gives directions, Focus and Create open one workspace, Social clears interruptions, Companion summons Aris and Quiet clears the overlay. Private is an independent permission setting across all modes. Camera access requires an indicator and a stop control. Keep gaze and video transient by default. Require permission before sending context off device.

### 05 / How light becomes an interface

A **head-fixed** clock stays in the same corner when you turn. A **world-fixed** dot should stay on the pavement. Both can start as flat sprites, small images drawn at chosen coordinates. For a ground dot, measure head pose, locate the ground, project the route point into the calibrated eye view and clip it to the visible area. Hide dots when confidence falls. Show a turn arrow only if direction remains reliable.

A holographic optical element redirects light. Its presence alone does not create a volumetric image or provide tracking. For the proposed monocular design, try one arrow and distance first. Compare a narrow 4° test view with the proposed 16.8° trail under the same axis and eye position. Neither is a measured usable field here.

### 06 / What we build and what we reuse

```mermaid
flowchart TD
  A[Camera, IMU and controls] --> B[Hand events and pose confidence]
  B --> C[ARIS shell and permissions]
  D[Apps and local drafts] --> C
  C --> E[Window layout and sprite drawing]
  B --> F[Calibrated route projection]
  F --> E
  E --> G[Display driver and controller]
  G --> H[Light engine and optical combiner]
```

| Option | Decision and evidence |
|---|---|
| iOS | Study consistency and accessibility. [Apple publishes XNU](https://github.com/apple-oss-distributions/xnu), the underlying kernel. That repository does not supply a complete iOS interface or a board port for ARIS. Use original assets and code. |
| Android XR | [Jetpack XR](https://developer.android.com/develop/xr/jetpack-xr-sdk) supports spatial software. Reconsider for supported hardware. We have no verified Android XR port for the proposed board. |
| Embedded Linux | First candidate. Start with the [Milk-V board SDK](https://github.com/milkv-duo/duo-buildroot-sdk-v2). [Buildroot](https://buildroot.org/) generates a tailored Linux system. Linux handles processes, memory, files and drivers. |
| LVGL | Test [LVGL](https://github.com/lvgl/lvgl) for buttons, labels and sprites. ARIS must supply focus rules, pose tracking, optical calibration and app lifecycle. |
| Custom kernel | Defer. Writing drivers, scheduling, recovery and memory management would postpone the first useful display test. |

**Memory exercise.** [Milk-V Duo 256M](https://milkv.io/duo) pairs SG2002 with 256 MB. Treat 128 MB as a stress-test ceiling for the combined system and 8 GB as proposed storage. At an illustrative 640 × 480, two RGB565 buffers take 640 × 480 × 2 bytes × 2 = 1,228,800 bytes, about 1.17 MiB. Camera buffers, model, fonts, kernel and reserved memory are extra. Measure peak use before assigning quotas.

**First app format.** Ship built-in tools sharing one renderer, icon set and fonts. Each tool declares its name, actions, permissions, saved state and assets. A future store requires isolation, package verification, update rollback and measured installed size. A browser simulation cannot establish those properties.

### 07 / Evidence before expansion

| Stage | Proof required |
|---|---|
| Laptop now | Point, drag and diagonal resize exist. The sample benchmark below missed 30 detections/s. Repeat on live hands and count failed grabs. |
| Next zero-cost study | Mock Clock → Notes → Quiet in a constrained viewport. Ask first-time testers to open, move and dismiss a note without coaching. Record mistakes and unwanted selections. |
| Board bench | Verify exposed connector, signal format, timing, power and driver against the chosen engine controller. Demonstrate a test pattern before ordering custom boards. |
| Optical bench | Capture an arrow and text with an artificial eye. Measure clipping, contrast, alignment and drift. Require optical safety review before wearer trials. |
| Product decision | Measure battery draw, temperature, memory, input latency and task completion together. Decide whether to keep this processor before building a store. |

*The feature catalogue is a design proposal. The section below documents the running simulator and its current controls.*

## Glass OS 0.0.5 · Point, pinch and resize

Close the old camera session first. Double-click [Start Diagonal.cmd](pinch/Start%20Diagonal.cmd) or run `node pinch/server.cjs --single` from the project root. Open [the local workspace](http://127.0.0.1:8743/) in Chrome. The earlier versions remain available separately.

![Selected Motion panel with four orange corner handles](pinch/single/selected.png)

1. **Point.** Hold one extended index fingertip over the middle of a window with your thumb apart. The ring follows the fingertip. Two or more steady samples spanning at least 150 ms select the window in orange. A quick pinch and release also selects it.
2. **Move.** Pinch thumb and index together over the middle and hold. Move one hand, then open to drop. Keep the same selection.
3. **Resize.** Extend both index fingers with thumbs apart. Put the white rings on opposite orange corners (↖ + ↘ or ↗ + ↙). When both go green, hold for at least 220 ms until the prompt says **Spread**. Move apart or together. Lower both hands to finish. Alternatively pinch each corner before the pointing hold completes, then open to drop. The orange dots show the thumbs. A missing hand pauses resizing for up to 200 ms.

If only one hand appears in the footer, keep both hands in view and separated. If two hands appear but the corners stay orange, aim the rings at the handles. Selection stays on the same window during the two-hand gesture.

**Why it works.** [The controller](pinch/single/control.mjs) divides the current distance between the two pinch points by their starting distance. A change from 300 to 450 pixels scales both width and height by 1.5. The centre stays fixed until it hits a workspace boundary. Try the mouse first by selecting a panel and dragging an orange corner.

**How tracking works.** [The app](pinch/single/app.mjs) uses landmark 8 for the cursor and measures the distance to landmark 4 (thumb) relative to palm width. A gap at or below 43% grabs and at or above 62% releases. [The controller](pinch/single/control.mjs) filters small movements and follows larger ones immediately. Two hands suspend point selection so the second finger cannot switch panels.

**Checking lag.** [The worker](pinch/single/tracker.js) tries WebGL 2 acceleration and falls back to CPU. The app requests 480 × 360 video, sends one frame at a time and checks for fresh video immediately after each result. Animation is capped at 20 ms, previously 110 ms. The footer reports camera frames, full detections and successful motion estimates per second, hands, backend and last detection time. Compare the same gesture after warm-up in [default mode](http://127.0.0.1:8743/) and [CPU mode](http://127.0.0.1:8743/#cpu). Stop and restart the camera when switching. Higher updates/s and lower ms are better. These numbers exclude webcam exposure and final screen rendering.

**What we measured.** On this laptop, an eight-second headless Chrome test using a repeated two-hand sample at 25 camera fps averaged 9.875 full detections/s with 95 ms median processing latency. The 30 fps target remains open. During a grab, the app also searches each new camera image for a matching 13 × 13 pixel fingertip patch at 240 px image width. Poor matches are discarded. Motion estimates can preview position or size but cannot start a gesture. They can drift on busy backgrounds. The static sample did not exercise live resizing. A separate browser test injected fingertip positions and enlarged the Motion window from 376 to 516 px.

Run `node pinch/single/test.mjs` to check both diagonal pairs, selection, dragging, proportional scaling and release. Separate browser tests used a sample webcam feed and controlled landmark positions. No personal camera imagery is included.

## Workspace · Glass OS 0.0.2

**One pinch moves. Two pinches resize.** The clock shows local time, Motion displays a wire sculpture and Walk shows an illustrative route. Each panel has its own position and size. The camera view is mirrored. This prototype works in screen coordinates, so moving the laptop will move the view relative to the room.

![Three independent floating windows on the ARIS practice surface with the camera off](pinch/v2/workspace.png)

### Try it on your laptop

1. Stop the 0.0.1 camera first. In your local checkout double-click [Start Workspace.cmd](pinch/Start%20Workspace.cmd) or run `node pinch/server.cjs --workspace` from the repository root. Open [Workspace on port 8742](http://127.0.0.1:8742/). The [original lesson](#pinch-lab--glass-os-001) stays on 8741. Both share the local MediaPipe cache and first-run requirements below.
2. Select **Start camera**. Keep both palms facing the webcam, with a little space between them. Start with fingers open. Aim one ring inside the middle panel, near its left edge. Pinch and hold. The orange border means you have control.
3. Bring the other open hand into view. Place its ring near the right edge **inside the same window**, then pinch. Look for the line between the two rings. Move the hands apart to grow the window or together to shrink it. Move both in the same direction to translate it.
4. Open one hand to go back to moving. Open both to drop. If a tracked hand disappears during a resize, the operation cancels. Show both hands open before retrying. If the second pinch misses, reopen just that hand and try again. Keep hands separated and avoid crossing fingers.
5. Mouse or touch alternatives: drag the body or pull the bottom-right corner horizontally. Keyboard: Tab to a panel, then use arrows and +/−. Reset layout restores all three panels. Escape or hiding the tab stops the camera. Local processing only, no microphone, recording or cloud account.

### Write it yourself

Start with [hands.mjs](pinch/v2/hands.mjs) for the maths, [app.mjs](pinch/v2/app.mjs) for browser input, and [index.html](pinch/v2/index.html) and [style.css](pinch/v2/style.css) for the panels. To experiment safely, make a working copy or use a separate Git branch. Refresh the browser after edits.

**1 · Give each window a box.** A rectangle needs x and y for the top-left corner, width w, height h and a stacking number z. The panel with the largest z under the ring wins. Starting a grab brings it to the front. Try moving the clock halfway over Motion and selecting the exposed part of Motion.

**2 · Find two hands.** The detector now uses `numHands:2`. For each hand, reuse [measure](pinch/gesture.mjs) from the first lesson. It divides the thumb–index gap by palm width. Open at 0.55 or above to arm the gesture, pinch at 0.40 or below to grab. A new pinch must start on a panel. The space between thresholds helps prevent flicker.

**3 · Keep track of ownership.** Detection order can change. The match function compares the two possible pairings and picks the one with less total cursor travel. This is a proximity estimate, so fast motion or crossing hands can confuse it. The first grab owns the panel. A second pinch on another panel cannot resize it.

**4 · Measure the stretch.** Imagine stretching a photo between two fingertips. When the second hand grabs, remember the starting rectangle and distance. Each frame compares the new span with that original span.

```js
const span = Math.hypot(right.x - left.x, right.y - left.y);
const scale = span / startSpan;
const width = startWidth * scale;
const height = startHeight * scale;
```

Going from 200 to 300 pixels gives 1.5×. A 320 × 230 window becomes 480 × 345 before bounds. Multiplying the previous frame's size each time would make it grow uncontrollably. The code requires at least 36 pixels of separation on entry and limits the resulting rectangle to the workspace.

**5 · Keep the grip under the fingers.** The midpoint is the average of the two cursor positions. Subtract the scaled offset from that midpoint to get the new top-left corner. For example, if the midpoint started 80 pixels from the left edge and the scale is 1.5, keep that edge 120 pixels left of the new midpoint.

```js
const x = centre.x - (anchor.x - start.x) * scale;
const y = centre.y - (anchor.y - start.y) * scale;
```

**6 · Switch modes without jumping.** When one hand opens, use the current panel as the new starting box and the remaining hand as the anchor. With both hands open there is no owner, so the last position stays. If a hand vanishes unexpectedly the controller cancels the grip.

**First exercise.** In fit, change the minimum width from 180 to 220 pixels. Refresh and shrink the panel. Observe what changes and restore 180. Run `node pinch/v2/test.mjs` for [repeatable tests](pinch/v2/test.mjs). Experiment next with smoothing in match's caller: lower 0.65 to 0.40 and compare lag versus shake.

### Evidence

The founder reported a successful live one-hand grab in 0.0.1. For 0.0.2, Chrome detected two hands from a sample image supplied through a simulated webcam. Separately, scripted landmarks enlarged Motion from approximately 376 to 559 pixels. Controller tests covered overlap, reversed detector order, growth, shrinkage, one-hand handoff, release, bounds and tracking loss. A live two-hand test is pending. Try five cycles and count successful grabs, accidental drops and visible jumps. No personal webcam image is included.

## Pinch Lab · Glass OS 0.0.1

**One window. One hand.** A laptop webcam estimates thumb and index positions. Touch the fingertips to grab the panel and separate them to leave it where it is. This first version tracks screen coordinates. It cannot pin a window to a real wall or measure depth.

![The ARIS floating window in Chrome with webcam off](pinch/lab.png)

### Run the lesson

1. Use the local checkout or download the repo and extract it. On Windows double-click [Start ARIS.cmd](pinch/Start%20ARIS.cmd) inside the pinch folder. Alternatively open a terminal there, run `node server.cjs` and visit [the local lab](http://127.0.0.1:8741/). Opening the HTML file directly bypasses the server and will not work. Use Chrome, Node.js 18+, curl and tar.
2. First setup fetches the [MediaPipe 0.10.21 runtime](https://www.npmjs.com/package/@mediapipe/tasks-vision/v/0.10.21) and [Google hand model](https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task). The [local server](pinch/server.cjs) checks the downloads against pinned SHA-256 digests. They stay on the laptop outside Git. After setup the lab works offline. No paid service or account is needed.
3. Try dragging with the mouse first. Reset, click **Start camera**, then allow camera access. Face the light. Hold one open palm facing the camera with all fingers visible. Move the white ring between thumb and index over the panel. A white outline means ready.
4. Pinch **inside** the panel. When the outline turns orange, move slowly while keeping the fingertips together. Open them to release. If recognition is lost the panel stays put. Reopen your hand before the next grab.
5. **Stop camera** or Escape ends the camera session. Hiding the tab also stops it. The app requests no audio and has no recording or video upload path. Close the terminal or press Ctrl+C there to stop the local server. Click the panel and use arrow keys to move it without a camera.

### Learn it by building it

Read [gesture.mjs](pinch/gesture.mjs) first. The detector gives 21 numbered points for one hand. Imagine attaching a tiny sticker to each fingertip. Our code needs only four stickers. The [Hand Landmarker guide](https://ai.google.dev/edge/mediapipe/solutions/vision/hand_landmarker/web_js) covers the detector. The grip behaviour is our own code.

| Step | What to find in the code | Why it matters |
|---|---|---|
| 1. See | In [app.mjs](pinch/app.mjs), start requests video and tick calls detectForVideo | Each fresh frame gives a new hand estimate. The loop limits inference to roughly 25 calls per second at most. |
| 2. Point | In measure, thumb = 4 and index = 8 | The cursor sits halfway between them. Mirror x and account for the cropped video so the cursor follows the preview. |
| 3. Measure | Divide fingertip distance by the distance between knuckles 5 and 17 | This compares the gap to palm width so moving closer has less effect. A 20 px gap with a 100 px palm gives 0.20. |
| 4. Decide | In handController, open at 0.55 or above, close at 0.32 or below | Between these thresholds keep the grip unchanged. This prevents small tremors from repeatedly grabbing and releasing. A closed hand must open first. |
| 5. Hold | Store the cursor's offset inside the panel | If the panel starts at x = 100 and you pinch at x = 140, the grip is 40 px from its left edge. A cursor at 300 moves that edge to 260. |
| 6. Drop | Opening clears the grip. The last position remains in move | The panel follows only while held. Bounds keep it reachable. Missing landmarks cancel the grip too. |

**First coding exercise.** Make a copy of gesture.mjs. Change CLOSE from 0.32 to 0.40, save and refresh. Try five grabs at each setting. Does the larger value help, or cause false grabs? Restore 0.32. Then change the smoothing factor 0.55 on both cursor lines to 0.25. Observe lag versus steadiness. Leave OPEN unchanged. Change one idea at a time.

**Checks and limitations.** Run `node test.mjs` in pinch for [repeatable controller tests](pinch/test.mjs). Chrome detected a hand from a [sample photograph](https://storage.googleapis.com/mediapipe-tasks/hand_landmarker/woman_hands.jpg) presented as a simulated webcam. Injected hand positions verified drag, release and tracking loss separately. Neither test measures performance on a real user. Record five live attempts, slips, false grabs and approximate lighting before calling it a successful hardware demo. If the cursor disappears, show the whole palm and avoid turning it sideways. If permission fails, check Chrome and Windows camera permissions and close competing camera apps.

The next layer is the older multi-app concept. Pinch Lab is deliberately separate so you can understand movement before connecting it to other apps.

## Glass OS · orange and white

**[Get the single-file laptop prototype](glass/index.html)** · On GitHub choose Download raw file, save as index.html and open in Chrome. No account, server, paid API or package installation. The screenshots below are from the running software. The panoramic illustration explores the interface beyond the narrow optical window.

![Glass OS with a clock, a simulated route, a weather button, Aris and a five-button floating launcher](glass/home.png)

| Try this | What happens |
|---|---|
| Open the route or compass | Choose a sample walk, advance 40 m per click, end it or plot five points. Navigation is manual and screen-fixed. |
| Tap the weather icon | See an offline sample forecast. The clock uses local laptop time. |
| Open Messages | Switch between sample contacts and type local messages. The last 20 entries per thread stay in this browser when storage is available. Nothing is sent. |
| Tap the fairy or centre sparkle | Ask about time, weather, navigation or apps. Aris uses preset replies. The conversation resets on reload. |
| Open the four squares | Launch a built-in or installed tool. Use Settings for reduced motion, hiding the fairy or resetting local data. |
| Select Alpine walk | Optionally use a stationary webcam scene with permission. Stop it in Scene. No microphone, recordings or uploads. |
| Press Q or choose Quiet | Hide overlays. Show OS or Escape brings them back. Quiet leaves an active camera running. |

![Two local sample message threads with the orange-and-white interface](glass/messages.png)

### Small apps by design

![Store showing the incremental local size before installation](glass/store.png)

**Goal.** Give people more usable space for the same work. Compare identical features and content across devices. A 50 MB versus 130 MB example illustrates a concern, not a general platform ratio.

Open Store → Get → Apps. Install Notes, Focus and Counter in that order. Type in Notes, reload on the same device and reopen it. Uninstall to delete its saved note. Focus runs a five-minute timer. Counter persists a bounded count. This is a closed offline catalogue. The three feature implementations ship with Glass. Each install saves a compact configuration, and the common interface, text rendering, icons, timer and storage functions are shared.

| Measured in a fresh Chrome test | Added UTF-8 JSON bytes |
|---|---:|
| Notes first, including the installed-app container | 150 |
| Focus second | 97 |
| Counter third | 122 |
| Total increase from an empty object | 369 |

The HTML including all three tools and the scene is about 26 kB. The screenshots and tests are separate. Installation numbers are incremental serialized state, not full app binaries or physical disk usage. Order changes the first-install overhead. The store calculates the difference before each install. Browser storage may be cleared, disabled or isolated by file path. Keep sensitive information out of the demo.

### Device target and release checks

Use **128 MB RAM and 8 GB local storage** as planning assumptions. Storage holds files while RAM holds running work. A tiny file can still consume substantial memory. Two 1600 × 1000 RGBA surfaces alone would take 12.8 MB before extra buffers, blur, video, the browser or OS. The desktop prototype does not prove fit on the embedded processor.

* **Share core capabilities.** Provide one versioned runtime for common controls, messaging, navigation, fonts and permission prompts. Install only each app's unique logic, strings and assets. On the device render a transparent cue layer over reality and omit the illustrated scenery.
* **Separate download, install and growth.** Report compressed transfer, installed code, shared dependencies charged once, user files, removable cache, peak RAM and upgrade scratch space. Start with a proposed 1 MB unique-code target for simple utilities. Deliver map regions, languages and media separately on demand.
* **Capacity example.** A hypothetical 2 GB app partition holds 40 packages of 50 MB or 400 of 5 MB before data and updates. This is arithmetic, not a measured compression ratio. Reserve space for the OS, recovery, user data and updates before committing to a partition layout.
* **Before opening the store.** Test real packages on target hardware, including cold launch and peak memory with camera active. Require authenticated packages, explicit permissions, isolation, rollback and data removal tests. Keep core apps local. Future optional cloud sync still needs local boot, credentials and offline state.

[Reproduce the smoke tests](glass/verify.py) with Python Playwright and Chrome. Tests cover installation size, Unicode notes across reload, uninstall cleanup, timer, counter, local chat, guide replies, route progression, weather, a fake camera, Quiet mode and reset at phone width.

**Start here for ₹0** · [Try the navigation concept](#zero-cost-navigation-demo) · [Watch the nine-second software demo](engineering/prototype-1/cad/p1c/software-demo.mp4)

**[Build P1-C](#electronic-overlay-bench)** · [Offline screen source](engineering/prototype-1/cad/p1c/source.html) · [Pico firmware](engineering/prototype-1/cad/p1c/main.py)

**[Build P1-B](#p1-b--the-artificial-eye)** · [Print four A4 sheets](engineering/prototype-1/cad/output/pdf/ARIS-P1B.pdf) · [Download the experiment plan](engineering/prototype-1/cad/p1b-plan.csv)

**[Build P1-A on a headform](#build-p1-a-on-a-headform)** · [Print the three A4 workshop sheets](engineering/prototype-1/cad/output/pdf/ARIS-P1A.pdf)

**[Eight-week research plan](#eight-week-research-plan)** · [Mentor brief, budget and demonstration](engineering/prototype-1/cad/poc-brief.md) · [Ear loop experiment](#ear-loop-experiment)

Imagine repairing a bicycle. You ask which fastener comes next. A short cue appears beside the part, then disappears as you return to work. ARIS aims to bring digital assistance into the scene while you keep your eyes and hands on the task.

[![Revision C concept seen from the left and rear](references/aris/worn-c.png)](references/aris/worn-c.png)

**Where we stand.** The form, interaction model and engineering studies are documented. The wearable has yet to be built. The central question is whether a small, safe display can keep a cue aligned with a real object as the wearer moves.

## Contents

**[Lightweight shell trial](#lightweight-shell-trial)** · A 2.155 g modeled saving, sensor case STEP and antenna checks

**[Rear band antennas](#rear-band-antennas)** · Scaled layout, flex vs ceramic vs housing traces, mass and radio tests

**[Standalone outdoors](#standalone-outdoors)** · Indian networks, eSIM, satellite navigation, board fit and 16-hour battery budget

**Digital gaze and connectivity** · [Layer and bus decision](#digital-gaze-in-the-c2-arm) · [Network map](#how-aris-connects) · [42 routing cases](engineering/prototype-1/cad/digital-flex.csv)

**Host connector audit** · [SG2002 and camera trade-off](#host-connector-audit-and-camera-choice) · [53-contact bench sheet](engineering/prototype-1/cad/host-70415.csv) · [20 width cases](engineering/prototype-1/cad/link-widths.csv)

**Electrical integration** · [2 mm flex study](#connecting-the-tip-over-2-mm) · [Mini III arm STEP](engineering/prototype-1/cad/C2-mini-arm.step) · [Roadrunner II arm STEP](engineering/prototype-1/cad/C2-road-arm.step)

**Latest CAD** · [Two internal tip layouts](#two-internal-tip-layouts) · [Mini III study](engineering/prototype-1/cad/C2-mini.step) · [Roadrunner II study](engineering/prototype-1/cad/C2-road.step)

**Sourcing** · [Waveguide supplier comparison](#waveguide-supplier-comparison) · [Quote worksheet](engineering/prototype-1/cad/optics-rfq.csv)

**Latest optical decision** · [Eyebox and pupil expansion](#eyebox-and-pupil-expansion) · [221-position test sheet](engineering/prototype-1/cad/eyebox-bench.csv)

**Fit study** · [Position the C2 tip for one eye](#position-the-c2-tip-for-one-eye) · [Headform worksheet](engineering/prototype-1/cad/fit-register.csv) · [Calculated fit map](engineering/prototype-1/cad/fit-map.csv)

**Start with the latest decision** · [Three combiners and two bends](#three-combiners-and-two-bends) · [Design review](#design-review) · [Progress tracker](#progress-toward-a-working-aris)

[Commercial cost in INR](#commercial-cost-in-inr) · [3D ray study](#c2-ray-study)

[Progress](#progress-toward-a-working-aris) · [CAD studio](#cad-studio) · [Design gallery](#design-gallery) · [Fit and heat](#fit-and-heat)

## Zero-cost navigation demo

**Can someone tell where the path bends without losing sight of the landmark?** Try the interaction before buying optics. The image and recording below are software illustrations. No physical optical capture has been recorded.

[![Five simulated dots leading toward a garden sign](engineering/prototype-1/cad/p1c/zero.png)](engineering/prototype-1/cad/p1c/software-demo.mp4)

1. Download [zero.html](engineering/prototype-1/cad/p1c/zero.html) using GitHub's **Download raw file** button. Open the saved file in Chrome. The illustrated path works offline without a camera or sign-in.
2. Hide and show the dots. To change the route choose **Place five dots**, then click from nearest to farthest. **Reset path** restores the example.
3. Optionally choose **Use camera** on a computer with a webcam. Frame a private scene and keep the camera still. Manually place five points. If permission is unavailable, use the illustration. The page does not upload video or request microphone access.
4. Choose **Record 9 s demo** and leave the tab visible. Expect about two seconds off, five on and two off. Playback timing can vary on slow devices. Check your download or use **Save PNG**. Stop the camera. [View a sample recording](engineering/prototype-1/cad/p1c/software-demo.mp4).
5. Ask a volunteer which way the route bends and what the sign says. Record their words before explaining the idea. Repeat with a different path. This is an informal comprehension check. The screen points do not track the ground.

### First optical capture when equipment can be borrowed

![Six steps for the optical bench, including an illustrated expected result](engineering/prototype-1/cad/p1c/phone-guide.png)

Borrow two phones or a phone and webcam, a 50 mm focal-length convex lens, a flat 60 × 60 mm transparent acrylic offcut and scrap card supports. The [33-second silent source video](engineering/prototype-1/cad/p1c/phone-source.mp4) contains only white test marks on black. It is not an overlay recording.

1. Play the downloaded portrait video full screen on the spare phone. Select repeat in the player if available. The first five seconds show a bar. Measure its width and record the value. For adjustable 22.4 mm calibration use [source.html](engineering/prototype-1/cad/p1c/source.html) instead.
2. Set the phone flat, screen up. Centre the lens 50 mm above the lit pixels. Centre the plate 40 mm above the lens at 45°, raising its camera-side edge. Support the optics independently of the phone.
3. Place the camera 46 mm horizontally from the plate centre at the same height, looking through the plate toward a landmark at least 1 m away. Only use diffuse indoor light. Keep the lens away from sunlight. Use a camera, never a person's eye.
4. Use the 5–13 s cross for alignment. Lock exposure and focus on the scene. Adjust the screen gap from 45 to 55 mm and shade the display sides. A second faint cross may come from the other acrylic surface. Avoid increasing brightness until the angle is correct.
5. Film continuously through OFF (13–18 s), dots (18–28 s) and OFF (28–33 s). Save the original file privately. Check that the sign stays readable and five dots appear only during ON. Log failures and actual distances in a copy of [bench.csv](engineering/prototype-1/cad/p1c/bench.csv). No compositing. [Source generator](engineering/prototype-1/cad/p1c/phone.py).

## Electronic overlay bench

**P1-C asks whether one camera exposure can show a real landmark and a switchable electronic direction cue.** This is a desktop optical experiment. The physical build and photographs are pending. The cue is fixed to the apparatus. Ground tracking, outdoor contrast and wearable fit are separate experiments.

![Side view with the display below a lens and a tilted plate that reflects the cue into a camera](engineering/prototype-1/cad/p1c/bench.png)

### Start with the parts you have

Download [source.html](engineering/prototype-1/cad/p1c/source.html) and open locally in a browser on a spare phone. It works offline. Adjust the ruler pattern until its white line physically measures 22.4 mm. Hide controls, tap the pattern to restore them, and switch between OFF, alignment, trail and arrows. Use a separate camera. With the P1-B lens and clean flat transparent packaging, this can cost ₹0 in new parts. A phone with an LCD may show a faint background. Keep auto-brightness off.

### India sourcing and trade-offs

Listing snapshots, not supplier quotations. Verify stock, delivery, exact controller and connector before ordering.

| Choice | INR | Decision |
|---|---:|---|
| [Robu Fermion 0.91 inch white OLED](https://robu.in/product/dfrobot-fermion-monochrome-0-91-128x32-i2c-oled-display-with-chip-pad-breakout/) | 899 | Recommended 128 × 32 SSD1306 bench panel. [DFRobot](https://www.dfrobot.com/product-2019.html) lists 41 × 12 mm versus 33 × 20 mm in retailer copy. Confirm DFR0647 and use sliding clips. Neither fits the 18 × 8 × 7 mm tip. |
| [Imported 0.39 inch 1024 × 768 OLED viewfinder listing](https://www.desertcart.in/products/900061322-oled-display-viewfinder-0-39-inch-1024x-768-for-fpv) | Quote required | A true microdisplay candidate. Require active dimensions, luminance, compatible driver, input format, optics and landed price. No confirmed local stock or Pico compatibility. |
| [Pico H with headers](https://robu.in/product/raspberry-pi-pico-with-headers/) | 467 | Drives the Fermion over two signal wires. No phone needed as the source. A computer advances the patterns. |
| [ERH India 50 mm focal length, 50 mm diameter](https://erhindia.com/1-Pc-Convex-Lens--Focal-Length-5cm--/catalogue/oTHMD18K/g380NNDL) | 310 or reuse | Start here. Adjust spacing for actual focus and check blur at the edges. |
| [Edmund 30 mm diameter, 100 mm focal length double convex](https://www.edmundoptics.in/p/30mm-dia-x-100mm-fl-uncoated-double-convex-lens/18193/) | 3,709 each at 25–99 only | About half the angular width at twice the nominal gap. Obtain single-unit price. Would require a taller stand. |
| Clear flat packaging or local acrylic offcut, 60 × 60 mm | 0–100 allowance | Weak reflection and a possible second image from the back surface. [Polymercrafts](https://polymercrafts.com/products/acrylic-clear-sheet-cut-to-size-transparent-cast-acrylic-sheet-diy-craft-projects-2mm) shows ₹75 for a 6 inch square but a ten-unit minimum. Borrow an offcut first. |
| [Edmund 25 mm 50R/50T visible wedged plate](https://www.edmundoptics.in/p/25mm-diameter-50r-50t-vis-wedged-plate-beamsplitter/3784/) | 22,398 each at 1–5 | Lab comparison only. A controlled split trades scene brightness for cue brightness. A smaller clear aperture can crop the cue. Check coating angle and orientation with the supplier. |

**Pico build total** = ₹899 + ₹467 + ₹310 + ₹0–100 plate + ₹150–270 for jumpers, data cable, tape and supports = **₹1,826–2,046**, or **₹1,516–1,736** reusing the lens. Excludes freight, soldering service, host computer, camera and borrowed tools. This is a demonstrator cost, not a production bill of materials.

### Build and run

![Four labelled wiring connections and five source frames generated from the Pico firmware](engineering/prototype-1/cad/p1c/wiring.png)

1. **Test the electronics first.** Borrow a ruler, square, protractor, clips, phone stand, computer and USB data cable. Have a lab technician fit the OLED header if supplied loose. Disconnect USB. Wire Pico physical pin 36 (3V3 OUT) to VCC, 3 to GND, 1 (GP0) to SDA, 2 (GP1) to SCL. Follow labels on the actual module. [Display specification](https://wiki.dfrobot.com/dfr0647/) and [RP2 pin reference](https://docs.micropython.org/en/v1.23.0/micropython-docs.pdf#page=489).
2. **Load the cue.** On a dedicated Pico H install [MicroPython using BOOTSEL and Thonny](https://magazine.raspberrypi.com/articles/raspberry-pi-pico-with-micropython-a-quick-start-guide). Select the Pico interpreter. Open [main.py](engineering/prototype-1/cad/p1c/main.py) from the computer and press F5. In the Shell press Enter once per pattern. The first OFF screen is intentional. Final Enter blanks the panel. If address 0x3C is absent, disconnect and verify the wiring, solder and controller. No extra display library is needed.
3. **Make the stand.** Use a 300 × 160 mm scrap board. Mark its centreline 80 mm from the side. Measure x from the scene end and height z from the board. Place the upward-facing light-emitting surface at x = 120, z = 30 mm. Secure only the edges. Use opaque card side walls to support the lens and block stray light.
4. **Collimate.** Put the lens horizontally above the pixels, centred at x = 120, z ≈ 80 mm. Start with the flat face toward the source for a plano-convex lens. A pixel spreads light in many directions. A lens about one focal length away makes that bundle nearly parallel so the camera can focus on a distant scene and still see the cue. Remove the P1-B pupil mask and tracing paper for this build.
5. **Combine.** Centre the clear plate at x = 120, z = 120 mm. Raise its camera-side edge to 45° from horizontal. For a 60 mm plate, opposite edges sit about 21.2 mm above and below centre. Support it at the sides. The scene passes through while part of the upward light turns toward the camera. Use indoor diffuse light, an ordinary display and a camera only. Keep the lens away from sun. No lasers, direct viewing or head mounting.
6. **Focus and orient.** Put the rear camera lens at x ≈ 166, z = 120 mm looking toward decreasing x. Start with a target at least 1 m away, preferably several metres. Lock focus and exposure on the scene. Move the source vertically in 1 mm steps through 45–55 mm lens gaps. Refine around the sharpest result. Turn the panel in its own plane if sideways. Use the alignment mark to correct reflections with FLIP_X or FLIP_Y, then rerun. A second arrow suggests two reflecting surfaces. An absent cue warrants checking plate tilt and camera centring before increasing brightness.
7. **Record evidence.** Copy the [blank log](engineering/prototype-1/cad/p1c/bench.csv). Film one continuous take including OFF, alignment, trail, right, left and OFF. Keep the landmark readable and record ghosting. Repeat at centre and ±2 mm camera translation, moving the camera only. Count the dots and record arrow direction before checking the source. A centre pass requires all five distinct dots, both correct directions, a legible landmark and disappearance on OFF. Report lateral failures separately. Preserve original clips without compositing.

### The commercial question

Assuming a 0.91 inch active diagonal and square pixels, a 4:1 source is about 22.42 × 5.61 mm. The ideal full angular span is 2 × atan(active dimension / (2 × focal length)). At 50 mm that gives **25.3° horizontal but only 6.4° vertical** before cropping. Five dots squeezed into this screen cannot demonstrate the original 16.8° downward span. For a separate vertical test rotate the source 90° clockwise and select portrait dots in the browser or set PORTRAIT = True in main.py. Score the trail only. The outer centres are 84 pixel pitches apart, about 16.74° at nominal scale. This checks angular spread around the optical axis, not placement below the horizon. Calibrate against a ruler of known distance and measure the field actually captured. Neither orientation establishes a wearable eyebox.

Before custom optics spend, request one powered microdisplay evaluation kit, optical drawing, driver and sample quote. Compare image contrast against measured backgrounds, power, heat, focus, usable camera positions and alignment tolerance. The current bench has no waveguide or eye safety validation. Keep the existing C2 exterior as a constraint until the optical path is measured.

**Reproduce the software checks.** From [the P1-C folder](engineering/prototype-1/cad/p1c), run desktop Python scripts `demo.py` for framebuffer tests and HTML export, `check.py` for simulated I²C transactions and `diagram.py` with matplotlib for the diagrams. The checks do not exercise real electronics.

### Research and learning timebox

Plan six focused sessions of 60–90 minutes over three weeks at two sessions per week, plus procurement and bench time. One prompt can start each session. Missing evidence or repeat experiments can add sessions.

| Session | Evidence to finish | Founder lesson |
|---|---|---|
| 1 | P1-A refits and clearance | Force, balance and uncertainty |
| 2 | P1-B controls and mask results | Focus and light paths |
| 3 | P1-C source and wiring check | Pixels, memory and I²C |
| 4 | P1-C camera footage and field measurement | Collimation, reflection and clipping |
| 5 | Supplier replies, energy budget and cost range | Integration, trade-offs and unit economics |
| 6 | Mentor demonstration, evidence gaps and next decision | Product validation and pitching |

This closes a first mentor-review cycle if the evidence is available. Further product engineering depends on the results. Use the founder learning sequence below for the next study phase.

## P1-B · The artificial eye

**Question.** Can the light from five points on a downward trail get through the same small opening as the mount moves? Think of looking at five marks through a letterbox. Light from the lowest mark crosses the opening near its bottom edge. The mask represents that opening, the tiny hole acts as a pupil, a convex lens focuses light and tracing paper catches the upside-down picture. The phone records the paper from behind.

[![Side view and six assembly steps](engineering/prototype-1/cad/p1b-0.png)](engineering/prototype-1/cad/output/pdf/ARIS-P1B.pdf)

**Bench only.** Use a diffusely lit white paper target indoors. Keep the lens out of sunlight. No laser, direct viewing, wearable use or exposure of a person's eyes. The camera looks at the tracing paper. This passive experiment does not establish eye safety. See [FDA laser guidance](https://www.fda.gov/radiation-emitting-products/laser-products-and-instruments/frequently-asked-questions-about-lasers).

### Workshop shopping list

| Item | Quantity and size | INR |
|---|---|---:|
| [ERH India convex lens](https://erhindia.com/1-Pc-Convex-Lens--Focal-Length-5cm--/catalogue/oTHMD18K/g380NNDL) | One, **50 mm focal length** and 50 mm diameter. Check both values. | 310 |
| Opaque black card and tracing paper | Two A4 sheets of card, one of tracing paper. Reuse a dark box as hood. | 30–65 |
| Tape, clips and glue | One small set, reuse P1-A supplies | 25–60 |
| Prints | Four A4 landscape pages | 20–40 |
| Scrap rigid cardboard | 500 × 200 base, 297 × 210 backing, three 100 × 250 supports, six side braces | 0 |
| **Total** | **Lens listing plus local estimates, excluding tools and delivery** | **385–475** |

Borrow a 500 mm ruler or tape, square, pencil, scissors, cutting mat, craft knife, 1 mm punch, calipers or magnified scale, diffuse lamp, phone with exposure lock and stand. Use a verified sliding stage for half-millimetre shifts if available. Otherwise record actual positions and uncertainty. A hand-cut hole or unverified slide only supports a qualitative demonstration.

### Assemble from the target toward the camera

1. **Base.** Draw a lengthwise centreline 100 mm from the side. Mark stations 0, 300, 320 and 379.3 mm. Measure to optical surfaces, not stand edges. Brace each upright with scrap card triangles and keep them parallel. Centre the wider target backing with 48.5 mm overhang on each side.
2. **Target at 0.** Print [page 2](engineering/prototype-1/cad/p1b-1.png) from the PDF at actual size, check the 50 mm bar and cross height, and stand the sheet vertically with the bottom on the base. The cross is 190 mm high. Illuminate the printed face evenly. Avoid glare.
3. **Pupil at 320.** Use [page 3](engineering/prototype-1/cad/p1b-2.png) to make the 60 × 60 mm opaque pupil card. Centre the 1 mm round hole 190 mm above the base immediately before the lens. Mount the lens by its edge behind a 40 mm circular opening. Record the actual gap. Keep tape off the optical area.
4. **Paper retina near 379.3.** Stretch 60 × 60 tracing paper over a 50 × 50 opening centred **210 mm** high. The screen is deliberately raised 20 mm because the image flips up. Shade the back and sides. Slide the screen until all five dark dots are sharp. Focus the phone on the paper and lock exposure. Too dim? Darken the hood and lengthen exposure. If the open control fails, stop and fix it.
5. **Mask at 300.** Fit the mask holder with a 40 × 40 clear window centred at 190 mm. The mask is 20 mm before the pupil. Align its printed ticks with the axis. Leave the pupil card in place throughout. Test A, B and C separately with identical camera settings.
6. **Repeat.** Copy the [33-exposure plan](engineering/prototype-1/cad/p1b-plan.csv) before entering measurements. For each mask take one open control, nine positions (right and down each −0.5, 0, +0.5 mm), then a final open control. Positive right means camera-right when facing the target. Record actual offsets, focus, filenames and observations. Repeat with measured P1-A offsets, logging any rotation and depth change separately. Repeat misses twice.

### Read the results

![Three predicted dot footprints at the mask](engineering/prototype-1/cad/p1b-3.png)

| Mask | Clear opening W × H | Centre below axis | Model at zero shift |
|---|---|---:|---|
| A · original | 4 × 12 mm | 4 mm | 1–4 clear, 5 partly clipped |
| B · short | 12 × 4 mm | 4 mm | 1 clear, 2 partly clipped, 3–5 blocked |
| C · shifted control | 4 × 12 mm | 7.33 mm | All five clear |

These predictions concern light bundles. A partly blocked bundle can still form a recognisable mark. Compare each image with its own open control. Record distinct, degraded, missing or uncertain for each dot. A dark edge alone does not count as a dot. Reject a series if either control fails. A provisional visibility pass requires five distinct marks in one frame at every measured refit. Preserve failures. If the short window fails, try the [compact cue](engineering/prototype-1/cad/compact-cue.pdf) as a different requirement.

### From a sketch to optical engineering

* **Focus.** With a [thin lens](https://openstax.org/books/university-physics-volume-3/pages/2-4-thin-lenses), image distance = 50 × 320 / (320 − 50) = 59.26 mm. Measure from the lens principal plane in theory. Actual lens thickness and mounting shift best focus. The image scale is approximately 0.185, so each 8 mm dot becomes about 1.48 mm.
* **Ray path.** At 20 mm from the pupil, a ray through the pupil centre has covered 20/320 of the target's downward offset. The five dots at 64, 89.6, 115.2, 140.8 and 170.67 mm below the cross therefore map to 4, 5.6, 7.2, 8.8 and 10.67 mm down on the mask. Their paper images land about 11.85, 16.59, 21.33, 26.07 and 31.60 mm above the axis.
* **Finite size.** For parallel planes and a centred pupil, the footprint radius is 0.5 × (1 − 20/320) + 4 × 20/320 = 0.71875 mm. Mask A ends at 10 mm, just inside the last footprint. C splits the difference between the extreme centre rays. Its improved clearance is a bench control. A 12 mm upright aperture exceeds the C2 tip height of 7 mm. The actual side leaf lies in a different plane.
* **Commercial decision.** Keep the current silhouette provisional. Before ordering custom optics request an engine sample, mechanical drawing, operating cost and volume quotes. Measure field of view, allowable pupil motion, contrast under controlled illumination, alignment tolerances, power and heat with an instrumented optical bench. Test manufacturing variation and obtain independent safety review before considering powered human trials. A passive aperture cannot validate a holographic coupler, image brightness, tracking or the commercial price.

[Rebuild kit and predictions](engineering/prototype-1/cad/p1b.py) · The generator rewrites the blank plan. Keep lab records in separate files.

### Founder learning sequence after the experiments

| Topic | Question to answer from evidence |
|---|---|
| Industrial design and mechanics | How does the head support the mass and how much does the tip move? |
| Optics | Which points disappear, why, and how far can the pupil move? |
| Display and manufacturing | Can a supplier deliver the field and alignment inside our actual envelope? |
| Electronics and software | How does a sensor reading become a stable cue, and what delay can we measure? |
| Power, heat and radio | Which operating mode consumes the battery fastest and what changes near the head? |
| Glass OS, AI and privacy | Does the cue help people notice their surroundings? Which data can stay local? |
| Commercialisation | Who needs it, what will they pay, and what do assembly, yield, testing, certification and service cost? |

## Build P1-A on a headform

**First question:** When the same model is removed and replaced, how far does the tip move? Use a fixed mannequin head with an ear. This is an inert shape and balance study. No wearable, live cells, sharp tip, light source or human eye testing. Foam cannot validate production clamping force, comfort or optics.

[![Six CAD views of the P1-A assembly sequence](engineering/prototype-1/cad/p1a.png)](engineering/prototype-1/cad/output/pdf/ARIS-P1A.pdf)

### Buy or borrow

| Item | Quantity | INR |
|---|---|---:|
| [JustKraft black 2 mm EVA](https://justkraft.com/product/eva-foam-sheets--black--a4-83x117-inch--2mm--pack-of-10---craft-8198bk) | 10 A4 sheets, one pack | 100 |
| [Kores modelling clay](https://www.bigbasket.com/pd/40272745/kores-kool-clay-6-shades-with-3-moulds-in-a-cup-100-g/) | 100 g | 50 |
| Paper tape and foam-compatible glue | One small roll and tube | 60–110 |
| Thin cereal-box card, grid paper and sealed packet film | Reuse scraps | 0–20 |
| **Materials** | **Before printing and shipping** | **210–280** |
| Three A4 prints | Local allowance | 15–30 |
| **Workshop total** | **With borrowed tools** | **225–310** |

First two lines are retailer snapshots. Other prices are estimates. This itemised P1-A list updates the earlier combined kit allowance. Borrow a 300 mm ruler, fine pen, scissors, cutting mat, clips, headform, 0.1 g scale, calipers and a fixed camera stand. A phone on books works. Without a scale record shape only.

### Assembly sequence

Print [the workshop PDF](engineering/prototype-1/cad/output/pdf/ARIS-P1A.pdf) A4 landscape at actual size. Disable fit-to-page. Verify the 50 mm line and the 20 mm bay height with a ruler. Trace page 2 onto scrap card before cutting. Keep page 3 whole.

1. **Spine.** Cut one stepped strip, 240 mm along its centre. Mark distances 0, 44, 56, 100, 115, 157, 210 and 240 mm from the ear end. Segment heights in order are 20, 18, 20, 18, 20, 18 and 14 mm. Curve gradually around a 170 mm diameter form or trace the page 3 centreline on a card jig. Tape tabs to hold the curve while assembling.
2. **Bays.** Cut eight 44 × 20 and four 42 × 20 mm foam pieces. With the spine curved, add two layers per face at 0–44, 56–100 and 115–157 mm. Trim the inner layers at the marks. Leave gaps free to flex. Thickness is about 8 mm plus card and tape versus 10 mm CAD. If matching the envelope, shim with scrap card measured to suit.
3. **Ear loop.** Trace the CAD silhouette three times, remove the inner openings and align the layers before bonding. Foam is 6 mm versus 5.2 mm CAD. Put the notch forward. Stack seven 9 × 24 mm pieces for the 14 mm deep sensor block. Join the rear shoulder to station 0 with tape tabs. Compare with the [full-size side view](engineering/prototype-1/cad/fit-sheet.pdf).
4. **Arm and tip.** Stack two 2 mm strips, tapering from 6 to 5 mm wide. The straight centreline is √(82² + 18² + 6²) = 84.17 mm. Start at the centre of the sensor block's front face. Use the top guide for 82 mm forward and 18 mm inward. Set the end 6 mm lower using a temporary spacer. Stack four 18 × 7 mm pieces to make the 8 mm wide tip. Centre its rear face on the arm end. Round the edges and mark the centre of its forward face. Measure sag after removing the spacer.
5. **Ballast.** First photograph the unweighted shape. Seal two dummy packs at 8 g each including wrap. Aim for 38 × 15 × 5 mm. Centre at stations 22 and 78 mm. If necessary tape them outside for a separate balance run and record the thickness change. Weigh each zone including foam, packets and tape, then add only the deficit. Keep all ballast secured. If the arm buckles, stop and record the failure.
6. **Refit.** Set the headform and camera on fixed marks. Place a scale at the marker depth perpendicular to the camera. Record the starting mark, remove the model and replace it three times without nudging the arm. Measure inward and downward displacement from zero and minimum clearance. Use a second view for forward movement. Enter signed values and uncertainty in [fit trial notes](engineering/prototype-1/fit-trials.csv). Stop on contact. A coarse grid cannot prove sub-millimetre repeatability.

### Baseline balance targets

Use the [original C2 mass model](engineering/prototype-1/cad/parts.csv) at 1.05 g/cm³ for a repeatable first run. Each row includes the structure itself. The two 8 g packs are already counted.

| Zone | Target g |
|---|---:|
| Both battery bays with packets | 20.17 |
| Rear case and electronics | 10.70 |
| Springs and liner distributed along spine | 7.90 |
| Ear rim, sensor housing, electronics and audio | 13.48 |
| Arm and relay | 2.29 |
| Tip assembly | 6.72 |
| Assembly allowance near station zero | 3.00 |
| **Total** | **64.26** |

Keep the lighter shell experiment separate. Save top and side photos, zone masses, all three refits and failure notes. Replay measured offsets in [P1-B](#two-experiments-one-question) before judging whether the shift is acceptable. [Regenerate the sheets from mesh.json](engineering/prototype-1/cad/p1a.py).

## Eight-week research plan

**Stage: digital concept and test preparation.** The immediate goal is a mentor review of one question. After the device is removed and put back, will a small navigation cue stay visible? The repo documents CAD, simulations and test instructions. No measured fit or optical pass is recorded. A working wearable and investment readiness remain unproven.

### Before Mains · independent work

Plan two 60–90 minute sessions per week, with the last week free for exam preparation. Skip new features. This is an independent research portfolio, separate from any admissions requirements.

| Week | Work | Evidence to keep |
|---|---|---|
| 1 | Choose one unfamiliar walking route. Ask three volunteers about their last missed turn before showing ARIS. | Anonymous observations, route sketch and one reason a phone might work better |
| 2 | Print the [templates](engineering/prototype-1/cad/fit-sheet.pdf) at actual size. Make an inert foam model with dummy weights. | Scale check, two views and actual mass with scale resolution |
| 3 | Remove and refit on a stationary headform three times. | [Fit log](engineering/prototype-1/fit-trials.csv) with signed offsets in notes and grid photos |
| 4 | Build the [paper-screen artificial eye](engineering/prototype-1/cad/studio.pdf) with diffuse illumination. No powered eye exposure. | One unmasked image with five distinct dots. If it fails, correct focus before scoring. |
| 5 | Compare the 4 × 12 mm mask and taller control at measured offsets. | [Bench log](engineering/prototype-1/cad/bench-log.csv), failures included. Test a compact cue separately if the trail clips. |
| 6 | Compare the [cue simulation](engineering/prototype-1/cue-demo.html) against phone directions on recorded routes. Request quotes for the next experiment. | Wrong turns, missed landmarks, limitations and dated estimates. A small pilot cannot establish benefit. |
| 7 | Record a three-minute walkthrough and revise the [brief](engineering/prototype-1/cad/poc-brief.md). | One-page summary, video, failed trial, budget and one technical mentoring question |
| 8 | Keep this week for Mains. | Freeze the evidence folder. Label missing tests pending. |

The [basic materials estimate](#two-experiments-one-question) is ₹600–840 with borrowed tools. Start with the ₹220–350 fit model if optics equipment is unavailable. The separate ₹75,000 proposal covers a later lab study and needs quotations. It is neither an award nor an application requirement.

### Mentorship and funding routes

Checked 1 January 2027. [NID/NDBI SSIP 2.0](https://www.ndbiindia.org/ndsip.html) lists current NID students and alumni up to age 35, with prototype support up to ₹2.5 lakh. Applying for admission alone does not qualify. The listed deadline was 22 November 2026. Check for a fresh call and its rules after enrolment. [General NDBI incubation](https://www.ndbiindia.org/apply.html) lists registered Indian startups and a past 5 June 2026 deadline. No current intake is confirmed here. Use the unsent enquiry in the brief to ask whether informal feedback is available beforehand.

## Ear loop experiment

![Three ear loop sections and estimated mass](engineering/prototype-1/cad/poc_chart.png)

**Keep the 0.9 mm skins for the first mock-up.** A deeper cavity with three 0.7 mm cross-web planes saves 0.131 g versus the selective PP case. Leaving those webs out saves only another 0.034 g. Compare tip drift and fatigue before thinning the walls. This is a parameter sweep, not a load-optimised structure.

The 5.2 mm outer thickness, mount ends and rear antenna windows stay fixed. The ribbed STEP passed a solid validity check and volume comparison after export. No stiffness, mouldability or RF result follows from that. The 61.977 g estimate excludes new cellular hardware. Recheck the adjacent ear radio with the final resin.

[Ribbed STEP](engineering/prototype-1/cad/rim_webs.step) · [CAD sweep](engineering/prototype-1/cad/rim_trial.py) · [Results](engineering/prototype-1/cad/rim_trial.csv) · [Chart source](engineering/prototype-1/cad/poc_chart.py)

## Lightweight shell trial

**Try selective polypropylene first.** The C2 model drops from 64.263 to **62.108 g** with the same outer surfaces. That leaves **2.892 g** for all net additions up to 65 g, including antennas and cellular hardware. No physical weight or radio performance has been measured.

![C2 mass by material and the original and proposed ear sensor cavity sections](engineering/prototype-1/cad/shell_trial.png)

[Trial STEP](engineering/prototype-1/cad/sensor_trial.step) · [Results CSV](engineering/prototype-1/cad/shell_trial.csv) · [Rebuild with CadQuery and matplotlib](engineering/prototype-1/cad/shell_trial.py) · [Original part volumes](engineering/prototype-1/cad/parts.csv)

### Why the lightest metal loses here

The seven shell parts occupy 13.965 cm³. The mass model holds 49.600 g fixed including a 3 g assembly allowance. Multiply volume by density to get shell mass. The first comparison changes only density. Fibre examples represent composites with a polymer binder. Grade, fibre direction, processing and wall thickness matter.

| Material reference | Density g/cm³ | Whole device at unchanged volume | Design implication |
|---|---:|---:|---|
| [AZ91D magnesium](https://www.matweb.com/search/DataSheet.aspx?MatGUID=2ab3ecbb63da45e0924b67dae6095472) | 1.80 | 74.737 g | Needs 41.7% less shell volume just to break even. Consider only a local bracket replacing a heavier part. Keep metal away from radiators. |
| [Carbon-filled PEEK example](https://www.ensingerplastics.com/en-us/shapes/peek-tecapeek-cf30-black) | 1.40 assumed for screening | 69.151 g | Investigate stiffness along the optical arm separately. Treat carbon paths as potentially conductive near antennas. |
| [Glass-filled PA66 GF30](https://www.ensingerplastics.com/en-us/shapes/pa66-tecamid-66-gf30-black) | 1.36 | 68.592 g | Consider short reinforcing ribs only if they replace enough wall material. Check moulding distortion and dielectric loading. |
| Existing model | 1.05 | 64.263 g | Assumed density, no specified resin |
| [Unfilled PA12](https://www.ensingerplastics.com/en-gb/shapes/pa12-tecamid-12-natural) | 1.02 | 63.844 g | Modest 0.419 g saving. Compare fit and durability against PP. |
| [Moplen EP500N polypropylene](https://www.lyondellbasell.com/en/polymers/p/Moplen-EP500N/9daa6c85-b80e-41d9-8637-78527ad07fcc) | 0.90 | 62.169 g | Meets the mass target on paper. Check creep and alignment before changing any optical support. |

### Five parts, two changes

1. Change the two battery bay shells, rear case, ear rim and sensor case to PP. Their 12.052 cm³ saves **1.808 g**. Keep the optical arm, tip, spring sections, liner, heat spreader and cells unchanged.
2. Keep the 9 × 14 × 24 mm sensor case exterior. Enlarge its centred cavity from 5 × 10 × 20 to 6 × 11 × 21 mm. Removing 386 mm³ saves **0.347 g** in PP. The separate STEP checks the closed envelope only. Production needs a split, fasteners, sensor openings and PCB supports. The original assembly remains intact.

**Where the estimate can fail.** Only 0.155 g of extra material can return before savings fall below 2 g. Reducing a flat wall from 2 to 1.5 mm leaves roughly 42% of its original bending stiffness at equal modulus, using the thickness-cubed approximation. Test the assembled case. If stiffness or Wi-Fi suffers, restore the original cavity and accept the smaller saving. A 4 g saving needs another 2.05 cm³ of PP removal or equivalent savings elsewhere. No credible cut of that size is established.

### Preserve radio performance

The [LTE and GNSS spring windows](#rear-band-antennas) stay unchanged. The ear case sits directly around the Wi-Fi board, and [plastic can shift antenna tuning](https://www.antenova.com/the-importance-of-integrating-the-right-antenna-into-your-product-design). Avoid conductive finishes around all three locations. Check actual coloured resin, adhesives and moisture exposure.

| Compare in order | What it isolates |
|---|---|
| Original geometry and reference resin, then PP with original cavity | Resin effects on fit, temperature and antenna tuning |
| PP with enlarged cavity, same board, feeds, cells and matching | Wall and air gap effects |
| Finished assembly after flex, sweat and warm storage tests | Mass, retention, seam integrity, cell clearance and optical alignment |

For each build repeat on the same head phantom and fit positions. Compare antenna match, radiated efficiency, LTE transmit and receive performance, Wi-Fi/Bluetooth packet loss and GNSS signal quality during upload. Establish measurement repeatability first. Investigate any degradation beyond that uncertainty and rerun after retuning. Require at least 2 g measured savings with equivalent hardware and a final complete mass at or below 65 g before accepting the change.

## Rear band antennas

**Build a removable flex test first.** Keep the exterior fixed. Try LTE on the long spring and satellite reception on the end section. Keep Wi-Fi and Bluetooth close to their existing ear radio. These are proposed test locations. The 65 g standalone assembly remains unproven.

![Unrolled C2 showing both batteries, spring sections, LTE and GPS test windows, and mass remaining](engineering/prototype-1/cad/band_rf.png)

[CAD dimensions](engineering/prototype-1/cad/build.py) · [Mass cases](engineering/prototype-1/cad/balance.csv) · [Recreate the figure](engineering/prototype-1/cad/band_rf.py)

### Three ways to make an antenna

| Approach | What radiates | Evidence and C2 decision |
|---|---|---|
| Flexible printed circuit | A patterned metal film bends around a surface. | [Antenova Lutosa SRFL061](https://www.antenova.com/storage/media/documents/Lutosa-SRFL061-PS-1.01_69988e7204ba87.14268665.pdf) measures 95 × 15 × 0.15 mm and lists under 0.5 g. Use as a reference on a separate fixture. At 90 mm radius it spans 89.7 mm of the R85 drawing, crossing a recessed joint and both metal-backed cell regions. Do not trim it to fit. |
| Ceramic chip | The chip and conductive board beneath or beside it work together. | [Taoglas WLA.01](https://www.taoglas.com/datasheets/WLA.01.pdf) is just 3.2 × 1.6 × 0.5 mm for 2.4 GHz, but recommends a 31 × 25 mm ground plane and 2.4 mm clearance. Neither the 19 × 9 ear board nor 21 × 14 rear board matches. Reject this reference layout for C2. |
| Antenna on housing | Laser direct structuring (LDS) activates selected paths on compatible molded plastic for metal plating. | [Molex 3D antennas](https://supplychain.molex.com/content/molex/molex-dot-com/language-masters/en/products/antennas/internal-antennas.html) illustrate the process. Investigate a stationary plastic end piece after flex tests. Changing resin, adding contacts and plating a flexing spring could erase mass savings or cause cracks. |

### Where to test

Distances run along the band from the first battery bay. Grey means spring material, not empty space. Confirm its conductivity, coating and strain before bonding anything. If conductive, test an isolated carrier or stop this placement. A matching circuit can reduce reflected power while the head or metal still absorbs energy.

* **LTE, 160–207 mm.** Reserve 47 × 12 mm inside the 53 × 18 mm spring outline for a custom sample. Free-space quarter wavelength is roughly 83 mm at 900 MHz and 42 mm at 1,800 MHz. Folding the trace may help length but cannot guarantee efficiency across bands. Test the pilot carrier's lowest band first.
* **GNSS, 214–236 mm.** Reserve 22 × 10 mm on the 30 × 14 mm end section. [Antenova Sinica](https://www.antenova.com/storage/media/documents/Sinica-SR4G008-PS-3.01_69988e93ea8de4.75070115.pdf) is a 7 × 5.8 × 0.4 mm on-ground SMD antenna under 0.2 g. Its body fits the outline. A rigid support, suitable ground and outward sky view still need proof. The 7 mm gap between test windows provides no guaranteed isolation.
* **Wi-Fi and Bluetooth.** Trial one shared 2.4 GHz path at the ear with a custom printed pattern. Compare against a remote feed only if ear performance fails. Keep separate LTE and GNSS feeds with strain relief, matching pads and accessible measurement points. Verify actual modem port requirements before routing.

### What the scale must show

Start at 64.263 g. Reserve 0.50 g for LTE flex, 0.20 g for GNSS and 0.10 g for a ceramic reference. This conservative comparison totals **65.063 g** before extra electronics. These allowances are neither measured masses nor a minimum. At 1.10 g/cm³ shell density only 0.038 g remains before adding anything.

For a custom alternative set a **0.30 g design target** for all antenna patterns, supports, feeds, matching and attachment combined. That leaves **0.437 g** for the modem, eUICC and other net additions. If those weigh 1 g, remove at least 0.563 g elsewhere. Weigh the complete replacement assembly and subtract displaced parts only once. Do not reduce cell protection or structural margins to balance the spreadsheet.

### Prototype acceptance tests

1. Weigh each candidate and the finished band. Verify original profile, comfort and spring travel. Compare flat, curved and repeatedly flexed samples for continuity and tuning drift.
2. Use a network analyzer to measure reflected signal and coupling between ports with cells and spreader installed. Repeat on a head phantom and across fit sizes. Measure radiated efficiency, transmit power and receiver sensitivity in a chamber before choosing a material.
3. Compare satellite signal quality and time to first fix with LTE idle and uploading, then with Wi-Fi active. Log missed fixes, retries and battery energy over the same route. Reject layouts that fail the [outdoor budget](#standalone-outdoors), exceed 65 g or lose route guidance. Require appropriate RF exposure evaluation before powered wear trials.

## Standalone outdoors

**Prototype decision — test phone-free navigation with scheduled data first.** Keep the C2 exterior and batteries fixed. Immediate messages, voice calls and continuous tracking remain separate requirements. We have no confirmed production fit or operator contract.

![Both occupied board faces beside a same-scale modem and four energy scenarios](engineering/prototype-1/cad/outdoor.png)

Dark blocks include reserved space. White gaps are disconnected. The [reproducible layout and energy check](engineering/prototype-1/cad/outdoor.py) tests the [current placements](engineering/prototype-1/field/placement.csv) in both right-angle orientations. Even with zero clearance the orange module cannot drop onto either face.

```mermaid
flowchart LR
  S[Satellites] --> G[GNSS antenna and receiver]
  G --> P[SG2002 with offline maps]
  I[Motion and local scene tracking] --> P
  P --> D[Ground dots or turn cue]
  P <-->|UART and flow control| M[Rear LTE modem]
  E[Embedded SIM with carrier profile] --- M
  M <-->|LTE antenna| C[Carrier data]
  W[Existing Wi-Fi] --> P
```

**What eSIM buys us.** The eUICC stores operator credentials and removes the removable card tray. The modem still searches, registers and transmits. Give eSIM zero assumed energy savings. Verify profile download, bootstrap connectivity, recovery and transfer with the operator using [GSMA IoT provisioning](https://www.gsma.com/solutions-and-impact/technologies/esim/wp-content/uploads/2024/06/SGP.32-v1.2.pdf). A phone QR plan or integrated SIM feature alone cannot establish compatibility.

### India pilot shortlist

| Operator | Public evidence | Decision before buying |
|---|---|---|
| [Airtel Business](https://www.airtel.in/b2b/iot-connectivity) | Lists LTE-M, NB-IoT, 4G and eSIM options | First LTE-M enquiry. Require a live attach on the intended route and exact module. |
| [Vi Business](https://www.myvi.in/business/internet-of-things/iot-esims) | Enterprise IoT eSIM management | Request ordinary LTE Cat 1 data and separate written LTE-M availability. |
| [Jio LTE](https://www.jio.com/help/faq/mobile/services/high-speed-internet/what-is-4g-lte-service-provided-by-jio/) | 4G and [NB-IoT metering](https://www.jio.com/business/services/iot/smart-electricity-metering/) | Trial Cat 1. Metering service does not establish wearable roaming, LTE-M or interactive data. |

Ask each for bands by city, mobility, APN, power saving mode (PSM), extended paging intervals (eDRX), SIM minimum order, activation, monthly data and overage. Confirm SMS and VoLTE separately. None of these links guarantees a retail ARIS subscription. Compare first-year cost as hardware + activation + 12 monthly fees + overage. Rates remain quote-only in this model.

### Hardware and cost in INR

| Candidate | Package in mm | Role and cost evidence |
|---|---|---|
| [SIMCom A7672S](https://www.simcom.com/product/A7672.html) | 24 × 24 × 2.4 | Cat 1 with B1/3/5/8/40/41 among supported bands. [KTRON GNSS variant](https://capi.ktron.in/product/simcom-a7672s-ic-with-gnss-and-ble/) ₹1,380 including GST at small quantity. Bench only. |
| [Quectel EG800K](https://www.quectel.com/product/lte-cat-1-eg800k/) | 17.7 × 15.8 × 2.4 | Cat 1 bis exceeds 14 mm even on an empty board. Quote exact regional SKU and position receiver separately. |
| [Nordic nRF91M1](https://docs.nordicsemi.com/r/bundle/ps_nrf91m1/page/nrf91m1_html5_keyfeatures.html) | 12.1 × 11.1 × 1.2 | Preferred power trial with AT commands, LTE-M/NB-IoT and GPS/QZSS. Get a quote. Requires compatible service. |
| [Nordic nRF9151](https://www.nordicsemi.com/Products/nRF9151) | 11 × 12 × 1 nominal | Programmable LTE-M/NB-IoT + GNSS alternative. [DigiKey India](https://www.digikey.in/en/products/detail/nordic-semiconductor-asa/NRF9151-LACA-R7/24713453) about ₹1,713 each at 100. No B40. |

These are component price snapshots at different quantities, excluding integration. Both listed prices exceed the existing ₹794.42 parts allowance left after planned optics. Obtain production quotes including eUICC, antennas, matching, rails, assembly and compliance before revising ₹39,999 pricing. Only 0.737 g remains against 65 g at the modeled 64.263 g. A new rear layout must displace existing mass, reserve antenna clearance away from cells and prove peak supply stability, head detuning, RF exposure and applicable Indian approvals. Keep RF off the 2 mm optical arm. Check spare host pins and logic levels before routing.

### Can we keep 16 hours?

The [mixed day](engineering/prototype-1/wake/cases.csv) uses 1,715 mWh including wakes. Two 400 mAh cells at 3.85 V give 3,080 mWh nominal. With 80% usable energy and 10% reserve, fresh headroom is 502.60 mWh. At 80% capacity retention only **59.08 mWh** remains.

[Nordic lab values](https://docs.nordicsemi.com/r/bundle/ps_nrf91m1/page/power_management.html-current_consumption) at 3.7 V underpin this screen. Assume 14 h asleep at 2.7 µA, 2 h of assisted fixes every two minutes averaging 0.5 mA or continuous tracking at 43.1 mA with LTE off. Add 12 short sync events at assumed incremental 5 or 20 joules each including connection and tail. Divide total by 90% rail efficiency. Schedule radio windows between fixes. These are sensitivity cases, with no Wi-Fi savings credited. Real assistance downloads, retries, host wakes and SIM sleep behavior need measurement.

| Mode | Added mWh | Aged margin in mWh |
|---|---:|---:|
| Assisted + 5 J sync | 22.79 | +36.29 |
| Assisted + 20 J sync | 78.34 | −19.26 |
| Assisted + 5 J sync with another 1 mA for 14 h | 80.34 | −21.26 |
| Continuous for 2 h + 5 J sync | 373.05 | −313.97 |

**Keeping identical battery drain** requires saving 22.79 mWh elsewhere even in the first case, equivalent to 1.63 mW across 14 quiet hours. PSM delays incoming messages. Test eDRX for faster replies and measure the price in energy. Continuous mode exceeds the aged budget even though it fits the fresh one.

### First outdoor experiment

1. Cache routes on Wi-Fi. Use GNSS for broad position and camera plus motion tracking for local ground alignment. Two-minute fixes alone miss turns. Increase fixes near junctions, count that energy separately and hide drifting dots when tracking fails. Keep location local by default.
2. Use external development boards before changing C2. Repeat the same walk with radio off, scheduled LTE-M, paging enabled and Cat 1. Include poor coverage, cold starts and reconnects. Log battery-side energy, peak voltage drop, delayed messages, missed turns and position error. Limit retries and fall back to offline guidance.
3. Approve the next layout only after confirming operator access, acceptable navigation and message delays, and ≤59.08 mWh net extra on the aged mixed day. Require ≤0 net extra for the stronger unchanged-runtime claim. Recheck in a worn enclosure before release.

## Digital gaze in the C2 arm

**Proposed experiment.** Request two fabricator reviews in parallel. Compare a very fine two-layer coupon with a custom three-layer coupon that gives the display and camera opposite sides of a ground plane. Keep both control buses independent initially. No electrical release, camera substitution or change to the C2 shell has been made. The analogue sample remains the simpler baseline.

![Measured against the ramp, with separate display and digital camera layers](engineering/prototype-1/cad/digital-flex.png)

### The smallest opening controls the fit

The CAD reserves 2.00 mm across Y and 0.14 mm vertically. A cable's thickness is measured perpendicular to its surface. On the tip ramp, 1.17 mm rise over 2.8 mm run leaves **129.18 µm** normal to the straight slope (140 × 2.8 / √(2.8² + 1.17²)). The oblique arm projects the 2 mm width to **1.9535 mm** in a top view perpendicular to its direction. This is a conservative routing screen for the existing CAD reservation. It is not a formed cable model. Trim tolerance, actual strip edges, twist, bend transitions and installation space must also fit. Require a dimensioned finished cable outline, not just a copper width.

| Stack | Nominal total | Spare at ramp | What the number means |
|---|---:|---:|---|
| [PCBA Store two-layer example](https://www.pcbastore.com/flexible-pcb-thickness.html) | 104 µm | +25.2 µm | Supplier-listed total. Reconcile plated thickness and finished coverlay with fabricator |
| [TXS three-layer example](https://txs-pcb.com/product/3-layer-flexible-pcb-with-fr4-stiffener-for-control-modules.html) | 150 µm | −20.8 µm | Flexible region alone exceeds the ramp |
| [AlteraFlex four-layer example](https://www.alteraflex.com/flex-stackup) | 204 µm | −74.8 µm | Reject this construction |
| ARIS custom three-layer request | 117 µm | +12.2 µm | Hypothesis only. A +10 µm excursion leaves 2.2 µm before bend and placement allowances |

The proposed 117 µm stack uses two 20 µm outer protection packages, three 9 µm finished copper layers and two 25 µm insulation packages. All adhesives must be included in those figures. No supplier has verified the combination. A 2 mm finished strip cannot simply be assumed to fit the angled 1.9535 mm reservation. Request a narrower finished outline or demonstrate a different internal sweep before release. Keep stiffeners and connectors outside the thin run.

### Width versus shared control

Assume the same [digital-camera track list](#host-connector-audit-and-camera-choice) with 150 µm edge margins, 150 µm feeds and a continuous return plane. One projector at a time. The [OC0TB brief](https://www.ovt.com/wp-content/uploads/2026/04/OC0TB-PB-v1.1-WEB.pdf) gives nominal 2.8 V analogue and 1.1 V core supplies and SCCB control. Confirm the I/O rail, XCLK, reset, actual PHY, lens and module drawing before assigning pins.

| Layout | Mini III + OC0TB | Roadrunner II + OC0TB | Roadrunner with shared control |
|---|---:|---:|---:|
| Two layers, one signal face at 55/55 µm | 2.400 mm | 2.620 mm | 2.400 mm |
| Two layers, one signal face at 35/35 µm | 1.800 mm | 1.940 mm | 1.800 mm |
| Three layers, widest signal face at 75/75 µm | 1.725 mm | 1.800 mm | 1.800 mm |

The two-layer colour option at 35/35 leaves just 13.5 µm in the projected arm. [Fujikura shows fine-pitch processes](https://www.fpcl-global.com/eng/technology/single/). Pitch means line plus gap. This does not confirm our two-sided stack or its impedance. The 3L design carries display on L1, ground on L2 and camera on L3. Sharing control leaves the widest face unchanged because the pair must still exist on L1. An actual branch would require a connection between faces outside the bend.

* **Control only.** [Roadrunner II](https://www.jb-display.com/product_des/18.html) lists MIPI and I²C. Sharing its control pair with camera SCCB could remove two tracks. Prove voltage compatibility, addresses, ACK behaviour, rise times, pull-ups, power-off leakage, sequencing and recovery first. A rear bus switch cannot isolate two devices already wired together at the tip. A tip switch adds area, power and possibly another control line.
* **Keep video separate.** The display is a sink and the camera is a source. Do not tie DSI output to CSI input. The [Mini III](https://www.jb-display.com/product_des/19.html) quad SPI scenario has no separate I²C pair to remove. The camera's two-lane SPI mode does not establish a compatible bus role or framing. Keep camera clocks and independent voltage domains distinct.
* **Power check.** At 9 µm copper and 100 mm length, a 150 µm supply has about 1.27 Ω resistance. At a hypothetical 100 mA that consumes 127 mV before return and connectors. Widen the display feed to 250 µm and each camera feed to 225 µm for a second 3L trial. The colour display side becomes 1.900 mm, camera 1.875 mm. At 100 mA the camera feed still loses ~85 mV. Use measured peak currents and allowable rail minima before choosing copper. Do not credit the elimination of OV426 until native capture works.

**Supplier request.** Quote a 100 mm sample with maximum finished thickness, edge and width tolerances, achievable differential impedance with continuous ground, plated copper after processing, minimum static bend radius, stiffness and test coupons. Provide an as-built cross-section. Obtain sample and production prices separately. Compare resistance, both video links under simultaneous traffic, rail minima, interference and image dropouts against a short harness. Reject a stack that fits only at nominal dimensions. A passing strip does not establish that the digital camera fits the existing analogue recess.

[Layer calculator](engineering/prototype-1/cad/digital_flex.py) · [42 width cases](engineering/prototype-1/cad/digital-flex.csv) · [Ramp and height limits](engineering/prototype-1/cad/flex-height.csv) · [Supply loss cases](engineering/prototype-1/cad/feed-screen.csv)

## How ARIS connects

![SG2002, display, camera and ESP32-C3 wireless paths](engineering/prototype-1/cad/connection-map.png)

Keep the arm dedicated to display, sensing and power. The rear SG2002 runs Glass OS. Reserve a separate host connection to the ear-side ESP32-C3. [Espressif's Linux hardware matrix](https://github.com/espressif/esp-hosted-linux/blob/master/docs/reference/supported-hardware.md) lists SPI transport, 2.4 GHz Wi-Fi and Bluetooth LE for C3. Verify Linux driver support on SG2002, chip-selects, interrupts, antenna clearance and simultaneous display, Wi-Fi and scene-camera operation. If a separate SPI controller is unavailable, evaluate a verified DSI display path before multiplexing the radio.

| Situation | Proposed behaviour |
|---|---|
| No network or phone | Local UI, saved directions and cached content. Live traffic, cloud AI and live messaging require a connection. A position fix still needs a validated source |
| Home, office or hotspot | Wi-Fi for sync, software updates and optional online assistance. A phone hotspot is one option |
| Nearby accessories | BLE for pairing, a remote or dock status. No Bluetooth Classic or stereo audio commitment |
| Privacy | Keep gaze frames local by default. Request explicit permission for any image upload. Show connectivity and capture status separately |

No onboard cellular service, 5 GHz radio or independent GNSS fix is established by this design. BLE does not deliver charging power. [Network diagram and power calculator](engineering/prototype-1/cad/connection_map.py).

## Host connector audit and camera choice

**Next build: an unpowered 100 mm test coupon for the 12-track case.** Keep the 2 mm width, C2 arm and camera recess. Use 60 µm lines and gaps as a starting width study (1.860 mm total). Confirm the fab stack and real signal requirements before ordering. Each test uses one projector. The Mini III and Roadrunner II are alternatives.

![Four flex budgets showing the cost of moving from analogue to digital gaze sensing](engineering/prototype-1/cad/link-widths.png)

### Identify the board before wiring

These are contacts on the **Sipeed LicheeRV Nano 70415 development board**, read from [Sipeed schematic sheet 4, revision 1.3](https://dl.sipeed.com/fileList/LICHEE/LicheeRV_Nano/02_Schematic/LicheeRV_Nano-70415_Schematic.pdf#page=4). They are not SG2002 package pads or JBD pin numbers. The [host worksheet](engineering/prototype-1/cad/host-70415.csv) lists 31 display and 22 camera signal contacts, excluding connector mounting tabs. Endpoint and continuity columns are deliberately blank.

| Host port | Contacts in listed order | Schematic assignment | Use |
|---|---|---|---|
| FPC2 | 14/15, 17/18, 20/21 | TX2 +/−, TX1 +/−, TX0 +/− | Three physical pairs. Confirm which carries clock and lane order in the selected panel driver |
| FPC2 | 27 | LCD0_RESET | Confirm voltage, timing and polarity before reuse |
| FPC2 | 1–3, 5–8 | LCD backlight connections | Leave isolated. Do not feed the MicroLED projector from these |
| FPC3 | 2/3, 5/6, 8/9, 11/12, 14/15 | RX4, RX3, RX2, RX1, RX0, each **−/+** | Check receiver mapping. The board schematic shows different mappings for different camera adapters |
| FPC3 | 17/18, 20/21 | CAM_IO0/1, CAM_SCL/SDA marked 1.8 V | Verify reset, clock and control voltage before attaching a sensor |
| FPC3 | 22 | 3.3 V system rail | Isolate until regulation and sequencing are verified |

**R72 matters.** The drawing shows a zero-ohm path between RX0_N (14) and CAM_IO1 (18). Inspect actual population and test continuity with all power disconnected. A fitted link prevents treating them as independent nets. Confirm connector contact side and pin 1 before mapping the interposer. The 70405 camera routing differs. Do not copy a cable by appearance.

FPC2 is the DSI candidate only. The [Mini III](https://www.jb-display.com/product_des/19.html) quad SPI scenario would require a separately proven host and breakout. [Roadrunner II](https://www.jb-display.com/product_des/18.html) needs a control bus as well as MIPI. FPC2 does not expose that I²C pair. Bring it to the adapter separately after confirming pin mux, voltage and pull-ups. FPC3 cannot decode the analogue camera directly.

### What changes with a digital camera?

The [OMNIVISION OC0TB](https://www.ovt.com/products/oc0tb/) is a 400 × 400 global-shutter camera candidate. Its [product brief](https://www.ovt.com/wp-content/uploads/2026/04/OC0TB-PB-v1.1-WEB.pdf) lists one-lane MIPI or two-lane SPI, SCCB control, nominal 2.8 V analogue and 1.1 V core. Check package, lens focus, actual PHY, clock, I/O rail and drivers before considering a substitution. No camera footprint change is approved. The [OVM6948](https://www.ovt.com/products/ovm6948/) keeps analogue video on the flex, with [OV426](https://www.ovt.com/wp-content/uploads/2024/07/OV426-PB-v1.2-WEB.pdf) a rear decoder candidate pending module confirmation.

| One display + one camera | Tracks | At 55 µm line and gap | Width left | Maximum equal line/gap |
|---|---:|---:|---:|---:|
| Mini III quad SPI + analogue | 12 | 1.755 mm | +245 µm | 66.67 µm |
| Roadrunner two-lane DSI + analogue | 14 | 1.975 mm | +25 µm | 56.00 µm |
| Mini III quad SPI + digital | 17 | 2.400 mm | −400 µm | 41.67 µm |
| Roadrunner two-lane DSI + digital | 19 | 2.620 mm | −620 µm | 36.76 µm |

Use a continuous L2 ground. L1 includes one display feed and reset. Analogue adds four tracks for camera supply, clock, video and guard. Digital replaces these with nine for two feeds, assumed XCLK, two differential pairs and separate SCCB. Assumes clocked one-lane CSI-2, not a confirmed OC0TB host mode. A dedicated camera reset or other supplies would need additional space. For N tracks, R power feeds and equal line/gap g in µm, width = 300 + 150R + (2N − R − 1)g. No impedance, crosstalk, voltage-drop or bend qualification is implied.

**What would change the decision?** At 55 µm, removing the guard alone cannot recover the digital deficit. Even sharing both control wires on the colour option would save only 220 µm and requires protocol compatibility. Evaluate a different stack only after receiving a controlled-impedance cross-section within the 0.14 mm vertical reservation. The rear area saving from removing the decoder is conditional on native capture alongside the scene camera.

**Bench acceptance.** Mark the actual board revision, R72 state and pin 1 on the worksheet. Check every conductor for continuity and adjacent shorts on an isolated coupon. After vendor electrical sign-off, record a static camera image over the short reference harness and the 100 mm coupon with display off, then with alternating test patterns. Log rail minima, dropped frames, noise, reset behaviour and temperature. Verify a moving host-generated image as well as panel test bars. A passing width calculation alone is insufficient for fabrication.

[Regenerate the diagram and blank templates](engineering/prototype-1/cad/link_audit.py) · [Width matrix](engineering/prototype-1/cad/link-widths.csv). Save completed bench records separately before regeneration.

## Connecting the tip over 2 mm

**Prototype decision.** Keep the 18 × 8 × 7 mm housing and 2 mm cable width. Test Mini III on a bench first. Compare a serial display link against a separate analogue camera return. The width arithmetic works for some assumed interfaces. A verified pin map, controlled impedance, component land patterns, camera capture and working firmware are still open. No fabrication files are released.

![Display, power, clock and analogue return paths on the C2 arm](engineering/prototype-1/cad/flex-links.png)

### Which ends can talk to each other?

* **Host.** [Milk-V’s SG2002 overview](https://milkv.io/docs/duo/overview) describes two MIPI DSI display lanes and four or two pairs of CSI camera lanes at chip level. Its Duo 256M comparison lists no display connector. Use the [Sipeed LicheeRV Nano](https://wiki.sipeed.com/hardware/zh/lichee/RV_Nano/1_intro.html) as a candidate host fixture. It exposes two-lane DSI and CSI on different connectors. Verify board revision and custom adapter mapping. A connector with the same name is insufficient.
* **Green projector.** [JBD Mini III](https://www.jb-display.com/product_des/19.html) lists MIPI/QSPI. Request the MIPI protocol, physical layer, lane modes, packet format, commands, rails, RESET, timing and reference schematic. If JBD supports DSI, test that path first on the exposed host connector. Quad SPI remains an alternative only if the SG2002 exposes an independent quad-data host suitable for this display. Flash boot support does not establish that capability.
* **Colour projector.** [JBD Roadrunner II](https://www.jb-display.com/product_des/18.html) lists MIPI + I²C. The diagrams assume clocked DSI with one or two data pairs. JBD must confirm protocol, lane count, lane rate, control address, pull-up voltage, driver IC and boot sequence. If the device requires a different link, repeat the width study with the real interface. A USB development kit can test imagery without proving direct SG2002 compatibility.
* **Eye camera.** [OVM6948](https://www.ovt.com/products/ovm6948/) sends proprietary AntLinx analogue video. Reserve camera power, ground plane, clock and video using the [OV6948 sensor brief](https://www.ovt.com/wp-content/uploads/2023/02/OV6948-PB-v1.7-WEB.pdf) as a starting point. Confirm module-specific pads and reference termination. No direct connection to CSI. It remains a camera size reference pending gaze testing.
* **Rear capture.** Ask OMNIVISION to confirm the [OV426 companion](https://www.ovt.com/wp-content/uploads/2024/07/OV426-PB-v1.2-WEB.pdf) with the exact module. Its 6 × 6 mm package provides 10-bit parallel video (DVP) with SCCB control. Keep that wide bus near the host. First establish whether the chosen SG2002 package and SDK can receive it alongside the scene camera and display. Otherwise evaluate [Toshiba TC358746AXBG](https://toshiba.semicon-storage.com/info/TC358746AXBG_datasheet_en_20260512.pdf?did=30612&prodName=TC358746AXBG) for parallel-to-CSI-2 conversion. Check low pixel-clock limits, sync polarity, format, rails, simultaneous CSI use and driver support. Neither chip is allocated on the rear PCB. OV426 alone takes 36 of 294 mm², about 12.2% of one face before routing.

### Track count and clearance

![Illustrative top copper allocation at 55 micrometre trace and spacing](engineering/prototype-1/cad/flex-screen.png)

One layer carries signals and two assumed 150 µm power feeds. The other is a continuous ground reference. Reserve 150 µm per edge and a ground guard next to video. The six common tracks are reset, display feed, camera clock, camera feed, guard and video. Ground still needs pads and stitching. All widths include margins. Neither a wider bond region nor extra rails, clocks, enables or interrupts are accounted for.

| Illustrative link | Extra conductors | Total L1 tracks | 75/75 µm | 60/60 µm | 55/55 µm |
|---|---|---:|---:|---:|---:|
| Mini III quad SPI | CS, clock, four data | 12 | 2.175 mm | 1.860 mm | 1.755 mm |
| Roadrunner one-lane DSI | Clock pair, data pair, I²C | 12 | 2.175 mm | 1.860 mm | 1.755 mm |
| Roadrunner two-lane DSI | Clock pair, two data pairs, I²C | 14 | 2.475 mm | 2.100 mm | 1.975 mm |

The 14-track case leaves **25 µm total** at 55/55. One extra narrow track with spacing costs 110 µm. The 12-track case leaves 140 µm at 60/60. Pair spacing may need to increase. [PCBWay's flex capabilities](https://www.pcbway.com/fpc-rigid-flex-pcb/flex-pcb.html) list 2 mil (50.8 µm) outer trace/space. That process limit does not guarantee the impedance, supply current or return path here. Obtain the actual stack-up, tolerance, copper weight and bend rating. Simulate pair impedance, skew, return discontinuities, clock-to-video coupling and coverlay before routing. Keep bends free of vias and stiffeners. Use a bonded tail only after pad fan-out is checked.

### Data and power sanity checks

* 500 × 380 × 10 bits × 60 images/s = **114 Mb/s** if Mini III accepts packed 10-bit frames. Ideal quad SDR needs 28.5 MHz before overhead. With 16-bit packing it needs 45.6 MHz. The advertised internal refresh does not establish host update rate.
* 800 × 600 × 24 bits × 60 images/s = **691.2 Mb/s** for assumed RGB888. Two lanes would carry at least 345.6 Mb/s each before blanking and packets. These are workload assumptions. Verify actual timing and modes on both ends.
* The 200 × 200 × 30 × 10-bit camera example represents 12 Mb/s of active digitised payload after conversion. It does not specify the analogue cable bandwidth.
* For an illustrative 100 mm, 150 µm wide, 18 µm copper supply at 0.0172 Ω·mm²/m, R ≈ 0.637 Ω one way. At 100 mA that loses 64 mV before ground, joints and any rear extension. Verify peak loads and voltage at the tip with both channels active. Extra regulators or independent supplies invalidate the present allowance.

### CAD change and bench sequence

The former 0.10 mm flex crossed the arm entry at Z = −0.50 mm relative to the arm centre, sharing 0.05 mm of the relay height at that face. The revised vertical reservation is 0.14 mm centred at −0.70 mm. The centreline through the arm measures 84.17 mm. The tip ramp and floor bring the path to about 100 mm before rear routing. CAD finds minimum separations of 0.130 mm to the relay and 0.229 mm to the arm wall. The floor has only 0.06 mm beneath the reservation. The sloping ramp and arm use projected sections, not a constant-thickness developed flex. The bend profile, strain relief, electrical joints and rear continuation have yet to be designed.

1. Get projector and camera pin tables, power sequencing, kit schematics and host pin mux. Reconcile eMMC, Wi-Fi, scene camera, control buses and display simultaneously. Do not power an inferred pinout.
2. Verify both JBD reference systems independently. On the SG2002 fixture send colour bars or grey ramps to a known compatible display, then test the selected JBD interface through a validated adapter. Record startup, frame drops, lane rate and measured rails.
3. Capture a static target using a supported camera decoder. Record baseline noise and frame stability. Repeat over a 100 mm coupon with the projector toggling worst-case patterns. Compare noise, dropped frames, supply ripple and thermal rise against the short connection.
4. Add the actual rear route and repeat under representative bending. Release the cable only after the fab confirms the stack and the combined system passes. Keep powered optical tests on a fixture.

[Mini III with arm](engineering/prototype-1/cad/C2-mini-arm.step) · [Roadrunner with arm](engineering/prototype-1/cad/C2-road-arm.step) · [Nine width cases](engineering/prototype-1/cad/flex-screen.csv) · [Diagram generator](engineering/prototype-1/cad/flex_screen.py) · [Mechanical generator](engineering/prototype-1/cad/tip_variants.py)

## Two internal tip layouts

**Advance Mini III to a supplier drawing check. Keep Roadrunner II as a colour comparison.** Both STEP assemblies preserve the C2 shell's 18 × 8 × 7 mm outer bounds, 1.3 mm corner fillets and existing external 12 × 0.5 × 4 mm leaf. They change the inside, add apertures and introduce a lid seam. They are alternative tip studies, separate from the baseline full wearable.

![Dimensioned top and side packaging studies for Mini III and Roadrunner II](engineering/prototype-1/cad/tip-layouts.png)

**Read the teal boxes as limits.** JBD gives [Mini III](https://www.jb-display.com/product_des/19.html) as 0.10 cc and [Roadrunner II](https://www.jb-display.com/product_des/14.html) as 0.18 cc. One cc is 1,000 mm³. No verified projector outline, mounting datum or output port drawing was available in these sources. A short, wide part of equal volume could fail both bays. The boxes are targets for a supplier drawing overlay.

| Measurement | Mini III concept | Roadrunner II concept |
|---|---:|---:|
| Published projector volume | 100 mm³ | 180 mm³ |
| Proposed bay, X × Y × Z | 7.40 × 4.50 × 3.20 mm | 11.40 × 4.50 × 3.55 mm |
| Rectangular bay volume | 106.56 mm³ | 182.115 mm³ |
| Difference from published volume | 6.56 mm³ | 2.115 mm³ |
| Projector bay to main flex | 0.45 mm | 0.10 mm |
| Projector bay to camera branch | 4.25 mm | 0.25 mm |
| Bay to coupling reservation | 0.15 mm | 0.15 mm |
| Bay to camera body | 3.945 mm | 0.40 mm |

The volume difference is arithmetic headroom only. The Roadrunner bay is only 1.2% larger than the published volume. Its lower gap must still accommodate manufacturing variation. No adhesive, connector or assembly tolerance is implicit in the gap.

### Follow the assembly from nose to arm

1. **Replace the tip relay placeholder.** The earlier 10 × 3 × 3 mm block was too small for either projector. Both variants use the existing 14 × 5 × 4 mm cavity with local wall recesses. The local origin is the nose at the outer side and mid-height, CAD (−131, 14, −8) mm. X increases toward the arm. The bay begins 3.35 mm from the nose. Its top meets a 0.15 mm thermal interface reservation beneath the lid. Heat dissipation remains untested.
2. **Keep the light exit.** A 1 × 3.5 × 1.4 mm coupling reservation passes through an eye-side slot to the existing leaf. The block marks space only. An actual projector may emit from another face. Require output axis, pupil location, coupling efficiency and alignment tolerances before designing a prism or grating. The previous [forward sightline limitation](#three-combiners-and-two-bends) still applies.
3. **Separate the camera from the guide.** The guide ends at local X = 14 mm. The camera axis sits at X = 15 mm, facing +Y through a 1.2 × 1.1 mm opening. The [OVM6948](https://www.ovt.com/products/ovm6948/) supplies a 0.65 × 0.65 × 1.158 mm size reference. It is a 200 × 200, up-to-30-fps analogue medical camera. Gaze accuracy, pupil contrast, off-axis clipping, interface electronics and illumination remain unresolved. The 0.9 × 0.1 × 1.1 mm land is provisional.
4. **Route the wiring.** The orange main flex reservation is 2 mm wide with a revised 0.14 mm vertical allowance along the floor. It rises over the last 2.8 mm through a 2.4 × 2.05 mm rear opening. A separate branch reaches the camera land. The initial branch intruded 0.017 mm³ into the wall. Repositioning the branch and ramp removed that interference. See the [arm study](#connecting-the-tip-over-2-mm) for the updated route and electrical limits.
5. **Check assembly access.** The provisional lid splits at local Z = +2 mm. Trial the camera insertion first, then flex, coupler, projector and thermal interface. Verify insertion paths, sealing, retention and servicing on a physical mock-up before adding fasteners. A static clearance check cannot verify that assembly sequence.

### CAD verification and handoff

Both assemblies contain ten solids each. The generator checks all 45 pairs per variant for overlap above 0.000001 mm³ and reopens each exported STEP to check solid count and validity. All 90 checks passed for these envelopes. Zero distance can mean intended face contact. The earlier 64.26 g estimate and ₹8,495 optical ceiling have not been validated for these variants.

* [Mini III STEP](engineering/prototype-1/cad/C2-mini.step) · [Roadrunner II STEP](engineering/prototype-1/cad/C2-road.step) · [All 90 clearances](engineering/prototype-1/cad/tip-checks.csv)
* [Rebuild both variants](engineering/prototype-1/cad/tip_variants.py) with Python 3.12, CadQuery 2.6.1 and Matplotlib. Open each assembly separately in the original C2 frame. Suppress the old Tip, Relay_space, Eye_camera and Exit before overlay. Review the arm relay and new flex together at the joint.
* **Release gate:** replace the teal box with the supplier STEP including optical port, cable tail and connector keep-outs. Check the camera cone against the measured pupil, add a routable flex stack, confirm the optical path and rerun collision and tolerance checks. [Quote worksheet](engineering/prototype-1/cad/optics-rfq.csv).

## Waveguide supplier comparison

**Decision: no confirmed drop-in optical module under ₹8,495.** Keep C2 unchanged and defer a purchase. First ask JBD for a Mini III reference module drawing and Lumus for a 2D expansion reference. The first tests miniature packaging, the second tests expansion. Neither is approved for the wearable. No supplier has been contacted. Prices are listings, not quotations or confirmed Indian stock.

[![C2 versus published guide thickness and single-eye catalogue prices](engineering/prototype-1/cad/supplier-screen.png)](engineering/prototype-1/cad/supplier-screen.png)

**What counts as a match?** A projector creates an image. The waveguide carries it and the output coupler directs light to the eye. A large quoted eyebox alone does not establish two-axis pupil expansion. Require the matched projector, driver, guide, couplers, relay and mounts within the price ceiling, with verified C2 packaging and a usable optical path.

| Supplier and product | Published mechanical data | Reported eyebox and relief | Price and interpretation |
|---|---|---|---|
| [Lumus Maximus](https://lumus.com/products) | 1.7 mm guide, 3.6 cc projector, 20 g optical engine | 12 × 12 mm at 18 mm | Quote required. Explicit 2D pupil expansion with projector. Guide 3.4× the C2 thickness |
| [Lumus Z-Lens](https://lumus.com/products) | 1.3 mm guide, 1.7 cc projector, 12 g optical engine | 11 × 11 mm at 18 mm | Quote required. Integrated 2D waveguide and projector. Guide 2.6× too thick relative to allowance |
| [DigiLens Crystal30 G4 InsightKit, v2.35](https://www.digilens.com/wp-content/uploads/2025/07/DL-Crystal30-G4-v2.35.pdf) | Guide drawing 61 × 38 mm, 1.2 mm thick, 6 g guide alone | 12 × 10 mm at 17 mm | Quote required via sales@digilens.com. Avegant LCoS kit. Monocular kit is right-eye. Confirm expansion axes. Guide alone is 2.4× the thickness allowance |
| [JBD monochrome development kit](https://www.jb-display.com/product_des/13.html) | Mini III 0.10 cc or Mini II 0.15 cc projector, third-party diffractive guide, control board and USB adapter | Kit lists 15 × 10 mm. Relief unspecified | Quote required. Most compact published projector volume here. Confirm actual guide partner, axes and full dimensions |
| [DisplayModule DMGTX0023WGNA](https://www.displaymodule.com/products/dmgtx0023wgna-0-23-micro-oled-optical-waveguide-module-ar-smart-glasse?variant=50078870962369) | Max engine 23.5 × 14.8 × 9.5 mm, 1.5 mm guide, ~12 g overall | 10.8 × 5.4 mm at 15 mm | Left glasses option $499 ≈ ₹46,327, adapter separate. Array splitter reported. Its 13.26° vertical field also misses the 16.76° trail span |
| [DisplayModule DMGTX0068WUNA](https://www.displaymodule.com/products/dmgtx0068wuna-0-68-micro-oled-optical-waveguide-module-ar-smart-glasses) | Engine 47 × 22 × 19 mm, 1.5 mm guide, ~25 g overall | 9 × 10 mm at 22 mm | Left module $899 ≈ ₹83,463. Confirm driver and expansion architecture. Too large and costly for C2 |

**Keep revisions separate.** The [JBD standalone module page](https://www.jb-display.com/product_des/7.html) describes Mini II in the body and gives 12.5 × 8 mm, while the kit lists 15 × 10 mm. Do not mix the two. The [Mini III projector](https://www.jb-display.com/product_des/19.html) is 500 × 380 green, 25.5° FOV, 0.3 g and advertised at 30 mW. Those figures are not complete kit specifications. Request the exact full-field eyebox definition, reference pupil, eye relief and orientation.

**Avoid a misleading low price.** [Shanghai Top Display's marketplace listing](https://www.alibaba.com/product-detail/0-3-Inch-10000-Nits-RGB_1601805129123.html) displayed ₹7,679.30–16,030.54 for display and driver variants. It describes compatibility with an array guide. Neither the matched guide nor a measured expanded pupil is confirmed at the low price. Do not order it as a complete engine.

### Three checks before buying

1. **Physical space.** C2 has an 18 × 8 × 7 mm outer tip, a 14 × 5 × 4 mm internal cutout and a 10 × 3 × 3 mm relay reservation. The latter is 90 mm³ and already allocated. Mini III alone is 100 mm³. It cannot replace that reservation directly. The 280 mm³ gross cavity could still be studied for internal repacking. Volume alone does not establish clearance, connector access, cooling or room for the eye camera. Reject any proposed guide that needs more than the 12 × 4 × 0.5 mm leaf without a separate design decision.
2. **Output geometry.** Ask for the optical axis and the exit-pupil map in the same coordinate system as the housing. A catalogue eyebox is measured behind the vendor's guide. It cannot be assumed to survive trimming or side mounting. Verify [the peripheral cue](#eyebox-and-pupil-expansion) with the full image at all four ±0.5 mm corners. The [forward path](#three-combiners-and-two-bends) is still unresolved.
3. **Price.** The chart uses ₹92.84 per USD, a [FRED DEXINUS reference for 24 December 2026](https://fred.stlouisfed.org/series/DEXINUS/), excluding conversion fees, freight, duty and taxes. The approximate ₹8,495 ceiling equals $91.50 at that rate. The two listed retail options are 5.45× and 9.83× the planning ceiling. Do not extrapolate a 10,000-unit price from either. At the planned ₹4,200 engine and driver allocation, only ₹4,294 remains for the rest. Recheck [yield and assembly](#commercial-cost-in-inr) against written quotes.

### Supplier enquiry ready for review

> We are evaluating a single-eye peripheral indicator for a wearable. Could you provide a dimensioned STEP model and optical drawing for the smallest matched projector, expanding guide and driver you offer? Please identify the expansion axes, exit location, usable pupil map versus field angle, eye relief, distortion, transmission, power at stated brightness, safety documentation and supported eye side. Can your standard module operate with a 12 × 4 × 0.5 mm side output region? If custom work is necessary, please quote it separately. Please separate evaluation-kit, 1,000-unit and 10,000-unit prices, tooling, alignment, yield, MOQ, lead time and shipping to India.

Use the [quote worksheet](engineering/prototype-1/cad/optics-rfq.csv) for responses. Request a loan unit before buying a bench reference. Do not disclose the full CAD or internal cost target in the initial request.

[Source and price table](engineering/prototype-1/cad/supplier-screen.csv) · [Rebuild the comparison](engineering/prototype-1/cad/suppliers.py)

## Eyebox and pupil expansion

**Keep C2 unchanged. First test a single, re-centred 0.25° peripheral cue against an unmodified reference.** If an actual image drops out inside the geometrically usable region, compare passive replication along the diagonal shown below. No candidate has yet demonstrated the complete 2° icon over ±0.5 mm of movement in both axes within ₹8,495. No change to the shell, electronics or milestone count.

The **eyebox** is the volume in which the eye can see the intended image at acceptable quality. We model a slice at one distance. **Field of view** describes how much of the scene can carry an image. Increasing the first cannot move the output leaf into the missing forward sightlines. See the [route study](#three-combiners-and-two-bends).

![Three schematic views of exit-pupil replication, two-axis expansion and tracked steering](engineering/prototype-1/cad/eyebox-methods.png)

| Method | What changes inside the optics | Where it helps | Main risks and decision |
|---|---|---|---|
| 1D exit-pupil replication | A grating or splitter produces several copies of the same view along one axis | Can fill gaps along the long diagonal if the existing guide only lights one small region | Copies share optical power. Too far apart gives dropouts. Multiple simultaneous views can cause ghosts. Compare two or three positions on a bench first |
| 2D pupil expansion | Distribute light along two axes, often by repeating the first technique in a second direction | More freedom when the head shifts vertically and horizontally | Efficiency, uniformity, colour, thickness and coupling area become critical. Ask for measured performance through the 11.4 × 3.4 mm clear face before ordering |
| Active pupil steering | A tracker estimates where the pupil is and a controllable optical element redirects the exit pupil | Can concentrate light at one tracked location instead of illuminating unused copies | Requires a real actuator or switchable optic. Check latency, tracking error, heat, power, loss of lock and independent optical safety controls. Defer until static testing passes |

The [near-eye display review](https://www.nature.com/articles/s41377-021-00658-8) explains pupil duplication, steering and their trade-offs. A [dual-layer 2D expansion demonstration](https://onlinelibrary.wiley.com/doi/10.1002/lpor.202502085) reports a 14 × 16 mm eyebox at 15 mm relief in a different optical system. That figure cannot be transferred to C2. [Lee et al.](https://www.kevinwrio.com/files/papers/Lee%2C%20Nam%2C%20Rio%2C%20Landig%2C%20Cheng%2C%20Lu%2C%20%26%20Silverstein%20%282024%29%20Perceptual%20evaluation%20of%20steered%20retinal%20projection.pdf) discuss latency and perceived movement in a steered retinal display.

### How much movement can C2 accommodate?

[![Geometric pupil clearance for point and icon, with a one millimetre square target](engineering/prototype-1/cad/eyebox.png)](engineering/prototype-1/cad/eyebox.png)

Green is where every sampled field direction clears the leaf for the entire 1 mm test disk. The diagonal occurs because lateral motion changes the vertical intercept on the oblique face. Navy outlines the largest centred square. The orange target allows ±0.5 mm in both directions at once, including the corners.

| Angular test pattern | Original half-travel | Re-centred half-travel | Meets ±0.50 mm geometrically after centring? |
|---|---:|---:|---|
| Point | ±0.503 mm | ±0.576 mm | Yes |
| 0.25° square | ±0.461 mm | ±0.525 mm | Yes, about 0.025 mm spare |
| 0.35° square | ±0.444 mm | ±0.504 mm | Barely |
| 0.40° square | ±0.436 mm | ±0.494 mm | No |
| 1° square | ±0.334 mm | ±0.370 mm | No |
| 2° square | ±0.165 mm | ±0.163 mm | No |

Re-centring here removes a 0.133 mm vertical point-ray error on the fixture. It improves the point but slightly worsens the 2° square because its extreme angles strike asymmetrically. These are **upper bounds for this full-disk criterion**, not usable image measurements. A tiny point may clear yet remain unreadable. None of the plots simulates actual grating efficiency, focus or a human pupil.

<details><summary>Reproduce the geometry and test the active-steering assumption</summary>

Use the [registered frame and original assumed eye](#position-the-c2-tip-for-one-eye), 23.58° peripheral yaw a, downward pitch atan(0.36), 8 mm lateral separation and 0.30 mm edge allowance. For field yaw A and pitch B, define h = sin(a) + cos(a) cot(A) and k = cos(a) tan(B) / sin(A). Side travel u and upward travel v move the intercept by −hu along X and v − ku along Z. For sample radius r and simultaneous half-travel d, reserve |h|(r + d) horizontally and r√(1 + k²) + d(1 + |k|) vertically. Subtract the corresponding centre-ray errors from 5.7 and 1.7 mm first. Check 41 yaw samples and both vertical endpoints. A negative CSV margin means even the centred sample fails that test.

**Steering sensitivity.** For the re-centred 2° icon, reducing the assumed radius from 0.50 to 0.25 mm changes the limit from ±0.163 to ±0.340 mm. At 0.05 mm it is ±0.481 mm. An ideal zero-area ray reaches ±0.517 mm. These are mathematical sensitivity checks, not a specification for light entering an eye. A tracker could use a different ray within the pupil. Testing that requires a real pupil-overlap, tracking and optical exposure model. Do not interpret the geometric limit as a prediction of active performance.

Run [build.py](engineering/prototype-1/cad/build.py) then [eyebox.py](engineering/prototype-1/cad/eyebox.py) in the CAD directory. [Field sweep](engineering/prototype-1/cad/eyebox.csv) · [Sample-radius sweep](engineering/prototype-1/cad/eyebox-sensitivity.csv)

</details>

### Budget and go/no-go test

At the [planning yield](#commercial-cost-in-inr) the ceiling is ₹8,494.42 per attempt. Reserve ₹4,200 for the engine and driver. A replacement guide, relay and expansion package must therefore total **₹4,294.42 or less**. If the ₹3,500 guide stays, an additional splitter, steering element, driver, mounts and any incremental sensing together have **₹794.42** left. Do not add both allowances. No supplier has confirmed these costs. Requote calibration time separately. At 85% yield even the current ₹7,700 stack is above budget.

Passive parts need no switching power but lost light may increase engine demand. Three equally powered copies receive at most one third each before losses. For active steering the aged [mixed-day model](engineering/prototype-1/wake/cases.csv) leaves 59.08 mWh. Spending all of that permits only 3.69 mW extra over 16 hours or 29.54 mW for two hours. These ceilings leave no reserve. Count only incremental tracker load. A hypothetical 20 mW continuous addition consumes 320 mWh.

1. On the artificial-eye fixture, reproduce the original pose, then re-centre the point. Confirm a full reference image with no stop. Use a passive target and camera for clipping. Actual pupil expansion requires an evaluated display module on a controlled lab bench.
2. Copy the [221-position worksheet](engineering/prototype-1/cad/eyebox-bench.csv) per setup. Step the sampling pupil in 0.25 mm increments. The two prediction columns apply only to the original pose. Record pose, cue, brightness, missing edges, duplicate images and photos separately. Inspect the central 25 positions first. Use finer metrology around failures. A coarse grid cannot resolve a 0.025 mm margin.
3. If the full pattern fails at geometrically clear positions, distinguish focus, alignment and illumination before adding copies. Compare identical images at equal input power. If it fails at the opaque edge, more replicas cannot remove that obstruction. A pass requires a contiguous readable region including all target corners, with the measured uncertainty reported.
4. For an active sample, measure end-to-end lag and reacquisition on a moving camera pupil. Record dropouts. Verify output disables on tracking loss and faults. Keep powered optics off people pending qualified safety review.

## Position the C2 tip for one eye

**Keep the C2 exterior fixed for the next trial.** Register the eye first, adjust where the whole device sits and only then consider an internal liner. Test a single peripheral point. The five-dot forward trail remains outside the current optical path.

![Study measurements and the difference between an anatomical landmark and the CAD origin](engineering/prototype-1/cad/fit-anatomy.png)

### What to measure

The [Indian spectacle-frame study, Tables 1–2](https://pmc.ncbi.nlm.nih.gov/articles/PMC10230005/) reports 455 adults aged 20–40. About 72% came from South India. Values below are mean ± standard deviation in mm. They describe variation in that sample. They do not specify size limits, children, older adults or population coverage.

| Dimension | Reference in mm | Use in ARIS |
|---|---:|---|
| Between the two roots of the helix, where the outer ear attaches | 150.3 ± 10.0 | Choose headform widths and test band contact. Maximum skull breadth is a different measure |
| Outer eye corner to ear root, two sides reported | 70.4 ± 5.3 and 70.9 ± 5.1 | Check arm reach. The outer corner is not the pupil |
| Between pupils, IPD | 61.6 ± 3.8 | Cross-check the front view. Halving IPD assumes symmetry |
| Monocular pupil distance from facial midline | Right 30.7 ± 2.1, left 30.8 ± 1.9 | Measure the eye on the device side independently |

Use 140, 150 and 160 mm ear-root spans and 65, 70 and 75 mm corner-to-root distances as rounded fixture trials. Keep those measurements independent. Include long/narrow and short/wide shapes as suggested by the [NIOSH headform families](https://archive.cdc.gov/www_cdc_gov/niosh/npptl/topics/respirators/headforms/default.html). Their respirator headforms are shape references only. Verify ear landmarks and add a pupil target before use.

**Why the old eye position needs measuring.** The CAD outer exit face centre is (−123, 22.5, −8) mm. The previous assumed pupil is (−104.67, 30.5, −0.67). Subtracting gives 18.33 mm forward, 8 mm toward −Y and 7.33 mm down. The 20 mm value is horizontal distance to that face centre, not minimum eye clearance. The CAD origin is not a measured ear root. The published temple length cannot be subtracted from 123 mm to calculate a required arm length.

### How much can positioning help?

![Clearance after translating the complete fixture, for 27 artificial pupil positions](engineering/prototype-1/cad/fit-grid.png)

We moved the assumed pupil by −5, 0 or +5 mm along X and −3, 0 or +3 mm along each of Y and Z. These are **synthetic sensitivity cases**, independent of the anatomical table. The whole C2 fixture was translated from −2 to +2 mm in 0.25 mm steps along each axis. That gives 4,913 positions per case, without rotation, deformation or a change to the arm.

| Test for one cue | Cases with geometric clearance | Meaning |
|---|---:|---|
| Fixed seat and direction | 1 / 27 | The original pose has only 0.006 mm predicted edge margin |
| Translate the fixture, same direction | 15 / 27 | Best nominal margin 0.131 mm. The chart shows this test |
| Translate and aim at leaf centre within ±5° yaw and pitch from nominal | 18 / 27 | Hypothetical capability. Nine cases still lack a passing solution in this search |

These counts are not percentages of people. The third test assumes an engine capable of producing the requested directions. Moving a symbol in software can only select rays the optics deliver. A re-aimed cue must behave like a turn indicator, not a registered ground position. No mechanical clearances, pressure, slippage, eyelash envelope or real eyebox have been verified.

<details><summary>Engineering derivation and sensitivity</summary>

The single cue points 23.58° toward the leaf and 19.80° down (slope 0.36). Use the earlier 1 mm circular sampling pupil plus independent ±0.5 mm horizontal and vertical reseating errors in the vertical plane facing the cue azimuth. This mathematical sample does not represent all biological pupil sizes. The leaf has clear half-width 5.7 and half-height 1.7 after borders.

For yaw a and slope s let k = s cot(a). A lateral displacement u and vertical displacement v move the intercept by −u/sin(a) along X and v − ku along Z. The worst absolute excursion over the square refit range plus the entire sampling disk is 1/sin(a) along X and 0.5 × (1 + |k| + √(1 + k²)) along Z. These are 2.500 and 1.561 mm. Only 0.139 mm of vertical centring error remains. The nominal ray is already 0.133 mm off centre. This explains how the earlier 45 discrete samples could all pass while leaving almost no tolerance.

For the nominal eye, the fixed-direction search selects device translation (0, −1.25, −1.00) mm. This is one bench setting, not pad thickness. The nominal re-aimed solution requires almost the full assumed angular range. Unmodelled pitch matters: a 1° rotation around the CAD origin moves a point 123 mm away by roughly 2.15 mm along its arc. Measure the actual pivot and angles before using any result. The script optimises ray margin only. It cannot tell whether the band will hold that pose.

</details>

### Headform fitting procedure

1. **Define the frame.** Use an inert replica with a soft tip. Place three non-collinear fiducials at known CAD coordinates on a rigid fixture. Register the headform in that frame using a calibrated 3D digitiser, or scaled orthogonal views for a coarse check. X runs rearward, +Y toward the head at the ear and +Z up. Record the pupil target, ear root, outer eye corner, forward axis and physical leaf centre. Use a separate registration for the opposite side.
2. **Measure repeatability.** Take three independent refits per form and liner with the same head pose. Record signed coordinates, rotation, minimum physical gap and measurement uncertainty in the [blank worksheet](engineering/prototype-1/cad/fit-register.csv). Do not infer sub-millimetre performance from a ruler or uncalibrated photographs.
3. **Calculate a candidate.** In the CAD folder, run the [Python model](engineering/prototype-1/cad/fit_map.py) with NumPy and Matplotlib. Example: `python fit_map.py -104.6697 30.5 -0.66667`. Supply absolute pupil coordinates in the unshifted C2 frame, not offsets. Valid only for the registered orientation used here. No arguments regenerates [the grid and CSV](engineering/prototype-1/cad/fit-map.csv). Positive translation moves the whole device along that CAD axis. Negative margin means clipping. NaN means no centre-directed candidate met the angle bounds.
4. **Reproduce on a jig.** Move the unpowered replica with an XYZ stage. Try removable inner ear saddles for height and fore/aft location, then interchangeable rear contact pads for lateral position and stability. Start with 0.5 and 1 mm shim stock on the headform. Change one contact at a time. Measure actual motion at the leaf, including tilt. A 1 mm shim does not necessarily move the leaf by 1 mm.
5. **Decide.** Keep a single seat setting through all refits. Record contact, movement and any obstruction. Reject contact near the eye, unstable positioning or clipping. If projected measurement uncertainty reaches the remaining margin, mark the test inconclusive. Verify the actual ray with a camera pupil on a bench. If a safe stable seat cannot be found, log the unsupported geometry instead of increasing clamp force. A fixture pass alone cannot establish wearable safety or comfort.

## Three combiners and two bends

**Keep the C2 shell. Defer the full trail.** At the assumed eye position, none of the three approaches can put all five points on the ground through the existing side leaf. The first test worth building is one peripheral direction cue. A route that turns toward the leaf still misses it. A vendor price cannot fix that geometric constraint.

[![Top view with missed C2 leaf and three dimensioned front surface controls](engineering/prototype-1/cad/combiner.png)](engineering/prototype-1/cad/combiner.png)

**How to read the drawing.** Imagine looking from the pupil toward a dot on the pavement. The last optical surface must intercept that line somewhere before the light travels through air into the pupil. Changing the lens farther back in the arm cannot move that last point of contact. The left drawing shows the existing tip. The three rectangles on the right are deliberately placed **in front** of the pupil as comparison fixtures. None is installed in C2.

| Approach | How it would work | One bend, mm | Fixed area covering straight and both bends, mm | What to measure next |
|---|---|---:|---:|---|
| Curved transparent combiner | A partially reflecting curved surface steers display light while passing the scene. Curvature can supply focusing power. | 4.60 × 9.28 | 6.58 × 9.31 | Check distortion of a real grid through the substrate, image blur and double reflections |
| Folded path | A mirror redirects the optical path inside the package. A final tilted splitter combines the scene and image. | 6.00 × 10.70 | 9.46 × 10.70 | Measure transmission, stray reflections, mirror alignment and clearance for a mount |
| Freeform holographic optical element (HOE) | A spatially varying diffraction pattern can steer and focus light on a thin carrier. | 4.60 × 9.27 | 6.60 × 9.27 | Obtain angular efficiency versus wavelength, colour shift, ghost images and pupil uniformity |

Dimensions are **sampled surface width × height**, including 0.30 mm per edge. A fixed area must cover the union of the routes, since a real plate cannot slide sideways at every turn. The curved carrier saves only about 0.02 mm of width versus the flat one here. Neither fits a 4 mm vertical opening. These are geometric footprints before dot size, alignment tolerances or mounting. They are not optical prescriptions. The fold model evaluates the last plate only, and the HOE model tests its carrier without assuming diffraction efficiency.

<details><summary>Reproduce the calculation and see where the limits come from</summary>

Use the [earlier pupil pose](#c2-ray-study). Define F forward, L lateral toward +Y, D down, all in mm relative to that pupil. For a level head at 1.6 m, the five ground points have forward distances 8, 5.71, 4.44, 3.64 and 3 m. Pair them with illustrative lateral offsets 0.80, 0.50, 0.25, 0.10 and 0 m, then mirror the offsets. The straight route has zero offsets. These bends are examples, not measured walks.

At forward depth F the ray is at L = lateral pupil offset + F × lateral ground distance / forward ground distance. D = vertical pupil offset + F × 1.6 / forward ground distance. Sample 81 horizontal offsets and both vertical extremes of a conservative ±1 mm square covering pupil radius and refit error. That gives 7,290 intercepts across three surfaces, three routes and five dots. These are samples of geometric extent, not independent experiments.

* The actual leaf lies at L from −8.5 to −8 mm and F from 12.33 to 24.33 mm. Straight or positive bends stay at L ≥ −1. On the mirrored bend even the closest bound is −1 − 0.10 × 24.33 = −3.433 mm. **At least 4.57 mm of lateral separation remains** after rounding. This test precedes any coating choice.
* The comparison cylinder has (F + 20)² + (L − 1)² = 40², using arc length for width. The folded plate uses F + L = 21 with width along the slope. The flat carrier uses F = 20. All three share the same reference point at F = 20, L = 1. Radius, tilt and offset are illustrative. No global optimisation is claimed.
* A 2D pupil expander can help distribute image light across eye positions. It still needs an output surface in the required lines of sight. A measured eye pose, head angle, wider turn or a new final surface requires another trace. Do not extrapolate to every wearer.

Run [build.py](engineering/prototype-1/cad/build.py), [trace_c2.py](engineering/prototype-1/cad/trace_c2.py) and [combiner.py](engineering/prototype-1/cad/combiner.py) in that order. [Nine footprint calculations](engineering/prototype-1/cad/combiner.csv). The new script also checks the original 900 rows against the four previous totals.

</details>

**Research context.** [Xiong et al., near-eye display review](https://www.nature.com/articles/s41377-021-00658-8) covers combiner architectures and optical trade-offs. [Curved freeform HOE study](https://www.mdpi.com/2304-6732/11/12/1194) describes field-dependent phase optimisation. Neither paper validates C2. The dimensions above come from our own model.

### What ₹8,495 can buy

Use **₹8,494.42** as the calculated per-attempt optics ceiling rounded to paise at 90% final yield. The earlier ₹8,495 was approximate. At a ₹4,200 engine and driver allowance, ₹4,294.42 remains for relay, substrate, coating or grating, input coupling and mounts. A ₹3,500 allocation for these leaves only ₹794.42. Optical alignment labour is already in assembly. Avoid counting it twice.

| Final yield | Maximum optical stack | After ₹4,200 engine | Does the assumed ₹7,700 stack fit? |
|---|---:|---:|---|
| 80% | ₹6,339 | ₹2,139 | No |
| 85% | ₹7,417 | ₹3,217 | No |
| 90% | ₹8,494 | ₹4,294 | Yes, on paper |
| 95% | ₹9,572 | ₹5,372 | Yes, on paper |

Formula from the [commercial model](#commercial-cost-in-inr): (39,999 × 0.65 − 4,450) × yield − 10,900. The assumed stack needs at least 86.32% yield. None of the custom options has a verified quote. For scale, [Edmund India’s 50 mm square visible splitter](https://www.edmundoptics.in/p/50-x-50mm-50-50rt-vis-plate-beamsplitter/37200/) listed ₹20,683 each at 6–25 pieces including tax. It is a lab reference of a different size, quantity and tax basis. Do not use that price for production.

**Procurement decision.** Borrow a plate for the bench. Request matched engine and carrier samples only after verifying the pupil pose. Ask each supplier for sample, 1,000 and 10,000 piece pricing, tooling, usable clear aperture, angular throughput, rejected-part policy and calibration time. Recalculate if tooling or alignment labour increases. Keep the pad, cloud service and taxes separate.

## Design review

Read this as a guide to the project history. Earlier chapters retain alternatives and failed assumptions.

| What we set out to do | Work recorded | What would prove it |
|---|---|---|
| [Protect attention](#why-choose-aris) | One-ear wearable, quiet default, short assistance and an optional fairy guide | Observe whether people finish a real task and return to conversation without extra prompts |
| [Make it wearable](#design-gallery) | C1/C2 iterations, rear band, open loop, slim arm, 45 CAD parts and 990 pair checks | A weighted headform mock-up, measured position repeatability and actual attachment details |
| [Balance weight and heat](#fit-and-heat) | Estimated 64.26 g including allowance. Only 0.74 g remains. A 1.08 mm processor-to-spreader gap interrupts the heat path | Weigh parts, verify centre of gravity, bridge the gap and measure surface temperatures on a fixture |
| [Deliver the image](#optical-geometry) | Compared laser scanning, MicroLED, OLED and LCoS. Studied a 4.65 mm relay, prism clipping, 0.5 mm guide and side exit | Demonstrate one visible cue through a matched guide on a camera pupil, then measure contrast and alignment |
| [Understand the scene](#environmental-sensing) | RGB, depth, motion, ambient light and [gaze](#gaze-and-retinal-projection) studies | Measure drift and latency against floor markers. Hide cues when tracking fails |
| [Run independently](#standalone-aris-without-a-phone) | SG2002, 256 MB RAM, 8 GB storage, Wi-Fi and an always-on controller proposed. 21 × 14 mm board study | Boot hardware, measure memory and wake time, then route the board. Local general-purpose AI remains unproven |
| [Power a day](#standalone-power-heat-and-storage) | Two proposed 400 mAh cells. Model assumes two active hours and 14 quiet hours. Aged case leaves 59 mWh. Cove and SOL are charging concepts | Obtain protected-cell dimensions and run a 16-hour discharge and temperature log without solar credit |
| [Design Glass OS](#aris-os-glass-navigation) | Minimal launcher, chat, weather, voice, gesture, daylight contrast, dots and optional companion | Test legibility, interruption rate, privacy controls and dismissal with a working interface |
| [Explain the product](#look-up-campaign) | Look Up campaign, launch narrative and wearer-view demonstrations | Clearly label simulated views. Validate a consent-based stage feed before showing live private content |
| [Make it commercial](#commercial-cost-in-inr) | 10,000-unit scenarios and assembly budget | Supplier bids, pilot yield, repeatable calibration, compliance and service costs |

**Next experiment.** On an unpowered headform, measure the pupil marker relative to the leaf at three refits with a scale in top and side photographs. Register the forward axis and pitch. Replace the assumed pupil coordinates, then compare a central forward cue and the single side cue at slope 0.36. Record any missed ray before requesting optics. Keep powered hardware on a laboratory fixture pending safety review.

## Progress toward a working ARIS

**On the workbench** · [Build P1-A and P1-B](#two-experiments-one-question) · [Print the illustrated kit and target](engineering/prototype-1/cad/studio.pdf) · [Print the full-size C2 outlines](engineering/prototype-1/cad/fit-sheet.pdf)

**3 of 10 milestones documented**  🟩🟩🟩⬜⬜⬜⬜⬜⬜⬜<br/>
The first three cover design research. All seven physical demonstrations remain open. This counts evidence toward a first wearable demo. The hardest experiments may take most of the time.

| Step | What counts as evidence | Status |
|---|---|---|
| 01 Experience | [Form and usage scenarios](#design-gallery) | Documented |
| 02 Architecture | Standalone component choices and [mixed-day energy model](engineering/prototype-1/wake/cases.csv) | Modelled |
| 03 Packaging | [45 shapes and 990 pair checks](#cad-studio), estimated balance | Modelled |
| 04 Fit | Weigh a 60–65 g inert replica, record headform clearance and tip movement across three refits | Next |
| 05 Optics | Capture a readable cue with an artificial eye through the proposed 4 × 12 mm output. Map the range of eye positions where it stays visible and compare with step 04 | Open |
| 06 Computing | Run a sensor-triggered Glass OS cue on a standalone board. Log response time and memory use | Open |
| 07 Electronics | Assemble and boot the routed board in the band with real connectors and mounts | Open |
| 08 Energy and heat | Repeat the 16-hour workload on a fixture. Log battery energy and surface temperatures against reviewed limits | Open |
| 09 Integration | Film the fixture keeping a cue aligned during motion and clearing it when tracking fails | Open |
| 10 Wearable demo | After independent optical, electrical and thermal safety review, demonstrate the bicycle task and record comfort and errors | Open |

**Where the numbers are fragile.** The [weight study](engineering/prototype-1/cad/balance.csv) leaves 0.737 g at 64.263 g. Changing shell density from 1.05 to 1.20 g/cm³ raises the estimate to 66.358 g. The aged battery scenario leaves 59.08 mWh over 16 hours. Just 4 mW of extra continuous load consumes 64 mWh. Both margins depend on assumptions.

### Two experiments, one question

**Will the cue stay visible when the band shifts?** Build the foam model and the cardboard eye independently. Then replay the measured movement of the foam tip on the optical bench. Both tests are planned. No hardware measurements have been recorded.

**A discrepancy to resolve first.** In [C2](engineering/prototype-1/cad/build.py), the Exit solid spans 12 × 0.5 × 4 mm in X, Y, Z. Z is vertical. Our downward field study assumes **12 mm vertical**. The physical part may also be angled relative to the eye. Test two front-facing masks to isolate height sensitivity. Neither mask reproduces the actual side-mounted holographic optical element (HOE). Keep C2 unchanged until we have a measured reason to revise it.

#### Optical extension • Keep C2 fixed

**Decision for P1-B.** Keep the 12 × 0.5 × 4 mm side leaf. Use a taller mask as a control and a compact cue as the first candidate for a short window. The CAD tip is 18 × 8 × 7 mm. Turning the leaf upright would exceed the tip height by 5 mm. The side leaf lies in X–Z, while a forward-facing mask lies across the line of sight. Equal dimensions do not make these planes optically interchangeable.

![Dimensioned C2 side view and four mask positions with clearance](engineering/prototype-1/cad/exit-study.png)

**Where the 0.67 mm went.** Using page 3 of the [studio kit](engineering/prototype-1/cad/studio.pdf), measure down from the cross. At 20 mm from the pupil the first and last dot centres are 4.00 and 10.67 mm down. The original mask ends at 10.00 mm. Its 0.67 mm deficit covers only the last centre ray.

For a straight line from the pupil to paper 320 mm away, the mask intercept is 15/16 of the pupil coordinate plus 1/16 of the paper coordinate. Allow 0.5 mm pupil radius, ±0.5 mm pupil travel and 4 mm printed dot radius. The half-envelope is (0.5 + 0.5) × 15/16 + 4/16 = **1.1875 mm**. All rays therefore occupy 2.8125 to 11.8542 mm down. With 0.30 mm borders at both ends, the minimum physical height is **9.64 mm**. Moving a 4 mm opening cannot recover the whole trail.

| Front-facing control | Centre below cross | Worst vertical margin | Prediction |
|---|---:|---:|---|
| 4 mm high, best centred | 7.33 mm | −2.82 mm | Both ends clip |
| 12 mm high, original | 4.00 mm | −2.15 mm | Last dot clips |
| 12 mm high, down 1 mm | 5.00 mm | −1.15 mm | Still clips |
| 12 mm high, down 3.33 mm | 7.33 mm | +1.18 mm | Clears this model |

The midpoint (4.00 + 10.67) / 2 balances the two margins. For the tall mask the acceptable downward shift is about 2.16–4.51 mm. These predictions assume a thin opaque stop, exact alignment and no other obstruction. A 0.5 mm **mask** shift instead of pupil travel costs another 0.03125 mm of margin. Do not apply both shifts unless testing both errors together.

**Keep the shell, change the cue.** The [compact test target](engineering/prototype-1/cad/compact-cue.pdf) packs five 1.6 mm dots at 3.2 mm pitch around 117.33 mm below the cross. Their centres span 0.8 mm at the mask. The short mask leaves 1.70 − 0.40 − 0.9375 − 0.05 = **0.3125 mm** per end. This is a small direction indicator. It sacrifices ground registration and may be too fine to read. If so, try a single larger chevron before committing to five dots.

**Run the comparison.** Print the [four masks](engineering/prototype-1/cad/exit-masks.pdf) at 100% on portrait A4. Check both 50 mm scales. These cutouts include the border and supersede the unbordered pattern on page 3 for this study. Align the side ticks to the cross. Follow the artificial-eye setup below. Photograph each target without a mask first. Run the original target through all four masks, then try the compact target through the short centred mask. Make a fresh [log](engineering/prototype-1/cad/bench-log.csv) for each combination and replace the mask label. Record clipping separately from blur. Seeing a partial dot does not prove full clearance.

**Before selecting a guide**, register the pupil and gaze axis in C2 coordinates on the headform. Trace the five directions backwards from the sampled pupil through the actual side leaf and check for tip obstruction. If rays miss the last optical surface, changing the upstream image alone cannot put the full trail there. Keep the compact symbol as a fallback pending an actual output-ray model. No physical result yet.

[Reproduce the figures](engineering/prototype-1/cad/exit_study.py) · [Calculated clearances](engineering/prototype-1/cad/exit-study.csv)

### Commercial cost in INR

**Decision: obtain a working optical sample before committing to production tooling.** These are editable spending scenarios for 10,000 shipped C2 units in India. They are neither supplier quotations nor confidence bounds. All three assume that a compatible engine, guide and custom cells can be manufactured. That remains open.

| Per device, INR before tax | Lean | Planning | Stress |
|---|---:|---:|---:|
| Display engine, driver, guide and relay | 3,800 | 7,700 | 16,500 |
| Compute, storage, radio, sensing and audio | 3,000 | 4,700 | 7,100 |
| Cells, receiver, power, boards and body | 2,250 | 3,850 | 6,750 |
| **Parts per attempt** | **9,050** | **16,250** | **30,350** |
| PCB assembly | 300 | 550 | 1,000 |
| Mechanical assembly | 250 | 500 | 950 |
| Optical alignment, calibration and test | 600 | 1,300 | 3,000 |
| **Assembly per attempt** | **1,150** | **2,350** | **4,950** |
| Final yield | 95% | 90% | 80% |
| Packaging, freight and warranty per shipment | 750 | 1,450 | 2,500 |
| **Cost per shipped unit** | **11,487** | **22,117** | **46,625** |
| **Illustrative direct selling price before tax** | **22,287** | **38,641** | **76,346** |

In the planning case, spend ₹18,600 per build. If nine of ten pass and rejects have no salvage, divide by 0.90, then add ₹1,450 per shipped unit. This makes about ₹22,117, including ₹2,611 of assembly per good unit. A hypothetical ₹3 crore development, tooling and validation pool adds ₹3,000 each at 10,000 sales. Divide ₹25,117 by 0.65 to leave 35% for remaining expenses and profit. At just 1,000 sales that same pool adds ₹30,000 each, even before lower-volume supplier premiums.

**Commercial threshold.** At a ₹39,999 direct price before tax, the planning assumptions leave about ₹8,495 per attempt for the optical stack: (39,999 × 0.65 − 3,000 − 1,450) × 0.90 − 8,550 − 2,350. Every extra ₹1,000 of parts requires about ₹1,709 more selling price. Request costed samples and 1k/10k quotations for matched optics, alignment time, yield and tooling separately. Then quote the curved cells, HDI flex and complete assembly. Revisit the fixed budget with engineering payroll and certification bids.

**Price checks.** Distributor examples include [BMI270](https://www.digikey.in/en/products/detail/bosch-sensortec/BMI270/9974486) at about ₹271 at 1,000 and [VL53L1CX](https://www.digikey.in/en/products/detail/stmicroelectronics/VL53L1CXV0FY-1/497-17764-1-ND/8276742) at about ₹498 at 50. [Mekatron](https://www.mekatron.in/pcb-assembly-form) lists solder-point pricing. These benchmarks do not establish the C2 BOM or optical alignment cost. No firm quote for the custom stack. Excludes tax, import duty, separate charging pad or SOL pendant, channel discounts, ongoing AI services and acquisition costs. Do not treat the price as a retail MRP or a profit forecast.

[Cost breakdown](engineering/prototype-1/cad/commercial.csv) · [Change assumptions and regenerate](engineering/prototype-1/cad/commercial.py)

### C2 ray study

![C2 tip, side leaf and reverse rays from an assumed pupil with their five intercepts](engineering/prototype-1/cad/c2-trace.png)

**Result: no full forward trail through this side face in the tested geometry.** The drawing uses the CAD mesh with the arm cropped for display. The dashed line is forward. The coloured fan is deliberately aimed toward the tip. A green point means the ray reaches the usable rectangle. It does not establish that a guide emits that ray.

**Artificial eye.** Model the entrance pupil as five samples (centre and four rim points of a 1 mm disk), repeated at nine combinations of ±0.5 mm and zero lateral and vertical displacement. The nominal centre (−104.67, 30.50, −0.67) mm is assumed. It places the leaf centre 20 mm away horizontally with an 8 mm lateral offset and balances the extreme ray heights. Replace with headform measurements. This is an external geometric test without an eye lens, retina, diffraction, brightness or focus model.

**Trace.** Forward is −X, up is +Z. Back-trace each point from the eye along (−cos a, −sin a, −slope) to the outer face Y = 22.5. Keep X from −128.7 to −117.3 and Z from −9.7 to −6.3 mm after borders. The script checks that the entire arm and tip lie behind this plane, so neither blocks the incoming segment. Forward rays are parallel to the face. For the best-centred example turn the ray fan 23.58° toward it. This changes the apparent direction of the cue.

| Clear samples out of 45 per point | Far | 2 | 3 | 4 | Near |
|---|---:|---:|---:|---:|---:|
| Forward, original dots | 0 | 0 | 0 | 0 | 0 |
| Toward leaf, original dots | 0 | 20 | 45 | 28 | 1 |
| Toward leaf, slopes 0.34–0.38 | 43 | 44 | 45 | 45 | 44 |
| Toward leaf, slopes 0.35–0.37 | 44 | 45 | 45 | 45 | 45 |

These are deterministic point samples, not probabilities. At 20 mm the original slopes span 20 × (1.6/3 − 1.6/8) = 6.67 mm vertically. Only 3.4 mm is clear. Even one centred point pupil would require a horizontal path of **10.2 mm or less** for that span. This is a geometric bound, not a recommended eye clearance. The previous front-facing paper test cannot prove side-leaf performance.

**Keep C2 fixed.** First test one peripheral turn cue at slope 0.36, the only original point clear across all sampled positions. Refresh it at each waypoint. Ground-locked dots directly ahead would need a final output surface intersecting those actual sightlines. Before investing in a custom HOE, measure the pupil pose and head pitch, rerun the trace with a real curved route and verify with a camera pupil. Do not promise the complete trail or assume a different upstream projector fixes a missing light path.

[3D trace source](engineering/prototype-1/cad/trace_c2.py) · [900 sample results](engineering/prototype-1/cad/c2-rays.csv) · [C2 geometry generator](engineering/prototype-1/cad/build.py)

#### Materials for one pair of rigs

| Build | Quantity and purpose | INR |
|---|---|---:|
| A | [Ten 2 mm EVA foam sheets](https://justkraft.com/product/eva-foam-sheets--black--a4-83x117-inch--2mm--pack-of-10---craft-8198bk) for laminated shapes and pads | 100 |
| A | One roll of paper tape, foam-compatible glue, 100 g modelling clay and small sealed bags | 120–250 |
| B | [One convex lens, 50 mm focal length, 50 mm diameter](https://erhindia.com/1-Pc-Convex-Lens--Focal-Length-5cm--/catalogue/oTHMD18K/g380NNDL) | 310 |
| B | Black card, tracing paper, grid paper, clips and five A4 prints | 70–180 |
| Both | Reuse cardboard for a 500 × 200 mm base, mounts, hood and band spine | 0 |
| **Total** | **A ₹220–350 + B ₹380–490** | **600–840** |

Foam and lens are listing prices. Other lines are planning allowances. Excludes delivery, lab time and tools. Borrow a mannequin head with an ear, 0.1 g scale, ruler, calipers, 1 mm punch, cutting mat, scissors, craft knife, diffuse desk lamp and phone camera. A ruler alone cannot establish half-millimetre repeatability. If tools are missing, record the uncertainty and treat results as qualitative.

#### P1-A • Reproduce the shape and balance

![Top and side views with the two clay cell locations in orange](engineering/prototype-1/cad/studio-0.png)

Trace the rear curve onto scrap card and bend a 20 mm wide strip around the form. Use the curve as a jig. Laminate foam on the strip, trace the loop from the side view and cut its opening. Tape on a soft, blunt foam arm. Attach a paper tip marker. Check both projections against the templates before gluing. This approximates geometry and weight. Foam stiffness cannot predict production clamping force.

Shape two 38 × 15 × 5 mm dummy packs. Target 8 g each including wrapping. If the clay is too light, secure small flat washers inside the dummy packs or log the mass difference. Place these at the orange bays. Add distributed ballast near the [remaining component locations](engineering/prototype-1/cad/parts.csv), subtracting the mass of the structure already there. Record any overshoot. Compare the balance point on a narrow padded support in two directions with the [model estimate](engineering/prototype-1/cad/balance.csv).

[![Top and side projection worksheet preview](engineering/prototype-1/cad/fit-1.png)](engineering/prototype-1/cad/fit-sheet.pdf)

Print the [two full-size views](engineering/prototype-1/cad/fit-sheet.pdf) at actual size on landscape A4. Check the 50 mm bar with a ruler. The projected envelope is approximately **247 × 169 × 79 mm**. These silhouettes show occupied space. They cannot tell you how tightly the band grips.

1. Compare the [top outline](engineering/prototype-1/cad/fit-0.png) with a headform. Use both views to shape a soft, unpowered mock-up. Add inert weights at component locations.
2. Mark the tip position against a fixed grid on the headform. Remove and replace the mock-up three times. Measure each shift from the original mark, keeping the headform still.
3. Enter each reading in the [trial log](engineering/prototype-1/fit-trials.csv). Keep failed trials. If the tip moves farther than the optics tolerate, revisit retention before shrinking the electronics further.

Update the count only when the relevant row links to a dated result with the revision, setup and observations. Keep powered optics on the bench pending safety review.

#### P1-B • Build a paper-screen artificial eye

![Target, black aperture card, simulated pupil, focusing lens and paper retina](engineering/prototype-1/cad/studio-1.png)

The black hole controls which rays enter. The lens makes an upside-down image on tracing paper, our substitute retina. The orange line illustrates a possible blocked ray. Use only diffusely lit paper indoors. Keep the lens away from sunlight. No lasers, powered projectors or human viewing through the rig.

1. **Print** [page 3](engineering/prototype-1/cad/studio.pdf) at 100% landscape A4. Verify the 50 mm bar. Mount vertically with the cross 190 mm above the base. Light the white paper evenly. The five black dots represent downward angles from 11.31° to 28.07°.
2. **Build the eye.** Punch a 1 mm hole in opaque card and centre it immediately in front of the lens. Put the hole at cross height, 320 mm horizontally from the target. Behind the lens, slide a 60 × 60 mm tracing-paper screen inside a dark cardboard hood. Start near 59 mm behind the lens. The thin-lens estimate is 50 × 320 / (320 − 50) = 59.3 mm. Adjust for actual lens thickness and focus. Photograph the screen from behind under the hood.
3. **Establish a control.** With no mask, require five distinct dots in one exposure. If dim, shade the screen and lengthen camera exposure. A larger pupil can help alignment, but restore 1 mm before scoring. If the control fails, stop and fix focus or alignment. Lock the eye and camera in place.
4. **Add the tip surrogate.** Put the 4 mm wide × 12 mm high opening 20 mm in front of the pupil. Position its top 2 mm above the axis. For a second 12 mm wide × 4 mm high opening centre it 4 mm below the axis, keeping the same centre as the first. Verify the cut edges. Record each orientation separately.
5. **Sweep the mask.** Move the mask left, centre and right by −0.5, 0 and +0.5 mm at each of three vertical offsets. Down and wearer-right are positive. Use [one log per orientation](engineering/prototype-1/cad/bench-log.csv). Score each dot as clear, partial or missing. Lock exposure and repeat the control at the end.
6. **Connect the experiments.** Repeat with the actual signed tip offsets from P1-A. Record rotation and changes in eye distance separately. A provisional pass requires all five distinct dots at every measured refit with valid controls. If one vanishes, repeat that position twice before changing geometry. Keep photos of failures.

<details><summary>Why the lowest dot may disappear even at perfect alignment</summary>

At 20 mm relief a centre ray crosses the mask at 20 × tan(angle) below the axis. The first and last centres fall at 4.00 and 10.67 mm. The tall opening ends at 10 mm, so the last centre misses by 0.67 mm. The short opening ends at 6 mm. A finite dot, pupil and rough cut edges can give partial visibility. Try moving the tall mask down 1 mm as a separate diagnostic run. This prediction concerns a passive opening only. A diffractive guide redirects light and requires its own measurements.

</details>

**Next optical gate.** A paper target tests clipping. It cannot establish virtual focus, daylight contrast, HOE efficiency or optical safety. For those, obtain a supplier evaluation engine with a matched guide and documented output geometry. Have an optics lab image its test pattern through a calibrated camera pupil at several positions and measure brightness, contrast and field before any wearable trial. That equipment is outside this budget.

## Start here • ARIS as a design project

**Can a computer sit around one ear without pulling your attention away from the person in front of you?** Start with what touches the wearer. Then follow one interaction from the ear to the processor and back to the eye. The studies below explore several generations. For this model use **C2, SG2002, 256 MB RAM, 8 GB eMMC and two proposed 400 mAh cells**.

| What you want to understand | Where to start | Try this as a designer |
|---|---|---|
| Shape and fit | [CAD studio](#cad-studio) · [Design gallery](#design-gallery) | Trace the outline and mark every place that could press, slip or snag. |
| Weight and comfort | [Balance exercise](#balance-exercise) · [Fit and heat](#fit-and-heat) | Compare equal weights near the tip and ear. |
| How the wearer sees | [Light path](#optical-geometry) · [Gaze](#gaze-and-retinal-projection) | Sketch the eye, the clear guide and the tiny area where the image is visible. |
| Electronics | [Board and radio](#fitting-emmc-and-direct-wi-fi) · [Sensors](#environmental-sensing) | Find the blue boards in the model. Count their connections across moving parts. |
| Power and heat | [Thermal path](#thermal-path) · [16-hour test](#the-16-hour-energy-test) | Change active minutes in the calculator. Compare the energy cost with standby. |
| Experience | [Glass OS](#aris-os-glass-navigation) · [The companion](#aris-in-aris-os-glass) · [Campaign](#look-up-campaign) | Draw a scene with one useful cue. Draw the moment the cue should disappear. |
| Proof | [Standards](#standards-and-release-evidence) · [Roadmap](#roadmap) | Separate a visual concept, a calculation and something a person has tested. |

### CAD studio

[Download editable STEP assembly](engineering/prototype-1/cad/ARIS-C2.step) · [3D GLB preview file](engineering/prototype-1/cad/ARIS-C2.glb) · [Parametric Python source](engineering/prototype-1/cad/build.py) · [Part ledger](engineering/prototype-1/cad/parts.csv)

**Open the STEP in a mechanical CAD tool.** STEP carries solid geometry and named parts. GLB is a lightweight visual model. For the construction logic, edit the Python source. Hide Bay1, Bay2, Rear_case and Sensor_case. Follow Cell1 and Cell2 around the band, then find B0SoC and B6eMMC on opposite board faces. B0SoC is the computer. B6eMMC holds data when power is off. In the tip, Relay_space reserves volume for optical work.

[![C2 cutaway with cells and the original target-weight centre marked in red](engineering/prototype-1/cad/assembly.png)](engineering/prototype-1/cad/assembly.png)

**Read the colours.** Mint parts store energy. The blue boards distribute signals. The orange processor generates heat. Violet marks the radio and audio envelopes. The red dot marks the initial 60 g allocation. Some covers are hidden so you can see through the product.

[![Two orthographic views of the C2 level band with nominal dimensions](engineering/prototype-1/cad/dimensions.png)](engineering/prototype-1/cad/dimensions.png)

An orthographic view removes perspective so nearby objects do not appear larger. The top view shows how the band wraps. The side view shows the relationship between the arm and ear. The [fixture dimensions](engineering/prototype-1/dimensions.md) are our starting constraints. The level C2 arc, an assumed 85 mm centreline radius, loop spline, 18 mm inward arm offset and 6 mm drop define this interpretation. The 240 mm dimension follows the curve. The complete model spans approximately **247 × 169.4 × 78.5 mm** along its three axes. The earlier 52 × 78 loop is a nominal target. Check the actual opening on a headform.

| Zone | Modeled geometry, mm | What the first mock-up must answer |
|---|---|---|
| Rear | 20 high, 10 deep in rigid sections, 2 liner. Two 44 mm bays, 42 mm controls. Links 12, 15, 53 and a 30 mm free end. | Can the band open without squeezing a cell or losing tip alignment? The end is a simplified thin return. |
| Cells | Two curved 38 × 15 × 5 envelopes. 0.7 mm trial rigid case walls. | Does a supplier meet the curved envelope including growth and lead exits? |
| Rear electronics | 21 × 14 × 0.8 board plus package blocks and Ø10 × 1.68 receiver | Can pads, shields, coil leads and the flex termination be routed? |
| Ear | 24 × 14 × 9 housing around a two-sided 19 × 9 sensor board | Can the camera see past the arm? Where do the antenna and acoustic vents go? |
| Front | 100 projected length including 18 × 8 × 7 tip. Internal tip 14 × 5 × 4. Clear extension 12 × 4 × 0.5. | Can an optical supplier deliver the complete image path and eye clearance? The guide is a physical proxy. |

**What passed.** The generator checked 45 valid part shapes, screening 990 pairs by bounding boxes and exact solid intersections for nearby pairs. [No overlap above 0.00001 mm³](engineering/prototype-1/cad/clashes.csv) was found. A clean overlap test can also describe parts floating in space. It proves neither attachment nor assembly access. This is a packaging model. Mounts, seams, ribs, wiring, seals, antenna, optical engine and driver details, bridge, vents and safety circuitry still require engineering. No powered wear trial is implied.

### Balance exercise

Centre of gravity is where the combined weight balances. Start with a ruler and two clips. Move one clip farther out and feel the turning effect at your fingers. The same thing happens when a small driver is moved toward the suspended tip. In CAD, multiply each part centre by its mass, add the results and divide by total mass. Repeat for each axis. The origin is the ear-loop datum, 26 mm forward of the band start. Positive X goes rearward, Y inward and Z upward.

| Calculation | Total | Centre X, Y, Z in mm | Room to 65 g |
|---|---:|---|---:|
| Original allocation, uniform mass within each part | 60.00 g | 29.9, 35.7, −2.9 | 5.00 g |
| Revised shell at assumed 1.05 g/cm³ plus 3 g assembly allowance | **64.26 g** | **34.3, 33.8, −2.9** | **0.74 g** |
| Revised shell at 1.20 g/cm³ plus the same allowance | 66.36 g | 33.9, 33.4, −3.1 | 1.36 g over |

**What changed after modeling.** The original shell solids occupied 17.76 cm³. Reducing three bay walls from 1 to 0.7 mm and hollowing the rim brought the total to 13.965 cm³ including a revised attachment. The thinner walls need stiffness, fatigue and assembly tests. At 1.05 g/cm³ the shell alone is 14.66 g. Add the other assigned 46.6 g and a separate 3 g for unmodeled interconnects and fixings concentrated at the band start for this sensitivity test. This differs from the earlier 60 g ledger. It avoids assuming those parts are weightless. The spring sections, pad, spreader and internals still use assigned masses. The circuit blocks share group weights equally as placeholders. The 5.5 g optical allowance is lumped in the tip, which exaggerates forward load if the source moves rearward.

The shell density ceiling with these assumptions is **1.103 g/cm³**. Two 9 g packs instead of two 8 g packs take the 64.26 g example to 66.26 g. Weigh samples before choosing materials. [Compare the sensitivity table](engineering/prototype-1/cad/balance.csv). Place inert weights at the modeled centres and measure drift and pressure on both ear and rear pad. The red dot alone cannot predict comfort.

### Thermal path

[![Rear-bay cross section with intended outward heat flow and the separate receiver](engineering/prototype-1/cad/heat.png)](engineering/prototype-1/cad/heat.png)

Heat needs a continuous route. Follow the orange processor toward the thin orange sheet. The chip is flat, the sheet is curved and **the gap is real in this model**. At the chip centre the radial gap is about 1.08 mm. The spreader also stops short of covering the full chip at one edge. Extend coverage away from the receiver and test an electrically insulating thermal interface. Check added mass, force on solder joints and electrical clearance. The intended route continues through the outer wall to air. Some heat still travels through the board toward the liner and cells. The arrows indicate intent only. This is not a temperature simulation.

On a fixture use a dummy heater, then a live processor with optical output disabled. Compare with and without the interface at the same measured power. Log ambient, chip, outer wall, liner, both cell ends and radio temperatures until stable. Compare temperature rise divided by power. Use the [test log](engineering/prototype-1/field/bench.csv) and [safety review](#standards-and-release-evidence) before considering human testing.

**Rebuild the study.** From the [CAD folder](engineering/prototype-1/cad), with the repository intact, use Python 3.12, CadQuery 2.6.1, NumPy and Matplotlib. Run `python build.py`, `python balance.py` then `python views.py`. The model reads the existing field and compact board coordinate tables. The geometry generator exports STEP, GLB, a temporary mesh, the target mass ledger and clash report. The [balance script](engineering/prototype-1/cad/balance.py) and [views script](engineering/prototype-1/cad/views.py) create the sensitivity table and illustrations.

<details>
<summary>Open the full research index and earlier design alternatives</summary>


[60 g design](#a-60-g-aris-for-a-16-hour-day) · [Dual processors](#dual-processors-without-a-larger-board) · [16-hour test](#the-16-hour-energy-test) · [Standards](#standards-and-release-evidence)

[Power, heat and 8 GB storage](#standalone-power-heat-and-storage) · [Wi-Fi placement](#fitting-emmc-and-direct-wi-fi) · [Measurements](#published-power-and-heat-evidence)

[Standalone ARIS](#standalone-aris-without-a-phone) · [16 MB to 1 GB](#integrated-ram-from-16-mb-to-1-gb) · [Board layouts](#two-layouts-for-the-same-shell)

[HDI and Glass OS memory](#hdi-and-glass-os-memory) · [Fabrication options](#four-fabrication-choices) · [Workload budget](#how-much-memory-does-glass-os-need)

[Compact electronics for two curved cells](#compact-electronics-for-two-curved-cells) · [RAM budget](#make-the-memory-fit) · [Power and control](#power-and-control-in-the-remaining-bay)

[Dual batteries and a slimmer band](#a-slimmer-rear-band-with-two-cells) · [Capacity and weight](#energy-mass-and-the-cost-of-keeping-the-silhouette)

[ARIS SOL charge pod](#aris-sol-charge-pod) · [Wireless transfer](#how-power-reaches-aris) · [Solar budget](#sunlight-battery-life-and-operating-cost)

[Ground navigation lab](#keeping-navigation-dots-on-the-ground) · [Depth sensor comparison](#which-depth-sensor-belongs-in-the-junction) · [ARIS at work](#aris-at-work)

[Silicon-carbon battery study](#silicon-carbon-in-the-unchanged-rear-band) · [Cell comparison](#what-suppliers-actually-list) · [Supplier brief](#supplier-brief-and-acceptance-tests)

[Look up campaign](#look-up-campaign) · [Launch film](#look-up-launch-film) · [Projector setup](#projecting-a-private-experience) · [Launch keynote](#aris-launch-keynote) · [Meeting Mira](#meeting-a-friend-in-a-new-city) · [Try the launcher](#one-launcher-for-every-app) · [Meet Aris](#aris-in-aris-os-glass) · [Augma interface study](#reading-the-augma-references) · [Four display technologies](#choosing-the-lower-display) · [Lower window calculations](#what-reaches-the-lower-window)

[Lower virtual screen](#a-virtual-screen-below-the-sightline) · [Pupil expansion and angular channels](#what-each-optical-technique-changes) · [Curved trail test](#can-the-physical-dots-follow-a-bend)

[Can the whole trail fit?](#can-the-whole-trail-fit) · [Optical changes](#optical-changes-inside-the-existing-silhouette) · [Proof plan](#what-would-count-as-proof)

[ARIS OS Glass navigation](#aris-os-glass-navigation) · [Choose a destination](#01--choose-a-destination) · [Indoor route](#02--indoors-follow-the-curve) · [Daylight route](#03--broad-daylight-find-the-entrance)

[Intelligent power management](#intelligent-power-management) · [ARIS OS glass and daylight](#aris-os-glass-and-daylight) · [Performance acceptance test](#performance-acceptance-test)

[Can the main loads run together?](#can-the-main-loads-run-together) · [First power experiment](#first-power-experiment)

[ARIS Cove charging pad](#aris-cove) · [Charging architecture](#charging-architecture) · [Battery options](#cell-technologies) · [16-hour model](#how-much-active-use-fits)

[Environmental sensing](#environmental-sensing) · [RGB cameras](#miniature-colour-cameras) · [Depth and ToF](#depth-and-distance) · [Light and motion](#ambient-light-and-motion) · [Sensor tests](#sensor-acceptance-test)

[Memory and storage](#memory-and-storage) · [Board and capacity checks](#board-and-capacity-checks) · [Gesture and voice controls](#gesture-and-voice-controls) · [Input hardware](#internal-input-hardware)

[Rear-band computing](#rear-band-computing) · [Processor comparison](#processor-comparison) · [Thermal budgets](#electrical-and-thermal-budgets) · [Compute benchmark](#first-compute-benchmark)

[Getting light into the 0.5 mm guide](#getting-light-into-the-05-mm-guide) · [Compare entry routes](#compare-the-entry-routes) · [Display decision](#display-decision-and-next-component)

[Solving the prism clearance](#solving-the-prism-clearance) · [Clearance calculation](#clearance-calculation)

[Why choose ARIS?](#why-choose-aris) · [First choice test](#first-choice-test) · [Choosing a 4.65 mm optic](#choosing-a-465-mm-optic)

[The final optical relay](#the-final-optical-relay) · [Lens comparison](#why-the-smallest-lens-loses-detail)

[Optical transport through the arm](#optical-transport-through-the-arm) · [Phone light and one-eye projection](#phone-light-and-one-eye-projection)

[Gaze and retinal projection](#gaze-and-retinal-projection) · [Dimensioned tip layout](#dimensioned-tip-layout) · [First integrated test](#first-integrated-test)

[How ARIS works](#how-aris-works) · [Design gallery](#design-gallery) · [Inside the wearable](#inside-the-wearable) · [Fit and heat](#fit-and-heat) · [Optical geometry](#optical-geometry) · [Battery and power](#battery-and-power)

[Flowchart library](#flowchart-library) · [Roadmap](#roadmap) · [Manufacturer diagrams](#manufacturer-diagrams) · [Visual inspiration](#visual-inspiration) · [Research desk](#research-desk)

All illustrations appear on this page. Select one to enlarge it. Product renders are concepts, dimensions are trial assumptions, and supplier images show other hardware.

</details>

## Why choose ARIS?

**Our ambition is to help people spend more time looking up.** A useful cue should help someone finish a real task, then disappear. Compare time looking away from the task, mistakes and unwanted prompts against a phone. If a silent, empty view serves the person better, leave it empty.

**Build something we are proud to use.** Start with moments when the wearer needs both hands and the answer belongs beside a real object. Keep the scene clear until help is requested. When the answer is uncertain, say so or stay silent. A user should be able to finish the task and forget the interface.

People use phones for communication, information, navigation, capture, entertainment and transactions. [Ofcom’s Online Nation 2024, p. 46](https://www.ofcom.org.uk/siteassets/resources/documents/research-and-data/online-research/online-nation/2024/online-nation-2024-report.pdf#page=46) reports that WhatsApp reached 87% of UK online adults in May 2024. Reach measures how many people used a service. It does not rank time spent on phones or establish what our intended users want. The priorities below are hypotheses.

| Everyday task | What the phone does well | Where ARIS could help | Measure the difference |
|---|---|---|---|
| Find a part or follow instructions | Search, diagrams and video | **First trial.** Point to the next part with one short cue while both hands stay busy. | Wrong picks, time looking away, completion time |
| Navigate a building | Route overview and alternate routes | Show the next turn at a decision point, then clear it. | Wrong turns and stops to check a map |
| Translate a sign | Full translation and context | On request, flag the relevant exit or platform. Show uncertainty. | Correct choices and missed warnings |
| Messages and calls | Compose, review, share and manage conversations | Allow a chosen contact to trigger a discreet symbol. Leave private text and replies on the phone. | Missed priority messages and unwanted interruptions |
| Capture and reminders | Photos, notes and calendar | Save a requested task marker with confirmation and visible capture status. | Forgotten tasks and accidental captures |
| Payments and accounts | Review totals, recipients and authentication | Keep approval on the phone. Gaze alone never authorizes a transaction. | Incorrect approvals and trust |
| Video, social feeds, writing and games | Large, detailed, interactive content | Keep these on the phone. A 4° arrow display offers little benefit for long sessions. | Ask whether a wearable adds value before building anything |

### First choice test

**Phone** · Read the next step → look back at the tray → match the part → pick it up.

**ARIS concept** · Request the next step → see one marker beside the likely part → confirm the pick → marker clears.

Run a paired study with equivalent trays and instructions. Let each participant use their preferred phone setup, including a stand or voice control. Alternate which condition comes first. Use a camera-fed monitor simulation for ARIS and label it clearly. Include an ambiguous pair and a tracking dropout. Measure incorrect picks first, then completion time, glances away, interruptions and which system people voluntarily choose for a second task. Keep only consented aggregate data.

**Decision rule.** Continue if errors do not increase, attention shifts decrease and participants choose the cue again. If people prefer the phone, ask why before adding features. A monitor test can screen the interaction. It cannot establish wearable comfort, optical alignment or real-world preference.

[↑ Contents](#contents)

## How ARIS works

### One request, one cue

| What happens | What the wearer experiences |
|---|---|
| At rest | The scene stays clear. Capture is off. |
| “Which bin has the spare cable?” | A visible indicator signals capture. Local software reads the labels. |
| The target is clear and in view | A small arrow points to the bin. |
| The target is outside the display area | Optional audio gives a direction. |
| Recognition is uncertain or tracking fails | The arrow clears. ARIS can ask for another look. |
| The wearer disables sensing | Capture stops and transient scene data is discarded. |

The first proposed demonstration uses a known tabletop object. A real implementation must account for the offset between camera and eye, estimate depth, and update the cue as the head turns. A fixed icon would move with the wearer and drift away from the object.

**Privacy by default.** The core task should run on the wearable with radios off. A physical control disables sensing. The external indicator follows capture hardware. Raw frames, audio and gaze history stay out of routine logs. Apps request a cue through a permission service. An independent safety controller can inhibit optical output.

[Interactive cue demo](engineering/prototype-1/cue-demo.html) · [Optical geometry explorer](engineering/prototype-1/explorer.html) — download the HTML to interact locally. GitHub displays the source.

[↑ Contents](#contents)

## Design gallery

### Identity studies

| Angular mark | Curved mark | Early launch artwork |
|---|---|---|
| [![Angular mark](references/aris/01.png)](references/aris/01.png) | [![Curved mark](references/aris/02.png)](references/aris/02.png) | [![Early launch artwork](references/aris/03.png)](references/aris/03.png) |

The three marks explore a shared visual identity. The early tagline is part of the artwork. ARIS is the working product name.

| Early form study A | Early form study B |
|---|---|
| [![Early form study A](references/aris/04.png)](references/aris/04.png) | [![Early form study B](references/aris/05.png)](references/aris/05.png) |

### From a short temple arm to an open rear band

| First worn concept | Early placement sketch |
|---|---|
| [![First worn concept](references/aris/concept.png)](references/aris/concept.png) | [![Early placement sketch](references/aris/layout.svg)](references/aris/layout.svg) |

The original arm ended beside the temple. The early sketch concentrated the mass around one ear. Extending the rear support introduced more room to distribute weight.

| Revision B · extended arm | Overhead orientation |
|---|---|
| [![Revision B · extended arm](references/aris/exterior.png)](references/aris/exterior.png) | [![Overhead orientation](references/aris/top.svg)](references/aris/top.svg) |

Revision B established a free tip with an air gap and a padded arc. The overhead sketch shows the intended direction of the optical exit. The Revision C profile at the top of this page sets its height.

| Revision C · free right ear | Bare arm and optional clear extension |
|---|---|
| [![Revision C · free right ear](references/aris/right-c.png)](references/aris/right-c.png) | [![Bare arm and optional clear extension](references/aris/hoe-comparison.png)](references/aris/hoe-comparison.png) |

Revision C moves the tip below the eye. One triangular loop locates the device. The rear band ends before the other ear. The clear tab is an optical experiment. The bare arm remains the reference shape.

[↑ Contents](#contents)

## Inside the wearable

A pendant follows the chest. A watch requires a glance at the wrist. The ear position follows head motion, at the cost of tighter limits on heat, fit and weight.

| Assembly | Job | First thing to establish |
|---|---|---|
| Optical engine | Deliver a monocular image | Usable field and complete package dimensions |
| Safety and alignment | Inhibit output when unsafe | Documented fault response and alignment range |
| Compute and storage | Run local AI, graphics and settings | Peak RAM, model size, update space and power |
| Sensors | Capture the scene and head motion | Timestamp accuracy and calibration |
| Power | Protect the cell and regulate voltage | Peak current, runtime and temperature |
| Structure | Carry loads, spread heat and route signals | Drift, pressure and cable durability |
| Interaction | Accept physical, gesture or voice input | False activations and an accessible fallback |
| Privacy | Gate capture and protect saved data | Independent stop control and deletion |

**Proposed data path** · Camera and motion sensor → local recognition → object position → cue selection → optical driver or audio. The power controller supplies regulated rails. Safety and privacy controls must keep working if the main software stalls.

[↑ Contents](#contents)

## Fit and heat

[![C1 and C2 profiles with unrolled band](engineering/prototype-1/comparison.svg)](engineering/prototype-1/comparison.svg)

C1 places the rear midpoint 40 mm above the ear reference. C2 lowers it to that reference. Hold total mass constant and compare upward slip, neck clearance, pressure and tip drift after refitting.

| Trial measurement | Starting assumption |
|---|---|
| Head fixture | 155 × 195 mm, with width trials from 145 to 165 mm |
| Rear arc | 240 mm along curve × 20 mm high, 10 mm electronics depth plus 2 mm liner |
| Loop | 52 × 78 mm exterior, 40 × 66 mm opening |
| Arm | 100 mm projected length, compare 90 and 110 mm substitutes |
| Tip | 18 × 8 × 7 mm outside, 14 × 5 × 4 mm inside |
| Flexible strip | Compare 0.8 and 1.0 mm sections. The thicker strip has about 1.95 times the local bending stiffness for equal material and width. |

**Comfort.** Keep rigid boards and cells out of bending zones. Use broad, rounded contact areas and the lowest retaining force that prevents slip. Measure pressure peaks and cheek clearance while speaking, smiling and turning with a blunt unpowered mockup.

**Heat.** Route processor heat through an interface pad and insulated graphite or aluminium spreader to the outside shell. Keep that path away from contact pads and the cell. Measure inside and outside temperatures with partial airflow obstruction. Reduce workload or stop when required. No contact-temperature limit has been validated.

[↑ Contents](#contents)

## Optical geometry

### Why the low tip is difficult

[![Reflected and direct paths to the eye](engineering/prototype-1/open-view.svg)](engineering/prototype-1/open-view.svg)

A scanned display synchronizes colour with a moving mirror. Relay optics deliver the image to the pupil. The eye box is the region where the image remains usable. A cue can reach the pupil yet appear below the point the wearer is looking at.

In the example the tip sits 20 mm forward and 12 mm below the pupil. The centre ray arrives about 31° below forward. With a 4 mm pupil and 4 mm emitting window, the nearest ray in that plane is still about 22° low. Looking down changes gaze. Eye tracking alone cannot create a missing forward path.

[![Nine possible optical paths](engineering/prototype-1/paths.svg)](engineering/prototype-1/paths.svg)

A raised exit risks blocking the scene. A transparent reflector could redirect the image while passing scene light. A guide could carry it to a higher exit. A contact optic changes the wearing requirement, and projection onto objects depends on external surfaces.

### What a transparent tab could change

[![Partial mirrors, holograms and metasurfaces](engineering/prototype-1/surfaces.svg)](engineering/prototype-1/surfaces.svg)

A partial mirror splits light and can produce ghost reflections. A volume hologram redirects selected wavelengths and angles. A metasurface uses nanoscale features. Each needs support. In this model even the nearest forward ray misses the unmodified tip by 8 mm.

[![Proposed guided holographic optical element](engineering/prototype-1/guided.svg)](engineering/prototype-1/guided.svg)

A holographic optical element (HOE) could redirect a prepared image out of the clear guide. The film itself has no pixels. The input coupler, internal propagation and exit all need to work together. Start with one symbol and measure visibility against bright and dark backgrounds.

[![Projected footprint of three candidate apertures](engineering/prototype-1/hoe-sizes.svg)](engineering/prototype-1/hoe-sizes.svg)

| Study | Active width | Estimated rise | Assumed field |
|---|---:|---:|---:|
| Narrow pupil sample | 3.40 mm | 11.70 mm | 4° |
| Full pupil | 6.40 mm | 13.20 mm | 4° |
| Wider field | 11.50 mm | 15.75 mm | 10° |

The 4 × 12 mm mockup leaves virtually no spare width after borders. Compare a 7 × 14 mm passive shape for more coverage. Neither establishes a usable eye box. Use an artificial eye and qualified optical safety assessment of normal operation and faults before powered wearer trials.

[↑ Contents](#contents)

## Gaze and retinal projection

**First experiment.** Look at one of three parts on a table. ARIS highlights the likely part on a laptop preview. Confirm on the laptop to display its name. Look away or blink and the highlight clears. This tests whether gaze helps selection before any display is worn.

[![Eye camera and proposed guide on the unchanged single-ear profile](references/aris/gaze-tip.svg)](references/aris/gaze-tip.svg)

Orange shows the eye camera’s sightline. Teal shows the proposed guide and output direction. This placement sketch omits the optical feed, scene camera and wiring. The paths are schematic.

**Exterior decision.** Preserve the smooth ear loop and rear band. Any future audio hardware must fit internally. Audio engineering is deferred.

### Three different jobs

| Question | Hardware and mechanism | Failure to watch for |
|---|---|---|
| Where is the wearer looking? | An inward camera below the eye images the pupil. Fit an ellipse to its visible edge and use calibrated eye features to estimate direction. | Lashes, reflections and a low viewing angle can hide the pupil. |
| Which object is there? | An outward camera on the arm sees the table. Map gaze into its image and compare with detected object boundaries. Time-align the cameras and motion sensor. | Nearby objects shift between eye and camera views. A direction alone gives no unique depth. |
| Can the wearer see a cue? | The proposed guide carries a scanned image to a transparent outcoupler near the line of sight. Its exit pupil must overlap the wearer’s pupil. | A correctly identified target can still fall outside the display or the eye can leave the viewing region. |

**Gaze selects content.** Pupil position helps estimate whether the display is visible. Neither measurement steers a beam by itself. For the [existing geometry](#optical-geometry), a tip 12 mm low and 20 mm forward still needs a forward optical path. Keep the 4 × 12 mm tab removable. Its ability to deliver a central image remains unproven.

```mermaid
flowchart TD
    E[Inward camera] --> P[Pupil features and confidence]
    P --> G[Calibrated gaze in scene coordinates]
    S[Scene camera and motion timestamps] --> G
    S --> O[Object boundaries and depth estimate]
    O --> T{One reliable match?}
    G --> T
    T -->|No| X[Clear stale cue and wait]
    T -->|Yes| C[Preview selection and wait for confirmation]
    C --> V[Proposed visual cue]
    V --> B{Within viewing region and independent hardware permit?}
    B -->|No| D[Optical output disabled]
    B -->|Yes| F[Enclosed display test fixture only]
```

### Dimensioned tip layout

**Keep the guide centred and move the camera 4 mm toward the ear.** This study uses the existing clear-tab variant B. The loop, band, arm and tip outline stay fixed. The camera needs a flush eye-facing window. The bare variant A cannot provide this same exposed guide invisibly.

[![Scaled eye-facing layout of guide, camera bay and tip cavity, in millimetres](engineering/prototype-1/tip-fit.svg)](engineering/prototype-1/tip-fit.svg)

**How to read the drawing.** The eye sees the long face of an idealised box. Assume the 18 mm axis runs toward the ear, 8 mm runs away from the eye and 7 mm is vertical. The centred cavity is 14 × 5 × 4 mm in that order. The leaf-shaped shell may lose space at its edges. Verify the local section and orientation before cutting anything.

| Element | Proposed dimensions in mm | Reason |
|---|---|---|
| Clear guide | 4 wide × 12 exposed × 0.5 thick | Preserve the [existing tab study](engineering/prototype-1/hoe.md). A 3.4 square output leaves 0.3 at each side and at the top. |
| Guide foot | 4.5 wide × 3 high × 2 deep | Trial socket through the top wall. With a 1.5 top wall, 1.5 projects into the cavity. The optical input and retention details remain open. |
| Camera bay | 2.5 wide × 2.5 high × 3 deep | Trial space for an angled carrier behind the eye-facing wall. The dot marks the axis, not a specified hole diameter. |
| Separation | 4 − 2.25 − 1.25 = **0.50** | Nominal space between the foot and bay. If each facing edge moves inward 0.15, only 0.20 remains for separation. This is a sensitivity check, not a manufacturing tolerance. |
| Cable exit | 7 − 4 − 1.25 = **1.75** toward the ear | Route a camera tail toward the arm, away from the guide. The 5 mm cavity depth leaves 2 behind the bay. Check the actual bend radius, connector and strain relief. |

**Check the vertical reference first.** The earlier −12 mm point describes a hypothetical emitter. For this layout the [tab calculation](engineering/prototype-1/hoe.md) starts at a shell edge 10 mm below pupil centre. The top reaches +2 mm and the active square centres at zero. The 7 mm shell puts the camera centre at −13.5 mm. If the actual shell edge sits at −12 mm, the active centre lands 2 mm low. Measure the edge on C1 and C2 before accepting this layout.

#### Can the camera see past the shell?

Assume the camera entrance pupil is 20 mm forward of the eye, 4 mm toward the ear and 13.5 mm below it. These are fixture coordinates. Measure the actual lens position after assembly.

- **Working distance** = √(20² + 4² + 13.5²) ≈ **24.5 mm**. Aim the camera inward about 11.3° and upward about 33.5° relative to the horizontal plane.
- **Window clearance** matters even if the body fits. Across a 1.5 mm wall, the centre sightline shifts 1.01 mm upward and 0.30 mm toward the nose. A straight, centred recess could clip the view. Test a sloped inner recess with a flush outer surface. Trace the entire pupil and expected eye motion before sizing the opening.
- **Camera screening.** [OMNIVISION specifies the OVM6948](https://www.ovt.com/products/ovm6948/) at 0.65 × 0.65 × 1.158 mm, 3–30 mm focus, 120° field, 200 × 200 pixels and up to 30 fps. Its body diagonal is about 1.48 mm, so the bare module can rotate within the proposed bay. The analogue cable, mount and window are additional. Focus covers the nominal distance, but a 4 mm pupil spans only about 9.4° before foreshortening. Verify pupil pixels and tracking error against the external camera. The quoted field alone does not establish gaze accuracy.

**What stays outside this fit claim.** Reserve the tip for the guide interface and camera. Keep the display engine on the bench until a supplier can demonstrate a compatible optical feed through the arm. The 5.5 mm TDK source still exceeds the 5 mm cavity depth in the assumed orientation. No relay, input coupler, thermal path or completed optical assembly has been proven to fit.

**Decision test.** Run the [passive comparison](#first-integrated-test) with a dummy foot and cable installed. Photograph the artificial pupil with the tab removed and installed, then shift the fixture ±1 mm horizontally and vertically. Record clipping, reflections, valid-frame fraction and cable interference at each position. If the centre view clips, correct the recess first. If the cable forces the shell outward, move the camera mount back along the arm and repeat. Keep the display off throughout.

### What fits at the tip

The 14 × 5 × 4 mm cavity holds **280 mm³ gross**. A 10.8 × 5.5 × 2.7 mm TDK module occupies about 160 mm³ by bounding box. The apparent 120 mm³ remainder is misleading. The module exceeds the straight cavity width by 0.5 mm before mounting, cables or scanning optics. [TDK source drawing and dimensions](#03--inside-the-rgb-light-source)

| Candidate | Evidence | Decision |
|---|---|---|
| [OMNIVISION OV9281](https://www.ovt.com/products/ov9281/) | Global shutter, near-infrared sensitivity, 1280 × 800 at up to 120 frames/s. At that rate frames start about 8.3 ms apart. | Try an external camera board with a close-focus lens. Sensor specifications exclude board, optics and processing delay. |
| [OMNIVISION OVM6948](https://www.ovt.com/products/ovm6948/) | 0.65 × 0.65 × 1.158 mm packaged medical camera. | Size reference only. Verify contrast, focus, frame rate and interface before considering it for gaze. |
| Separate camera window beside the guide | An opaque divider can reduce stray light. Independent mounts let us vary the viewing angle. | Preferred fixture. Check for clipped pupil edges and reflections with an artificial eye. |
| Shared aperture with a wavelength-selective splitter | Could route the camera view through some of the display optics. | Defer until we can measure ghost images, losses and alignment tolerance. |
| Camera farther back on the arm | Frees the tip for the guide and its support. | Compare pupil visibility from the side. Reject if the cheek or lashes block the image. |

**Calibration and repeatability.** Start with passive ambient light and a monitor. Collect nine known gaze targets, validate on different points, then repeat at two table depths and after removing and refitting C1 and C2. With one eye, calibration at a single distance can drift at another. See [Pupil Labs’ calibration and gaze mapping guide](https://docs.pupil-labs.com/core/software/pupil-capture/).

Record median and 95th-percentile angular error, missing frames, wrong selections, and camera-to-preview delay. At 500 mm, 1° corresponds to about 8.7 mm on the table. Two screws 10 mm apart leave little margin. If uncertainty overlaps both, ask the wearer to choose. Store aggregate results locally and discard eye images by default.

**Optical boundary.** Keep the wearable unpowered optically. Use a separate enclosed bench and artificial eye for display work. Loss of tracking, stale data or a scan fault must blank output, with hardware shutdown independent of the application. Tracking is no guarantee of eye safety. Require qualified assessment of the complete system and fault modes before human exposure, including any future infrared illumination. See [IEC 60825-1 for laser products](https://webstore.iec.ch/en/publication/3587) and [IEC 62471 for lamps and LEDs](https://webstore.iec.ch/en/publication/7076).

[↑ Contents](#contents)

## First integrated test

**Can the camera see the pupil with the clear tab installed?** Keep the exterior fixed. Test a removable camera mount on a fixture before committing to an internal layout.

| Trial | Change one thing | Record |
|---|---|---|
| A · Baseline | Aim the camera at an artificial eye under ambient light with the tab removed. | Visible pupil outline and usable frames at each angle. |
| B · Tip clearance | Insert an unpowered transparent 4 × 12 mm blank without moving the camera. | Compare glare, obstruction and pupil detection against A. |
| C · Arm position | Keep the blank and move the camera back along the arm on the jig. | Repeat the same angles. Check whether the cheek or lower lid would block the view on a headform. |
| D · Repeatability | Remove and refit each C1 and C2 mockup with the selected mount. | Measure tip displacement and repeat the monitor calibration test with passive cameras only. |

If B loses the pupil where A succeeds, test a separate camera opening before changing the exterior. If C improves visibility, verify the lens and flex routing fit inside the arm. A clear blank tests obstruction only. It cannot demonstrate holographic image delivery.

[↑ Contents](#contents)

## Optical transport through the arm

**First choice for a passive test** · Send a small image through an ordered fibre bundle. End the bundle straight at the tip entrance. A separate optical relay would have to turn the path into the guide. The shaft can accommodate a trial sleeve on paper. The relay remains the main obstacle to keeping the existing silhouette.

[![Dimensioned arm and shaft section with image fibre, camera flex and missing relay](engineering/prototype-1/arm-relay.svg)](engineering/prototype-1/arm-relay.svg)

### What travels down the arm?

Imagine a white arrow on a dark background. At the ear end, an external bench lens images the arrow onto the polished bundle face. Thousands of cores preserve the spatial order of the bright and dark samples. The other end shows a tiny arrow. This transports an intensity pattern. It does not preserve the original direction of every ray or automatically recreate a scanned retinal display.

| Candidate | What travels | What must still fit at the tip | Decision |
|---|---|---|---|
| Ordered image bundle | A sampled two-dimensional pattern | End mount, collimating relay, optical fold and guide input | First passive comparison for simple symbols |
| Single conventional single-mode fibre | One spatial mode with brightness varying in time | A scanner or other image-forming element and coupling optics | Consider if the scanner can fit locally. A rear scanner’s angles would be lost. |
| Straight free-space path | Light carrying different field angles | Relay or folded optics with stable alignment | A bare 82 mm tunnel clips the proposed field. See calculation below. |
| Custom rigid guide along the arm | Guided light carrying encoded directions | A designed transition into the vertical tab | Research alternative if the fibre relay is too large. Requires a supplier model for both guides and their junction. |

### Shaft and bend budget

The [fixture brief](engineering/prototype-1/dimensions.md) gives 100 mm projected length including the 18 mm tip. **82 mm is the projected run**, not a cable cut length. Measure the curved centreline, both end terminations and assembly slack separately.

| Check | Result |
|---|---|
| Straight section | 6 × 4 mm outside with 1 mm walls leaves 4 × 2 mm. Check the narrowest taper and the loop junction separately. |
| Trial conduit | A 1.0 mm outside diameter sleeve with a proposed 0.7 mm bore leaves 0.22 mm diametral clearance around a 0.48 mm coated bundle. Terminate after threading or provide a split channel. |
| Camera wiring | A placeholder 1.8 × 0.4 mm flex beside the sleeve leaves 4 − 1 − 1.8 = 1.2 mm across for gaps, bonding and tolerances. Verify the actual camera tail and strain relief. |
| Bend | The proposed fibre specifies 35 mm minimum storage radius and 20 mm for short use. Use 35 mm as a preliminary routing screen pending installed-life data. A 90° bend of this radius requires 35 mm along each tangent. It cannot turn within the 18 mm tip. |

[Fujikura Table 5, FIGH-10-350S](https://www.optic-product.fujikura.com/wp-content/uploads/2023/12/B-19DA001B-Standard-Spec-SPECIFICATIONS-FOR-IMAGEFIBERS.pdf#page=10) lists 10,000 ± 1,000 picture elements, a 0.325 ± 0.020 mm image circle and a 0.450 ± 0.030 mm coating diameter. These are fibre specifications. The core count is roughly 100 × 100 samples by count alone, with a circular layout. Test an arrow before considering text. Keep the input on the bench until the loop transition, input optics and source fit are measured.

### Why the last few millimetres matter

1. **Check a straight tunnel.** Assume the 4° full field spans the narrow dimension and the extreme chief rays start together. At 82 mm, their separation is 2 × 82 × tan(2°) ≈ **5.73 mm**. Even zero-width rays exceed the 2 mm channel. This rules out that simple geometry only.
2. **Convert position into angle.** With the fibre face at a thin lens’s focal plane, each point sends light in a different direction. Using the full nominal 0.325 mm image diameter across 4° gives an effective focal length of 0.325 / (2 × tan(2°)) ≈ **4.65 mm**. This is a first-order optical target. It gives neither the physical lens length nor its diameter. Measure output divergence and obtain the relay aperture, aberrations and working distance.
3. **Turn the light, leave the fibre straight.** Evaluate a folded relay or a custom redirecting input grating. The guide must accept the relay’s angles and wavelengths, transport them internally and redirect the image at the upper HOE. [Published waveguide example](https://www.nature.com/articles/s41377-025-01761-w) shows separate input and output coupling. Its dimensions and performance do not transfer to ARIS.
4. **Check the collision first.** In the [tip layout](#dimensioned-tip-layout), the camera sits between the incoming arm and the guide foot. The 5 mm cavity depth minus the 3 mm camera bay leaves 2 mm behind it. A 1 mm sleeve may pass there, but the ferrule, lens and fold have no verified space. The 0.5 mm gap beside the foot cannot take the sleeve. Require a section drawing with the actual hardware before accepting the design.

### Phone light and one-eye projection

A drawing can show one ray or a million for the same optical power. A phone spreads light across a display. A scanned image may put energy into a small retinal region for a short time. Using one eye leaves the other eye unexposed to that display but does not halve the exposure of the illuminated eye. Sparse symbols may reduce average energy if the source actually blanks between marks. They do not establish a safe peak or fault exposure.

Compare wavelength, power entering the pupil, angular extent, illuminated area, dwell time and repeated passes. For a scanner, include the possibility of a stationary spot after a fault. No measured ARIS exposure is available for a phone comparison. See [ICNIRP laser exposure guidance](https://www.icnirp.org/cms/upload/publications/ICNIRPLaser180gdl_2013.pdf) and [IEC guidance for eye-directed laser faults](https://webstore.iec.ch/en/publication/67231). The latter excludes nominal emission assessment.

### Passive transport test

| Test | Measurement | Decision |
|---|---|---|
| Sleeve and dummy camera | Check a split 82 mm trial shaft, actual taper and both band positions with an inert cable. Record minimum bend radius and tip drift. | Reject any route requiring a kink, visible bulge or camera displacement. |
| Arrow transfer | Use an ambient-lit printed target, external imaging optics and a microscope camera at the bundle exit. Compare straight and routed images at fixed settings. | Record contrast, orientation, dark cores and edge loss for four arrow directions. Correct rotation before comparing. |
| Relay and tab | On a separate bench, compare centre and edge symbols at a camera fixture with and without the proposed coupler. | Measure field, throughput, ghosting and viewing range. A clear dummy tab can check fit only. |

Keep powered optics off the wearer. A qualified lab must evaluate the assembled display under normal and fault conditions before any human exposure. **No transport or eye-safety tests have been performed.**

[↑ Contents](#contents)

## The final optical relay

**Test a separate lens and fold on the bench first.** The 1 mm parts below provide a mechanical reference. They cannot deliver the full 0.325 mm image circle within the proposed 4° field on their own. Keep the exterior unchanged until a full-image comparison justifies a different approach.

[![Top cutaway showing the prism behind the camera and a scaled view of the usable fibre area](engineering/prototype-1/relay-plan.svg)](engineering/prototype-1/relay-plan.svg)

Read right to left. The fibre ends at the rod lens. Its refractive index varies across the glass, bending the light so that each point on the fibre face can leave as a different direction. The prism turns the path upward, out of this drawing. The input coupler must then launch those directions into the transparent guide. A prism alone cannot perform all three jobs.

### Catalogue parts and fit

| Part | Published data | Consequence for ARIS |
|---|---|---|
| [GRINTECH GT-LFRL-100-025-50-NC, 670 nm](https://www.grintech.de/wp-content/uploads/2025/01/GRIN_Rod_Lenses_Numerical_Aperture_05.pdf) | 1 mm diameter, 2.25 mm long, 0.88 mm focal length, nominal zero working distance, NA 0.5 | The fibre face must be very close to the rod. Check the real end finish and bond layer. These values apply at the design wavelength. |
| [GRINTECH GT-LFRL-200-025-50-NC, 670 nm](https://www.grintech.de/wp-content/uploads/2025/01/GRIN_Rod_Lenses_Numerical_Aperture_05.pdf) | 2 mm diameter, 4.85 mm long, 1.89 mm focal length | Fills the entire 2 mm passage before any holder. The 4.85 mm physical length is easy to mistake for the desired focal length. |
| [Edmund Optics N-BK7 right-angle prism](https://www.edmundoptics.com/p/1mm-uncoated-n-bk7-right-angle-prism/6448/) | 1 mm legs, 1.40 mm hypotenuse, ±0.1 mm dimensional tolerance, uncoated | Candidate for a 90° fold. Check edge clipping, reflection across the field and image reversal. The leg length is no guarantee of a 1 mm clear aperture. |

**Registration.** Use the eye-facing inside wall as depth zero. The camera occupies 0–3 mm. Centre the nominal 1 mm rod at depth 4 mm, leaving 0.5 mm on either side before mounts. The dashed foot is a proposed move to depths 3–5 mm. Recheck the guide plane against the pupil if the tab cannot remain at its original depth. The drawing assumes all parts share a straight optical axis up to the fold.

**Vertical check.** The cavity is 4 mm high. The foot projects 1.5 mm down from the ceiling, leaving 2.5 mm underneath. A nominal 1 mm prism centred 2.25 mm down leaves 0.25 mm above and 1.25 mm below. These are trial positions. No adhesive, retaining clip, cable relief or adjustment mechanism has been fitted. A 1 mm sleeve touching a 1 mm lens also needs a termination design.

### Why the smallest lens loses detail

For a first-order screen, full angle ≈ 2 atan(image diameter / (2 × focal length)). Conversely the image diameter for a 4° field is 2 × focal length × tan(2°). Assume the guide preserves angles and the bundle cores are uniformly distributed. Actual lens aberrations and guide acceptance can change the result.

| Effective focal length | Full circle angle | Diameter across 4° | Approximate fraction of core area |
|---|---:|---:|---:|
| 0.88 mm | 20.9° | 0.0615 mm | 3.6% |
| 1.89 mm | 9.8° | 0.132 mm | 16.5% |
| 4.65 mm target | 4.0° | 0.325 mm | ≈100% |

The first row leaves about 360 of 10,000 cores **in total**, roughly 19 samples per side by square-equivalent count. This is a crop imposed by the assumed 4° acceptance. The rod itself does not remove those cores. A wider guide or angular magnification change would alter the comparison.

### Three ways to finish the turn

1. **Short GRIN and prism** · Use a large simple arrow to measure the loss of detail and identify clipping. This is the compact reference.
2. **Longer effective focal length and separate fold** · Preferred full-image experiment. Start with an adjustable external collimator near 4.65 mm effective focal length. Measure the real aperture, back focal distance and mechanical track before choosing a miniature lens. For the same collected light cone, increasing focal length calls for a larger aperture.
3. **Custom input coupler** · Ask whether a grating in the foot can redirect the incoming field and supply optical power. An ordinary input grating cannot be assumed to collimate a fibre image. Request wavelength and angle acceptance, input pupil location, efficiency, polarization dependence, stray orders and tolerances. [Published waveguide design](https://sdl.sjtu.edu.cn/uploadfiles/2021/03/20210311154205425.pdf) illustrates why collimator pupil placement matters. It does not establish a combined ARIS coupler.

**Decision experiment.** With a printed arrow, ambient illumination and a camera on an enclosed bench, compare the bare bundle, lens alone, lens plus fold, then the actual guide if available. Hold target and camera settings fixed. Record the smallest distinguishable arrow feature, edge brightness relative to centre, field angle, orientation and ghost images at each step. If the arrow is already lost before the fold, address the lens first. If the guide alone loses the edges, check its input pupil and angular acceptance. Keep this off the wearer. These are calculations and planned measurements only.

[↑ Contents](#contents)

## Choosing a 4.65 mm optic

**Prototype decision** · Test a custom wafer-fabricated fused-silica asphere with a separate fold first. Keep the exterior, the inward camera and the clear tab fixed. No supplier has confirmed the assembled fit. If the fold cannot clear the beam, investigate a powered input hologram before enlarging the tip.

[![Three relay concepts with the same nominal focal distance and the mismatch between a 1.2 mm beam and a 1 mm prism](engineering/prototype-1/optic-options.svg)](engineering/prototype-1/optic-options.svg)

**What the number means.** A 0.325 mm fibre image spanning 4° requires 0.325 / (2 tan 2°) ≈ **4.65 mm effective focal length** for a simple collimator with unity angular magnification downstream. The two edges should emerge at roughly −2° and +2°. The [bundle specification](https://www.optic-product.fujikura.com/wp-content/uploads/2023/12/B-19DA001B-Standard-Spec-SPECIFICATIONS-FOR-IMAGEFIBERS.pdf#page=10) allows ±0.020 mm in image diameter. At fixed focal length that gives about 3.76–4.25°. Measure the actual fibre before freezing the field. A custom coupler can achieve a different mapping, so specify the edge angles as well as the focal length.

### Three approaches to the same field

Wafer-level describes how many parts are fabricated together. Both curved lenses and flat metalenses can be made on wafers. Here the first option means a conventional refractive lens. “Powered” means the hologram changes wavefront curvature. It needs no electrical power for that function.

| Option | How it would work | Evidence and open question |
|---|---|---|
| **1 · Wafer asphere** | A shaped glass surface turns light from each fibre point into a bundle travelling in one direction. A separate fold redirects it toward the guide. | [Axetris](https://www.axetris.com/en/product/Refractive-Microlenses) offers custom visible-range fused-silica optics with 0.01–2 mm clear apertures. Our 1.2 mm trial aperture is in range. Ask for a 4.65 mm prescription, front focal distance, die size and performance at both edges. No stock match established. |
| **2 · Metalens** | Nanoscale patterns impose a spatial phase delay. A flat substrate may save thickness. A simple metalens still needs working distance and a fold. | A [visible metalens experiment](https://www.nature.com/articles/s41467-026-74547-2) reports a 5 mm diameter, 12.25 mm focal length example at 532 nm. It demonstrates the mechanism at a different scale. Compare efficiency, unwanted orders, focus shift with colour and performance for both polarizations. |
| **3 · Powered holographic input** | Record or design a phase profile to redirect the diverging field into guided modes while collimating it. This could replace two separate parts. | The [HOE review](https://advanced.onlinelibrary.wiley.com/doi/full/10.1002/adpr.202000049) describes holographic lenses and waveguide couplers. Combining those functions at the ARIS foot is a research proposal. Demand a model for all field points, angular selectivity and leakage. A successful central ray is insufficient. |

### Does it fit behind the gaze camera?

| Constraint | First-order result | What to check |
|---|---|---|
| Depth | 5 mm cavity − 3 mm camera = **2 mm**. A 1.2 mm aperture leaves 0.4 mm per side when centred. | That allowance includes inactive glass, mount, adhesive and alignment error. Ask for the complete die outline. |
| Length | From the centred fold to the ear-side cavity edge is 7 mm. An illustrative 0.5 mm half-prism + 0.25 mm gap + 4.65 mm air-equivalent distance leaves **1.60 mm**. | This thin-lens sketch excludes principal-plane offsets, termination and lens thickness. Measure the mounted front focal distance and available ferrule length. |
| Collection | Half-angle ≈ atan(0.6 / 4.65) = 7.35°, or **NA ≈ 0.128** in air on axis. | Measure the fibre emission cone. A larger cone loses light here. Image coverage does not guarantee brightness. |
| Fold | A filled 1.2 mm beam exceeds even a nominal 1 mm prism face. At 1 mm aperture the on-axis NA falls to about 0.107. | Compare a stopped aperture against a larger fold on the bench. Check actual clear aperture and edge-ray displacement. |
| Guide | The proposed tab is 0.5 mm thick. Its input geometry is still undefined. | Model the footprint on the coupler, launch angles, multiple reflections and output pupil. A 1.2 mm beam cannot be assumed to enter through a 0.5 mm edge. |

**Bench comparison.** Use a single-colour printed target under diffuse ambient illumination and a camera fixture. First measure centre and edge angles with an adjustable external collimator. Compare a 1.2 mm aperture with a 1 mm stop at fixed exposure. Add the fold, then the guide, one at a time. Record transmission relative to the previous stage, arrow contrast, clipping, ghost images and displacement after refitting. Request the same field plots from each supplier. Reject any layout that obscures the gaze camera, changes the exterior or depends on unverified clearances. No powered wearer trials.

[↑ Contents](#contents)

## Solving the prism clearance

**Keep the exterior. Change the fold inside it.** Retain the 4.65 mm effective focal length and test a 1.5 mm right-angle prism behind the camera with a removable 0.95 mm aperture stop. Compare against a full-aperture reference on the bench. This revises the earlier 1 mm prism concept. A 1.2 mm lens opening is a maximum clear diameter. The actual beam may already be narrower, so measure it before adding a stop.

[![Three equal-scale beam footprints and the tip cross-section with a larger trial prism](engineering/prototype-1/fold-clearance.svg)](engineering/prototype-1/fold-clearance.svg)

### From wafer to tip

A supplier can fabricate many aspherical lens profiles on a fused-silica wafer and separate them into individual dies. The curvature changes across the lens so the designer can correct aberrations. The aperture stop limits the cone collected from each point of the fibre face. Keeping focal length fixed preserves the **nominal** 4° field mapping. Stopping down can still reduce edge brightness or resolution.

| Request for a supplier drawing | Why it matters |
|---|---|
| [Custom fused-silica asphere](https://www.axetris.com/en/product/Refractive-Microlenses), 4.65 mm effective focal length at the trial colour, 1.20 mm clear aperture | Specify the actual wavelength and bandwidth before ordering. Request front focal distance, substrate thickness, both principal planes and die edges. |
| Trial die width ≤1.60 mm in a 2 mm passage | Leaves 0.20 mm per side for retention and alignment if centred. A square die must also clear the cable, flex and adhesive. No die outline has been confirmed. |
| Image points at centre and ±0.1625 mm on the fibre | Ask for output angle, beam footprint and relative throughput at all three points, for both aperture settings. Request edge contrast and sensitivity to focus and decentring. |
| [Tower Optical 1.5 mm prism](https://toweroptical.com/micro-prisms/), uncoated 4531-0004 or enhanced-aluminium 4531-0023 | Published size tolerance +0/−0.2 mm, clear aperture >80%, bevel up to 0.1 mm. Ask for a centred clear width on both legs and a usable reflecting footprint. The catalogue does not guarantee our required full path. |

If 80% refers to linear width on the actual part, a 1.30 mm part at the small end gives only a 1.04 mm lower-bound estimate. Confirm how the manufacturer defines aperture. Do not subtract the bevel twice. A 2 mm prism would consume the entire passage before mounting.

### Clearance calculation

Use a **screening model** for a collimated circular bundle, a 0.25 mm air gap from the stop plane to the prism, 1.50 mm unfolded glass path, refractive index 1.517 and ±2° field. Assume ±0.05 mm total lateral misalignment per axis. These are trial assumptions, not measured tolerances.

- Edge shift ≈ 0.25 tan(2°) + 1.50 tan(asin(sin(2°)/1.517)) = **0.043 mm**.
- Minimum projected clear width ≈ beam diameter + 2 × (0.043 + 0.050). A 0.95 mm beam needs **1.136 mm** and a 1.20 mm beam needs **1.386 mm**.
- The 1.15 and 1.40 mm openings in the drawing each leave only about **0.007 mm per side** beyond this model. These are test thresholds. Aim for more margin where possible. Check the actual stop location, tilt, projected footprint on the diagonal, field extremes, coating and exit into the guide in a full ray trace.

| Configuration | Geometric result | Ideal admitted area vs 1.20 mm |
|---|---|---:|
| Original 1 mm prism with filled 1.20 mm beam | Clips even if the entire face is clear | Measure actual clipping |
| 1.50 mm body, verified ≥1.15 mm opening, 0.95 mm stop | First trial. If margin is poor, compare a 0.90 mm stop. | 63% at 0.95 mm, 56% at 0.90 mm |
| Custom fold with ≥1.40 mm projected opening and 1.20 mm beam | Full-aperture target. Confirm outer size and holder. | 100% before losses |
| Thin 45° front-surface mirror | A 1.20 mm round beam makes a 1.70 mm long footprint on axis before margins. Check mount depth, tilt and contamination. | Depends on coating and clipping |

Area ratios assume a uniformly filled circular opening. Measure actual throughput. Do not compensate for losses by increasing source output.

### Packaging and decision test

The nominal 1.50 mm prism leaves 0.25 mm on each side in the 2 mm passage. Place its centre 2.50 mm below the cavity ceiling, 0.25 mm below the foot at the nearest face. This moves the optical axis down 0.25 mm from the previous sketch. Recheck lens and fibre alignment together. The ear-side allowance becomes 7 − 0.75 − 0.25 − 4.65 = **1.35 mm** in the thin-lens model. The actual ferrule and front focal distance could erase it.

1. On an external fixture use a diffuse, ambient-lit printed arrow, the bundle and a camera. Record centre and edge footprints without the prism. Keep exposure fixed.
2. Compare the candidates with the same target. Check clipping, contrast, relative brightness and image reversal. Offset the jig by ±0.05 mm in both axes and repeat after refitting.
3. Insert the real guide when available. Verify that the whole arrow reaches the camera across the intended field, and that the gaze view remains unobstructed. The 0.5 mm guide entrance still needs its own coupling design.
4. Reject the stopped design if users cannot distinguish arrow direction in the recorded previews. Prefer a larger verified fold if it restores detail within the same shell. Keep optical hardware off the wearer pending independent safety assessment.

**Status** · Calculated layouts only. No part has been purchased, assembled or optically validated.

[↑ Contents](#contents)

## Getting light into the 0.5 mm guide

**Decision for the first fixture** · Keep the 4 × 12 × 0.5 mm exposed guide and 18 × 8 × 7 mm tip. Try a surface-relief input grating on the **broad face inside the foot**, with a separate thin mirror turning light sideways. The grating redirects light upward inside the plate. Keep the upper output HOE as a separate design problem. This replaces the upward edge-entry fold for this test only.

[![Top and side views of a sideways fold into a hidden face grating, with edge clipping and return distance](engineering/prototype-1/guide-entry.svg)](engineering/prototype-1/guide-entry.svg)

### Why the beam can be wider than the plate

The 0.50 mm dimension is the **thickness** of the plate. It limits a beam entering through the narrow end. On the broad face, the entrance is a patch with its own width and height. A grating changes propagation direction so light can travel along the plate by total internal reflection. Thickness still determines how soon light meets that patch again. A transparent plate alone cannot do this job.

| Geometry check | Result for this trial |
|---|---|
| Direct centred edge entry | (0.95 − 0.50) / 2 = **0.225 mm** outside each side. This is a length, not a power loss percentage. |
| Hidden input region | Reserve **1.20 × 1.20 mm** within the 4 mm wide guide. Extend the substrate into the existing foot. In a 1.50 mm usable height this leaves 0.15 mm above and below if centred. Retention must stay clear. |
| New optical axis | A patch centred 0.75 mm below the cavity ceiling is 1.75 mm higher than the previous 2.50 mm axis. A 1.60 mm die would protrude 0.05 mm above that ceiling. Test an axis at **0.85 mm** instead, leaving 0.05 mm below the patch and 0.05 mm above the die. Check the fibre exit and housing before accepting either. |
| Field footprint | For a 0.95 mm collimated beam, 1.55 mm assumed air path from stop to patch, ±2° field and ±0.05 mm shift, width ≈ 0.95 / cos(2°) + 2 × (1.55 tan(2°) + 0.05) = **1.159 mm**. A 1.20 mm patch leaves about **0.021 mm per side**. Recalculate for oblique incidence, the actual stop and full tolerances. |
| Sideways fold | A 1.50 mm prism plus 0.50 mm substrate consumes the full 2 mm depth. Instead reserve 0.50 glass + 0.10 air + 1.20 projected mirror span = **1.80 mm**. Only 0.20 remains for backing, bonding and clearance. A 45° mirror needs about 1.70 mm along its slope for this span. |
| Camera conflict | The proposed mirror centre is 1.20 mm into the rear passage, or 4.20 mm from the eye-side cavity wall. A centred 1.60 mm die reaches the 5 mm wall with zero margin. For the next CAD trial request a 1.40 mm square die at depth 4.20 mm and 0.80 mm below the ceiling. That leaves 0.10 mm at the back wall and ceiling, plus 0.10 mm below the patch. The die would have just 0.10 mm of glass around a 1.20 mm clear aperture. Confirm edge quality and mounting with the supplier. **The entire assembly has not cleared the camera yet.** |

### Compare the entry routes

| Route | How it works | Decision for ARIS |
|---|---|---|
| Plain edge or smaller circular stop | Clip the beam to fit the edge. A 0.50 mm circular stop admits about 28% of the area of a filled 0.95 mm circle before tolerances. | Control experiment only. Severe collection penalty. |
| Cylindrical lenses or anamorphic prisms | Shrink only the thickness axis. A 0.40 mm target needs 2.38× compression. Angular spread in that axis can grow correspondingly. | Backup edge test if the guide accepts the wider angular range. Extra alignment and length required. |
| Thick entrance taper | Start with a wider guide inside the foot and narrow gradually to 0.50 mm. | Compare on a separate sample. Check field distortion, angular acceptance and transition length. A taper cannot preserve arbitrary area and angular spread simultaneously. |
| Bonded prism, bevel or embedded reflector | Redirect through a face or a shaped facet using geometric optics. | Useful non-grating reference. Check bonding, leakage and whether the facet fits without occupying the camera space. |
| **Surface-relief grating** | A patterned face redirects the incoming field into the plate. | First single-colour coupon. Measure stray orders, angular response and polarization dependence. |
| Volume holographic grating | A recorded index pattern selects wavelengths and directions. | Second coupon. Check both field edges and spectral bandwidth before comparing peak efficiency. |
| Polarization volume grating | Use polarization selectivity to reduce unwanted second interactions. | Test if the return beam leaks back through the input. Measure the polarization state after the fibre and fold. |
| Metasurface or powered holographic coupler | Custom phase control could combine beam shaping and redirection. | Long-term option. Demand a full-field model including how the beam physically reaches the face. |
| Direct fibre attachment or evanescent transfer | A custom interface transfers guided modes between structures. | Defer. A simple butt joint does not map thousands of fibre samples to the intended viewing angles. |

**Check the second encounter.** For thickness t and an internal angle θ from the surface normal, the same-face return distance is 2t tan θ. For t = 0.50 mm it is **1.00 mm at 45°**, **1.43 mm at 55°** and **1.73 mm at 60°**. At 45° a 1.20 mm patch can interact with the returning footprint. At 55° the geometric separation improves, but the actual internal angles depend on grating, wavelength and index. These are illustrative angles. Verify total internal reflection at both interfaces with the actual adhesive and cladding. Keep bonding material out of the active region until modelled.

**Research basis.** [Waveguide combiner review](https://onlinelibrary.wiley.com/doi/10.1515/nanoph-2020-0410) compares geometric and diffractive coupling. [Polarization volume grating experiment](https://www.nature.com/articles/s41377-024-01537-8) examines repeated input interactions. [Edmund Optics](https://www.edmundoptics.eu/knowledge-center/application-notes/optics/anamorphic-prism-pairs/) explains one-axis beam shaping. [Metasurface demonstrator](https://www.nature.com/articles/s41377-025-01761-w) illustrates a separate input and output design. None validates this package.

### Display decision and next component

1. **Mechanical fit** · Model the entire path from fibre to patch, including mirror substrate, lens die, adhesive, flex and the camera sightline. Reject wall contact or a change to the visible shell. Retain an external bench relay if it fails.
2. **Transport** · Use a printed arrow under diffuse light and a camera fixture. Compare the no-guide reference with actual grating samples at centre and both field edges. Record relative throughput, contrast, ghost directions and return leakage. A blank tab tests fit only.
3. **Viewing region** · Map the output with an artificial eye after the output HOE is added. Repeat after refitting both bands. Confirm whether this produces a usable monocular cue. Fibre image transport alone does not demonstrate retinal scanning or focus independence.
4. **Safety** · Keep powered optics off the wearer. Independent assessment of normal and fault exposure remains required. No physical test results are available.

**Next component after optical validation** · Compute and storage. Keep the first workload to one object, one arrow, one confidence decision. Measure frame latency, peak memory, power and heat on an external board before choosing hardware for the rear band. Keep the optical interface provisional until field and brightness are measured.

[↑ Contents](#contents)

## Rear-band computing

**First build** · Benchmark the STM32N6570-DK off the head. Run the same task on an Alif Ensemble E7 kit if memory or scheduling limits the ST result. Keep Snapdragon AR1+ on the shortlist for a richer local assistant. The initial task is to identify one known part and place a single arrow with radios disabled. A general-purpose language model is outside this first benchmark.

[![ARIS rear-band dimensions, CPU layout, outward heat path and two battery budgets](engineering/prototype-1/compute-fit.svg)](engineering/prototype-1/compute-fit.svg)

### Processor comparison

| Platform | Published capability | Decision for ARIS |
|---|---|---|
| [Snapdragon AR1 Gen 1](https://www.qualcomm.com/xr-vr-ar/products/ar-series/snapdragon-ar1-gen-1-platform) | Dual image processors, on-device AI and display support up to 1280 × 1280 per eye at 60 fps | Integrated option for camera and graphics. Obtain board dimensions with RAM, power and flash. Display support does not imply compatibility with the optical driver. |
| [Snapdragon AR1+ Gen 1](https://www.qualcomm.com/xr-vr-ar/products/ar-series/snapdragon-ar1-plus-gen-1-platform) | Qualcomm reports a 26% size reduction relative to AR1 and support for local small language models | Preferred Snapdragon inquiry for a standalone assistant. A relative reduction gives no assembled dimensions or sustained power. Request an evaluation path, supported models, memory footprint and simultaneous camera modes. |
| [Snapdragon AR2 Gen 1](https://www.qualcomm.com/news/releases/2022/11/qualcomm-launches-snapdragon-ar2-designed-to-revolutionize-ar-gl) | Distributed AR processor, co-processor and connectivity platform with host offload | Useful if a companion device becomes acceptable. Extra radios and host dependence conflict with the first offline demo. Verify which functions remain local. |
| [STM32N657I0H3Q](https://www.st.com/en/microcontrollers-microprocessors/stm32n657i0.html) | 800 MHz Cortex-M55, up to 600 GOPS Neural-ART, 4.2 MB SRAM, ISP, CSI and parallel camera interfaces. 12 × 12 × 1 mm VFBGA178. | First physical fit study. Run a small quantized detector and simple overlay. Budget external boot storage. Verify pin availability and camera concurrency. |
| [Alif Ensemble E7](https://alifsemi.com/download/AUGD0010) | Two Cortex-M55 domains with 256- and 128-MAC Ethos-U55 accelerators plus dual Cortex-A32. [AE722F80F55D5LS memory](https://alifsemi.com/download/AUGD0005) includes 13.5 MB SRAM and 5.5 MB MRAM. | Alternative for separating low-duty sensing and recognition. Verify which memory banks each core can access, package drawing, camera routing and actual idle savings. |

**Comparison rule.** Peak operations, accelerator width and product-level size claims are different metrics. No cited vendor result measures the complete ARIS workload. Compare correct cues per joule, 95th-percentile response time and sustained temperatures at equal accuracy. Request module mass, maximum component height, PCB files, board-level traces and development access before selecting a production part.

### Work per frame

| Stage | Proposed input | First implementation |
|---|---|---|
| Wake | Physical request and time-stamped motion samples | Keep the scene camera gated until requested. Hardware privacy and optical shutdown stay independent of the application processor. |
| Scene | 320 × 320 RGB888, 10 frames/s | Run a quantized detector trained for the test parts. Keep the previous result only while fresh. |
| Eye | 200 × 200 grayscale, 30 frames/s | Fit pupil position and confidence. The earlier OVM6948 has analogue output. Budget a compatible receiver or external bridge before assuming a digital input. |
| Registration | Camera calibration, IMU and target depth | Start with a fixed tabletop plane. Update pose between detections. Discard uncertain, stale or mismatched inputs. |
| Output | 128 × 128 one-bit test arrow | Send coordinates and confidence to a monitor preview. An actual display controller, scan timing and optical permit are separate requirements. |

**Memory floor.** Two scene buffers use 614,400 bytes, two eye buffers use 80,000 and one arrow mask uses 2,048. Total **696,448 bytes (about 680 KiB)** before model weights, intermediate tensors, ISP buffers, firmware, stacks and DMA alignment. The two image streams alone move 4.272 MB/s at these sample rates. Full-resolution readout and memory copies can raise traffic substantially. Three ISP processing paths on one ST stream do not prove dual-camera capture. Test timestamped replay first and the real interfaces next.

Use [ST’s object detection example](https://github.com/STMicroelectronics/STM32N6-GettingStarted-ObjectDetection) on the [Discovery kit](https://www.st.com/resource/en/data_brief/stm32n6570-dk.pdf). The kit uses the X0 package, external flash and PSRAM. Track every external allocation and recheck the smaller I0 pinout before layout. If the model fits only with development-board memory, price its area, energy and mass into the wearable.

### Fit and weight

The [fixture dimensions](engineering/prototype-1/dimensions.md) allocate 44 × 20 × 10 mm outside and **40 × 16 × 4 mm usable** after walls, curvature and allowances. The first rigid section starts beside the ear. Preserve the 12 mm flexible link before the battery. C1 raises the rear midpoint 40 mm and C2 keeps it level. Check both at matched weight.

- A 38 × 15 mm PCB leaves 1 mm at each end and 0.5 mm on either side. The 12 mm package leaves 1.5 mm each side on the board. This is a footprint check. BGA escape routing, decoupling, flash, connectors and test pads can still force a redesign.
- At the chip the trial stack is 0.8 mm board + 1.0 mm package + 0.5 mm thermal interface and spreader = 2.3 mm. The remaining 1.7 mm must absorb tolerances, backing, insulation and other components. Confirm mounted height and the tallest connector. Keep the board rigid.
- **9 g is a dummy allowance** within a 60 g fixture. Allocate 2 g bare board, 2 g packaged processor and memory, 2 g local support parts, 1 g board connectors and 2 g contingency as purchasing ceilings. Weigh the populated board. The 26 g structure allowance already includes spreader, flex and liners. Count each item once. The complete optical engine still lacks confirmed mass and space.

### Electrical and thermal budgets

The [battery study](#battery-and-power) assumes 80% usable energy. For 30 minutes, average battery power must stay below 0.8 × nominal Wh / 0.5 h. Start with a **0.40 W average compute target** including RAM, storage and attributable conversion losses. It is a trial allocation with no chip-specific measurement behind it.

| Battery | Whole system ceiling | Remaining after 0.40 W compute | What must fit in the remainder |
|---|---:|---:|---|
| Original 0.896 Wh | 1.434 W | 1.034 W | Cameras, bridge, sensors, optical engine, control and other losses |
| Compact 0.618 Wh | 0.989 W | 0.589 W | Same workload. Keep the larger battery as baseline until measured. |

**Duty-cycle example.** If the compute branch draws 0.10 W waiting and 1.30 W active, the 0.40 W average permits (0.40 − 0.10) / (1.30 − 0.10) = **25% active time**. A 25 ms burst every 100 ms uses that entire allowance. Continuous tracking, memory refresh and wake transitions must be included. Peak current and supply droop require separate tests.

**Heat path** · Processor → compliant interface → electrically insulated spreader → air-facing rigid shell. Avoid a heat path into the liner or across the flex toward the battery. The whole 44 × 20 mm outer face is only 8.8 cm². Spreading 0.40 W uniformly across it would average 45 mW/cm². This does not predict the hottest point or a safe contact temperature.

| Illustrative effective thermal resistance from compute heat to liner rise | Liner rise at 0.40 W dissipated locally, other loads fixed |
|---|---:|
| 10 K/W | +4 °C |
| 25 K/W | +10 °C |
| 40 K/W | +16 °C |

These are sensitivity examples using ΔT = P × R, **not measured properties or allowable temperatures**. Electrical input and local dissipation differ when losses occur elsewhere. Measure the change in liner temperature between two steady compute loads at matched ambient temperature and airflow. Divide by the change in local heat to estimate the effective slope. Repeat with the cell and optical electronics active. No validated wearer limit exists yet.

### First compute benchmark

[Download the C1 and C2 measurement sheet](engineering/prototype-1/compute-trials.csv) · [Component mass ledger](engineering/prototype-1/mass-budget.csv)

1. Replay the same labelled tray sequences, including blinks, motion and ambiguous parts. Disable radios. Run ST first. Match detector accuracy and frame cadence on E7 or Snapdragon before comparing energy. Keep test images out of routine logs.
2. Timestamp capture, processing and preview. Record missed frames, correct and false cues, peak RAM and p95 delay. At 10 scene frames/s a new event can wait almost 100 ms for capture. Report event-to-cue delay separately. Measure battery energy divided by correct cues across the same scripted session.
3. On an unoccupied headform compare C1 and C2 under open and partly obstructed airflow. Log idle, scene-only, combined sensing, sustained processing and camera loss. Measure both the compute rails and system input. Run a 30-minute duty cycle and check whether temperatures have stabilized. Track the processor, shell, contact liner and cell separately.
4. If heat rises, shed optional workloads and lower detection cadence. Clear stale cues and inhibit optical output when timing is unreliable. Verify independent shutdown on sensor faults. Require a qualified thermal review before wear testing.
5. Move to a custom board only after verifying memory, simultaneous inputs, timing, power and the 9 g allocation. Reject any fit that intrudes into a flex zone. The next design decision is external RAM and flash capacity based on the measured high-water mark.

**Status** · No assembled board has been weighed, powered or thermally tested for ARIS. The drawing and spreadsheet are planning tools.

[↑ Contents](#contents)

## Memory and storage

**Start offline with the STM32N657I0’s 4.2 MB SRAM and 16 MiB serial NOR flash.** Reserve a footprint for 8 MiB of octal PSRAM. Populate it only if profiling shows that internal RAM cannot hold the detector, gaze tracking and local commands together. Try eMMC if stored content outgrows NOR. These are alternative board studies, not a released schematic.

[![Scaled board options with the processor, NOR, PSRAM and eMMC, plus ear-junction motion and voice sensors](engineering/prototype-1/memory-input.svg)](engineering/prototype-1/memory-input.svg)

### What belongs in each memory

RAM holds live camera buffers, temporary model calculations and command features. Storage retains firmware, model weights and approved preferences after shutdown. More storage cannot fix a shortage of live working memory.

| Technology and reference | Package example in mm | ARIS decision |
|---|---|---|
| [STM32N657I0 internal SRAM](https://www.st.com/en/microcontrollers-microprocessors/stm32n657i0.html) | Inside the 12 × 12 × 1 processor | First choice for latency-sensitive buffers. Verify usable banks, DMA access and peak concurrent allocations. |
| [AP Memory APS6408L-OBM-BA](https://www.apmemory.com/wp-content/uploads/APS6408L-OBM-BA.pdf), 64 Mbit octal PSRAM | 6 × 8 × 1.2 | Optional 8 MiB working space. Test XSPI timing, bus contention and standby draw. External memory is not as fast as internal SRAM for every access pattern. |
| [Winbond W25Q128JW](https://winbond.com/export/sites/winbond/product-selection-guide/file/2026-Product-Selection-Guide-Winbond-Code-Storage-Flash-Memory.pdf#page=57), 128 Mbit serial NOR | 6 × 5 WSON option | 16 MiB boot and model candidate. Confirm the exact ordering suffix, 1.8 V rail, boot commands and flash mode. |
| [Micron 32 GB eMMC](https://www.micron.com/products/storage/managed-nand/emmc/part-catalog/part-detail/mtfc32gazaqhd-aat) | 11.5 × 13 × 0.9 | Managed NAND for larger local assets. [ST boot guidance](https://www.st.com/resource/en/user_manual/um3451-stm32n6xx-security-guidance-for-sesip-level-3-certification-stmicroelectronics.pdf#page=18) lists eMMC and NOR boot paths. Verify SDMMC pins, boot partitions and recovery on I0. |
| [Micron 16 Gbit LPDDR4X example](https://my.micron.com/products/memory/lpddr-components/lpddr4/part-catalog/part-detail/mt53e512m32d1zw-046-aat-b) | 10 × 14.5 × 1.05 | High-bandwidth volatile RAM for a different processor. No native LPDDR interface listed on N657. A 14.5 mm transverse fit leaves only 0.25 mm each side on the proposed PCB. |
| [Micron 128 GB UFS 3.1](https://www.micron.com/products/storage/managed-nand/universal-flash-storage/part-catalog/part-detail/mtfc128gbcavtc-aat) | 11.5 × 13 × 1.3 | Managed storage for a compatible application processor. No native UFS host listed on N657. Similar package size to eMMC does not make it interchangeable. |
| [Samsung LPDDR5 + UFS 3.1 uMCP](https://semiconductor.samsung.com/news-events/tech-blog/samsungs-new-multi-chip-package-brings-5g-experiences-to-a-wider-range-of-mobile-devices/) | 11.5 × 13 footprint | Both memories in one package, still requiring both host interfaces. Request the approved memory list for any future Snapdragon board. Do not assume AR1+ compatibility. |

### Board and capacity checks

- **A · Compact board.** Processor, flash and optional PSRAM occupy 144 + 30 + 48 = **222 mm²** of the 570 mm² PCB. With PSRAM omitted its pads remain reserved. With a 0.8 mm board and 1.2 mm PSRAM the nominal local stack is 2 mm before mounting and insulation.
- **B · Storage board.** Processor and eMMC occupy **293.5 mm²**. This study replaces both external memory footprints. If RAM and storage both grow, route a new board or reconsider the processor. Bare outlines omit copper escape, keep-outs and power integrity.
- **Shared constraints.** Stay inside the 40 × 16 × 4 mm cavity, 9 g compute target and 0.40 W average compute allocation. Measure boot, model reads, inference, sleep and updates. Weigh the populated assembly. Check the [I0 datasheet](https://www.st.com/resource/en/datasheet/stm32n657i0.pdf) for simultaneous camera, storage, microphone and sensor pins. The [Discovery kit](https://www.st.com/resource/en/data_brief/stm32n6570-dk.pdf) has a different package and more memory.
- **Example storage map.** Reserve 1 MiB for boot and recovery, 6 MiB each for active and fallback application/model images, 1 MiB for settings and 2 MiB spare. Total 16 MiB. Measure the signed image, erase geometry and update metadata before adopting the layout. Test interrupted updates on the bench.

| Live data | Assumption | Bytes |
|---|---|---:|
| Two cameras and cue | [Existing frame calculation](#work-per-frame) | 696,448 |
| Voice sample buffer | 1 s × 16,000 samples/s × 2 bytes, mono after PDM conversion | 32,000 |
| Motion history | 2 s × 100 Hz × 6 axes × 2 bytes, without timestamps | 2,400 |
| **Raw buffer floor** | Excludes classifier features, timestamps, DMA buffers, model tensors, firmware and stacks | **730,848** |

Profile the worst overlap of vision, gesture and speech. Start with a proposed 20% internal SRAM reserve after all live allocations. Fit the model on the actual accessible banks. Move cold buffers to PSRAM only if timing holds. For a future assistant, even a hypothetical one-billion-parameter model at four bits per weight needs 500 MB for weights alone. The first local voice interface is a small command classifier.

[↑ Contents](#contents)

## Gesture and voice controls

**Interaction goal** · Look at a part, deliberately request help, see one cue, then dismiss it. Keep audio output deferred. A microphone for commands does not require a speaker or an external pod.

```mermaid
flowchart TD
    A[Idle • mic power off] --> B{Deliberate input}
    B -->|Short press or trained tap| C[Request one visual cue]
    B -->|Hold with privacy switch enabled| D[Mic on and visible capture indicator]
    D --> E[Local command recognition]
    E --> F[Release or timeout • mic off and clear samples]
    F --> G{Confident and permitted?}
    G -->|Yes| H[Show preview or dismiss]
    G -->|No| I[No action]
    C --> H
    H --> J[Cancel, timeout or tracking loss]
    J --> A
    I --> A
```

| Input | Proposed behaviour | Main failure and fallback |
|---|---|---|
| Physical control | Short press requests a cue. Hold to speak. A separate latching privacy control cuts sensor power. | Test whether pressing shifts the tip. Provide an accessible wired button on the bench. |
| Tap or head gesture | Use the IMU for a double tap to repeat a cue. Offer a deliberate nod only while a harmless preview is visible. | Walking, chewing and adjusting the band can look like gestures. Reject ambiguous motion and allow disabling gestures. |
| Hand gesture | In an explicitly enabled session, reuse the scene camera for a pinch to advance or an open palm to dismiss. | Hands may leave the camera field or obscure the part. Require a stable pose and release before repeating. Benchmark added compute before enabling. |
| Gaze | Highlight the likely object when confidence is high. | Looking is not consent. Never send, pay, record or delete based on gaze or gesture alone. |
| Voice | Hold for “show”, “next”, “repeat”, “back” or “cancel”. Recognize locally. Keep wake-word mode disabled initially. | Reject unknown speech. Let the wearer cancel by button. Confirm consequential actions separately on a trusted interface. |

### Internal input hardware

- **Motion.** [ST LSM6DSV16X](https://www.st.com/en/mems-and-sensors/lsm6dsv16x.html), 2.5 × 3 × 0.86 mm, combines accelerometer and gyroscope. Mount on a rigid ear-junction island and calibrate axes after refitting. Use one IMU for gesture and pose where timestamps allow. Its presence does not establish gesture accuracy.
- **Voice.** [Infineon IM72D128](https://www.infineon.com/part/IM72D128), 4 × 3 × 1.2 mm, supplies digital PDM. Route a protected acoustic opening toward the mouth. Verify wind noise, skin and hair obstruction, clock routing and PDM-to-PCM conversion. Test the Discovery kit mic first. A hidden port still needs a physical sound path.
- **Fit.** Both packages occupy 19.5 mm² of the 20 × 10 mm junction footprint. This is shared with existing electronics. Include flex, port gasket, isolation, wiring, switch and indicator in the 5 g junction trial. Keep the loop silhouette unchanged. No full assembly fit is proven.
- **Privacy.** Tie visible capture indication to hardware enable. Mute or loss of permission must stop capture even if software stalls. Never retain raw voice, eye frames or gesture clips by default. Do not interpret a privacy cut as a command. Keep optical shutdown independent.

### Combined acceptance test

Use a monitor preview with optical output disabled. Compare button, gesture and voice for the same task. Include both band positions, background speech, walking, wind, hair contact, gloves, low light, camera loss and a hardware mute mid-command. Measure missed commands, unintended actions per idle hour, response time, tip drift, peak RAM and battery-side energy. Reject any capture after hardware mute or stale action after cancellation. Keep the button available if recognition fails. Log only aggregate results in the [memory and input worksheet](engineering/prototype-1/input-memory-trials.csv).

**Status** · Component shortlist, nominal layout and test plan only. Boot, simultaneous interfaces, local inference, input reliability, battery draw and heat remain unmeasured.

[↑ Contents](#contents)

## Environmental sensing

**Prototype 1 decision** · Start with one outward colour camera, the existing six-axis motion sensor and an ambient light sensor. Use a known tabletop plane for depth. Reserve room for an optional time-of-flight (ToF) sensor only if the plane fails on raised objects. The eye camera stays at the tip. No new pod, second arm or protruding lens is proposed.

[![Scaled junction sensor layout and side view of the arm obstructing the camera](engineering/prototype-1/environment.svg)](engineering/prototype-1/environment.svg)

### Fit without changing the silhouette

Use the [existing junction](engineering/prototype-1/dimensions.md) of 24 × 14 × 9 mm outside, 20 × 10 × 5 mm usable and 5 g dummy mass. **Assumption to verify** · Orient the 20 mm dimension vertically and the 5 mm axis forward. A 20 mm side wall cannot substitute for a forward-facing window. Confirm the real normal, taper and head clearance on C1 and C2.

| Front projection | Area |
|---|---:|
| Camera + light sensor + shared IMU and mic | 34.80 mm² |
| Optional multizone ToF | 19.20 mm² |
| Reserved 6 × 4 arm exit including the fibre and gaze wiring | 24.00 mm² |
| Remaining gross area with ToF | 122 of 200 mm² |

The remaining area is fragmented. It must also house the hardware capture indicator, controls, interconnects, baffles and optical keep-outs. A 2.4 mm camera on a proposed 0.8 mm board leaves 1.8 mm of depth before the window, solder, backing and tolerance. Keep the central passage clear with a cutout or separate rigid-flex sections. Use flush, optically suitable windows and preserve the mic port. The outside outline can stay fixed, but the surface needs openings. The rear processor board cannot donate space to this junction.

**First failure to test** · In the drawing the camera centre is 5.95 mm above the top of the arm. A ray looking 10° down reaches arm height after 5.95 / tan(10°) ≈ **34 mm**. If it still overlaps the arm laterally, the camera sees the arm instead of the table. The depth sensor is lower and faces the same problem. Test the full field with a physical arm and tab. Try moving the lens toward the outer edge within the existing shell. Tilting a camera changes the view direction but cannot remove an obstruction along the same ray. If the task area stays hidden, reject this mount and keep the camera off-board for the demonstration.

### Miniature colour cameras

| Camera | Published specifications | Use in ARIS |
|---|---|---|
| [OMNIVISION OVM9724](https://www.ovt.com/products/ovm9724/) | 3.9 × 2.9 × 2.4 mm, 1280 × 720 at 30 fps, cropped VGA at 60 fps, one MIPI data lane | First packaging reference. Check whether extra detail helps distinguish nearby parts. Compare full-frame downscaling with cropping because cropping can remove hand gestures. |
| [OMNIVISION OVM7692](https://www.ovt.com/products/ovm7692/) · [module dimensions](https://www.ovt.com/press-releases/omnivision-launches-new-vga-cameracube-device-for-mobile-and-notebook-markets) | 2.8 × 3.2 × 2.5 mm, 640 × 480 colour, parallel DVP or MIPI | Smaller face, slightly taller. Compare when space is tight. This is a legacy reference. Verify sourcing, supported output formats and drivers before board layout. |

Neither module is a confirmed purchase. Ask for the actual lens field, focus at 0.3–1 m, chief-ray limits through a flush window, exposure timing and module orientation. The OVM9724 is marketed for medical imaging. Verify real task distances before adopting it. A 720p frame holds three times as many pixels as VGA. Start with a 320 × 320 inference buffer, preserving aspect ratio and tracking the crop transform for gaze mapping.

### Depth and distance

Depth is the result we need. ToF is one way to obtain it. A range measurement cannot identify the object by itself.

| Approach | What it provides | Decision |
|---|---|---|
| One RGB camera + known plane | Intersect a calibrated viewing ray with the table. A printed reference of known size establishes scale. | First test. No emitter. Fails for unknown heights and moving surfaces. |
| Monocular learned depth | Estimate relative order from the existing image. | Compare only if the detector leaves compute and RAM headroom. Validate metric scale separately. |
| Stereo or motion parallax | Triangulate from two calibrated viewpoints. | A second outward camera needs a clear baseline and synchronized exposures. Motion needs translation and a stable scene. The inward gaze camera cannot serve as the second scene camera. |
| [ST VL53L4CD](https://www.st.com/resource/en/datasheet/vl53l4cd.pdf) | 4.4 × 2.4 × 1 mm, one range, 18° diagonal, up to 1.2 m | Trial for one isolated target. At 0.5 m the nominal cone spans about 158 mm diagonally. Several small parts can share that reading. |
| [ST VL53L5CX](https://www.st.com/en/imaging-and-photonics-solutions/vl53l5cx.html) · [test conditions](https://www.st.com/resource/en/datasheet/vl53l5cx.pdf) | 6.4 × 3 × 1.5 mm, up to 8 × 8 zones, 65° diagonal, up to 4 m under specified conditions | First active-depth comparison for multiple heights. Test 8 × 8 at 15 Hz. At 0.5 m a square 65° diagonal view spans about 450 mm per side, roughly 56 mm per zone on average. Use RGB for fine boundaries. |
| Structured light | Estimate shape from a projected pattern and camera. | Defer because of projector volume, optical alignment and additional emitter assessment. |

The cone and zone sizes are geometric illustrations, not resolution claims. Check dark, reflective and transparent surfaces, daylight, multiple returns and invalid flags. On a fixture compare a bare module with its final cover and isolation gasket. Follow the manufacturer’s cover-glass and emitter instructions. Test interference with the inward camera and display optics. Keep active optics off the wearer pending system review.

### Ambient light and motion

| Candidate | Package in mm | Integration decision |
|---|---|---|
| [TI OPT4001 SOT-5X3](https://www.ti.com/lit/ds/symlink/opt4001.pdf) | 2.1 × 1.9 × 0.6, up to 117 klux | First board. Shield from the indicator and display. Compare against a reference lux meter through the finished window. |
| [TI OPT4001 PicoStar](https://www.ti.com/lit/ds/symlink/opt4001.pdf) | 0.84 × 1.05 × 0.226, up to 83 klux | Smaller backup if the window and assembly tolerances permit. Camera exposure metadata is a fallback for scene changes, not calibrated lux. |
| [ST LSM6DSV16X](https://www.st.com/en/mems-and-sensors/lsm6dsv16x.html) | 2.5 × 3, reserve 0.86 height per ordering table | Reuse the gesture IMU. ST lists 0.65 mA in combined high-performance mode. Calibrate the rigid relationship to the camera. |
| [Bosch BMI270](https://www.bosch-sensortec.com/en/products/motion-sensors/imus/bmi270) | 2.5 × 3 × 0.8 | Alternative, not a second IMU. Bosch lists 685 µA at full output rate. Compare at matched bandwidth and noise before ranking power. |

Smooth ambient readings and use hysteresis to prevent flickering. In glare, suppress a low-contrast cue instead of raising output beyond validated limits. The light sensor is not an eye-safety monitor. The IMU estimates short-term rotation. Correct drift against scene landmarks. It cannot maintain absolute position by itself.

### From scene to one cue

```mermaid
flowchart TD
    R[User request and hardware permission] --> C[Outward camera and capture indicator]
    C --> O[Detect part and image boundary]
    I[Time-stamped IMU] --> P[Estimate camera pose]
    C --> P
    O --> D[Table plane or validated depth zone]
    P --> D
    D --> G{Gaze and object agree?}
    E[Eye camera calibration] --> G
    G -->|No| X[Clear or request confirmation]
    G -->|Yes| L{Fresh, visible and permitted?}
    A[Ambient light and occlusion checks] --> L
    L -->|No| X
    L -->|Yes| V[One arrow on the monitor preview]
```

**Interfaces.** Route scene MIPI to the rear ISP. Verify the STM32N657I0 pin map, lane timing and simultaneous analogue eye-camera bridge before committing. Use I²C for light and optional ToF, SPI for motion and PDM for the existing mic. Check bus voltages, switching noise and flex integrity. Timestamp at exposure and data-ready, calibrate the RGB-to-depth and camera-to-eye transforms, and invalidate a depth sample after motion if it no longer aligns.

**Power and privacy.** Measure idle, camera-only and added-depth battery power over the same script. For a single 2.8 V ToF trial supply, every 10 mA average adds 28 mW at that rail before conversion losses. The original battery leaves about 1.03 W after the compute target for **all** remaining loads. Weigh the complete junction against 5 g. Gate scene capture and active ranging with hardware permissions. Discard raw images after processing and log aggregate outcomes only.

### Sensor acceptance test

[Download the C1 and C2 sensor worksheet](engineering/prototype-1/environment-trials.csv)

1. Mount a real arm, dummy guide and test camera on a headform. Measure blocked target area at 0.3, 0.5 and 1 m before and after refitting. Keep the display disabled.
2. Run the same tray with the known plane, single-zone and multizone depth. Compare correct selections, false cues and abstentions with flat parts, raised objects, glare, shadows and moving hands. Record median absolute range error only where ground truth exists.
3. Repeat a head turn with and without motion correction. Measure preview drift, timestamp skew, stale cues and latency. Cover the camera, disconnect the depth stream and operate the privacy switch. Reject continued capture after disable or a cue anchored to lost data.
4. Add depth only if it reduces errors on objects of different heights without unacceptable cost in power, heat, placement or latency. If the plane wins for the first task, leave the footprint unpopulated.

**Status** · Nominal geometry and proposed trials. No assembled fit, sensor accuracy or thermal performance has been demonstrated.

[↑ Contents](#contents)

## Battery and power

[![Original battery versus the 20 percent option](engineering/prototype-1/retinal.svg)](engineering/prototype-1/retinal.svg)

| Zone | Trial usable box in mm | Volume in cm³ | Dummy mass |
|---|---|---:|---:|
| Tip | 14 × 5 × 4 | 0.280 | 3 g |
| Ear junction | 20 × 10 × 5 | 1.000 | 5 g |
| Compute and storage | 40 × 16 × 4 | 2.560 | 9 g |
| Battery | 40 × 16 × 4 | 2.560 | 12 g |
| Power and controls | 38 × 16 × 4 | 2.432 | 5 g |
| Frame, liner and connections | Distributed | — | 26 g |
| **Trial total** | **Five separate spaces** | **8.832** | **60 g** |

Reducing the battery share from 29% to 20% releases **0.7936 cm³ in the rear band** before wiring and partitions. The optical tip stays the same size. At an illustrative 350 Wh/L and 80% usable energy, runtime falls by 31%.

| Battery option | Nominal energy | 0.5 W load | 1 W load | 2 W load |
|---|---:|---:|---:|---:|
| Original | 0.896 Wh | 86 min | 43 min | 21.5 min |
| Compact | 0.618 Wh | 59 min | 29.7 min | 14.8 min |

The compact option allows about 0.99 W average for a 30-minute demonstration. Confirm actual pack size, peak current and system draw before choosing.

[↑ Contents](#contents)

## ARIS Cove

**A home for ARIS between uses.** Set the band down in one motion. The crescent locates the rigid control bay over the charging seat while the optical tip floats above a recessed well. A short arc of light on the base acknowledges placement, then fades so it can live beside a bed. Cove is a working name and a design direction open to revision.

[![ARIS Cove charging pad with soft band supports and a suspended optical tip](engineering/prototype-1/cove.svg)](engineering/prototype-1/cove.svg)

### A pad shaped around the device

| Moment | Proposed behaviour | Engineering requirement |
|---|---|---|
| Set down | A shallow guide at the loop and a soft saddle under the rear band find the correct position. | Locate on rigid sections. Avoid clamping the flex links, loading the cell or touching the HOE. Test the raised C1 and level C2 arcs with replaceable inserts. |
| Settle | A single moving segment acknowledges correct seating. A double pulse requests reseating. | Disable optical output and capture on docking. Enable power transfer only after receiver detection and checks for obstruction and faults. |
| Rest | The base briefly displays progress when tapped. An unbroken arc indicates ready. No continuous bedside glow. | Use charger status for charging and done. A percentage requires a validated fuel gauge and a communication path to the pad. Faults must be distinct without relying on colour alone. |
| Lift | Remove ARIS with one hand. The pad returns to idle. | End transfer on removal. Retain hardware privacy settings. Require a deliberate request before capture or optical output. |

**Commercial concept.** Put the power connection under the base with a recessed cable channel. The wearer never plugs a cable into ARIS. Start with one common electronics base and a replaceable, washable passive seat. Keep the shell serviceable and evaluate a replaceable charging insert before committing to tooling. Compare first-try docking, noise, light at night, cleaning, grip, manufacturing yield and replacement cost. No portable battery is assumed in the pad.

### Charging architecture

```mermaid
flowchart TD
    A[External supply under pad] --> B[Pad controller and transmitter]
    B --> C{Aligned and allowed?}
    C -->|No| D[Disable transfer and signal fault]
    C -->|Yes| E[Receiver coil in controls bay]
    E --> F[Single-cell charger and power path]
    T[Cell temperature and pack protection] --> F
    F --> G[Protected cell in adjacent rigid bay]
    F --> H[Ready or fault status]
    I[Dock detection] --> J[Disable capture and optical output]
    I --> B
```

| Approach | Candidate | Decision |
|---|---|---|
| Inductive pad | [Analog Devices LTC4124](https://www.analog.com/en/products/ltc4124.html) combines a wireless receiver and charger with 10, 25, 50 and 100 mA choices and a thermistor input. | Preferred contactless experiment. Try the vendor evaluation pair off-device. The receiver needs a compatible transmitter. No claim of Qi compatibility. |
| Recessed contact pad | [TI BQ25180](https://www.ti.com/product/BQ25180) single-cell charger with programmable limits, power path and temperature monitoring. | Same one-motion experience if inductive losses or coil depth are excessive. Adds exterior contacts. Test contamination, sweat, corrosion and wet-contact lockout. |
| Standard wireless ecosystem | [TI wearable wireless-power study](https://www.ti.com/lit/ml/slyt570/slyt570.pdf) | Compare alignment tolerance, receiver stack and interoperability. Do not promise compatibility based on coil diameter alone. |

**Receiver fit.** Reserve a trial Ø14 mm region in the 38 × 16 × 4 mm controls bay, leaving just 1 mm on either side. Check the combined coil, ferrite, PCB, receiver, adhesives, clearances and outer-wall gap in section. Keep it off the pouch and avoid overlap with the compute spreader. The existing privacy and independent optical controls still need space and priority within the 5 g controls allowance. The Ø14 mm mark is a space reservation, not a selected coil.

**Charge time.** The candidate pack below lists 0.2C recommended charge (34 mA) and 0.5C maximum (85 mA). Of the LTC4124 settings, 25 mA is the first conservative supplier-review candidate. At 25 mA, 170 / 25 = **6.8 hours** of ideal constant-current equivalent for a full nominal refill. Taper, charge termination, thermal pauses and running loads change actual time and delivered capacity. A 15-minute rest adds at most 6.25 mAh at that current before losses, about 3.7% of nominal capacity. The 100 mA setting exceeds this pack’s stated limit. Confirm the [charger timing and termination behaviour](https://www.analog.com/media/en/technical-documentation/data-sheets/ltc4124.pdf) against the final pack. No fast-charge claim.

[↑ Contents](#contents)

## A 60 g ARIS for a 16-hour day

**Design target, not prototype results.** Aim for 60 g ready to wear and hold 5 g for integration. Test 16 hours with two hours of active assistance, the display dark between requests and no phone or solar credit. Preserve the [C1 and C2 geometry](engineering/prototype-1/dimensions.md), including the single ear loop, 240 mm rear arc, 20 × 10 mm rigid sections, 2 mm liner, 100 mm arm and 12/15/53 mm flex regions. Early studies remain alternatives. This budget includes previously unplaced optics and audio.

[![Four mass scenarios with a 60 gram target and 65 gram ceiling](engineering/prototype-1/wake/mass.svg)](engineering/prototype-1/wake/mass.svg)

### Where every gram goes

| Assembly | Target | What is included and how to test it |
|---|---:|---|
| Structure and fit | 22 g | Start with 12 g for the shell and spine, 4 g for pads, 3 g for flex and fasteners and 3 g for shielding and heat spreading. Compare with the original 26 g fixture allowance. |
| Protected battery pair | 16 g | 8 g per 38 mm arc × 15 × 5 mm assembly including tabs, protection and retention. At 400 mAh and 3.85 V each needs 192.5 Wh/kg and about 540 Wh/L at assembly level. Obtain maximum aged dimensions and mass. |
| Rear electronics | 8 g | Populated 21 × 14 mm HDI board, compute, memory, regulators, safety circuits and receiver coil with ferrite. |
| Ear junction | 5 g | Both faces of the 19 × 9 mm sensor board, windows, microphone, ESP32-C3, antenna and matching network. Verify the radio location and total thickness. |
| Optical train | 7 g | Source, driver, relay, guide, eye camera, bridge, optical mounts and alignment hardware. This is the most uncertain allocation. The whole engine has no verified placement. |
| Internal audio output | 2 g | Transducer, amplifier and mount. Omit from the first silent fixture and substitute a dummy weight. |
| **Fully equipped** | **60 g** | **65 g maximum including all adhesives, coatings and production tolerances. Count every part once.** |

**Useful trade.** Keep the original 26 g structure and the remaining target parts and the total is 64 g. That version deserves a test if it holds alignment better. With 18 g of batteries the same version reaches 66 g. The 70 g stress case in [mass.csv](engineering/prototype-1/wake/mass.csv) also increases board, sensor and optics mass. Do not solve an overrun by shaving the liner, battery allowance, electrical insulation or safety hardware.

**Three routes through the same outer shape**

1. **Ribbed polymer shell.** Compare thin ribs against uniform walls using equal outside dimensions. For a 12 g shell and spine allowance, an illustrative 1.2 g/cm³ polymer permits 10 cm³ of solid material. Export actual solid volume from CAD and multiply by the selected grade density. Print test sections and measure twisting and creep under a representative load.
2. **Hybrid frame.** Try a narrow spring strip for retention with rigid polymer islands. Keep the optical datum rigid and keep metal away from the antenna and charging field. Test slip, sweat, fatigue, fastener pull-out and electrical isolation. A metal spine earns its mass only if it replaces other structure or improves measured alignment.
3. **Shorten the load arm.** Keep the tip visually identical. Move drivers or source mass toward the junction only if optical throughput and alignment survive. Moving 3 g from 100 mm to 25 mm forward of a nominal ear pivot reduces static gravitational moment by 2.21 mN·m with the arm horizontal. Actual pressure depends on all pad reactions. Measure before adding any counterweight.

**Comfort trial.** Build inert C1 and C2 fixtures at 60 and 65 g. Use the existing [fit protocol](engineering/prototype-1/comfort.md) at 145, 155 and 165 mm widths. Record mass, centre of mass, clamp force, pressure map, tip drift after turning, repeated placement, pad slip and interference with hair. Compare equal-mass layouts before judging weight alone. For later supervised fit trials, include different head and ear shapes, stop on discomfort and record removal reasons. A comfortable 65 g unit may outperform a front-heavy 58 g one. No single mass proves comfort.

### Dual processors without a larger board

[![The SG2002 RTC controller filters wake events before the main Linux domain starts](engineering/prototype-1/wake/wake.svg)](engineering/prototype-1/wake/wake.svg)

**First choice** · Use the RTC-powered 8051 inside the SG2002 as supervisor and the Linux application domain for vision and Glass OS. The [Milk-V 8051 guide](https://milkv.io/docs/duo/getting-started/8051core) describes timers, interrupts and mailbox communication. The [SG2002 documentation](https://stm32world.com/images/3/39/SG2002_Datasheet_V1.0_EN.pdf#page=30) describes RTC supply sequencing. Retaining the RTC domain differs from disconnecting the entire chip. Verify accessible pins and rail states on the exact board.

| Supervisor | Footprint change | Published reference and decision |
|---|---|---|
| SG2002 RTC 8051 | None inside the existing 9 × 9 × 0.9 mm package | Measure RTC, DDR retention and regulator losses together. No verified ARIS sleep current or wake latency. |
| [ESP32-C3](https://documentation.espressif.com/esp32-c3_datasheet_en.pdf) | Reuse planned 5 × 5 mm radio | Typical 5 µA deep sleep with timer and RTC memory. Use a separately powered C3 to request a sequenced cold start if retained sleep fails. Check boot pins, firmware ownership, wake signalling and back-power through SPI. |
| [STM32U031](https://www.st.com/resource/en/datasheet/stm32u031g8.pdf) | Extra [2.55 × 2.34 mm WLCSP27](https://www.st.com/resource/en/datasheet/stm32u031f8.pdf#page=106) plus support parts | 630 nA Stop 2 with RTC. Independent wired supervisor if the C3 cannot arbitrate startup. No board space credited. |
| [Nordic nRF54L15](https://www.nordicsemi.com/products/nrf54l15) | Extra [2.4 × 2.2 mm CSP47](https://docs.nordicsemi.com/r/bundle/ps_nrf54l15/page/chapters/ordering_info.nrf54l15/doc/ordering_info.html-unique_1263007261) | About 0.8 µA system off with timer wake. Consider only if BLE is useful. Connected BLE draws separately and this cannot replace Wi-Fi. |

Sleep numbers refer to different retained functions and exclude external loads. Even 5 µA at 3.3 V for 16 hours is only 0.264 mWh. The bigger question is whether the main system really sleeps.

1. **Quiet.** Treat the display as off. Keep the physical wake control, privacy switch, RTC and selected [IMU interrupt](https://www.st.com/resource/en/application_note/an5763-lsm6dsv16x-alwayson-3axis-accelerometer-and-3axis-gyroscope-with-embedded-machine-learning-core-and-qvar-detection-stmicroelectronics.pdf#page=49). Gate cameras and microphones. A tap can arm voice capture. Continuous wake-word detection needs its own measured audio budget.
2. **Filter.** Reject routine walking motion. Latch reason and timestamp before waking Linux. Coalesce repeat interrupts. Give deliberate button presses priority. A [Duo 256M developer](https://community.milkv.io/t/duo256m-wakeup-from-deep-sleep/3543) reported unintended wakes after enabling deep sleep. Treat that as a test case.
3. **Assist.** Resume, verify tracking and permissions and show only a current cue. Navigation time counts as active until tested otherwise. Keep optical enable inhibited during reset, lost tracking and faults through independent hardware.
4. **Return.** Blank first, finish storage writes, quiesce DMA and peripherals, acknowledge the supervisor and enter sleep. On missing acknowledgement keep optics off and follow the board's fault sequence. Compare idle suspend, suspend-to-RAM and sequenced cold boot. If deeper sleep saves 50 mW but adds 1.5 J per transition, its energy break-even is 30 seconds. Measure both numbers and UI delay.

**Connected option.** [Espressif's shielded test](https://docs.espressif.com/projects/esp-idf/en/latest/esp32c3/api-guides/low-power-mode/low-power-mode-wifi.html) reports 0.62 mA at DTIM3 with automatic light sleep, about 2.05 mW at 3.3 V. Deep sleep disconnects. Real access points, retries and application traffic matter. Hosted Wi-Fi alone does not guarantee notification delivery while Linux sleeps. Validate an independent notification client and wake line or sync on request. Do not promise instant messages in offline mode.

### The 16-hour energy test

[![A mixed day and four changes that break the reserve target](engineering/prototype-1/wake/day.svg)](engineering/prototype-1/wake/day.svg)

[Interactive calculator source](engineering/prototype-1/wake/index.html) · Open the file locally with [model.js](engineering/prototype-1/wake/model.js) beside it. [Scenario results](engineering/prototype-1/wake/cases.csv) · [Reproduce with Node](engineering/prototype-1/wake/study.cjs)

**All inputs below are battery-side design assumptions.** 800 mAh × 3.85 V gives 3,080 mWh nominal. Assume 80% usable and separately test 80% remaining capacity after ageing. Holding 10% of usable energy in reserve gives 2,217.6 mWh fresh and 1,774.08 mWh aged. Count conversion losses once. No solar or accessory energy is included.

| Mixed day | Assumed battery draw | Energy |
|---|---:|---:|
| 14 hours quiet | 25 mW | 350 mWh |
| 60 minutes guidance | 650 mW | 650 mWh |
| 30 minutes voice and vision | 850 mW | 425 mWh |
| 30 minutes quick cues | 480 mW | 240 mWh |
| 120 transitions | 1.5 J extra per wake and return above quiet baseline | 50 mWh |
| **16 hours** | **107.2 mW average** | **1,715 mWh** |

Only **59.08 mWh** remains above the aged reserve. Quiet power must stay below **29.22 mW** for this trace. Trial ceilings within 25 mW are 10 for RTC and retained memory, 4 for radio, 2 for motion and button logic, 5 for regulation and leakage and 4 unassigned. At 40 mW quiet the reserve fails. At 25 mW quiet, 142 extra 1.5 J wakes also exhaust the margin. Three active hours under the same task mix need about 2,348 mWh and exceed even the fresh reserve target. Continuous 480 mW operation gives only 5 h 08 min fresh before the extra reserve.

**Decision tests.** On an off-body fixture, log battery input through 1,000 wake cycles per mode and repeat the day trace with the radio disconnected, associated and reconnecting. Measure quiet average, false and missed wakes, excess transition joules, p50/p95/p99 button-to-first-valid-cue time, rail dips, storage integrity and temperatures. Initial interaction goal is p95 under 500 ms for a resumed local cue. Check cold boot separately. Use the complete trace integral to validate the model. Accept all-day operation only after repeatable 16-hour tests with reserve, no lost deliberate wake or unsafe output and a documented workload.

### Standards and release evidence

Ask a qualified lab to determine editions and applicability for each market and final architecture. These are engineering references. ARIS has no certification or exposure clearance.

- [ISO 9241-210](https://www.iso.org/standard/9241-210) guides iterative user testing. Measure recognition time, misread cues, interruption rate, physical comfort and successful dismissal under varied lighting.
- [IEC 63145-22-10](https://webstore.iec.ch/en/publication/62258) informs see-through AR optical measurements. Map field, contrast and uniformity over pupil positions, daylight and repeated fitting. Resolve applicability for the proposed guided optical system.
- Evaluate [IEC 60825-1](https://webstore.iec.ch/en/publication/3587) for a laser design and [IEC 62471](https://webstore.iec.ch/en/publication/7076) for relevant LED and other incoherent sources. Include eye-tracking illumination and scan faults. Keep powered optical tests on instruments and artificial eyes until independent assessment.
- Review [IEC 62133-2](https://webstore.iec.ch/en/publication/32662) for portable lithium cells and packs and [IEC 62368-1](https://webstore.iec.ch/en/publication/69308) for equipment safeguards. Verify charging, thermal faults, accessible surfaces, drop, sweat and flex fatigue. Arrange separate market-specific RF, exposure and EMC assessment with the actual antenna.

## Standalone power heat and storage

**Aim for 8 GB of local storage.** Quote the SG2002 first for its smaller body and compare the SG2000 if the working set needs 512 MB. Both layouts below keep the 21 × 14 mm board, 38 × 16 × 4 mm controls cavity, two curved battery targets and original silhouette. They move Wi-Fi to the reverse of the existing ear-junction board. This is a design proposal. No ARIS board has been routed, assembled or measured.

### How much storage should ARIS carry?

ARIS should boot, answer simple commands, show Glass OS, guide a saved walk and keep personal notes when a phone and a network are unavailable. Budget for two system images so an interrupted update can roll back. Avoid automatically saving raw eye, microphone or camera streams.

[![Storage budgets in MiB for 1, 2, 4 and 8 GB with core and daily workload thresholds](engineering/prototype-1/field/capacity.svg)](engineering/prototype-1/field/capacity.svg)

| Local content, MiB | Core build | Daily build | How to validate |
|---|---:|---:|---|
| Recovery and boot | 128 | 256 | Cold boot and interrupted update |
| Glass OS, A and B slots together | 768 | 1,024 | Measure both signed compressed images including drivers |
| Launcher and applications | 256 | 512 | Install the actual supported applications |
| Vision, voice and language assets | 512 | 896 | Load one task model at a time and profile peak RAM |
| Aris poses, fonts and sounds | 256 | 512 | Check decoded sprite cache and frame time |
| Offline maps and routes | 512 | 1,536 | Export representative areas with indexes and multiple zoom levels |
| Private notes and messages | 256 | 512 | Test export, deletion and user-set limits |
| Temporary files and bounded logs | 128 | 256 | Repeat update and verify automatic cleanup |
| **Total** | **2,816** | **5,504** | **Planning allowances, replace with measured file sizes** |

The budget is floor(0.8 × advertised decimal bytes / 1,048,576). The 20% reserve is a project choice for overhead, wear and growth. Recalculate from actual host-visible capacity before partitioning. The daily build needs about **7.21 decimal GB** with this policy. At 8 GB it leaves **599 MiB beyond the reserve**. A 4 GB core build leaves 235 MiB. Neither profile includes desktop applications, large generative models or a personal video library. At a hypothetical 8 Mbit/s, ten minutes of video alone uses about 572 MiB. If those become requirements, evaluate 16 GB or more with fresh package and power checks. Storage cannot substitute for working RAM or prove that navigation tracking works.

| Tier | Example and body | Decision |
|---|---|---|
| About 1 GB | [XTX XTSD08GLGEAG](https://xonstorage.z8.web.core.windows.net/pdf/xtx_xtsd04glgeag_xonjuly20_20_link.pdf#page=3), 8 Gbit SD NAND, 8 × 6 mm | Small recovery or demo build. Check actual SD capacity and boot. 8 Gbit is not 8 GB. |
| 2 GB | [Macronix 2 GB eMMC](https://www.macronix.com/Lists/Datasheet/Attachments/9114/MX52LM02B11%2C%203V%2C%202GB%2C%20v1.6.pdf#page=7), 11 × 10 mm | Larger footprint than the proposed 8 GB option. Its 1,525 MiB policy budget misses the core build. |
| 4 or 8 GB | [FORESEE subsize eMMC 5.1](https://www.longsys.com/products/embedded-storage/embedded-storage/subsize-emmc.html), 153 balls, **9 × 7.5 × 0.8 mm** for both | Request both quotes. Choose 8 GB if electrical, software, cost and power checks pass. Confirm order codes, ball maps, maximum height, endurance, sleep current and supply before layout. |

### Fitting eMMC and direct Wi-Fi

[![SG2002 and SG2000 front and back, eMMC placements and a proposed radio on the sensor board](engineering/prototype-1/field/placement.svg)](engineering/prototype-1/field/placement.svg)

The 67.5 mm² package replaces the 25 mm² NAND in the [128 MiB experiment](#two-layouts-for-the-same-shell). The extra 42.5 mm² forces a new placement in this study. The scripts check 0.5 mm minimum nominal body gaps and edge margins, using the same datum through both faces. The radio and two I/O rectangles have not been proven electrically or mechanically relocatable.

| Check | [SG2002](https://milkv.io/chips/sg2002) | [SG2000](https://milkv.io/chips/sg2000) |
|---|---|---|
| Package and memory | 9 × 9 × 0.9 mm, 256 MB | 10 × 10 × 1.3 mm, 512 MB |
| Front / back assigned area | 214 / 221.5 mm² | 208 / 226.5 mm² |
| Move to 19 × 9 mm junction underside | 5 × 5 mm radio | Radio plus two 2 × 5 mm I/O groups |
| Nominal room within 1.35 mm front height | 0.45 mm | Only 0.05 mm |
| eMMC integration | [SG2002 boot and shared I/O supply notes](https://stm32world.com/images/3/39/SG2002_Datasheet_V1.0_EN.pdf#page=14) make this conditional. Leave SD0 card disconnected. Validate 1.8 V I/O, power sequencing, boot straps and four-bit operation before buying a PCB. | [Milk-V Duo Module 01](https://milkv.io/duo-module-01) demonstrates SG2000 with eMMC and Wi-Fi. That complete 25 × 25 mm module exceeds the ARIS board. |

**Storage checks.** The 0.8 mm eMMC has 0.25 mm remaining in the 1.05 mm back allowance before tolerance checks. Confirm low-speed ROM boot first and negotiate only modes supported by the host. Test power cuts during updates, suspend current, write bursts, actual storage capacity and the recovery path with no removable card. A shared lead count does not establish a compatible footprint. Keep the coil separate. The PCB stack still uses 0.4 + 1.35 + 0.8 + 1.05 + 0.4 = 4 mm.

**Wireless checks.** Both plans use the external [ESP32-C3FH4X](https://documentation.espressif.com/esp32-c3_datasheet_en.pdf) over SPI with [Espressif's Linux hosted driver](https://github.com/espressif/esp-hosted-linux/blob/master/docs/reference/supported-hardware.md). This gives a direct 2.4 GHz Wi-Fi and BLE candidate without occupying SD0. Port and test the driver on each Linux image. The prior C3 is the same radio, now moved. Do not credit onboard Wi-Fi to either processor. Cellular coverage remains outside the design.

- Test the existing sensor board in a 20 × 10 × 5 mm fixture. The radio sits behind the depth-sensor area. Check solder access, acoustic ports, window clearance, crystal, bypass parts and matching network. Test camera, ToF and microphone noise during transmit. Keep the antenna clear of ferrite, battery metal and the wearer on an air-facing rigid section. **No antenna volume has been demonstrated.** If the RF path or junction temperature fails, reject this layout.
- Use direct Wi-Fi for network requests, batch transfers with user consent and allow the radio to sleep between them. Test notification delay and reconnect cost. Keep offline tasks available when the radio is off.
- The [C3 electrical table](https://documentation.espressif.com/esp32-c3_datasheet_en.pdf#page=57) gives 335 mA peak TX for 802.11b at 21 dBm, 276 mA for HT20 MCS7 at 18.5 dBm and 84 mA RX for HT20. At 3.3 V that is 1.106 W, 0.911 W and 0.277 W at the radio rail. These peaks size the supply. Measure average draw separately. Check droop at the far end of the flex during simultaneous eMMC writes and association.

### Published power and heat evidence

[![SG2002 typical chip power versus SG2000 board measurements with different test boundaries and a thermal reference](engineering/prototype-1/field/power.svg)](engineering/prototype-1/field/power.svg)

| Evidence | Power | Limits |
|---|---|---|
| [SG2002 preliminary datasheet §2.5](https://stm32world.com/images/3/39/SG2002_Datasheet_V1.0_EN.pdf#page=27) | ~500 mW typical, 1080p encoding plus AI | Chip scenario. ARIS may skip encoding and crop before inference. Test that workload separately. |
| [ETH-PBL SG2000 custom deck](https://github.com/ETH-PBL/ROS2-on-RISCV-MilkV-Duo-S) | Linux idle 443 mW, ROS 2 start 534 mW, publishing 510 mW at 35–45 Hz, reboot 540 mW with 746 mW peak | Instrumented board at 5 V with a Keysight N6705C, about 1 kHz sampling. Includes board overhead. No ARIS optical load. |

**No matched thermal or efficiency winner.** The SG2002 table reports junction-to-ambient resistance of 20.3 °C/W in still air on a JEDEC 2s2p board. A 0.50 W dissipation gives about 10.15 °C junction rise under that reference condition only. The skin-facing liner, battery and enclosed junction temperatures cannot be inferred from it. No directly comparable SG2000 measurement was verified. Test both with identical materials, workloads and ambient conditions. Keep the spreader on the air side of the compute region and away from the pouch and coil. Avoid assumptions that package size predicts heat.

**Runtime decision.** The pair's modeled 2.464 Wh usable gives a five-hour limit of 492.8 mW for everything. At a 480 mW target, if other rails use 120 mW and overall conversion efficiency is 90%, compute gets 312 mW at its rail. Example only. A sustained 500 mW processor scenario would miss that target. Neither public figure is a measured ARIS battery draw. Reserve low-duty operation for simple cues and turn off the encoder if local inference needs no recording.

**Matched bench test.** Use a current-limited bench supply and inert headform. First compare processor boards with the same input clip, model, frame rate, Linux services and display sink. Then measure the complete system at battery input. Match ambient, signal level and transfer bytes. Log mean and peak draw separately, plus temperature rise above ambient at the package, liner, case, radio region and both cell ends. Repeat at least three times for 30 minutes or until stable, recording any throttling. An OTA run with Wi-Fi off uses a local staged file. Retain raw traces and report frame latency alongside energy. Establish exposure and surface limits with qualified review before any powered wear trial.

[30-case blank test log](engineering/prototype-1/field/bench.csv) · [Placement coordinates](engineering/prototype-1/field/placement.csv) · [Storage profiles](engineering/prototype-1/field/profiles.csv) · [Margins](engineering/prototype-1/field/capacity.csv) · [Rebuild with Node](engineering/prototype-1/field/study.cjs)

## Standalone ARIS without a phone

**Prototype choice** · Test the **256 MB SG2002** first with local storage, a small Linux image, a dedicated Glass OS interface and direct Wi-Fi. Compare the **512 MB SG2000** on the same workloads before making a custom board. Keep the [N6 design](#hdi-and-glass-os-memory) as the low-memory control. These are mutually exclusive processor options. None has passed wearable power, temperature, camera or display tests.

### What still works if you leave the phone at home?

| Scenario | What runs on ARIS | What can interrupt it |
|---|---|---|
| Boot, settings, clock, local notes, app launcher | Boot from local flash, local controls and saved preferences. No companion login at startup. | First setup needs an on-device input method and time source. Verify clock retention. |
| Aris companion | Local wake button, a small command vocabulary, cached animations, readouts and a dismiss action. | No claim of offline general conversation. Rich question answering can use a consented service over direct Wi-Fi. Keep raw microphone and camera streams local by default. |
| A walk through a new city | Store a short route and landmarks. Test local camera and IMU tracking against that route. Hide ground dots on tracking loss. | No GNSS receiver, antenna or city-scale localisation has been placed. A route file alone cannot establish position. Rerouting and fresh maps require a validated location source and data. |
| Messages and live information | Read cached items, draft replies, join Wi-Fi on the device and send after confirmation. | Live messaging and weather need a network and service. No cellular modem or phone tether is assumed. |
| Independent operation | Physical privacy control, optical shutdown, low battery behaviour and a visible offline state. | Keep shutdown independent of Linux. Disable the optical output on fault. The eye-camera bridge, optical driver and audio output still need physical homes. |

[![Eight processor packages compared to scale on 21 by 14 mm boards](engineering/prototype-1/standalone/chips.svg)](engineering/prototype-1/standalone/chips.svg)

### Integrated RAM from 16 MB to 1 GB

RAM is inside each processor package. Flash storage and the rest of the system are separate. The labels follow supplier units. With a 0.5 mm body margin, a 21 × 14 board gives **20 × 13 mm** in plan. The fraction is body area divided by the full 294 mm² face. It excludes lands and escape routing.

| RAM | Processor and source | Body in mm | One face | ARIS decision |
|---|---|---|---:|---|
| 16 MB | [ESP32-S3R16V](https://documentation.espressif.com/esp32_s3_datasheet_en.pdf) | 7 × 7 | 17% | Wi-Fi and BLE built in. Try basic cues and commands with an RTOS. The current MIPI camera path needs a different interface. |
| 32 MB | [ESP32-P4NRW32X](https://www.espressif.com/products/socs) · [P4 family](https://documentation.espressif.com/esp32-p4_datasheet_en.pdf) | 10 × 10 | 34% | MIPI camera and display candidate for a lean RTOS design. Budget a separate radio. Confirm the X revision. |
| 64 MB | [Rockchip RV1103](https://www.rock-chips.com/a/cn/product/RV11xilie/2022/0926/1662.html) | 9 × 9 | 28% | Embedded DDR2 and vision processing. Strong size reference, limited space for our Linux workload. |
| 128 MB | [RV1106G2](https://www.rock-chips.com/uploads/pdf/2022.8.26/191/RV1106%20Brief%20Datasheet.pdf) | 12.3 × 12.3 | 51% | 1 Gbit DDR equals 128 MiB. Only 0.7 mm spare across the allowed width. Verify display output before further work. |
| **256 MB** | [SG2002](https://milkv.io/chips/sg2002) | **9 × 9 × 0.9** | **28%** | Preferred geometry. QFN, 0.35 mm pitch. Bench-test the display mode and simultaneous capture with the selected sensor. |
| **512 MB** | [SG2000](https://milkv.io/chips/sg2000) | **10 × 10 × 1.3** | **34%** | More room for vision and maps. Only 0.05 mm left in the proposed 1.35 mm face budget. |
| 512 MB | [TI AM625SIP](https://www.ti.com/lit/ds/symlink/am625sip.pdf) | 13 × 13 nominal | 57% | Integrated LPDDR4. A 13.1 mm maximum body exceeds the 13 mm screen. |
| 1 GB | [Octavo OSD32MP157F-1G-EAA](https://octavosystems.com/octavo_products/osd32mp15x/) | 18 × 18 | 110% | Includes PMIC and DDR3L. Its body exceeds the board width by 4 mm. This rejects this part only. |

**Historical comparison.** [The original iPhone had 128 MB](https://www.ifixit.com/Wiki/iPhone_Comparison) and [the iPhone 4 had 512 MB](https://www.ifixit.com/Teardown/iPhone%2B4%2BTeardown/3130). The ARIS decision depends on concurrent camera buffers, software, graphics and model working sets.

### Two layouts for the same shell

[![Front and back placements for a connected 256 MB trial and an offline 512 MB trial](engineering/prototype-1/standalone/plans.svg)](engineering/prototype-1/standalone/plans.svg)

**A · Connected trial.** Allocate 210 mm² front and 208 mm² back. The 5 × 5 mm [ESP32-C3FH4X](https://documentation.espressif.com/esp32-c3_datasheet_en.pdf) radio coprocessor includes its own firmware flash. Prototype an SPI link and separate radio power control. Confirm driver support, antenna clearance, RF matching, crystal, decoupling, simultaneous transmit peaks and performance near the head. The board-area rectangles do not include a certified radio module or an antenna. Move the flex termination to an accessible edge during routing if required.

**B · Offline trial.** Allocate 218 mm² front and 194 mm² back. The solver found this placement without the radio. A time-limited search with the radio was inconclusive. No impossibility claim follows. Do not count development-board Wi-Fi as a processor feature. A supported wired fixture can provision the test data.

**What the calculation checks.** Both layouts retain nominal 0.5 mm separation and board-edge margins. The processor, NAND and optional radio are body sizes. Other rectangles approximate the earlier HDI functions with split capacitor and I/O areas. The rear is viewed through the board. Neither layout proves that the required PMIC, clock, return paths, flex, thermal spreader, shields or antenna fit. The 4 mm cavity still budgets 0.40 + 1.35 + 0.80 + 1.05 + 0.40 mm. Check every mounted height and all tolerances. Keep the 14 mm coil reservation, two 38 × 15 × 5 mm curved cell targets and external shell unchanged. The cells still need supplier validation.

**Storage.** Trial the [Winbond W25N01GV in 5 × 5 TFBGA24](https://winbond.com/export/sites/winbond/product-selection-guide/file/2026-Product-Selection-Guide-Winbond-Code-Storage-Flash-Memory.pdf#page=63) with 1 Gbit or 128 MiB raw. It is a new NAND boot path. Verify the [SG2002 interface](https://stm32world.com/images/3/39/SG2002_Datasheet_V1.0_EN.pdf), ROM boot support on each chip, voltage, ECC, bad-block handling and recovery after an interrupted write. First allowance in MiB is 8 boot/recovery + 2 × 36 system slots + 16 models and sprites + 12 route cache + 20 filesystem overhead and reserve. Measure real compressed images. Long recordings, large maps and desktop applications are outside this budget. Do not borrow the second update slot to make a demo fit.

### Memory and power tests for standalone operation

Use a separate Linux budget from the earlier MCU model. The numbers below are proposed stress tests in MiB, not profiles. Treat the nominal 256 and 512 MB labels as 256 and 512 MiB for this estimate. Substitute detected memory after boot. Count kernel, reserved video buffers and accelerator allocations once. Hold 20% free before accepting a tier.

| Scenario | OS | Cameras | Vision | UI | Audio | Maps | Network | Total | 256 margin | 512 margin |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Local cues | 36 | 8 | 12 | 8 | 4 | 8 | 0 | 76 | +128.8 | +333.6 |
| Walk, command and message | 48 | 24 | 48 | 16 | 12 | 24 | 12 | **184** | **+20.8** | +225.6 |
| Rich scene with larger models | 64 | 48 | 96 | 32 | 24 | 48 | 16 | **328** | −123.2 | **+81.6** |

A 128 MiB part leaves 102.4 MiB after the reserve. It can cover the basic scenario on paper. Consider 512 MB if the actual simultaneous peak exceeds 204.8 MiB on a 256 MiB system. If memory remains free but frames stall, trace DMA, contention, driver latency and thermals first.

| Battery-side average | Continuous runtime at 2.464 Wh usable |
|---|---:|
| 480 mW project target | 5 h 08 min |
| 750 mW scenario | 3 h 17 min |
| 1 W scenario | 2 h 28 min |
| 1.5 W scenario | 1 h 39 min |

None of these loads is a measured chip result. Five hours requires at most **492.8 mW for the entire device** on the proposed fresh pair. Measure the display, sensors, processor, regulation and radio together. A 16-hour continuous target would require 154 mW average.

1. Compare [Milk-V Duo 256M and Duo S](https://milkv.io/docs/duo/overview) as development fixtures. Confirm exposed pins and panel drivers. The processor package and the complete development board have very different dimensions. Use a camera fixture and external display sink before considering any on-body optical test.
2. Boot with no phone, no network and no cloud account. Replay a saved walk, lose tracking deliberately, dismiss the companion and queue a message. Verify recovery, hardware mute and shutdown. Reconnect directly to Wi-Fi and require approval before transmitting queued content.
3. Run the same 30-minute trace including wake, camera, UI and radio peaks. Log minimum free RAM, dropped frames, p99 frame time, temperature, energy and storage usage. Aim for under 33.33 ms p99 at 30 Hz, under 1% missed frames and zero audio underruns. Verify a full update and rollback. Check independent optical shutdown on a processor hang.
4. Proceed to PCB routing only after a complete pin map, power-tree sizing, RF plan, battery mass, thermal checks and display link test. Keep the lighter N6 control if the Linux options miss power limits.

[Board coordinates](engineering/prototype-1/standalone/placements.csv) · [Package dimensions](engineering/prototype-1/standalone/chips.csv) · [Memory assumptions](engineering/prototype-1/standalone/workloads.csv) · [Run screen.cjs with Node to check the saved placements and regenerate the visuals](engineering/prototype-1/standalone/screen.cjs)


## HDI and Glass OS memory

**First prototype to quote** · A 21 × 14 mm two-sided high-density interconnect (HDI) board with a rigid-flex connection to the sensor island. Request STM32N657A0H3QG, its internal 4.2 MB SRAM, **8 MiB octal PSRAM** and **32 MiB serial NOR**. Keep AI chat inference, large maps and long-term media on a paired device or explicitly authorised service. Retain local cues, basic controls and a clear offline state. This revises the [internal-only trial](#compact-electronics-for-two-curved-cells) for richer Glass OS graphics. That trial remains the low-power control.

[![A dimensioned 21 by 14 mm two-sided placement with external PSRAM and a revised thickness budget](engineering/prototype-1/hdi/packing.svg)](engineering/prototype-1/hdi/packing.svg)

### Can the revised board fit?

Keep the two 38 × 15 × 5 mm curved pack requests, the ear-junction sensor board and the independent Ø14 mm coil reservation. The rigid electronics bay remains 38 × 16 × 4 mm. The two new memory bodies consume 48 + 25 = 73 mm² versus the old NOR's 30 mm². Place the RAM beside the N6, change NOR package, and divide the former 4 × 5 I/O area into small groups. This only works for separable parts. Verify every actual connector and passive. The 5 × 5 flex zone must accommodate the transition and return conductors.

| Check | Result | Interpretation |
|---|---|---|
| Face A | 198.28 / 294 mm² | Processor, memory, radio, clock, core power, flex and some I/O |
| Face B | 204.55 / 294 mm² | Regulators, charge receiver, decoupling, cutoff, thermistors and remaining I/O |
| Stack | 0.40 + 1.35 + 0.80 + 1.05 + 0.40 = 4.00 mm | The old 1.10 mm face target fails with 1.20 mm PSRAM. New allowances reduce wall clearances by 0.10 mm each. Validate maximum installed heights, solder, adhesive, insulation, spreader, PCB bow and part tolerances. |
| Spacing | ≥0.50 mm between modeled bodies and to edges | Passes rectangle tests only. Unassigned space includes routing and assembly clearances. |

**The design cannot yet be called a complete fit.** The RF antenna and matching clearance, actual flex fan-out, gaze bridge, optical driver and complete optical path remain open. Reject this version if the smaller clearances compromise insulation or pressure relief. No battery, liner or flex space is available as overflow.

### Four fabrication choices

[![HDI microvia escape, flex transition, embedded passives and multi-die SiP sketches](engineering/prototype-1/hdi/methods.svg)](engineering/prototype-1/hdi/methods.svg)

| Choice | ARIS application | Decision and failure test |
|---|---|---|
| [HDI](https://www.we-online.com/files/pdf1/design-guide-hdi-cbt-en.pdf#page=7) | Small laser-drilled vias connect adjacent layers under fine-pitch pads. Request filled and capped via-in-pad where needed for the 0.4 mm N6 and 0.3 mm radio. | Quote an eight-layer 2+4+2 rigid region at 0.8 mm finished thickness. Ask for staggered microvias, shop-specific pad rules, impedance coupons and an actual escape route for both chips. The radio may require a finer process. |
| [Rigid-flex](https://www.allflexinc.com/wp-content/uploads/2025/04/2025-04-All-Flex-Case-Study-Decreasing-Bend-Radius-and-Improving-Reliability-Part-III.pdf) | Continue selected copper layers into a flexible tail to the 19 × 9 mm junction board. This could eliminate connectors. | Prototype a separate flex first. Check the 12, 15 and 53 mm flexible sections on both headforms. Keep components, vias and abrupt stiffener edges away from active bends. Verify bend radius, strain and camera errors over repeated fitting. |
| [Embedded passives](https://www.tdk-electronics.tdk.com/en/374108/tech-library/articles/products-technologies/products-technologies/passive-embedding/1109486) | Integrate selected resistors or capacitors inside a qualified substrate. | Trial only after identifying a specific routing conflict. Compare tolerance, test access, yield and displaced routing area. Keep the independent cutoff and temperature monitoring serviceable. |
| [System-in-Package](https://amkor.com/jp/wp-content/uploads/2018/02/SiP_TS101.pdf) | Integrate logic and memory dies on a shared substrate. Short connections could free board surface. | Later custom option. Require die availability, known-good-die testing, thermal model, package height, vendor quote and assembly yield. No combined N6 module is assumed. |

Proposed rigid stack from outside inward starts with signal/components, ground, signal, power, ground, signal, ground, signal/components. Let the fabricator select the flex pair, coverlay and dielectric thicknesses. Preserve a continuous reference for camera and memory signals. Keep switching loops short. Place decouplers at supply pins even if that overturns the drawings. Compare a rigid coupon with separate flex against the integrated rigid-flex after the memory bus works.

### Exact memory connections

- **Processor** · [ST's ordering table](https://www.st.com/resource/en/datasheet/stm32n657i0.pdf#page=261) identifies QG as the GP pinout. Specify [STM32N657A0H3QG](https://estore.st.com/en/stm32n657a0h3qg-cpn.html). The [GP and standard 169-ball columns](https://www.st.com/resource/en/datasheet/stm32n657a0.pdf#page=106) differ. The standard version lacks the PO/PP group used here. Confirm the order code and full pin multiplexing before procurement.
- **Port 1 working memory** · [APS6408L-OBM-BA](https://www.apmemory.com/wp-content/uploads/APS6408L-OBM-BA.pdf), 64 Mbit, 1.8 V, 6 × 8 × 1.2 mm. Use PP0–7 for data, PO0 for select, PO2 for DQS and PO4 for clock. Verify reset, chip-select timing, strobe calibration, cache coherency, DMA visibility and self-refresh wake. Keep interrupt handlers, live camera buffers and latency-sensitive model data internal.
- **Port 2 boot storage** · [W25Q256JW](https://winbond.com/export/sites/winbond/product-selection-guide/file/2026-Product-Selection-Guide-Winbond-Code-Storage-Flash-Memory.pdf#page=57), 256 Mbit, 1.8 V, 5 × 5 TFBGA24 candidate. PN1 select, PN2–5 data and PN6 clock. Confirm exact suffix and height. Test [ST ROM boot](https://www.st.com/resource/en/user_manual/um3234-how-to-proceed-with-boot-rom-on-stm32n6-mcus-stmicroelectronics.pdf), quad enable, access beyond 16 MiB, power-loss recovery and rollback. Keep the first-stage loader low in flash.
- **Expansion path** · [AP Memory's 128 Mbit example](https://www.apmemory.com/cn/downloadFiles/0324112221ec577846#page=4) marks the BG package for validation only. Use 16 MiB as a bench comparison if measured external peaks exceed 6.4 MiB. Obtain a production drawing before claiming interchangeability.

[17 proposed GP ball assignments](engineering/prototype-1/hdi/pins.csv) have unique ball IDs. This check excludes resets, supplies and non-memory peripherals. Complete the combined CSI, display, audio, radio, sensor and safety pin map before routing.

### How much memory does Glass OS need?

[![Estimated memory use for clock, route and voice, fairy and chat, and a 720p stress case](engineering/prototype-1/hdi/usage.svg)](engineering/prototype-1/hdi/usage.svg)

**These are simulated allocations.** Hold back 20% of each pool independently. Use 4,200,000 internal bytes for planning and 8,388,608 external bytes. The existing 730,848-byte sensor/cue floor includes double-buffered scene and eye data, one arrow, voice and motion. Add assumed internal firmware, stacks and active tensors of 1.75 MiB for navigation or 2.25 MiB for chat. For idle use 512 KiB plus one cue and motion history. Replace these assumptions with linker, allocator and inference traces.

| Concurrent use | External allocation | Internal remaining after reserve | External remaining after reserve |
|---|---|---:|---:|
| Clock and motion | No full-screen buffer | 2,831,264 B | 6,710,886 B |
| Route, voice, gaze and scene | Two 640 × 480 RGB565 frames, 1 MiB assets and 1 MiB scratch | 794,144 B | 3,384,934 B |
| Animated Aris, chat, gaze, voice and scene | Two VGA frames, 2 MiB assets and 2 MiB scratch | 269,856 B | 1,287,782 B |
| Same chat at 1280 × 720 | Larger frame pair with unchanged assets and scratch | 269,856 B | **1,169,818 B short of reserve** |

A 640 × 480 RGB565 pair takes 1,228,800 bytes. Reading one frame 60 times per second alone needs 36.864 MB/s. One full redraw plus one read per frame doubles that to 73.728 MB/s before texture fetches, refresh and inference. At 720p60 the read alone reaches 110.592 MB/s. Test real concurrent bandwidth. Prefer a small sprite atlas, tiled updates and a static background when idle. Additional external RAM cannot fix an internal tensor overflow or missed bus deadlines.

**Persistent storage.** Try 2 MiB for boot/recovery, two 12 MiB firmware and model slots, 4 MiB shared assets and 2 MiB settings and bounded diagnostics. Include signatures, erase alignment and metadata. Keep shared assets compatible with rollback. A 256 × 256 RGBA sprite consumes 256 KiB raw, so 16 such frames fill the entire asset partition before fonts or icons. Store compressed poses or a sprite atlas and decode only the working set. If either signed image exceeds 12 MiB or shared assets exceed 4 MiB, reduce assets or evaluate 64 MiB NOR with a new package and boot check. This tier cannot serve as a desktop, video archive or local large language model host.

**Smoothness test.** Replay navigation, a chat alert, avatar animation, speech and tracking together for 30 minutes. Compare SRAM-only, 8 MiB and, if needed, 16 MiB on a bench. Log worst-case heap and stack, accelerator scratch, DMA delays, frame misses, radio reconnects, temperatures and battery-side energy. Proposed targets are p99 frame time below 16.67 ms at 60 Hz or 33.33 ms at 30 Hz, under 1% missed presentations, no audio underruns or allocation failures and at least 20% spare in each pool. Verify the 480 mW target under the same trace. If deadlines slip, measure transfer stalls and reduce redraws before increasing memory. No smoothness or power result has been measured.

[Placement](engineering/prototype-1/hdi/placement.csv) · [Workload model](engineering/prototype-1/hdi/usage.csv) · [Flash map](engineering/prototype-1/hdi/flash.csv) · Run [usage.cjs](engineering/prototype-1/hdi/usage.cjs) then [layout.cjs](engineering/prototype-1/hdi/layout.cjs) with Node to reproduce the tables and diagrams.


## Compact electronics for two curved cells

**Try keeping vision on ARIS.** A smaller STM32N657 package makes a new layout worth testing before moving compute to a phone. Both 44 mm sections become battery pockets. The processor, memory and power controls share the last rigid section. Preserve the single ear loop, arm, tip, liner and free pad on [both C1 and C2](engineering/prototype-1/dimensions.md). The exterior stays fixed in the model. The internal carrier, circuit boards and flex harness all change.

**Evidence so far** · Nominal rectangles pass the spacing checks below. The curved cells are quotation targets. There is no routed PCB, mechanical tolerance proof, measured runtime or complete optical assembly yet.

[![Developed 240 mm rear band with two curved cell sections and the dimensions of the electronics and receiver bay](engineering/prototype-1/compact/arc.svg)](engineering/prototype-1/compact/arc.svg)

### Where the space comes from

| Part | Earlier study | Compact trial | What must be proved |
|---|---|---|---|
| Vision processor | STM32N657I0, 12 × 12 mm | [STM32N657A0](https://www.st.com/en/microcontrollers-microprocessors/stm32n657a0.html), 6 × 6 × 1 mm | 144 → 36 mm² saves **108 mm²**. Ball pitch drops from 0.8 to 0.4 mm and available I/O from 106 to 90. Obtain a fabrication quote and check simultaneous pin assignments against [ST table 5 and package drawing](https://www.st.com/resource/en/datasheet/stm32n657i0.pdf#page=21). |
| Working memory | 4.2 MB internal plus optional 6 × 8 PSRAM footprint | Keep internal SRAM only | Recover 48 mm² of reserved pads. Test peak working set and bus access before committing. |
| Persistent storage | 16 MiB NOR plus larger storage options | [W25Q128JW](https://winbond.com/export/sites/winbond/product-selection-guide/file/2026-Product-Selection-Guide-Winbond-Code-Storage-Flash-Memory.pdf#page=57), 1.8 V, 128 Mbit, 6 × 5 WSON | Retain serial boot storage. Validate boot ROM, update recovery, timing and package height. Leave media and large models on the companion. |
| Bluetooth | Separate radio required | [nRF54L15](https://www.nordicsemi.com/products/nrf54l15?lang=en) in [CA CSP47](https://docs.nordicsemi.com/r/bundle/ps_nrf54l15/page/chapters/ordering_info.nrf54l15/doc/ordering_info.html-unique_1263007261), 2.4 × 2.2 mm | 0.3 mm pitch is a fabrication risk. Its own 256 KB RAM and 1.5 MB nonvolatile memory serve radio firmware. Keep them out of the N6 memory budget. |
| Main board | 38 × 15 mm compute board in its own bay | 21 × 14 mm two-sided board sharing the controls bay | 294 mm² per face. Antenna, solder lands, connectors and return paths can still defeat this plan. |

The earlier processor, NOR and optional PSRAM rectangles totalled 222 mm². The proposed processor and NOR total 66 mm². This saves **156 mm² in component outlines**. It frees a whole battery pocket only if the relocated board works in the controls bay.

[![Top and bottom component placement with sensor board and proposed stack through the four millimetre cavity](engineering/prototype-1/compact/boards.svg)](engineering/prototype-1/compact/boards.svg)

**Read the drawing.** Face A assigns 171.28 mm² and B assigns 187 mm². The junction assigns 84 mm². The layout script checks 0.5 mm minimum between nominal boxes and to board edges. Light grey blocks reserve functions. Dark space must still handle pads, routing, passives, mounting and tolerances. The back uses through-board coordinates. Mirror it for a physical underside view.

**Depth is tight.** The 38 × 16 × 4 mm cavity takes 1 + 21 + 1 + 14 + 1 mm lengthwise. Across its depth the target is 0.5 clearance + 1.1 assembled components + 0.8 board + 1.1 assembled components + 0.5 clearance. The processor body already uses 1 mm. Reject any stack exceeding 4 mm including solder, insulation, shields, deformation and adhesive. Keep the air-facing spreader over compute and away from the coil and cells. Measure the temperature of the skin-facing wall and both adjacent battery ends.

### Make the memory fit

Start with the [existing frame calculation](#work-per-frame). Double-buffer 320 × 320 RGB888 and 200 × 200 grayscale. Add the 2,048-byte cue, 32,000-byte voice sample and 2,400-byte motion history. Use 4,200,000 bytes as a planning ceiling and hold 20% in reserve. Check actual bank accessibility and linker placement.

| Pipeline | Known bytes | Left for firmware, model, scratch, stacks and DMA after reserve |
|---|---:|---:|
| Cropped scene + eye + cue + voice + motion | 730,848 | 2,629,152 |
| Plus one full 720p frame at 16 bits per pixel | 2,574,048 | 785,952 |
| Plus two full frames instead | 4,417,248 | **Short by 1,057,248** |

Crop or resize in the camera pipeline before writing full frames to RAM. Verify the sensor mode and ISP output on the actual kit. Profile gaze, alerts and voice concurrently. An initial 16 MiB flash allocation gives 1 MiB to boot and recovery, two 6 MiB firmware/model slots, 2 MiB to cues and 1 MiB to settings and diagnostics. Test a complete signed update and rollback. Keep raw eye, scene and microphone recordings out of persistent storage by default.

### Sensors and signal paths

Keep a 19 × 9 board in the existing 20 × 10 × 5 mm junction. The long axis runs vertically when worn. Only the front is populated in this study. A 0.8 mm board plus a 2.4 mm camera leaves 1.8 mm total for solder, window, gasket, optical clearance and retention. The current shell needs a clear viewing path. Do not enlarge it to make the drawing work.

| Function | Trial body in mm | Route and test |
|---|---|---|
| Scene | [OVM9724](https://www.ovt.com/products/ovm9724/) 3.9 × 2.9 × 2.4 | MIPI CSI to N6. Route return conductors alongside the pair across the two battery sections. Check flex loss and errors under motion and converter noise. |
| Motion | [LSM6DSV16X](https://www.st.com/en/mems-and-sensors/lsm6dsv16x.html) 3 × 2.5 × 0.86 allowance | One rigidly mounted IMU for pose and tap. Timestamp locally and check SPI interrupts. |
| Light and depth | [OPT4001](https://www.ti.com/lit/ds/symlink/opt4001.pdf) 2.1 × 1.9 × 0.6 and optional [VL53L5CX](https://www.st.com/resource/en/datasheet/vl53l5cx.pdf) 6.4 × 3 × 1.5 | I²C. Fit optical barriers and test window reflections, sun and interference. Omit depth first if it compromises the camera. Disable ground anchoring when tracking fails. |
| Voice and privacy | [IM72D128](https://www.infineon.com/part/IM72D128) 4 × 3 × 1.2 | PDM into a compatible audio input. Verify acoustic path, physical mute and indicator. Preserve independent shutdown. |
| Gaze and display | Existing 14 × 5 × 4 mm tip | [OVM6948](https://www.ovt.com/products/ovm6948/) needs an analogue receiver. Its bridge and the optical engine and driver still lack a complete placement. Replay gaze data on the bench first. |

### Power and control in the remaining bay

```mermaid
flowchart LR
  RX[Receiver coil] --> CH[Charger and power path]
  CH <--> PACK[Qualified protected 1S2P assembly]
  PACK -->|Two cell temperatures| STOP[Independent fault logic]
  STOP -->|Inhibit| CH
  STOP -->|Force off| GATE[Optical enable]
  CH --> BUCK[1.8 V converter]
  BUCK --> N6[STM32N657A0]
  N6 <-->|Quad SPI| FLASH[16 MiB NOR]
  N6 <-->|Commands| BLE[BLE radio]
  CH --> AUX[Switched auxiliary rails]
  AUX --> SENS[Junction sensors]
  SENS --> N6
  N6 -->|Request| GATE
```

- **Pack.** Ask a pack integrator for a qualified one-series, two-parallel assembly with separate branch fault protection, temperature sensing at both cells and a protected flex interconnect. Each 38 mm arc × 15 × 5 mm envelope needs 540 Wh/L at 400 mAh and 3.85 V. Keep the supplier-defined curvature fixed. Recheck charged and aged dimensions, seals and strain relief on both headforms. No loose-cell parallel experiment.
- **Charging.** Reserve Ø14 for the [10 mm receiver reference](https://www.analog.com/media/en/technical-documentation/user-guides/dc2769a-b-kit.pdf). The [LTC4124](https://www.analog.com/en/products/ltc4124.html) is 2 × 2 × 0.74 mm within the 4 × 5 RX zone. Its selectable charge ceiling reaches 4.35 V. Match the exact pack specification, termination and current path before selection. A single NTC input does not independently monitor both cells. The 25 mA reference would take at least 32 h for 800 mAh. Treat it as a coupling test. A practical fast recharge remains open.
- **Regulation.** Evaluate the [TPS62827](https://www.ti.com/product/TPS62827) 1.5 × 1.5 mm buck inside the 6 × 5 zone including inductor and capacitors. Trial 1.8 V into the N6 internal core converter per [ST supply schemes](https://www.st.com/resource/en/datasheet/stm32n657i0.pdf#page=26). Its external passives also need the face A allocation. Check input transients, rail sequencing, sensor voltage domains, shutdown defaults and regulator noise. The converter current rating says nothing about safe pack current.
- **Radio.** Send commands and compact results. Keep image processing local. Test an antenna on the air-facing end of a rigid island with the band, shielding and head phantom present. No antenna clearance has been demonstrated. Preserve the three flex regions and avoid a rigid antenna on the end pad.

### What would qualify the compact design?

1. **Mechanical test.** Use unpowered dummies. Retain the 60 g fixture limit. The former 9 g compute, 12 g pack and 5 g controls allowances give 26 g combined. At 6 g per protected pocket there are 14 g for relocated electronics and receiver. At 9 g each only 8 g remain. Include any new mounting and flex mass once. Verify ear pressure, tip drift, pad slip and liner contact with C1 and C2.
2. **Electrical test.** Complete the A0 pin map, select actual passives, fan out both fine-pitch parts and run PCB design rules plus mechanical interference checks. Route the coil, camera flex, optical interlock and antenna before approving the board. Reject any layout that compromises battery clearance or independent shutdown.
3. **Workload test.** Measure at the battery with an electronic supply on a fixture. At 80% usable energy the 3.08 Wh pair gives 5 h 08 min at 480 mW, 4 h 39 min at 530 mW and 2 h 41 min at 918 mW. At 64% usable, 480 mW gives 4 h 06 min. Five hours requires at most 493 mW average when fresh. A smaller package alone saves no assumed power.
4. **Decision.** Keep this onboard route if the electronics, optical path, thermal and wear tests pass. If routing fails, try the [phone-assisted version](#a-slimmer-rear-band-with-two-cells). If a second protected pocket fails, keep one cell. Never consume the comfort liner or flexible links to rescue a fit.

[Placement coordinates](engineering/prototype-1/compact/placement.csv) · [RAM cases](engineering/prototype-1/compact/ram.csv) · [Runtime cases](engineering/prototype-1/compact/runtime.csv) · [Layout generator](engineering/prototype-1/compact/layout.cjs) · [Budget checks](engineering/prototype-1/compact/budget.cjs)


## A slimmer rear band with two cells

**Preserve the outside shape and make the pendant optional.** Start with one factory-shaped 400 mAh sample request. This earlier alternative frees a bay by moving compute to a phone. The [compact board study](#compact-electronics-for-two-curved-cells) explores keeping compute onboard. Keep two 668 mAh units as a research target. No supplier drawing reviewed here establishes either dual Si-C fit. These are engineering estimates for the head unit, independent of SOL.

[![Dimensioned rear band before and after moving compute, with a two-facet section](engineering/prototype-1/dual/band.svg)](engineering/prototype-1/dual/band.svg)

### Which space can we actually reclaim?

The [C1 and C2 fixtures](engineering/prototype-1/dimensions.md) share a 240 mm developed arc. Keep the 20 mm height, 10 mm rigid depth, 2 mm liner, 12/15/53 mm flexible links and 30 mm end pad. Both candidate bays are along the same band. The drawing unfolds them for clarity. Neither cell goes in the flex links. The 38 × 16 × 4 mm control cavity still needs the receiver, privacy and safety controls.

1. **Keep onboard compute.** Only one 40 × 16 × 4 mm flat cavity remains for energy. The current protected pack request is 38 × 15 × 3.4 mm. Two 18 × 15 × 3.4 mm blocks leave 4 mm total for ends and separation. Even two 400 mAh cells would require 1,678 Wh/L.
2. **Recover depth at the curve.** At an assumed 80 mm local radius the depth lost to a flat chord is R − √(R² − (L/2)²). A 40 mm chord costs 2.54 mm and an 18 mm chord costs 0.51 mm. Two short, independently seated rigid flats could recover about 2 mm locally. At 5.3 mm thickness each they still need 1,076 Wh/L for 400 mAh apiece. Corners, retaining walls and wire exits could consume that gain.
3. **Follow the curve with a factory-made rigid pack.** Request a 38 mm arc × 15 mm high × 5 mm radial protected envelope per bay, with 80 mm centreline radius as a starting point. This changes the internal pocket. Two 1 mm walls plus the 5 mm pack leave 3 mm of the 10 mm outer depth for tolerance, mounting, insulation, expansion, routing and local structure. Volume is approximated at the mid-surface. Confirm the real section on both fixtures. A conventional flat pouch must stay flat.
4. **Find the second bay.** Move application compute and bulk storage to a paired phone for the trial. Prove that tracking, display control, radio, local privacy controls and independent shutdown still fit and function through a lost connection. Measure radio energy, latency and heat. If that fails, evaluate the compact board above or retain the single-pack layout.

[![Required thickness for two separate 38 by 15 mm battery footprints at different densities](engineering/prototype-1/dual/depth.svg)](engineering/prototype-1/dual/depth.svg)

### Energy, mass and the cost of keeping the silhouette

Assume 3.85 V nominal per cell, 80% usable energy and constant battery-side demand. Runtime = total nominal Wh × 0.8 / load in W. Capacity sums are single-voltage equivalents. Actual voltage, discharge curves, conversion losses and usable capacity need measurement. No wireless or solar energy is credited.

| Candidate | Nominal energy | At 480 mW | At 918 mW | Required Wh/kg within 12 g total |
|---|---:|---:|---:|---:|
| 1 × 266 mAh baseline | 1.024 Wh | 1 h 42 min | 54 min | 85 |
| 1 × 400 mAh curved trial | 1.540 Wh | 2 h 34 min | 1 h 21 min | 128 |
| 2 × 400 mAh | 3.080 Wh | 5 h 08 min | 2 h 41 min | 257 |
| 2 × 668 mAh | 5.144 Wh | 8 h 34 min | 4 h 29 min | 429 |

| Each protected envelope | For 400 mAh each | For 668 mAh each |
|---|---:|---:|
| Two sharing one flat bay, 18 × 15 × 3.4 mm | 1,678 Wh/L | 2,802 Wh/L |
| Two shorter flats in one redesigned pocket, 18 × 15 × 5.3 mm | 1,076 Wh/L | 1,797 Wh/L |
| One in each flat bay, 38 × 15 × 3.4 mm | 795 Wh/L | 1,327 Wh/L |
| One in each curved pocket, 38 × 15 × 5 mm | **540 Wh/L** | **902 Wh/L** |

**Check the denominator.** [Enovix reports about 919 Wh/L for an AI-1 phone cell](https://ir.enovix.com/news-releases/news-release-details/independent-testing-confirms-enovix-ai-1tm-battery-industrys). At that benchmark, 668 mAh needs 4.91 of the 5 mm before allowing for extra pack hardware. The benchmark uses a different silicon anode and cell scale. [Grepow describes Si-C microcells](https://www.grepow.com/blog/silicon-carbon-battery-vs-li-ion-for-ai-hardwares.html) and [lists shaped wearable examples](https://www.grepow.com/wearables/smart-glasses.html). Its listed 255 mAh C-shaped LiPo is 3.3 × 24 × 24 mm and 6.5 g. It exceeds our height and half our mass allocation even at lower capacity. The 600 Wh/L line in the drawing is a sensitivity case.

**Weight can stop the design first.** At 12 g combined, allow only 6 g each including retention and protection. If removing the 9 g compute assembly genuinely frees 6 g after replacement electronics, an 18 g pair would require 171 or 286 Wh/kg respectively. Verify the full 60 g fixture target and centre of mass. A redistribution toward the ear changes balance even at constant mass.

### The smallest accessory is optional

Retire the large Shield as a daily-wear assumption. Keep it as a bench enclosure. Try the phone-assisted band by itself, with a separate charging case carried in a bag. Keep solar collection on an exposed bag panel if wanted. A stowed case can recharge during breaks. It cannot power a moving headset from a pocket over the present inductive link. For the same five-hour active goal as the 800 mAh setup, a single 400 mAh pack would need about **240 mW** average battery draw over 5 h 08 min. Measure this alongside the dual-pack experiment.

**Prototype decisions**

- First compare inert 38 × 15 × 5 mm curved inserts at 6 g and 9 g each in C1 and C2. Check 145/155/165 mm fixture widths, insertion clearance, liner contact, tip drift, flex return and pad slip against the [comfort protocol](engineering/prototype-1/comfort.md). Reject any arrangement loading a pouch or obstructing flex.
- Request qualified assemblies with minimum Wh, mass, exact radius, maximum charged and aged dimensions, swelling allowance, lead geometry, peak current and temperature limits. Require supplier-reviewed protection, fault isolation, temperature sensing at both cells and charger compatibility. Keep electrical and thermal evaluation off the body. Do not hand-bend cells or directly parallel loose pouches.
- Log actual runtime, charge taper, skin-facing temperatures and radio overhead. At the SOL reference’s 25 mA, 800 and 1,336 mAh would need at least 32 and 53.4 hours respectively from empty with no load. A larger pack also needs a faster verified recharge path.

[Calculation table](engineering/prototype-1/dual/fit.csv) · [Rebuild the diagrams and estimates with Node](engineering/prototype-1/dual/fit.cjs)


## ARIS SOL charge pod

**Keep ARIS unchanged on the outside. Build a solar-assisted pendant that charges at close range.** The charging brief from the founder’s brother proposes BLE identification and automatic charging once aligned. The extension explored here adds local AI and a way to assist ARIS during wear. Neither proposal has been tested on a person.

![Three ARIS SOL industrial design concepts in pearl white with graphite solar faces](engineering/prototype-1/sol/family.png)

| Concept, left to right | Trial width × height × depth | Why build it? | Main compromise |
|---|---|---|---|
| **A · Shield** | 74 × 88 × 18 mm | Flat square panel, rounded shoulders and a tapered lower grip. First bench enclosure. | Large on a necklace. Try a bag strap or shirt clip too. |
| **B · Orbit** | Ø84 × 18 mm | Circular rear target is easy to find by touch. | Needs a shaped solar laminate for the pictured front. Check pack corners. |
| **C · Leaf** | 58 × 102 × 19 mm | Narrow split face sits along a strap. | The taper needs a new board layout, custom PV and possibly a different pack. |

[![Front, rear, side and top studies for all three options](engineering/prototype-1/sol/views.svg)](engineering/prototype-1/sol/views.svg)

![Shield in the hand and on a cord](engineering/prototype-1/sol/scale.png)

*AI-generated appearance and scale studies. The drawings define trial dimensions. The photographs illustrate styling only. Neither demonstrates fit or safe wear.*

### Shield internal layout

[![Shield plan with pack and AI board, plus an exploded thickness allocation](engineering/prototype-1/sol/stack.svg)](engineering/prototype-1/sol/stack.svg)

| Layer or block | Candidate and allocation | Verification needed |
|---|---|---|
| Solar face | [Voltaic P122](https://voltaicsystems.com/0-3-watt-6-volt-solar-panel-etfe/), 52 × 52 × 2.6 mm, 8 g. Recess at x = 11, y = 11 mm from upper left. | Flush ETFE face. Check rear junction, wire bend and shade from the cord. |
| Protected 1S battery | [Preliminary LP 603759 sheet](https://www.fpbattery.com/wp-content/uploads/2024/04/fpbattery-603759-3.7V-1500mAh-Lithium-Polymer-Battery-Specification.pdf), 61 × 37 × 6 mm, 25 g, 1,500 mAh at 3.7 V = 5.55 Wh. Centre horizontally at y = 12–49 mm. | Verify maximum protected dimensions, lead exit, ageing and lot documentation. The supplier lists 500 cycles to 80% at 0.2C and 25 °C. No Si-C assumption. |
| Electronics | 46 × 20 mm board below the cell, x = 14–60 and y = 51–71. [STM32N657I0](https://www.st.com/en/microcontrollers-microprocessors/stm32n657i0.html) 12 × 12 × 1 mm package, [nRF52832 BLE](https://www.nordicsemi.com/Products/nRF52832), external boot flash, gauge, power conversion and protection. | The N6 footprint consumes 144 of 920 mm² before routing. Reserve an edge antenna away from cell, PV backplane, coil and body. Test a BLE-only board first. No routed PCB yet. |
| Power input | [TI BQ25185](https://www.ti.com/product/BQ25185) solar-capable linear charger with power path, temperature input and battery-tracking input regulation. P122 open circuit 7.28 V. | Compare against a switching solar harvester at low light. Include reverse blocking and input selection for optional 5 V USB-C backup. Never parallel the sources directly. |
| Rear power transfer | Ø20.5 × 2.6 mm transmitter reference centred at x = 37, y = 61. Use the back of SOL directly against the ARIS controls area when removed. | Reserve 3.6 mm total for coil and shielding. The coil overlays the electronics in depth. Check detuning, heat, keep-outs and final gap. |

**Stack check.** PV 2.6 + carrier and bond 1.4 + battery or board zone 7.5 + insulation 0.8 + transmitter zone 3.6 + rear shell 1.2 = **17.1 mm**. The remaining 0.9 mm is unallocated. This conservative stack uses the larger of neighbouring sections. A recessed front, flat internal ribs and no fasteners over the pouch are assumed. The 33 g panel and cell subtotal excludes housing, shield, board and cord. Try 55, 70 and 85 g inert dummies before promising necklace comfort. If fit fails, remove the optional N6 first.

**AI division.** The pod can trial a small quantised command or activity classifier. Keep the N6 power-gated between requests. ARIS handles time-critical tracking, display shutdown and charging protection locally. Send selected features or short commands with consent. A phone or laptop remains the candidate for large models. Measure end-to-end energy including both radios before claiming that moving work saves power.

### How power reaches ARIS

[![Three energy paths with the wireless gap beside the receiver](engineering/prototype-1/sol/paths.svg)](engineering/prototype-1/sol/paths.svg)

| Approach | How it works | Recommendation |
|---|---|---|
| A · Self-aligning contact | A removable shaped saddle references the existing band. A matched magnetic pair in the accessory and removable collar could help centre the coils. No exposed charging contacts. | Start with a nonmagnetic keyed saddle and dummy band. Try magnets only after implant and field review. Do not assume the current band attracts magnets. |
| B · No attachment | Bring the two faces within a few millimetres. Use low-energy detection and relative coupling feedback to guide positioning. | Test on a fixed jig. No self-positioning force is provided. BLE proximity cannot establish coil alignment. Movement makes this unreliable for walking. |
| C · While worn | Route protected low-voltage DC from SOL through a breakaway cord to a small detachable transmitter head beside the rear band. The last gap is inductive. | A hybrid experiment. Move the transmitter driver and coil to the head for this variant. Model a 28 × 30 × 9 mm clip first. Its added mass, heating, strain and geometry remain open. |
| D · Chest or pocket to ear through air | A free pendant might be tens of centimetres from the receiver. Bluetooth carries data only. | No charge credit. [RF power](https://www.powercastco.com/faq) needs a different receiver, link budget and exposure assessment. No verified solution here sustains 480 mW at that distance. |

**Receiver fit is the first gate.** ARIS reserves Ø14 mm in a 38 × 16 × 4 mm controls bay. These [Analog Devices reference designs](https://www.analog.com/en/products/ltc4124.html) specify coil separations for their own assemblies. Recheck with enclosure walls, tolerances and shielding included.

| Reference pair | Receiver coil | Gap | Charge setting | Power equivalent at 3.85 V |
|---|---|---|---:|---:|
| [DC2769A-A](https://www.analog.com/media/en/technical-documentation/user-guides/dc2769a-a-kit.pdf) | 6 × 2 mm | 0.5 mm typical | 10 mA | 38.5 mW |
| **[DC2769A-B](https://www.analog.com/media/en/technical-documentation/user-guides/dc2769a-b-kit.pdf)** | **Ø10 × 1.68 mm** | **2–5 mm** | **25 mA** | **96.25 mW** |
| [DC2770A-B](https://www.analog.com/media/en/technical-documentation/user-guides/dc2770a-b-kit.pdf) | Ø17 × 0.8 mm | 3–5 mm | 100 mA | 385 mW |

Choose **DC2769A-B** for an off-body baseline. It uses LTC6990, a Würth 760308101104 transmitter, 760308101208 receiver and LTC4124. Allow for the 5 V transmitter supply from the 1S pack. The receiver leaves 2 mm radial allowance inside Ø14 and 2.32 mm thickness before PCB, shell clearance and other parts. Verify the full assembly including independent controls. The 100 mA kit exceeds both the reservation and the preliminary 170 mAh pack’s 85 mA charge limit. Do not mix coils and assume the same performance.

**Charge versus operation.** At the proposed 3.85 V, 480 mW needs about 125 mA before additional charging current. At 25 mA a 15-minute rest can supply at most 6.25 mAh of charge equivalent, 2.35% of 266 mAh. A full ideal refill would take 10.64 hours before taper and loads. A 96 mW contribution could outweigh 10 mW idle, but falls about 384 mW short during 480 mW use. These are battery-side comparisons. Charge current is not a guaranteed system rail. Verify power-path behaviour, termination under load and net signed battery current. If the goal is sustained active use, evaluate a separately regulated wired path or a new receiver, not a stronger transmitter alone.

### Pairing and automatic start

```mermaid
flowchart LR
  P[PV or USB input selector] --> C[Charger and protected SOL pack]
  C --> V[Regulated transmitter supply]
  V --> T[Local or cord-end transmitter]
  T -. short inductive gap .-> R[ARIS receiver and charger]
  R --> B[ARIS battery and load]
  S[SOL BLE controller] <-->|Consent and telemetry| H[ARIS controller]
  S --> G[Hardware enable gate]
  F[Temperature, object and current checks] --> G
  G --> V
```

1. **Pair once.** Require a deliberate action on both devices. Bond using established BLE security. Expose charge level via the [Battery Service](https://www.bluetooth.com/specifications/specs/battery-service/) and a private service for faults, temperatures and measured power. Keep personal content outside charging telemetry.
2. **Align.** One blue pulse means recognised. A mechanical key positions the saddle. Require receiver detection, valid temperature and pack state, an approved profile and foreign-object checks. Do not start solely on signal strength.
3. **Transfer.** Permit automatic start only for an opted-in, recognised pair after all checks pass. Confirm net battery gain before reporting “charging”. Show “assisting” if discharge merely slows. The demo pair alone is not a complete protection system.
4. **Stop.** Local hardware must disable transfer on removal, overtemperature, invalid reading, excess current, timeout or foreign object. In this design a lost control session also stops the transmitter. Require fresh checks before restart. The light goes dark on completion. Report the reason for any fault on Glass OS.


### Sunlight, battery life and operating cost

[India’s Ministry of New and Renewable Energy](https://mnre.gov.in/ministry/our-division/details/solar-QjM4ETMtQWa) reports 4–7 kWh/m²/day across much of India. Use five equivalent full-sun hours only as an example. The [panel listing](https://voltaicsystems.com/0-3-watt-6-volt-solar-panel-etfe/) calls it 0.3 W and lists 0.40 W peak at 6.23 V and 65 mA. Budget 0.30 W, then measure. Assume 55% panel-to-stored efficiency including linear conversion and mismatch. Exposure below represents how much of the available sun reaches the panel. No worn exposure has been measured.

| Example day | Exposure factor | Stored before SOL loads | Empty-to-full equivalent |
|---|---:|---:|---:|
| Covered pocket | 0% | 0 | Never |
| Frequently shaded | 15% | 0.124 Wh | 44.8 days |
| Example on clothing | 35% | 0.289 Wh | 19.2 days |
| Exposed bag strap | 65% | 0.536 Wh | 10.3 days |
| Well-oriented, unshaded | 100% | 0.825 Wh | 6.7 days |

Daily stored Wh = rated watts × equivalent sun hours × exposure × 0.55. At 35% exposure the daily budget supports only **12 mW average** over 24 hours before exporting any energy. A constant 50 mW processor and radio load alone consumes 1.2 Wh/day. Even the listed 0.40 W panel peak is below active ARIS demand before conversion losses. Keep the optional USB-C backup and record actual harvest on a bag, shirt and desk across weather and seasons. A pocket can carry stored energy but cannot collect useful light when covered.

**How many top-ups?** With 80% of 5.55 Wh allocated to use, SOL offers 4.44 Wh. At an assumed 35% end-to-end transfer efficiency, 96.25 mW delivered requires 275 mW from SOL. Add 50 mW local overhead and the transfer duration is 13.66 hours, equivalent to 1.28 nominal ARIS packs if ARIS consumes nothing. At 20% efficiency the same model gives 0.79 packs. At 50% it gives 1.72. These are sensitivity tests, not kit efficiency measurements. Measure both ends before quoting runtime.

[30 solar cases](engineering/prototype-1/sol/sun.csv) · [Nine transfer cases](engineering/prototype-1/sol/transfer.csv) · [Rebuild calculations and drawings](engineering/prototype-1/sol/study.cjs) with `node engineering/prototype-1/sol/study.cjs`.

### Manufacturing, safety and prototype costs

**Enclosure.** Print an inert shell and use mass dummies first. Trial injection-moulded pearl PC/ABS with a recessed PV bond, hidden rear service screws, perimeter gasket, removable TPU saddle and breakaway cord. Leave no conductive decorative ring around either coil. Keep the cell away from clamp loads. Route heat from the regulator and AI processor toward a shaded edge. Test any spreader for eddy-current heating, antenna detuning and coupling loss. Keep the battery, coil and skin-facing surface instrumented separately. Pause AI and charging if thermal margin disappears. The [cell sheet](https://www.fpbattery.com/wp-content/uploads/2024/04/fpbattery-603759-3.7V-1500mAh-Lithium-Polymer-Battery-Specification.pdf) lists 0–45 °C for charging. That range is not a skin-contact criterion.

**Prototype and volume estimates, USD.** A [25 mA evaluation kit](https://www.digikey.com/en/products/detail/analog-devices-inc/DC2769A-B-KIT/10668268) was listed at $141.23, the PV module at $6 and the [N6 chip](https://www.digikey.com/en/products/detail/stmicroelectronics/STM32N657I0H3Q/25935640) at $24.58 single or $17.02 at 100. Confirm availability. Other figures are planning allowances for one transmitter per SOL, excluding the ARIS receiver in production.

| Stage | Basis | Estimated total |
|---|---|---:|
| One bench setup | $147 kit and PV + $90–200 protected pack, control and regulation + $80–200 fixtures and shells + $100–300 optional AI development board | $417–847 |
| 100 units | PV $5 + pack $8–14 + AI, BLE and memory $24–34 + charging electronics and PCB $22–38 + housing, assembly and test $18–32 | $77–123 each |
| 1,000 units | $5 + $6–10 + $19–29 + $15–26 + $11–20 in the same order | $56–90 each |
| 10,000 units | $4–5 + $4–8 + $15–24 + $11–20 + $7–14 | $41–71 each |

Exclude engineering labour, test instruments, mould tooling, formal safety and radio testing, yield loss, freight, taxes, distribution and optional second clip. For a working prototype programme separately budget 80–160 engineering hours at an illustrative $25–60/hour, or $2,000–9,600 before hardware. Replace with local quotes before funding.

**Prior art.** [Garmin solar watches](https://support.garmin.com/en-IE/?faq=xsBjBJ8HXNArEo7gH1tR88) illustrate supplemental solar collection. [Scosche WatchIt](https://www.apple.com/shop/product/hrxy2zm/a/scosche-watchit-keychain-apple-watch-magnetic-fast-charger-white) illustrates a portable magnetic wearable charger. [Oura US20240396371A1](https://patents.google.com/patent/US20240396371A1/en) discusses magnetic alignment and [Tectus US10649239B2](https://patents.google.com/patent/US10649239B2/en) discusses eyewear power coils. These are research leads. No novelty, patentability or freedom-to-operate conclusion follows. Review claims and local design registrations with counsel before commercial release.

**Test order for the charging team**

1. Check the receiver against the complete ARIS controls bay with inert parts. Measure actual coil separation through both housings. Reject any stack that requires bending the cell or compromising independent safety controls.
2. Use a supplier evaluation pair, fixture, battery emulator and instrumentation off-body. Sweep 2, 3, 4 and 5 mm separations, 0, 2 and 4 mm offsets and 0°, 10° and 20° tilt. Log input watts, delivered watts, signed battery current, temperatures and interruptions at idle and active load. Do not count nameplate charge current as measured gain.
3. Verify shutdown on misalignment, removal, thermal faults, foreign objects, sensor faults and BLE loss in qualified bench tests. Compare 1 hour with the charger on and off. Require positive net idle charge before claiming a top-up and nonnegative active current before claiming continuous operation.
4. Keep powered tests off people pending battery, contact temperature, field exposure, implant, cord-release, sweat and mechanical review. The [FDA recommends 15 cm separation from susceptible implanted devices](https://www.fda.gov/radiation-emitting-products/cell-phones/magnets-cell-phones-and-smart-watches-may-affect-pacemakers-and-other-implanted-medical-devices). This is particularly relevant for a chest pendant. Keep magnets out of the first chest mock-up. Review [ICNIRP exposure guidance](https://www.icnirp.org/en/publications/article/rf-guidelines-2020.html) and [BIS product categories](https://www.bis.gov.in/product-certification/products-under-compulsory-certification/scheme-ii-registration-scheme/?lang=en) with qualified labs. No regulatory clearance is claimed.


**[Download the blank bench log](engineering/prototype-1/sol/bench.csv)** · 72 combinations of coil gap, lateral offset, tilt and simulated headset load. Use a fixture off the body. Record the minimum face clearance and reject any setting that would cause contact. Keep load, state of charge and test duration consistent when comparing positions. Positive battery current means net charging. Log a baseline with SOL off at each load.

## Silicon-carbon in the unchanged rear band

**Keep the 40 × 16 × 4 mm battery bay.** No verified off-the-shelf protected pack in this comparison delivers 266 mAh inside it. Request a custom pack and test standby power in parallel. Keep the existing single-ear outline and the 12 g trial mass allocation. Treat the battery section as a rigid, flat island in the curved band.

[![Dimensioned plan and side views compare the oversized Enovix cell with the requested pack. The energy chart shows how close 266 mAh comes to the target.](engineering/prototype-1/pack-fit.svg)](engineering/prototype-1/pack-fit.svg)

### What suppliers actually list

Dimensions are length × width × thickness in mm. These are published references. Stock, minimum order, price and availability of samples remain unconfirmed. An unspecified anode stays unclassified.

| Supplier and model | Published dimensions | Capacity and energy | Decision |
|---|---|---|---|
| [DNK 351435 preliminary protected pack](https://www.fpbattery.com/wp-content/uploads/2024/07/fpbattery-351435-3.7V-170mAh-Lithium-Polymer-Battery-Specification.pdf#page=2) | 37 ± 1 × 14 × 3 | 170 mAh at 3.7 V, 0.629 Wh | Baseline for an inert fit model. The drawing and linked product disagree on capacity. Resolve before purchase. |
| [FP 351538 pouch](https://www.fpbattery.com/small-lithium-polymer-battery/) | 38 × 15 × 3.5 | 180 mAh at 3.7 V, 0.666 Wh | Closest outline in this set. Only 0.5 mm total thickness remains before any unlisted provisions. Require a finished pack drawing. |
| [FP 401535 pouch](https://www.fpbattery.com/small-lithium-polymer-battery/) | 35 × 15 × 4 | 170 mAh at 3.7 V, 0.629 Wh | Fills all 4 mm before tolerances. Reject. |
| [Grepow GRP332424G1 shaped cell](https://www.grepow.com/wearables/smart-glasses.html) | 24 × 24 × 3.3 | 255 mAh at 3.85 V, 0.982 Wh | Near the energy target but 8 mm too wide. Its catalogue entry does not establish a silicon-carbon anode. |
| [Enovix EXTAM-351830 active silicon cell](https://www.enovix.com/wp-content/uploads/2024/01/EXTAM-351830.pdf#page=1) | 30 × 17.62 × 3.56 maximum at 0% charge, beginning of life | 316 mAh minimum, 1.15 Wh at the specified test rate, 4.79 g typical | 1.62 mm too wide even before integration. The 221 mA continuous rating also needs a load review. Active silicon is a different formulation from a Si-C blend. |

**Where to look for silicon-carbon.** The anode stores lithium during charging. Adding silicon can increase storage per unit of anode material. The finished pack still spends space on the cathode, separator, seals, electronics and allowances for dimensional change. [Grepow describes custom Si-C formulations and expansion concerns](https://www.grepow.com/blog/silicon-carbon-battery-vs-li-ion-for-ai-hardwares.html). [Enovix describes a custom Si-C eyewear development order](https://www.enovix.com/news/enovix-announces-design-win-for-next-generation-smart-eyewear). Neither source provides a qualified ARIS-size part. Ask both for dimensioned samples and an otherwise comparable conventional option.

### How much room is available?

Use **38 × 15 × 3.4 mm** as an initial quotation envelope for the assembled protected pack at beginning of life. It consumes 1.938 cm³ of the 2.560 cm³ bay. The 2 mm left along the length is a tentative allowance for lead exit. The 1 mm across is 0.5 mm per side if centred. The 0.6 mm left through thickness must cover all remaining stack tolerances, mounting, insulation and growth. These are total residuals, not verified safety clearances. A lead bend or larger lifetime envelope can disqualify the design.

| Envelope | Volume | Required density for 0.984375 Wh |
|---|---:|---:|
| Entire bay with zero clearance | 2.560 cm³ | 385 Wh/L |
| Custom protected pack request | 1.938 cm³ | 508 Wh/L |
| Original nominal pack outline | 1.554 cm³ | 633 Wh/L |

The new outline gives about **25% more volume** than the original nominal pack. It still needs about **25.5% greater pack energy density** than the preliminary baseline of 405 Wh/L. Both gains are required. A cell-only density claim cannot establish that result.

### What 266 mAh buys

One hour at 480 mW plus 15 hours at 10 mW consumes 630 mWh at the battery. Divide by 0.80 usable fraction and 0.80 aged capacity retention to obtain **984.375 mWh**. Use the supplier’s guaranteed discharge energy at the actual load and cutoff for final acceptance. Nominal voltage times capacity is an estimate.

| Battery-side workload | Nominal energy needed | Minimum at 3.7 V | Minimum at 3.85 V |
|---|---:|---:|---:|
| 480 mW active, 10 mW idle | 984.375 mWh | 267 mAh | 256 mAh |
| Same with 10% extra energy | 1,082.813 mWh | 293 mAh | 282 mAh |
| 480 mW active, 5 mW idle, 10% extra | 953.906 mWh | 258 mAh | 248 mAh |
| 441 mW active, 10 mW idle, 10% extra | 1,015.781 mWh | 275 mAh | 264 mAh |

At **266 mAh and 3.7 V**, the aged model yields 629.888 mWh. The 0.112 mWh deficit is smaller than real-world uncertainty. The concern is zero reserve. At 3.85 V the same capacity yields 655.424 mWh, about 4% extra. The 10% allowance above is a proposed design margin. It is separate from the 80% usable fraction.

**Best path to keeping 266 mAh.** Aim for 5 mW average idle at the battery. Gate the display and scene sensing between requests, keep a deliberate wake input and measure radio reconnects, wake energy and latency. That day needs 555 mWh, leaving 13.5% extra at 3.7 V. Count every illuminated clock, fairy animation and background request in the measured trace. If the always-visible Glass interface cannot meet that budget, report its shorter runtime separately. One active hour spread over the day is the target. Continuous AR is a different workload.

### Supplier brief and acceptance tests

1. **Request two quotes.** Ask for 266 mAh minimum with a stated discharge energy, plus an option guaranteeing at least 1.083 Wh within the same protected outline, about 559 Wh/L. Ask for cell and pack drawings, thermistor, protection circuit, lead routing, mass, maximum charged and aged dimensions, permitted mounting loads, traceable samples, lead time and cost.
2. **Check current independently.** At 3.0 V, 480 mW needs 160 mA, the earlier 918 mW overlap needs 306 mA and a 1.3 W battery-side event needs 433 mA. A downstream 1.3 W compute burst demands more after losses and other loads. Request sag, pulse-duration and recovery data through temperature and ageing. A 1C 266 mAh rating alone cannot qualify those peaks.
3. **Check the dock.** The [LTC4124](https://www.analog.com/en/products/ltc4124.html) offers 4.0, 4.1, 4.2 and 4.35 V termination options and up to 100 mA. Confirm the exact cell charge limit, permitted current, timer, protection and thermal profile. Nominal voltage does not determine the charging voltage. At 100 mA a 266 mAh refill has a 2.66 h ideal current-only equivalent before taper and losses, conditional on approval. Reject incompatible pairings.
4. **Test off-body.** Check the tolerance stack with an inert dummy. Measure power with a supply emulator before testing supplier-approved protected samples on a supervised bench. Verify temperature, charge termination, cutoff, usable energy and cycle retention. Obtain applicable [IEC 62133-2](https://webstore.iec.ch/en/publication/32662) evidence and independent integration review before wearer trials. Do not force a pouch into the cavity or rely on the housing to suppress swelling.

[Recompute the drawing and thresholds](engineering/prototype-1/pack-fit.cjs) with `node engineering/prototype-1/pack-fit.cjs` · [12 workload and reserve scenarios](engineering/prototype-1/pack-fit.csv). This is a feasibility screen. No cells have been ordered or tested.

## Battery choice and a 16-hour day

**Keep the original 40 × 16 × 4 mm bay for now.** The 0.896 Wh value above assumes uniform energy density across the full box. A preliminary 170 mAh pack at 3.7 V gives **0.629 Wh** and occupies almost the full length. Similar energy to the 0.618 Wh estimate does not mean it fits the smaller allocation.

[![Rear-band battery bay, proposed inductive receiver and energy required for three 16-hour days](engineering/prototype-1/battery-day.svg)](engineering/prototype-1/battery-day.svg)

### Cell technologies

These names describe different properties. A pouch is a package, silicon-carbon describes an anode and solid-state describes an electrolyte. A silicon-carbon cell could also come in a pouch.

| Route | Evidence | ARIS decision |
|---|---|---|
| Protected lithium-polymer pouch | [Preliminary DNK 351435 sheet](https://www.fpbattery.com/wp-content/uploads/2024/07/fpbattery-351435-3.7V-170mAh-Lithium-Polymer-Battery-Specification.pdf) lists 170 mAh, 3.7 V, 37 × 14 × 3 mm and ≤5 g. [Smaller 301230](https://www.fpbattery.com/wp-content/uploads/2023/10/301230-3.7V-75mAh-Specification.pdf) lists 75 mAh, 32 × 12 × 3 mm and only 0.278 Wh. | Use the larger outline for an inert dummy. Its preliminary document links to a differently rated product. Obtain a signed drawing, exact protected pack and test reports before ordering. |
| Silicon-carbon lithium-ion | [Group14 SCC55](https://group14.technology/our-technology/) is a composite anode material. [HONOR’s phone example](https://www.honor.com/my/blog/silicon-carbon-batteries-in-foldable-phones-how-honor-magic-v6-reaches-6660mah/) shows commercial use at a different scale. | Ask for finished pack energy, maximum swollen dimensions, cycle retention and discharge curves in this bay. Do not extrapolate phone density to a miniature pack. |
| Solid-state | [TDK CeraCharge](https://www.tdk-electronics.tdk.com/en/374108/tech-library/articles/products-technologies/products-technologies/ceracharge-first-rechargeable-solid-state-smd-battery-/2166296) example measures 4.5 × 3.2 × 1.1 mm and stores 100 µAh at 1.4 V, or 0.14 mWh. | This part is far too small in energy for the main supply. Revisit when a supplier provides a suitable complete cell. This example does not characterize every solid-state design. |

**Fit and peak load.** The 351435 drawing gives 37 ± 1 mm pack length. At 38 mm only 2 mm remains lengthwise, 2 mm across and nominally 1 mm through thickness. Confirm lead routing, protection board, insulation and end-of-life expansion without pressure. Keep the pouch flat inside a rigid pocket, away from flex zones. The 12 g fixture allowance includes retention and protection. The ≤5 g figure is a supplier claim.

The same preliminary sheet lists 1C continuous discharge, or 170 mA. At nominal voltage this is roughly 0.629 W, dropping to 0.51 W at 3.0 V. A 1.3 W compute burst alone would draw about 351 mA at 3.7 V. The published 3C pulse rating lasts only 10 ms and cannot justify the earlier 25 ms example. The earlier 1 W and 2 W rows are energy illustrations only. **Do not select this pack for the earlier burst workload.** Measure the complete current waveform and voltage sag first. Reduce demand or require a higher-discharge pack within the same enclosure.

### How much active use fits?

Assume 80% usable energy and an aged scenario at 80% retained capacity. New usable energy is 503.2 mWh and aged usable energy is 402.6 mWh. A 16-hour day therefore allows just **31.5 mW new or 25.2 mW aged** on average. Treat 10 mW idle and 480 mW active as aggressive **whole-device** targets, measured at the battery. The earlier 400 mW compute target alone would leave only 80 mW active for everything else.

| Active time in 16 hours | Energy required | New margin | Aged margin |
|---|---:|---:|---:|
| 11 min | 246 mWh | +257 mWh | +156 mWh |
| 25 min, e.g. 100 requests of 15 seconds | 356 mWh | +147 mWh | +47 mWh |
| 60 min | 630 mWh | −127 mWh | −227 mWh |
| 25 min with **20 mW idle** | 512 mWh | −8 mWh | −109 mWh |

The theoretical maximum at 10 mW idle is about 44 active minutes new or 31 aged. Continuous 480 mW operation would last about 63 minutes new. For one active hour plus 15 hours idle, the aged scenario requires roughly 0.984 Wh nominal, about 266 mAh at 3.7 V ([267 mAh rounded up](#what-266-mah-buys)). No pack of that capacity has been verified here.

[Editable spreadsheet model (CSV)](engineering/prototype-1/day-model.csv) · Open in a spreadsheet that evaluates formulas. Edit columns B–I. Required mWh = idle mW × day hours + (active mW − idle mW) × active minutes / 60. The final column assumes active power exceeds standby. A negative time means standby alone exhausts the battery.

**Operating plan.** Start asleep with cameras, microphone, optical output and radios off. Wake on a deliberate control, capture a short local task, show one cue and return to sleep. Include wake energy, false triggers and background leakage in a 16-hour replay. Preserve privacy and independent shutdown at every state. Evaluate continuous sensing separately.

### Before a commercial release

- **Pack qualification** · Verify the cell lot, approved charger, thermistor placement, protection, aging, drop and enclosure tests with a qualified battery lab. Review [IEC 62133-2](https://webstore.iec.ch/en/publication/70017) and applicable market and transport requirements. No certification is claimed.
- **Pad qualification** · Charge off-head only. Confirm optical inhibit, thermal cutoff, foreign-object response, misalignment, wet surfaces, lift-off, full-charge termination and sensor faults. Measure wall energy, recovered battery energy, cell and shell temperature with both band shapes. Do not bypass protective limits.
- **Product promise** · Run the recorded daily script on new and aged packs across intended conditions. Report time awake, active minutes, recharge time and residual charge separately. No all-day, charging-speed or commercial readiness claim until these measurements exist.

[↑ Contents](#contents)

## Can the main loads run together?

**First bench question** · Can ARIS recognize a part and show an arrow without the processor, camera and display drawing their highest power together? The 480 mW active target is for the whole device. The earlier 400 mW compute budget covers only one branch.

| Battery-side scenario | Illustrative draw | Margin against 480 mW |
|---|---:|---:|
| Compute allowance alone | 400 mW | +80 mW |
| Compute plus example camera | 541 mW | −61 mW |
| Compute plus camera and example light source | 918 mW | −438 mW |

**How to read the comparison.** Keep compute at 400 mW on the battery side. For the other rails assume 85% conversion efficiency. Use the [OVM7692 alternate camera](https://www.ovt.com/products/ovm7692/) at approximately 120 mW active and the [TDK source table, page 2](references/optics/TDK-2025-CEATEC.pdf#page=2) at its 320 mW ceiling. The overlap case is 400 + (120 + 320) / 0.85 ≈ 918 mW. This mixes a target, a typical load and an upper specification for candidate hardware. It is a stress scenario, neither a measured draw nor a worst-case system bound. It excludes the scanner, eye camera, bridge, controls and other loads.

```mermaid
flowchart LR
    A[Sleep] --> B[Request and capture]
    B --> C[Recognize part]
    C --> D{Pose and gaze still valid?}
    D -->|Yes| E[Brief cue on simulator]
    D -->|No| F[Clear and reacquire]
    F --> B
    E --> G[Clear cue and sleep]
```

**Energy and current are separate constraints.** At 3.7 V the overlap estimate draws about 248 mA. The [preliminary 170 mAh pack](https://www.fpbattery.com/wp-content/uploads/2024/07/fpbattery-351435-3.7V-170mAh-Lithium-Polymer-Battery-Specification.pdf) lists 170 mA continuous and a separate 10 ms pulse specification. If sustained for 25 minutes total with 10 mW standby for the rest of 16 hours, the example needs about 538 mWh against 503 mWh usable when new. Spacing out tasks may reduce peak current but does not automatically save energy.

### First power experiment

Use an external bench supply and simulated display load off-head. Compare simultaneous operation with capture → inference → brief cue on identical scenes. Keep tracking and independent shutdown active whenever a cue depends on them. If pose confidence drops, clear the cue. Measure the actual primary camera separately from the VGA reference.

Record battery-equivalent peak current and duration, energy per correct cue, standby draw, response time, wrong cues and cell-side, liner and outer-shell temperatures on the fixture. At 100 requests over 16 hours, 10 mW baseline and 403 mWh aged usable energy, the incremental budget is **8.75 J per request** before reserve. Count retries and false wakes. Reject a schedule that saves energy by showing stale cues. Keep pack selection and thermal limits open until measured.

[↑ Contents](#contents)

## Keeping navigation dots on the ground

**Prototype decision.** Keep the single ear loop, band, slender arm and clear tip. Start with the outward camera and six-axis motion sensor on a fixture. Compare that baseline against an optional downward-facing VL53L8CX below the arm. Use a paired computer for the first tracking and rendering tests. A dot marks a location in the wearer's view. No light pattern is projected onto the pavement.

[![Two junction layouts and a ray diagram showing the gap between the sensor range and the lower display](engineering/prototype-1/ground-study.png)](engineering/prototype-1/ground-study.png)

**[Download the interactive ground lab](https://raw.githubusercontent.com/zentrdevelopers157/Aris_Protoype/main/engineering/prototype-1/ground-lab.html)** and open the saved HTML in a browser. [Source](engineering/prototype-1/ground-lab.html). Tilt down 18°, then advance 1 m. The 3 m dot leaves the window and the 4 m dot becomes visible at the same angle. Their world positions stay fixed. Reset and select the white target at 5 klux to see the depth region disappear. This is a geometry simulator with perfect pose and a flat floor.

### Which depth sensor belongs in the junction?

LiDAR describes optical ranging. Direct time of flight (ToF) estimates distance from the round trip of light, approximately light speed × delay / 2. A multizone module measures several directions at once. Its sparse returns help estimate surfaces. The colour camera provides richer visual landmarks and the IMU measures rotation and acceleration. Compare systems at the same working distance, light and power.

| Option | Package in mm | Published field and range ceiling | ARIS decision |
|---|---|---|---|
| RGB camera + IMU | Existing positions | Depends on texture, calibration and motion | Baseline for tracking. Start on a surveyed floor with known markers. |
| [ST VL53L4CD](https://www.st.com/resource/en/datasheet/vl53l4cd.pdf) | 4.4 × 2.4 × 1 | Single range, 18° diagonal, 1.2 m | At 1.6 m height even the vertical floor distance exceeds range. Reserve for near objects. |
| [ST VL53L5CX](https://www.st.com/resource/en/datasheet/vl53l5cx.pdf) | 6.4 × 3 × 1.5 | 8 × 8, 45° × 45°, 4 m | Thin control sample in the original footprint. |
| [ST VL53L7CX](https://www.st.com/resource/en/datasheet/vl53l7cx.pdf) | 6.4 × 3 × 1.6 | 8 × 8, 60° × 60°, 3.5 m | Wider near field. At this height the geometric forward limit is 3.11 m. |
| [ST VL53L8CX](https://www.st.com/resource/en/datasheet/vl53l8cx.pdf) | 6.4 × 3 × 1.75 | 8 × 8, 45° × 45°, 4 m | First multizone test for its ambient-light performance and selectable power modes. |
| Dense scanning LiDAR | No verified module for this cavity | Needs a specific scanner, return optics and driver | Defer until a supplier shows a complete assembly inside the envelope. |

**Daylight is the decisive test.** [ST table 19](https://www.st.com/resource/en/datasheet/vl53l8cx.pdf#page=25) gives typical inner-zone maxima for continuous 8 × 8 at 15 Hz. A white 88% target changes from 4.00 m in darkness to 1.55 m at 5 klux equivalent. A 17% grey target changes from 2.45 m to 1.15 m. Both lit examples fall short of a 1.60 m vertical drop. A sloped view of real paving differs from the laboratory target. Never assume the 4 m rating applies to a sunny street or to the low-power modes.

### Fitting the sensor below the arm

Use the [existing dimension study](engineering/prototype-1/environment.svg). The outer junction stays 24 × 14 × 9 mm and the trial cavity is 10 mm wide × 20 high × 5 deep, with a 5 g assembled target. A flush optical window and a repositioned mic port would still change the surface. If even the openings must stay fixed, keep active depth off-board until a shared window passes testing.

- **A, above the arm.** The original sensor centre is at y = 5.65 mm from the top. The arm starts at y = 8. With lateral overlap and a common front plane, its centre ray at 30° down crosses the arm after (8 − 5.65) / tan(30°) = 4.07 mm.
- **B, below the arm.** Move IMU and mic to the upper row and centre the ranging assembly near y = 14.35 mm. A 3 mm high × 2.55 mm deep stack (sensor plus assumed 0.8 mm board) tilted 30° spans 3.87 mm high and 3.71 mm deep. That leaves about 1.29 mm total depth for everything else. This assumes a board cut to the package outline. Check real pads, flex bend, baffle, seal, cover and tolerances in CAD. The original RGB sightline still needs its own obstruction test.
- **Optical and electrical checks.** The [L8 receiver exclusion angle](https://www.st.com/resource/en/datasheet/vl53l8cx.pdf#page=4) is 57.6° per axis, wider than the 45° detection field. Check the transmitter separately, including the lower shell lip, arm, cheek and hair. Test final-cover crosstalk and interference with gaze sensing. Route I²C or SPI plus data-ready, synchronise timestamps and check rail peaks. Keep powered optical work off-head pending independent system review, including the 940 nm emitter, display and fault states.

### Where the dot really goes

At height h = 1.60 m, level head and 30° downward mounting, the theoretical near edge is h / tan(52.5°) = **1.23 m**. A 4 m slant range limits the forward distance to √(4² − h²) = **3.67 m**. A point 3 m ahead is already 3.40 m away along the ray. A point 8 m ahead is 8.16 m away. Never treat a fitted plane extended that far as a measured floor.

The [lower display study](#what-reaches-the-lower-window) assumes a 4° vertical window centred 10° down. With the head level it intersects flat ground about **7.53–11.38 m** ahead, completely beyond direct depth support. Pitching the fixture down 18° shifts the display to **2.77–3.28 m**. Tilting the sensor alone cannot move the display. The full 3–8 m trail needs 16.76° vertical coverage before allowing for bends. Show a single verified point if visible. Otherwise use a clearly screen-fixed turn cue if route confidence remains valid, or clear the view.

```mermaid
flowchart TD
    A[Timestamped RGB and IMU] --> B[Estimate pose and local map]
    C[Optional valid depth zones] --> D[Check local floor and boundaries]
    B --> D
    E[Route aligned to a surveyed landmark] --> F[Store nearby dots in one local frame]
    D --> F
    F --> G[Project from predicted eye pose at display time]
    G --> H{Fresh pose, supported surface and visible point?}
    H -->|Yes| I[Render one ground ring]
    H -->|No| J[Hide ring and reassess]
```

1. Calibrate camera intrinsics, offsets among RGB, IMU, depth, eye and display, and clock skew. Fix the first route to a known floor marker. An outdoor route also needs a reliable match between map coordinates and the local scene.
2. Use visual-inertial tracking to estimate the moving head pose. Transform valid, calibrated depth rays into the map at capture time. Reject invalid or mixed zones, moving objects and inconsistent patches. Fit a local plane robustly and split it at steps or slope changes. A sparse grid cannot certify a path is clear.
3. Store the route samples in one nearby anchor frame. At each display refresh transform those fixed points into the predicted eye frame, apply calibrated optical distortion and clip against the real field. Rebuilding points at a fixed distance from the head makes them slide. See [Google’s motion and plane guide](https://developers.google.com/ar/develop/fundamentals) and [anchor guidance](https://developers.google.com/ar/develop/anchors) for the principles. ARCore is a possible phone baseline. A phone in a pocket cannot supply head pose by itself.
4. Hide stale, occluded or uncertain dots. Do not bridge an unmeasured drop or jump between surfaces. On tracking loss clear the old anchor, reacquire and verify it before redisplay. Treat the trail as guidance only. It cannot determine whether a crossing is safe.

**Proposed test, not a result.** Use surveyed marks at 3, 5 and 8 m and a camera at the eye position on a moving rig. Test a 1 m translation, turns, plain flooring, sun, glare, a step and a person passing. Compare RGB + IMU against each depth mode. Log the fraction of frames with valid dots alongside median and 95th percentile position error, invalid dots shown, time to clear, reacquisition delay and battery draw. A first lab goal is ≤5 cm 95th percentile lateral error at 3 m and zero retained dots on deliberately invalid surfaces. At 60°/s, 20 ms of uncompensated yaw means 1.2°, about 6.3 cm sideways at 3 m. A 5 Hz depth update arrives every 200 ms. Use faster pose updates for rendering. Never substitute the depth frame rate for pose tracking.

### Depth power budget

The [existing estimate](engineering/prototype-1/power-check.cjs) is 441.18 mW before additional ranging. Assuming 85% rail efficiency and no overlap with its other loads, [ST tables 15–16](https://www.st.com/resource/en/datasheet/vl53l8cx.pdf#page=21) give these illustrative totals.

| L8 mode | Sensor rail | Estimated battery total | Margin to 480 mW |
|---|---:|---:|---:|
| Autonomous 4 × 4, 5 Hz, 5 ms integration | 12.5 mW | 455.88 mW | +24.12 mW |
| Autonomous 8 × 8, 5 Hz, 5 ms integration | 32.3 mW | 479.18 mW | +0.82 mW |
| Continuous | 215 mW | 694.12 mW | −214.12 mW |

Start with depth disabled, then 4 × 4 on demand. Enable it only if registration improves measurably. Continuous mode exceeds budget. Even 8 × 8 autonomous leaves almost no room for extra processing, radio or retries. Measure the complete workload and disable ranging during desk work.

## ARIS at work

[![A paired calendar task and three office energy scenarios against the aged battery](engineering/prototype-1/work-budget.svg)](engineering/prototype-1/work-budget.svg)

**Start with a companion application.** Keep documents and full applications on the phone or computer. ARIS can aim to handle small, deliberate actions while the regular screen and keyboard remain available for detailed work.

| Work | What runs where | What the wearer gets |
|---|---|---|
| Timer, reminder, presentation control | Lightweight local firmware and a paired host for slide changes | One icon, confirm or dismiss |
| Calendar, email, team chat | Authenticated companion reads only authorised fields | A private cue. Review content and approve sends on the host. |
| Spreadsheet, IDE, design software | Laptop runs the application and exposes selected commands | Build finished, next slide or review request. Open the full task at the desk. |
| Full virtual desktop | Future remote rendering or much larger local compute and optics | Defer. Streaming still needs readable resolution, bandwidth, decoding, input and sustained display power. |

The [STM32N657I0](https://www.st.com/en/microcontrollers-microprocessors/stm32n657i0.html) has 4.2 MB SRAM. The current [optical sampling estimate](#what-reaches-the-lower-window) is about 73 × 73 samples in the square cue, before optical losses. Neither supports a credible desktop experience here. A full app launcher can expose a host action without claiming the executable runs on the wearable.

**Example workflow.** Pair with explicit permission. The laptop sends a short-lived meeting ID and a reminder type. Display a bell. A tap acknowledges it. Keep names and documents on the host by default. Expire stale requests, revoke on disconnect, disclose lost connection and never queue an unconfirmed send. Use a synthetic calendar and no camera for the first test. This companion service has not been implemented.

**What an office day costs.** With the [proposed 266 mAh pack](#what-266-mah-buys) at 3.85 V, 80% usable and 80% retained, the model allows **655.4 mWh**. Over 16 hours with 10 mW idle, 480 mW active gives about 63 minutes of total active use shared across all tasks. Eight hours at 480 mW plus eight idle hours needs **3.92 Wh usable**, about six times the budget. To cover that schedule the active eight hours must average at most **71.9 mW**. A desk-powered accessory could address energy but cannot expand the optical field. No all-day desktop claim.

[15 energy cases](engineering/prototype-1/work-budget.csv) · [Chart and calculation source](engineering/prototype-1/work-budget.cjs). Run `node engineering/prototype-1/work-budget.cjs` from the repository root.

## ARIS OS Glass navigation

**Connect the dots.** Choose a destination while standing still. Once the route starts, the controls disappear. A short trail appears on the ground ahead, visible only to the wearer. Its shape shows where the path goes. A ring marks the next turn. The last dot clears when arrival is confirmed.

These three AI-generated first-person concept images show the intended experience at a wider field than the current optics. The distances, clock and battery indicators are illustrative. No functioning device, live map or outdoor visibility test is shown.

### 01 · Choose a destination

[![ARIS OS Glass library view with Where to, Reading Room selected, Start route and a four-icon dock](engineering/prototype-1/glass-start.png)](engineering/prototype-1/glass-start.png)

This early mockup predates the [single launcher](#one-launcher-for-every-app). Open Maps from the launcher. Here, say “Reading Room” or look at the destination and confirm with a deliberate input. A mint outline previews the choice. Looking alone never starts navigation. Start route dismisses the panel and dock. Keep messages private while moving.

### 02 · Indoors, follow the curve

[![Mint dots on the library floor curve right around the planter. A ring marks the turn to the Reading Room in six metres.](engineering/prototype-1/glass-library.png)](engineering/prototype-1/glass-library.png)

The short trail bends before the turn, so the wearer can read its shape at a glance. Each dot stays anchored to one place on the floor and clears as the wearer passes. The upper-left card repeats the next direction and distance. Test hiding time and battery after a glance. Avoid chasing lights or step-by-step targets that encourage looking down.

### 03 · Broad daylight, find the entrance

[![Warm yellow dots on a sunlit pedestrian plaza bend left toward the Metro Station. The turn card reads Left in 8 m.](engineering/prototype-1/glass-metro.png)](engineering/prototype-1/glass-metro.png)

Warm white centres, an amber rim and a ring distinguish the turn. Test against both shade and bright pavement. Colour by itself cannot provide opacity. Do not shift a route onto a different surface just to improve contrast. If the path washes out, hide the trail and offer a high-level turn cue only if the direction remains reliable. The [daylight study](#aris-os-glass-and-daylight) explains why the full shaded panel needs different optics or an opaque preview screen.

### How the dots behave

| State | What the wearer sees |
|---|---|
| Straight path | A few stationary dots ahead. In the first simulation, compare three dots with seven and measure how often people look down. |
| Turn | A ring around the decision point and a matching arrow. Only show the portion of the path verified on the visible surface. |
| Person or obstruction | Hide covered points. Never draw dots over a pedestrian or infer that the path behind them is clear. |
| Stairs, kerb or crossing | End the trail before the boundary. Never imply permission to cross. |
| Route deviation or tracking loss | Clear outdated markers immediately. Resume only after the route and ground agree again. If uncertain, ask the wearer to stop and check the map. |
| Arrival | Confirm the entrance, show one brief arrival ring, then return to a clear view. Allow cancellation at any point. |

### What Prototype 1 can test

A map supplies the route. Camera and motion estimates align it with a local floor reference. Sample the next segment in metres, project each point from the calibrated eye position and reject points outside the visible field or behind objects. Refresh the projection as the head moves. A floor plane alone cannot identify the correct corridor or prove that a route is walkable. Begin with a surveyed, flat indoor test course and recorded scenes. Outdoor positioning, venue maps and reliable occlusion remain open work.

**Field check.** With an illustrative 1.60 m eye height, dots 3 m and 8 m ahead on level ground lie about 28.1° and 11.3° below horizontal. Their vertical separation is about **16.8°**, before allowing for the bend. Even if all of the proposed 4° field were vertical, the full trail would not fit. Test a single turn symbol in the small display window. Only show a ground ring when its real location falls inside that window. A centred direction arrow must look distinct from a ground anchor.

**Acceptance test.** Compare a phone map, a single arrow and the dot trail in matched monitor previews. Counterbalance order and use different equivalent routes. Record wrong turns, time looking down, missed obstacles, cue visibility in sun and shade, and preference. Inject a tracking dropout. Reject lingering dots, false arrival or extra downward attention. Measure sustained navigation power separately from the short-request battery model.

[↑ Contents](#contents)

## Can the whole trail fit?

**Partial result.** The unchanged 4 × 12 × 0.5 mm tab has room in a simplified projection for a tall, narrow field under favourable alignment. The original 3.4 mm square output does not. Even the taller option misses an ordinary bend and does not cover the entire 3–8 m segment with the head level. The OS illustrations remain unchanged as experience goals.

[![ARIS ground angles, three scaled tab footprints and a turn outside the horizontal field](engineering/prototype-1/trail-field.svg)](engineering/prototype-1/trail-field.svg)

[Download the interactive geometry lab](engineering/prototype-1/trail-lab.html) using the raw download button and open locally. Try **Level**, **Trail fit** and **Turn**. [Reproduce the numerical checks](engineering/prototype-1/trail-field.cjs) with `node engineering/prototype-1/trail-field.cjs`. These tools test ideal geometric clearance only.

### Which field are we widening?

At eye height 1.60 m, the angle down to a point d metres forward is atan(1.60 / d). The 3 m and 8 m dots lie 28.07° and 11.31° below horizontal. Their separation is **16.76° vertically**. That excludes dot radius, head motion and all side-to-side travel. A 16.8° diagonal specification would not establish this coverage.

Use the existing 20 mm eye relief, 1 mm sampled pupil and ±0.5 mm shift. Count downward as positive. The physical tab runs from −2 to +10 mm relative to the straight-ahead axis. Leaving a 0.30 mm border gives −1.70 to +9.70 mm. At angle a the projected centre sits at 20 tan(a) mm. Reserve 1 mm on either side for sample and shift.

| Trial | Projected vertical region | Result |
|---|---|---|
| Original 4° centred | −1.70 to +1.70 mm, rounded | Single symbol reference |
| Exact straight trail, head level | +3.00 to +11.67 mm | Misses the lower usable edge by **1.97 mm**. With these assumptions the nearest centre is about 3.68 m away. |
| Proposed 18.5° vertical × 3.5° horizontal, field centre 10° down | −0.74 to +7.98 mm | Requires about **3.22 × 8.72 mm** of active output within the same tab. Only 0.089 mm horizontal margin per side after borders and allowances. |
| Same field with ±1 mm slip | Needs 4.22 mm active width | Fails even before edge finishing |
| Same field with 4 mm pupil sample | Needs 6.22 mm active width | Fails. A 1 mm sample is an unproven optical assumption. |

**Why the angle matters.** The proposed window covers 0.75° to 19.25° down in device coordinates. All six centres fit only between 8.82° and 10.56° of downward head pitch for this level path. The 9.69° midpoint is a test pose, not a posture requirement. The app should shorten the trail when natural movement takes it outside the window. Eye rotation, headset slip and display distortion can reduce coverage further.

**The bend is a separate limit.** A mark 0.5 m to the side at 5 m forward is about 5.71° off axis with the head level. Half of 3.5° is only 1.75°. Even using the full 3.4 mm active width, a centred horizontal field reaches only about 4.01° under the same assumptions. Show only correctly located dots and a distinct turn arrow. Never shift a dot to a false ground position to keep it visible.

### Optical changes inside the existing silhouette

| Route | What would change | Limitation |
|---|---|---|
| Taller output HOE | Test a roughly 3.22 × 8.72 mm active pattern biased down the existing carrier. | Physical area alone cannot create more ray directions. Check overlap with input, unwanted reflections and usable pupil. |
| Shorter focal length | For unity angular transfer and a rectangular image inscribed in the 0.325 mm fibre circle, f ≈ 0.325 / (2 × √(tan²9.25° + tan²1.75°)) = **0.98 mm**. | Replaces the 4.65 mm study for this branch. It uses a narrow strip of the fibre. Verify image sampling and field-dependent blur. |
| Anamorphic relay or powered grating | Expand the vertical angular scale about tan(9.25°) / tan(2°) ≈ 4.66 times while retaining a narrow horizontal field. | A custom mapping trades beam size, pupil coverage and light collection. Require full-field data. |
| Angular multiplexing or steering | Evaluate additional angular channels or a moving narrow window. | Steering one window cannot show the entire trail simultaneously. More channels cannot fix rays missing the carrier. |
| Software fallback | Keep the single marker where geometry permits and a direction cue otherwise. | First usable simulation. No increase in physical field. |

**New bottleneck at the input.** If the full ±9.25° reaches the existing stop and fold before a unity-angle guide, the previous 0.95 mm beam, 1.55 mm air path and ±0.05 mm shift need approximately 0.95 / cos(9.25°) + 2 × (1.55 tan(9.25°) + 0.05) = **1.57 mm** of clear height. This exceeds the 1.20 mm patch and even the 1.50 mm hidden region. Keeping that patch would require an effective air path of about 0.42 mm or less under this model. That path has no confirmed mechanical fit. Expanding angles after entry would require a new coupler prescription. See the [waveguide review](https://onlinelibrary.wiley.com/doi/10.1515/nanoph-2020-0410) and [metasurface study](https://www.nature.com/articles/s41377-025-01761-w) for background on angular coverage, efficiency and colour. Neither validates this geometry.

### What would count as proof?

1. Place a scale aperture mask at the measured tab position in front of a calibrated camera acting as an artificial eye. Use six surveyed ground marks from 3 through 8 m. Compare the unmasked view with the mask at both band positions. Check centre rays before adding any projection.
2. Sweep pitch, lateral displacement, eye height and relief. Record every missing dot and offset. Repeat with the 5 m point moved 0.5 m sideways. A failed straight or turn case rules out a universal full-trail claim.
3. Only after the aperture test, ask for measured input-to-output angular maps and test a real guide on an enclosed bench. Check all dots in one frame, edge contrast, ghosts, registration error, viewing region and battery power. Require independent safety assessment before wearer exposure.
4. Test whether people can follow the route without looking down more or missing obstacles, using matched monitor previews. Clear the trail on tracking loss. No optical or walking tests have been completed.

[↑ Contents](#contents)

## Look up campaign

<p align="center">
<a href="campaign/look-up/01-wave.png"><img src="campaign/look-up/01-wave.png" width="68%" alt="A woman in blue waves up to a friend above the street"></a>
</p>
<p align="center">
<a href="campaign/look-up/02-stars.png"><img src="campaign/look-up/02-stars.png" width="48%" alt="A child looks up at the stars over the mountains"></a>
<a href="campaign/look-up/03-jaipur.png"><img src="campaign/look-up/03-jaipur.png" width="48%" alt="A traveller discovers Jaipur through a shaded archway"></a>
</p>
<p align="center">
<a href="campaign/look-up/04-reunion.png"><img src="campaign/look-up/04-reunion.png" width="48%" alt="Two friends embrace on a railway platform"></a>
<a href="campaign/look-up/05-monsoon.png"><img src="campaign/look-up/05-monsoon.png" width="48%" alt="A couple dance in the monsoon rain"></a>
</p>

*Five AI-generated campaign images. Select any poster to open the full-resolution PNG.*

## Look up launch film

[![Aris flies toward the café entrance in the Glass OS concept film](keynote/flight.jpg)](keynote/Look-Up.mp4)

**[Watch or download the film](https://raw.githubusercontent.com/zentrdevelopers157/Aris_Protoype/main/keynote/Look-Up.mp4)** · 28 seconds, 1920 × 1080, 24 fps, H.264 with stereo AAC. Play it before the opening line of the [keynote](#aris-launch-keynote). Allow a moment of darkness before taking out the phone.

| Film time | Audience view |
|---|---|
| 00–07 s | Light moves across the ear loop and reveals the slender arm and curved band. |
| 07–14 s | Glass OS appears over the street. Mira’s fictional invitation gives the viewer a landmark. |
| 14–20 s | Aris flies across the entrance. The ring marks the green door. |
| 20–24 s | The overlays fade away as the wearer meets Mira. |
| 24–28 s | The wordmark and “Look up” close the film. |

The film combines the [Revision C rendering](references/aris/worn-c.png), [illustrated wearer scenes](engineering/prototype-1/cafe.png), an animated fairy based on the supplied character art and an original instrumental score. It simulates a wider view than the optical design has demonstrated. The room, messages and navigation are fictional. No image comes from a functioning headset.

### Projecting a private experience

**Use a separate audience feed.** The audience sees a prepared reconstruction of the experience. The wearer’s optical output stays private. This show needs no device pairing, capture camera, personal account or live screen sharing.

```mermaid
flowchart LR
  A[Show laptop with approved media] --> B[HDMI or compatible video adapter]
  B --> C[Venue switcher or projector]
  C --> D[Audience screen]
  E[Future personal ARIS] --> F[Wearer only]
```

1. Download [projector.html](keynote/projector.html) and [Look-Up.mp4](keynote/Look-Up.mp4) into the same folder. Keep those names. Use a clean show computer with notifications off and a black desktop. Close personal apps.
2. Ask the venue to keep the output black. Connect the laptop to the projector. On Windows press **Win + P** and select **Extend**. Move the player window to the projector screen. Keep your script on the laptop. [Microsoft projection controls](https://support.microsoft.com/en-us/accessibility/windows/use-a-screen-reader-to-explore-and-navigate-the-windows-desktop)
3. Open the local player in Chrome, click inside the black page and press **F**. Check sound routing with the venue. Rehearse the full film before admitting guests. Release the venue blackout and press **Space** to play from the beginning. **B** hides and pauses the film. Space restarts it. Playback ends on black.
4. Black out the venue feed before switching windows or disconnecting. The player controls its own window only. Keep the switcher blackout available if a window closes, focus changes or the cable drops.
5. For the interactive segment use the [offline keynote](keynote/ARIS.html) with sample data. Keep N off because it displays speaker notes in the projected window. Introduce the demo as a simulation. A useful line is “You’re seeing our demo copy. My private messages stay with me.”

**Future live hardware proposal.** Use a separate demo app with a synthetic scene. Transfer only approved actions such as opening the sample map or clearing the overlay. The stage computer draws the corresponding view. Exclude raw camera images, audio, gaze, real locations and personal notifications. Require deliberate pairing and a visible sharing indicator. Stop sharing and blank the output on cancellation or loss of connection. This protocol remains a design proposal.

**Production files.** The [renderer](keynote/film/render.cjs), [fairy layer](keynote/film/aris.png) and [original score](keynote/film/score.wav) accompany the film. To reproduce the cut, use Node.js with `@napi-rs/canvas`, Segoe UI and FFmpeg with libx264 on PATH. Run `node keynote/film/render.cjs` from the repository root. This overwrites the MP4. The film uses the first 28 seconds of the 36-second score.

## ARIS launch keynote

**Look up** is a six-minute concept reveal for ARIS and Glass OS. The presenter runs the browser prototype live. The wearable remains a research design.

![Stage concept with the single-ear ARIS design behind the presenter](keynote/stage.png)

*AI-generated staging study with a fictional presenter. The screen shows the Revision C design concept.*

[Download the offline show](https://raw.githubusercontent.com/zentrdevelopers157/Aris_Protoype/main/keynote/ARIS.html) and open the saved HTML file in a browser. Use the arrow keys to move through the show, F for full screen and N for rehearsal notes. Notes appear on the same screen, so close them before projecting. Press Home to restart. The café controls work during the show. Each advance restores the next planned scene.

### The live demonstration

![The audience sees a message, a café entrance and a conversation through Glass OS](engineering/prototype-1/glass-everyday.jpg)

**Stage setup.** Start with a phone in your pocket and one coffee cup on a small table. Use a dark backdrop and a single warm light. Keep a copy of the [three demo views](engineering/prototype-1/glass-everyday.jpg) open in a second tab. If the controls fail, show that image and describe the remaining steps as a walkthrough. The timings allow for audience replies and pauses.

### Full performance script

#### 00:00 / Look up

*Begin in silence. Take out the phone, glance at it and put it away.*

Good morning. Could somebody tell me what time it is? Thank you. I just checked mine too. I saw a message from my brother, a photograph of his lunch and a reminder to pay my electricity bill.

I have absolutely no idea what time it is.

*Look at the phone again. Wait for the laugh.*

We built a remarkable machine. I can hold it in one hand and talk to somebody on the other side of the planet. Sometimes I wish it were a little easier to talk to the person sitting across the table.

#### 00:45 / The green door

*Show the street. Ask the room to imagine arriving here for the first time.*

A friend has invited you for coffee. You’ve never been down this street. You can see the arch, the flowers, somebody’s scooter. Your friend knows this place. When you call her, what does she say?

She says, “See the striped awning? Green door. I’m inside.”

That’s a wonderful interface. Six seconds, in words you understand, using things you can already see. Could we build a computer with that kind of judgment?

#### 01:20 / Meet ARIS

*Reveal the side and rear views. Let the audience study the silhouette.*

This is ARIS. We’re designing a computer that sits around one ear. A band curves around the back of your head. A slender arm reaches forward, just below one eye. Our goal is to put a small piece of information where it helps while leaving your face open.

This is a design rendering. We haven’t built the wearable yet. What I can run for you today is the interface. We call it Glass OS.

#### 01:55 / Glass OS

*Point to the clock. Open Weather, close it, then open Apps. Advance to restore the street.*

There’s the time. This time I’m going to remember it.

That clock is running on this computer. We’ve given ourselves lovely weather and eighty-six percent battery for the demo. If you’re wondering how we achieved that battery life, I typed eighty-six.

*Pause. Point to the four shortcuts.*

Maps. Chat. Aris. And one place for the rest of your apps. Watch the middle of the picture. You can still see where you’re going.

#### 02:35 / Coffee with Mira

*Read the message. Select Reply, edit the draft to “Save me a seat!” and choose Send in demo.*

Mira’s at the café. There’s her invitation. I’ll answer while I’m standing here. I can change the words, cancel or confirm. This is a local rehearsal. Nobody gets a message.

I was going to say “I’m five minutes away.” My friends have requested that we remove that feature.

*Choose Find café. Give the audience a moment to spot the door.*

#### 03:05 / Which door?

*Ask the audience to point to the entrance. After describing the ring, select Aris to replace it with the scripted hint.*

There it is. Aris gives me the same clue a friend would. Look at the ring on the green door. We placed it by hand in this scene. A wearable would have to work out exactly where that door is and keep the ring there as I move.

If it loses track, I want that ring to disappear. I’d much rather ask for directions than confidently walk into somebody’s kitchen.

#### 03:40 / The best seat

*Show Mira. Press C to toggle the sample caption on and off. Press X to clear the view, then leave the room quiet for four seconds.*

Mira saved me the seat by the window. If I want captions, I can keep them. And when I want everything out of the way, I can do this.

*Pick up the cup and look at the audience.*

We’ve spent this whole morning getting here. I’d hate to miss the conversation.

#### 04:10 / Meet the guide

*Show the sundial illustration. Read the two voices yourself.*

Now imagine you’ve finished coffee and you’re exploring. You see this beautiful object and ask, “Aris, what is that?”

“That’s a sundial. Its shadow tells local solar time. Want me to show you how to read it?”

That little winged guide is Aris. We want her to explore with you when invited. You decide when she can look at a scene or use your location. The conversation you just heard was scripted. The question we’re working on is how to give her enough context to help without collecting your whole day.

#### 04:50 / The first test

*Return to the word “Door”. Hold one finger up.*

You’ve seen a wide view on a very large screen. Our first hardware test is much smaller. Can we make one cue readable and keep it in place as the viewing position changes? We’ll start with a camera on an optical bench. Before anyone wears a powered display, we need an independent safety review.

We also need to ask people what they missed while reading that cue. If they found the door and missed their friend waving, we have more work to do.

#### 05:25 / A question from space

*Glance towards the back row as though taking a question.*

Does it work for aliens?

*Consider this seriously.*

We’ve heard from a gentleman with three eyes and no ears. He loves the software. He has some strong opinions about the industrial design.

*Pause for laughter. Put the clicker down after advancing.*

#### 05:45 / Look up

*Bring the room lights up slowly.*

When you leave here, try giving somebody directions the way a friend would. Notice how little you need to say. That’s the standard we’re setting for ARIS.

And if you’re looking for coffee, it’s the green door.

Thank you.

### Rehearsal and evidence

The [Glass OS simulation](engineering/prototype-1/cafe.html) supplies the clickable scenes. The [wearable rendering](references/aris/worn-c.png) and [guide illustration](engineering/prototype-1/aris-guide.png) show design intent. The [optical study](#what-reaches-the-lower-window) explains why the wide view remains aspirational. The show runs without a network connection and includes no live messaging, location tracking or AI service. Rebuild the standalone file with `node keynote/build.cjs` from the repository root after editing the script or preview.

## Meeting a friend in a new city

**What would a local friend tell you at this moment?** Mira mentions a green door. Aris helps you recognise that door. When you sit down together, the guide steps aside.

### Glass OS in everyday use

[![Glass OS in a street, at the café entrance and across the table. Weather, time and battery stay above Maps, Chat, Aris and Apps.](engineering/prototype-1/glass-everyday.jpg)](engineering/prototype-1/glass-everyday.jpg)

**The clock, weather and apps stay visible together by default.** Weather sits on the left, time in the centre and battery on the right. The lower dock keeps Maps, Chat, Aris and Apps in the same order. Messages open on request. A ring identifies the door. At the table the route disappears, leaving the status row and dock. Hide Glass hides just those controls. Clear view or Escape removes everything.

Open [the interactive preview](engineering/prototype-1/cafe.html) locally with [cafe.png](engineering/prototype-1/cafe.png) beside it. The clock follows your device. The storyboard uses example times. Weather, battery, chat and location are simulated. Apps opens eight sample entries. Browser compositing supplies the frosted background. These AI-generated scenes show the intended wide view. Optical field, daylight contrast and comfort still need hardware tests.

<details>
<summary>Earlier study with the status row and dock hidden</summary>

[![Three views of a walk to meet Mira. A private reply, a single entrance marker and a clear view across the café table.](engineering/prototype-1/meeting-mira.jpg)](engineering/prototype-1/meeting-mira.jpg)

</details>

**Try it offline** · Open [cafe.html](engineering/prototype-1/cafe.html) with [cafe.png](engineering/prototype-1/cafe.png) in the same folder. Select New message → Reply → Send in demo → Find café → I’m here. Try Captions, Large text and Escape. This scripted browser study uses generated scenes. It sends nothing and uses no microphone, location or camera. The wide field and dark backing are illustrative. The current small optical concept could test a single cue, with longer replies on a paired screen.

| Moment | Show first | Leave available on request |
|---|---|---|
| A friend writes | A discreet message indicator. Reveal the sender and message when opened. | Edit a reply before confirming. In the future, offer voice input or a reaction while stopped. |
| Exploring the neighbourhood | One recognisable detail such as the striped awning. Mark the entrance only when its position is reliable. | Ask Aris about the building, nearby food or the next turn. If unsure, say so and withdraw the marker. |
| Talking face to face | Leave faces clear. Pause Aris’s flight and queue routine alerts. | Keep requested captions or translation visible. Let the wearer control size and timing. |
| Asking about a dish | Identify the selected item beside the plate. | Offer a menu source or ask for clarification. A photo alone cannot verify ingredients. |

**How to evaluate comfort.** Compare this version with several simultaneous labels in a seated simulation. Alternate which version people see first. Invite people with different reading speeds, languages, hearing, vision and familiarity with AR. Ask them to find the entrance, defer a message and recall what a friend said. Record wrong choices, missed conversation details, how quickly they can clear the view and what felt distracting. Try larger text, captions and quiet mode separately. One cue is a starting hypothesis. Keep individual results visible before choosing defaults.

## One launcher for every app

**ARIS is the device. Aris is the fairy who travels with you.** In the earlier launcher study, summon the dock on demand. The everyday Glass preview above keeps it visible by default.

[![Aris hovering above an alpine lake with one translucent launcher below the sightline](engineering/prototype-1/aris-glass.png)](engineering/prototype-1/aris-glass.html)

**[Download the interactive preview](https://raw.githubusercontent.com/zentrdevelopers157/Aris_Protoype/main/engineering/prototype-1/aris-glass.html)** · Save the HTML file and open it locally. The bottom strip controls the simulation. Only the scene above it represents the wearer’s view. The preview opens with the widget visible for inspection.

| Goal | Proposed interaction |
|---|---|
| Reach a favourite | Summon **Apps**. Tap a shortcut once. Start with Maps, Notes and Camera. Let wearers pin their own three and keep those positions stable. |
| Find anything else | **All apps** searches every compatible installed app, including tools on a paired device. In the demo, type “cal” and press Enter for Calendar. A missing match leaves the search open. |
| Skip browsing | “Aris, open Notes” should go straight to Notes. Ask which one only if names collide. Opening Camera never implies permission to take a photo. |
| Return to the world | Launching replaces the widget. **Clear view** or Escape dismisses both the interface and Aris immediately. |

### Explore together

Choose **Explore** once and let Aris decide where to fly next. She might hover near the trees, pause above the lake and drift back without being asked. Give her quiet moments too. **Call Aris** brings her back for one answer and one optional action. She can choose her own movement. The wearer decides when to listen, start a route or share context.

For a future wearable, keep flight away from faces, the path ahead and active cues. Pause flight during crossings or uncertain tracking. If no clear spot remains, let her fade. With reduced motion, use a stationary companion. Exploring requires no background recording. Identifying a real landmark requires separate permission and reliable scene information.

**What works here** · The offline demo has eight sample app previews, typed search, four randomly selected perches, a scripted reply and dismissal. It requests no device access. Voice launch, installed app discovery, pin editing, live scene awareness and open-ended AI remain design goals. The wide scene illustrates the intended experience. In the [small optical window](#what-reaches-the-lower-window), test one app symbol at a time and a stationary wing when summoned.

## Aris in ARIS OS Glass

**“Aris, what am I looking at?”** A small winged guide floats in from the side. She points to the object, answers aloud if requested, and leaves one short explanation below it. The wearer decides whether to follow the suggestion or return to an unobstructed view.

[![First-person concept of Aris hovering beside a sundial with a glass answer card, waveform and an optional Show me how button](engineering/prototype-1/aris-guide.png)](engineering/prototype-1/aris-guide.png)

*AI-generated experience concept using the supplied fairy and glass references. The scene is illustrative. This wide, full-colour composite exceeds Prototype 1’s field. The shaded glass panel simulates contrast that an additive display cannot guarantee.*

### Reading the Augma references

| Supplied scene | What the interface does | ARIS design choice |
|---|---|---|
| [Café](references/augma/09-social-companion.jpeg) | Keeps the people visible between a curved status line and a small lower dock. | Reveal one launcher on request. Keep the centre available for the conversation. |
| [Dessert](references/augma/11-food-recognition-overlay.jpeg) and [warning](references/augma/05-contextual-food-overlay.jpeg) | A ring identifies the subject and a nearby card explains it. The warning covers the subject. | Show a ring only when registration is reliable. Place text below the subject. If two items overlap, ask which one. |
| [Messaging](references/augma/07-social-chat-overlay.jpeg) and [audio controls](references/augma/08-spatial-companion-audio.jpeg) | Separate controls from the main subject and allow a short interaction. | While stationary, offer one suggested action and a dismiss control. Keep long replies and editing on a companion screen. |
| [City](references/augma/10-city-navigation-overlays.jpeg) | Labels are tied to places. | Show one requested landmark. Switch to the [dot trail](#aris-os-glass-navigation) only after the wearer accepts navigation. |

### A conversation with Aris

| Moment | What appears | What the wearer hears if speech is enabled |
|---|---|---|
| Summon | Hold to talk. A wing emblem and capture indicator appear. In the wider concept Aris flies in once and settles beside the subject. | A brief acknowledgement or silence, by preference. |
| Answer | **SUNDIAL** in the small display. The wide preview adds “Its shadow tells local solar time.” | “That’s a sundial. Its shadow tells local solar time.” |
| Suggest | **Show me how** appears only after the answer. | “Would you like me to point out the scale?” |
| Follow up | After confirmation, highlight the scale if identified confidently. | “Look where the shadow meets the markings.” |
| Finish | Cancel, timeout or movement clears the panel. Reduced-motion mode uses a static wing. | Speech stops on cancellation. |

**Assistant architecture.** Route ordinary questions without opening the camera. For “this” or “here”, request only the relevant scene or location permission. Use a short-lived context for follow-ups. Distinguish observed information, retrieved facts and suggestions. Offer sources with detailed answers. Never start navigation, send messages, save a personal memory or share a frame on the strength of a suggestion alone.

Prototype 1 can test a small set of local commands and scripted answers on a monitor. Open-ended conversation needs a separately evaluated model on a companion device or an explicitly enabled network service. Default to local operation, explain when offline answers are limited, and keep speech optional through a paired device until private audio is validated. No always-on recording or background location history is required. This is a design specification, not a working conversational service.

## Choosing the lower display

**First experiment** · Borrow or request a monochrome MicroLED evaluation setup for a short cue. Use a colour Micro-OLED setup as the reference for Aris’s appearance. Keep both outside the wearable during comparison. None of the four complete engines has a verified home inside the unchanged ARIS enclosure.

[![Four image-generation methods, the proposed fibre relay and a single lower virtual cue with dimensions](engineering/prototype-1/display-paths.svg)](engineering/prototype-1/display-paths.svg)

### Four image sources

| Technology and evidence | What creates the image | Fit and decision |
|---|---|---|
| [JBD Hummingbird 0.13 inch MicroLED](https://www.jb-display.com/product_des/1.html) | Tiny inorganic emitters. 640 × 480, 4 µm pitch. JBD lists **2.64 × 2.02 mm active area**, 60 mW typical display power and a 0.15 cm³ projector example. | First monochrome test. The active area excludes packaging. Even 150 mm³ versus the 280 mm³ tip is insufficient evidence of fit with the gaze camera and relay. Get drawings, drive format, colour option and power at the required output. |
| [Kopin 0.26 inch VGA Micro-OLED](https://www.kopin.com/technologies-products/commercially-available-products/microdisplays/oled-vga-26/) | Self-emitting colour pixels on silicon. At 640 × 480 and 8.37 µm per RGB pixel, the calculated grid is **5.36 × 4.02 mm** excluding borders. | Colour reference for the answer card. The grid alone exceeds one dimension of a 5 × 4 mm end face in straight orientation. Test daylight contrast through the actual guide before considering a remote mount. |
| [OMNIVISION OP03050 LCoS](https://www.ovt.com/products/op03050/) | Liquid crystal on silicon modulates reflected illumination. 1560 × 1200, 3 µm pitch, roughly 4.68 × 3.60 mm pixel grid. Listed panel dimensions **35.62 × 8.30 × 1.99 mm**. | Request the rigid versus flexible outline. The listed assembly cannot lie straight in the tip. A rear mount competes with compute and also needs illumination, polarization optics and a return path. |
| [ams OSRAM / ST / Dispelix laser scanning](https://ams-osram.com/news/press-releases/ams-osram-vegalas%E2%84%A2-rgb-laser-module-prototype-demonstrates-a-0.7cm%C2%B3-light-engine-for-smart-glasses-that-fits-in-standard-consumer-fashion-frames) | A MEMS mirror sweeps modulated light. Published reference engine **10 × 11 × 6 mm**, 660 mm³. | About 2.36 times the tip volume. The 6 mm minimum side exceeds the 5 mm junction depth. Maintain as a separate research branch with scan-fault protection and independent safety review. |

### What reaches the lower window?

1. **Create the pattern.** Render one monochrome word, a wing or an arrow. A bare display at the temple would not establish virtual focus. Use a bench image source and reduction optics to form a real image at the bundle input. Keep the source and the [camera clearance](#dimensioned-tip-layout) separate.
2. **Match the image to the fibre.** A 2.6° square at 4.65 mm focal length needs a side of 2 × 4.65 × tan(1.3°) ≈ **0.211 mm**, diagonal 0.298 mm. A 480-pixel MicroLED square spans 1.92 mm at 4 µm pitch, requiring about **9.1× linear reduction**. The OLED square spans 4.02 mm, requiring about **19×**. Check numerical aperture, focus, field corners and throughput. These ratios are not lens prescriptions.
3. **Account for lost detail.** With [10,000 nominal picture elements](#shaft-and-bend-budget) uniformly distributed across a 0.325 mm circle, that square samples roughly 5,360 cores by area, equivalent by count to **73 × 73**. This is not measured resolving power. A seven-letter label gets roughly ten samples per letter before spacing and optical losses. Test the word and wing separately before showing both. A higher-resolution panel cannot recover detail lost in the bundle.
4. **Form the virtual image.** The distal lens converts position to angle, a fold feeds the guide and the output HOE redirects the field toward the eye. The [lower display study](#a-virtual-screen-below-the-sightline) targets a **2.91 × 2.94 mm** output footprint on the **4 × 12 × 0.5 mm** tab, centred about 10° down at 20 mm relief. A microdisplay creates a virtual image through optics. This does not establish direct retinal scanning. A scanned engine would require separate coupling analysis.
5. **Check the complete branch.** At an illustrative 85% conversion efficiency, a 60 mW display alone draws about 71 mW at the battery. That leaves only 29 mW within a 100 mW battery-side source allocation for anything charged to that branch. Rebuild the [power ledger](#intelligent-power-management) with the measured driver and relay losses, avoiding double counting. Panel brightness is not eye brightness.

### What would change our decision?

Use a camera fixture to compare the same wing, arrow and word at the same apparent size and contrast. Measure first without the bundle, then through it, then through the guide. Record readable characters, colour fringing, edge clipping, daylight washout, energy per correct cue and temperature. If detail collapses at the bundle, compare direct relay on the bench before buying a higher-resolution panel. If daylight performance fails, keep the rich interface on the companion screen. Reject a wearable layout that displaces the gaze camera, enters a flex zone or exceeds the mass and thermal budget.

**Status** · No engine has been purchased, integrated or approved for wearer exposure. Use an enclosed bench and artificial eye pending independent assessment. The earlier OS artwork remains unchanged.

[↑ Contents](#contents)

## A virtual screen below the sightline

**Yes, we can design the image like a screen.** Draw the whole route as a small map with a turn ring. Form a virtual image centred 10° below the device’s forward axis. The wearer sees the bend even when the actual street turns outside the display. The symbol moves with the head. Reserve ground dots for positions that can be registered to real surfaces.

[![Lower virtual route, scaled output footprint and differences between pupil replication and angular channels](engineering/prototype-1/lower-view.svg)](engineering/prototype-1/lower-view.svg)

### How a screen can appear below forward

1. Render a simple monochrome route in a framebuffer. Use the same six-dot pattern on a monitor first. A miniature emissive display could provide the image at the bench input instead of scanning it point by point.
2. Relay the pattern to the fibre face or directly to a collimator in the external fixture. The optics map each image point to an angle. The eye sees a virtual image at the optical focus distance. Merely placing a screen 20 mm from the eye would not provide this focus.
3. Design the guide output for a lower angular centre. **Screen position and focus are separate.** Moving the drawing down in software cannot shift a forward-only 4° optical window to 10° down. A fixed lower window also gives up the original straight-ahead view unless another output channel is provided.
4. Show the symbol briefly on request and clear it after the turn. Keep it visually distinct from a world anchor. This experiment does not require direct retinal scanning. See [TI’s near-eye optics explanation](https://www.ti.com/lit/an/dlpa051a/dlpa051a.pdf).

**Dimensions for the screen trial.** Test a 2.6° × 2.6° square covering 8.7°–11.3° downward. Its approximate 3.68° diagonal leaves space inside a nominal 4° circular field **if the optical axis is redirected**. At 20 mm relief, with a 1 mm sample and ±0.5 mm fit allowance, the ideal separable angular model needs 2.91 × 2.94 mm of output, spanning 2.06–5.00 mm below the forward axis. The existing tab spans −2 to +10 mm. Keep its 4 × 12 × 0.5 mm exterior. The active pattern moves lower and must be redesigned.

At 4.65 mm focal length the square needs about 0.298 mm diagonal at the fibre. This just fits the earlier 0.305 mm minimum nominal image circle. Lens distortion, tilt, border losses, core sampling and usable contrast still need measurement. At an illustrative 2 m viewing distance the square subtends about 91 mm per side. This is apparent size, not a claim of 2 m optical focus.

### What each optical technique changes

| Approach | What it does | What it means for ARIS |
|---|---|---|
| Exit pupil replication | Sends copies of the same angular image to displaced viewing positions. | Can reduce dropout as the pupil moves. Copy spacing and overlap affect uniformity and ghosting. It does not turn a 4° image into a 17° scene. |
| Two-dimensional pupil expansion | Extends the viewing region horizontally and vertically, often by replication in two directions. | Useful for fit and downward glances. The 4 mm tab width limits lateral coverage. Check energy distribution across every position. |
| Angular multiplexing | Different channels carry different angular sectors. They can be superimposed in a grating or split between optical paths. | A possible route to a wider simultaneous image if input data, usable exit aperture and guide bandwidth all support it. Check seams, unintended orders, colour, polarization and crosstalk. |
| Time steering | Moves a narrow field or viewing pupil between positions. | Compare as a fallback. A single static position cannot show all sectors simultaneously. Verify flicker, timing, power and tracking loss. |

**Scale check.** If each independent sector carried at most 4° per axis, a rectangular 16.76° × 5.60° envelope would require at least five vertical by two horizontal tiles before overlap. This ideal grid is an illustration, not a requirement for ten physical gratings. A sparse trail need not fill that rectangle. Replicating the same sector ten times supplies no missing directions.

References include a [near-eye display review](https://www.nature.com/articles/s41377-021-00658-8), a [dual-channel field-splitting study](https://www.sciencedirect.com/science/article/pii/S0141938221000135) and [angular multiplexing for grating uniformity](https://pubmed.ncbi.nlm.nih.gov/40515221/). They demonstrate different mechanisms and objectives. None validates this tab.

### Can the physical dots follow a bend?

[![Four pupil and eye relief cases for the same six ground points](engineering/prototype-1/curve-result.svg)](engineering/prototype-1/curve-result.svg)

The [earlier trail check](#can-the-whole-trail-fit) keeps the sampled ray bundle centred across fit shifts. A second, less restrictive question is whether different directions could enter **different parts of the same pupil**. This changes the clearance test. It does not create those directions.

Use a 1.6 m eye height, 9.69° downward head pitch, zero yaw and points 3–8 m forward in 1 m increments. Right offsets are 0, 0, 0.08, 0.25, 0.55 and 0.80 m. The final point requires about 5.60° right in this pose, outside the old ±1.75° window. The offset tests assume a hypothetical guide already capable of every required angle.

| Projection test | Result | Reading |
|---|---:|---|
| Original centred footprint, 20 mm relief | 3 / 6 | Last three directions need more lateral reach. |
| Offset entry, 4 mm pupil, 20 mm relief | 6 / 6 | Ideal aperture only. Worst required pupil diameter is 3.715 mm. |
| Offset entry, 3 mm pupil, 20 mm relief | 5 / 6 | The last dot clips. |
| Offset entry, 4 mm pupil, 22 mm relief | 5 / 6 | The worst requirement rises to 4.083 mm. |

**Reproduce the test.** Run [curve-test.cjs](engineering/prototype-1/curve-test.cjs) with Node. Project each target onto the tab. Allow a 0.30 mm edge and 0.50 mm ray-bundle radius. Clamp the exit centre to the remaining aperture. The residual displacement must fit inside a circular pupil after ±0.50 mm independent shifts on both axes. At the last point the centred exit would lie 1.962 mm right, but the usable exit centre stops at 1.20 mm. Off-centre entry must absorb the difference. This parallel-ray screen ignores pupil tilt, eye rotation, diffraction, power and actual HOE efficiency. The pupil sizes are test inputs.

**Decision.** Start with the lower virtual map on a fixed camera fixture. Compare it with the ground trail using a known calibration grid, a pupil mask, 20 and 22 mm relief and both C1 and C2. Require all six dots to be distinguishable in one frame. Measure full-field contrast, zone seams, duplicate dots, brightness variation and current. Preserve the earlier input-aperture failure as an open issue for wide ground anchors. If any anchor is unreliable, remove it. Never silently present a compressed map as a walkable route. Keep the OS renders unchanged and all powered optics off the wearer pending independent assessment.

[↑ Contents](#contents)

## Intelligent power management

**Decision** · Test a 480 mW active average at unchanged task quality. The candidate below totals **441 mW** with 39 mW spare. No hardware result establishes those savings. The [918 mW reference](#can-the-main-loads-run-together) is a three-branch stress estimate. A measured reference running the same task is still needed.

[![Power budget comparison showing a proposed 441 mW average and two scenarios exceeding the 480 mW target](engineering/prototype-1/power-scenarios.svg)](engineering/prototype-1/power-scenarios.svg)

### Where the savings must come from

| Battery-side branch | Earlier estimate | Proposed active average | How to test |
|---|---:|---:|---|
| Processor, memory and conversion | 400 mW | 125 mW | Target 25 ms at 170 mW for detection and 75 ms at 110 mW for tracking in each 100 ms interval. Measure both phases. |
| Scene camera | 141.2 mW | 141.2 mW | Keep the [OVM7692 example](https://www.ovt.com/products/ovm7692/) at 120 mW / 0.85 for comparison. Measure the actual primary camera separately. |
| Light source alone | 376.5 mW | 100 mW | Replace the [320 mW catalogue ceiling](#03--inside-the-rgb-light-source) with an **85 mW rail target** at 85% conversion. Verify contrast and source current together. No assumption that fewer pixels save power linearly. |
| Other loads | Omitted | 65 mW | Provisional combined allowance for scanner, display driver, eye camera and bridge, sensors, safety logic, radio standby and other losses. Measure these first. |
| Transitions | Omitted | 10 mW | Allow 1 mJ of extra energy per 100 ms cycle. Integrate the waveform above the settled phases to avoid double counting. |

Dropping from 918 to 480 requires roughly 48% on paper. Scheduling alone cannot do it. The proposed budget requires both efficient inference and a readable cue at a substantially lower source draw. Each extra 10 mW of battery-side overhead removes 8.5 mW from the permitted source rail at the assumed efficiency.

### A 100 ms control cycle

1. **Capture and classify.** Maintain 10 scene updates/s, 30 gaze samples/s and 100 motion samples/s in both trials. Timestamp them independently. Start from the same detector and input resolution. Reuse preallocated buffers and avoid copying full frames between the ISP and accelerator.
2. **Track and verify.** While waiting for the next scene frame, update pose and confidence from fresh inputs. Cache the arrow geometry and redraw only changed content. Keep required scan refresh, tracking and independent safety functions running. A cached arrow cannot authorize continued projection after tracking loss.
3. **Reduce unused work.** Test supported clock scaling, accelerator idle states and RAM retention following [ST power-management guidance](https://www.st.com/content/st_com/en/technical-documents/an6000-how-to-build-the-discrete-power-supply-for-stm32n6-mcus-stmicroelectronics_asset/chunk-002-topic-an6000-powermanagement.html). Reject any state whose wake latency misses a deadline or whose transition energy exceeds its saving. A shorter busy interval alone cannot guarantee 125 mW.
4. **Return to standby.** Clear the cue after task completion and power down unrequested sensors. Keep physical privacy control independent. Test voice, hand recognition and ToF separately when requested. They cannot be counted as free.

**First measurement that could rule this out.** With 125 mW compute, 141.2 mW camera, 65 mW other loads and 10 mW transitions, the source can take at most **118 mW at its rail**. If the minimum readable daylight cue requires 160 mW, the system reaches 529 mW. If other loads alone reach 110 mW with the 85 mW source, the total reaches 486 mW. Either case misses the target. Change the optics or hardware if needed. Do not count missed or dimmed cues as efficiency gains.

[Open the reproducible calculation](engineering/prototype-1/power-check.cjs) · Run `node engineering/prototype-1/power-check.cjs` from the repository root. Change the assumptions to measured values. The proposed highest settled phase is 476 mW before switching spikes. Average power does not qualify a pack for peak current. At 25 active minutes and 10 mW standby, the model uses about 340 mWh over 16 hours before extra session-start costs.

## ARIS OS glass and daylight

[![ARIS OS settings in warm glass, mint and violet with a simplified daylight navigation cue](engineering/prototype-1/glass-os.svg)](engineering/prototype-1/glass-os.svg)

**Design direction.** The three supplied references suggest warm apricot highlights, mint segmented controls, violet actions and translucent layers with thin light-catching edges. Use that fuller visual language for an opaque settings preview. In the proposed 4° monocular view, keep one meaningful shape and an open centre. No persistent menu, scrolling feed or decorative animation.

| Scene | Cue behaviour | Failure to test |
|---|---|---|
| Indoors | A simple outline with a short confirmation mark. Preserve meaning in monochrome. | Distracting glow, reflections and unnecessary redraws |
| Daylight | Use a thicker arrow or bracket and choose a darker nearby region if the cue still points unambiguously to its target. | Bright sky, white paint, glass and patterned backgrounds |
| Rapid change | Smooth ambient readings and require sustained change before switching styles. Check local scene brightness separately. | Flicker between shade and sun, delayed adaptation |
| Poor contrast or lost tracking | Clear the visual and offer a deliberate retry or companion preview. Count this as a missed visual task. | A misleading arrow or an unexplained silent failure |

**Colour is not opacity.** An additive guide leaves real background light visible. It cannot draw opaque black or blur the real scene without additional optics. If transmitted background luminance is B and added cue luminance is S, an ideal bright cue has ratio (B + S) / B. With the same S = 30 arbitrary luminance units, B = 10 gives 4:1 while B = 300 gives only 1.1:1. This illustrates washout, not a measured threshold. Ambient lux alone cannot determine local contrast. See the [optical see-through lighting study](https://sreal.ucf.edu/wp-content/uploads/2020/09/sui20a-sub1047-cam-i26-1.pdf). The first single-colour optical experiment cannot reproduce the full palette.

### Performance acceptance test

Use the [paired test sheet](engineering/prototype-1/power-glass-trials.csv) with recorded inputs, a monitor preview and an enclosed optical bench with an artificial eye. Keep all powered optics off the wearer. Start with a metered supply and simulated display load. Repeat the same scene and commands with the reference and candidate. Count wake-ups, retries and abstentions. Measure branch power and whole-device power separately.

- **Power** · Require ≤480 mW active average and a compatible peak-current waveform. Compare energy per correct cue. Measure idle separately and check temperatures on both fixtures.
- **Performance** · Require no deterioration in correct selections, false cues, missed cues, p95 event-to-cue delay, registration drift, frame drops or recognition of the smallest symbol. Hold scene, exposure, cue duration and viewing position constant. Repeat trials and report variability. An inconclusive difference is not a pass.
- **Daylight** · Record local background and cue luminance through the guide. Compare arrow direction recognition in matched monitor previews. If daylight fails, report it separately instead of averaging it away with indoor results. Independent optical safety validation is still required.

[↑ Contents](#contents)

## Flowchart library

Read the arrows from top to bottom. Teal nodes indicate decisions. The numbered sources are available in the [editable chart library](engineering/prototype-1/charts/README.md).

How a request becomes a brief response, and when to stay quiet.

| 04 · Object recognition | 10 · Selective AI cues |
|---|---|
| [![04 · Object recognition](engineering/prototype-1/charts/04-object-recognition.png)](engineering/prototype-1/charts/04-object-recognition.png) | [![10 · Selective AI cues](engineering/prototype-1/charts/10-selective-ai-cues.png)](engineering/prototype-1/charts/10-selective-ai-cues.png) |

How to remove stale labels and separate app requests from hardware control.

| 11 · Tracking an object | 02 · ARIS OS concept |
|---|---|
| [![11 · Tracking an object](engineering/prototype-1/charts/11-object-tracking.png)](engineering/prototype-1/charts/11-object-tracking.png) | [![02 · ARIS OS concept](engineering/prototype-1/charts/02-aris-os-concept.png)](engineering/prototype-1/charts/02-aris-os-concept.png) |

How the modules connect and which decisions depend on optical measurements.

| 01 · Electronics and power | 05 · Prototype build sequence |
|---|---|
| [![01 · Electronics and power](engineering/prototype-1/charts/01-electronics-and-power.png)](engineering/prototype-1/charts/01-electronics-and-power.png) | [![05 · Prototype build sequence](engineering/prototype-1/charts/05-prototype-build-sequence.png)](engineering/prototype-1/charts/05-prototype-build-sequence.png) |

How light reaches the eye and where independent shutdown acts.

| 08 · Retinal display and interlock | 09 · Holographic optical path |
|---|---|
| [![08 · Retinal display and interlock](engineering/prototype-1/charts/08-retinal-display-and-interlock.png)](engineering/prototype-1/charts/08-retinal-display-and-interlock.png) | [![09 · Holographic optical path](engineering/prototype-1/charts/09-holographic-optical-path.png)](engineering/prototype-1/charts/09-holographic-optical-path.png) |

Where the heat travels and how control software responds.

| 06 · Passive cooling | 07 · Temperature control |
|---|---|
| [![06 · Passive cooling](engineering/prototype-1/charts/06-passive-cooling.png)](engineering/prototype-1/charts/06-passive-cooling.png) | [![07 · Temperature control](engineering/prototype-1/charts/07-temperature-control.png)](engineering/prototype-1/charts/07-temperature-control.png) |

How future sensing stays separate from the core prototype.

| 03 · Development roadmap | 12 · Ear EEG research |
|---|---|
| [![03 · Development roadmap](engineering/prototype-1/charts/03-development-roadmap.png)](engineering/prototype-1/charts/03-development-roadmap.png) | [![12 · Ear EEG research](engineering/prototype-1/charts/12-ear-eeg-research.png)](engineering/prototype-1/charts/12-ear-eeg-research.png) |

[↑ Contents](#contents)

## Roadmap

| Stage | Evidence needed to advance |
|---|---|
| P1 · Feasibility | One local task, measured fit, eye-box feasibility and an optical safety review |
| P2 · Integrated wearable | Repeatable alignment, reliable privacy controls, measured battery life and temperatures |
| P3 · Software platform | Drivers, permissions, accessible input and secure updates before choosing a custom OS |
| Generation 1 | Reliability, manufacturing, compliance and rights review |
| Generation 2 | Smaller packaging and better assistance without increased distraction |

### Research X · Optional ear sensing

[![Candidate removable sensing liner around the ear](research/ear-loop.svg)](research/ear-loop.svg)

Ear EEG measures small voltage differences. A future study could ask whether a response to a known sound repeats after refitting. Jaw motion and blinking can overwhelm the signal. Keep sensing opt-in, protect neural data, and retain physical controls. The diagram identifies research regions only.

[↑ Contents](#contents)

## Manufacturer diagrams

QD Laser and TDK provide the following examples. Compare their complete optical paths with the ARIS proposal. Select a source for the original PDF.

### 01 · How projection and the real scene meet

[![How projection and the real scene meet](references/optics/figures/01-scene.png)](references/optics/figures/01-scene.png)

Follow the beam from the scanning mirror to the reflecting mirror and through the pupil. The two scenes illustrate the intended overlay at different viewing distances. The reflector is a separate part that ARIS still needs to account for.  [Source · QD-VISIRIUM, page 1](references/optics/QD-VISIRIUM.pdf#page=1)

### 02 · Two ways to form an image

[![Two ways to form an image](references/optics/figures/02-paths.png)](references/optics/figures/02-paths.png)

Compare the optical paths. Look for where each design creates an image and what sits in front of the eye.  [Source · QD-VISIRIUM, page 1](references/optics/QD-VISIRIUM.pdf#page=1)

### 03 · Inside the RGB light source

[![Inside the RGB light source](references/optics/figures/03-source.png)](references/optics/figures/03-source.png)

**フルカラーレーザーモジュール** means “full-colour laser module.” **試作品仕様** means “prototype specifications.” The rainbow arrow represents one combined output. The table lists red (638 nm), green (520 nm) and blue (455 nm), a module weight of 0.38 g and power consumption up to 320 mW.

**Packaging note.** The photo marks 10.5 mm, while the table and feature list give 10.8 × 5.5 × 2.7 mm. Use the longer figure for preliminary layout and confirm the drawing before fixing the enclosure. Allow separate space for the scanner and relay optics.  [Source · TDK-2025-CEATEC, page 2](references/optics/TDK-2025-CEATEC.pdf#page=2)

### 04 · How TDK shrinks the module

[![How TDK shrinks the module](references/optics/figures/04-combining.png)](references/optics/figures/04-combining.png)

**小型化の手法** means “how the module is made smaller.” On the left, **空間光学方式** (free-space optics) uses separate lenses and mirrors to combine three beams. Several parts need individual alignment. On the right, **平面光波回路方式** (planar lightwave circuit) routes the colours through tiny guides on a chip. Fewer parts need alignment. The 6.7 × 5.5 mm drawing illustrates this combining stage. Use the packaged dimensions in figure 03 for fit estimates.  [Source · TDK-2025-CEATEC, page 3](references/optics/TDK-2025-CEATEC.pdf#page=3)

### 05 · From source to scanned image

[![From source to scanned image](references/optics/figures/05-scanner.png)](references/optics/figures/05-scanner.png)

**視野角の拡大** means “widening the field of view.” Follow the light from the lower right to the MEMS scanning mirror, then across the adjustable mirror and optical unit to the curved reflector above the eye. The blue arc marks the angular span of the image.

**解像度** means resolution (1280 × 720). **視野角（対角 約70°）** means approximately 70° diagonally. **アイボックス7mm以上** describes a viewing region at least 7 mm across where the eye can receive the image. These figures describe the complete demonstration glasses. ARIS still needs to measure how far the ear loop can shift before the cue disappears.  [Source · TDK-2025-CEATEC, page 4](references/optics/TDK-2025-CEATEC.pdf#page=4)

### 06 · What field of view changes

[![What field of view changes](references/optics/figures/06-field.png)](references/optics/figures/06-field.png)

**ディスプレイサイズ換算** means “equivalent screen size.” **約** means “approximately.” Imagine standing 2 m from a wall. The left image spans 70° diagonally, like a 110-inch screen. The right spans 45°, like a 65-inch screen. For ARIS, the useful question is how much of that view a single readable label needs.  [Source · TDK-2025-CEATEC, page 5](references/optics/TDK-2025-CEATEC.pdf#page=5)

### 07 · Where the electronics go

[![Where the electronics go](references/optics/figures/07-packaging.png)](references/optics/figures/07-packaging.png)

Look for the separate box alongside the eyewear. The ARIS weight budget must include onboard electronics as well as the frame.  [Source · QD-VISIRIUM, page 2](references/optics/QD-VISIRIUM.pdf#page=2)

### 08 · The eye and reflecting mirror

[![The eye and reflecting mirror](references/optics/figures/08-eye.png)](references/optics/figures/08-eye.png)

The enlarged side diagram distinguishes the scanner from the final reflector. Compare this with the proposed clear tab.  [Source · QD-RETISSA, page 2](references/optics/QD-RETISSA.pdf#page=2)

### 09 · Other ways to package retinal projection

[![Other ways to package retinal projection](references/optics/figures/09-handheld.png)](references/optics/figures/09-handheld.png)

These handheld examples illustrate different mounting arrangements. A wearable must maintain alignment as the head moves.  [Source · QD-2019-Handy, page 1](references/optics/QD-2019-Handy.pdf#page=1)

### 10 · Earlier source dimensions

[![Earlier source dimensions](references/optics/figures/10-2022.png)](references/optics/figures/10-2022.png)

Compare this 2022 specification table with the later module slide above. Keep the two revisions separate when estimating fit.  [Source · TDK-2022-FCLM, page 2](references/optics/TDK-2022-FCLM.pdf#page=2)

**What the supplier data means for ARIS.** The 2022 TDK source is listed at 10.8 × 5.5 × 2.6 mm. The 2025 table gives 2.7 mm thickness and 0.38 g. Both exceed the proposed 5 mm width in straight mounting. Their complete glasses demonstration also includes scanning and relay hardware. No complete engine has been selected.

[↑ Contents](#contents)

## Visual inspiration

[Hardware labels](#augma-hardware-labels) · [Interface translations](#reading-the-interface)

The English notes below cover the readable Japanese callouts. Small or blurred print is left untranslated. The ARIS suggestions are our own design ideas.

The original Augma references from *Sword Art Online: Ordinal Scale* helped define the early brief. These third-party images document inspiration. Dimensions, commercial rights and technical performance cannot be inferred from them.

| First arm profile | Rear sweep |
|---|---|
| [![First arm profile](references/aris/ref-1.png)](references/aris/ref-1.png) | [![Rear sweep](references/aris/ref-2.png)](references/aris/ref-2.png) |

| Inner padding | Prop sheet |
|---|---|
| [![Inner padding](references/aris/ref-3.png)](references/aris/ref-3.png) | [![Prop sheet](references/aris/ref-4.png)](references/aris/ref-4.png) |

### Augma hardware labels

**プロップデザイン** means “prop design.” **オーグマー** is the device name, Augma. Read the upper drawing from the rear band toward the tip, then use the lower drawing to see what faces the wearer.

| Where to look | Japanese label | English meaning |
|---|---|---|
| Padded rear band | バイタルシェイプドモールドボディ | “Vital-shaped moulded body,” a stylised name for the contoured shell. The label gives no material specification. |
| Front tip | 視線検出カメラ搭載ダイレクトプロジェクトシステム | Direct projection system with a gaze-detection camera. The drawing groups sensing and projection at the tip but leaves the optical path unspecified. |
| Lower loop | ここの○部分光ります | The circled area here lights up. The note does not specify what the light signals. |
| Upper inner loop | 脳内スキャンセンサー | Brain-scanning sensor. This is a fictional feature. Ear EEG is a separate research question. |
| Ear opening | サウンドインジェクションスピーカー | “Sound injection” speaker. The arrow points toward the ear. The audio technology is unspecified. |
| Bottom contact | 発汗・脈センサー | Sweat and pulse sensor. The arrow marks a possible skin-contact point. |

**ARIS design idea.** Use the sketch to plan three separate fit checks. Does the tip stay aligned during head movement? Is the ear opening clear? Does the lower pad maintain gentle contact when the wearer speaks?

| Under-eye position | Loop proportions | Rear support |
|---|---|---|
| [![Under-eye position](references/aris/c-1.png)](references/aris/c-1.png) | [![Loop proportions](references/aris/c-2.png)](references/aris/c-2.png) | [![Rear support](references/aris/c-3.png)](references/aris/c-3.png) |

| Temple detail | Red rim study | Blue rim study |
|---|---|---|
| [![Temple detail](references/augma/01-temple-detail.jpeg)](references/augma/01-temple-detail.jpeg) | [![Red rim study](references/augma/02-product-render-red-rim.jpeg)](references/augma/02-product-render-red-rim.jpeg) | [![Blue rim study](references/augma/03-product-render-blue-rim.jpeg)](references/augma/03-product-render-blue-rim.jpeg) |

| Handling and fit | Side profile |
|---|---|
| [![Handling and fit](references/augma/04-fit-and-wear.jpeg)](references/augma/04-fit-and-wear.jpeg) | [![Side profile](references/augma/06-device-in-use.jpeg)](references/augma/06-device-in-use.jpeg) |

### Reading the interface

Across the scenes, **西東京市** means “Nishitokyo City.” The weather tile shows 23°C. The clock stays at the top while the information tied to the current task changes.

| Food warning | Object information |
|---|---|
| [![Food warning](references/augma/05-contextual-food-overlay.jpeg)](references/augma/05-contextual-food-overlay.jpeg) | [![Object information](references/augma/11-food-recognition-overlay.jpeg)](references/augma/11-food-recognition-overlay.jpeg) |

**Read right to left for this pair.** On the right, レアチーズケーキ means “no-bake cheesecake.” The card shows カロリー (calories), 321 kcal, and 価格 (price), ¥298. On the left, あなたの一日のカロリーの目安 means “your estimated daily calorie target.” The large warning shows a change from identification to a personal alert. The exact trigger is unclear.

**ARIS idea.** Show the item name first. Reveal nutrition or price on request and identify the source, such as a menu. A photo alone cannot establish those exact values.

| Messaging | Spatial audio |
|---|---|
| [![Messaging](references/augma/07-social-chat-overlay.jpeg)](references/augma/07-social-chat-overlay.jpeg) | [![Spatial audio](references/augma/08-spatial-companion-audio.jpeg)](references/augma/08-spatial-companion-audio.jpeg) |

**Left · Messaging.** キリトへのプレゼント楽しみね！ roughly means “Looking forward to the present for Kirito!” うん、がんばるね！ means “Yeah, I’ll do my best!” The keys あ・か・さ represent groups of Japanese syllables. The split keyboard keeps the middle open.

**Right · Audio.** SonarAudioを設定中です means “Setting up SonarAudio.” The hand is beside a floating device list. For ARIS, a short pairing confirmation could replace the list once the wearer chooses a device.

| Social companion | Navigation |
|---|---|
| [![Social companion](references/augma/09-social-companion.jpeg)](references/augma/09-social-companion.jpeg) | [![Navigation](references/augma/10-city-navigation-overlays.jpeg)](references/augma/10-city-navigation-overlays.jpeg) |

**Left · Café.** The upper-right notice includes ダウンロード中, “downloading.” The name and number above the seated person are separate from that status message. The image does not explain the number. ARIS could reserve personal labels for people who choose to share them.

**Right · City.** The blue signs include 地下鉄 (subway), 出口 (exit) and 入口 (entrance). A10 出口 means “Exit A10.” The labels connect to specific places. For a wearer trying to leave the station, ARIS could show just the chosen exit and hide unrelated shop labels.

The interface references explore many simultaneous overlays. The first ARIS task instead keeps one useful cue visible only as long as the wearer needs it. The hardware studies guide independent work on the loop contour, arm and band.

[↑ Contents](#contents)

## Research desk

**What changed.** We separated the one-ear mounting requirement from the one-eye display requirement. The early short arm led to a longer suspended tip. Measuring the direction of the last light path exposed the limits of that tip. The clear tab and two band heights remain competing research options.

**Next decision.** Measure actual pupil-relative positions on inert fixtures, compare them with an optical supplier’s field plot and check the full assembly against the mass and power budgets. Record failures as well as successful trials.

[Vision and roadmap](research/vision-roadmap.md) · [Journal](research/journal.md) · [Requirements](engineering/prototype-1/requirements-and-decisions.md) · [Work breakdown](engineering/prototype-1/work-breakdown.md) · [Fit worksheet](engineering/prototype-1/fit-trials.csv) · [Parts list](engineering/prototype-1/bom-template.csv)

[Original video](https://youtu.be/cxQgLIhVy2c) · [3D study A](https://skfb.ly/6Y8xT) · [3D study B](https://skfb.ly/orvxz) · [Design history](references/aris/README.md) · [Design rights review](research/design-review.md) · [EEG sources](research/ear-eeg.md)

[Six manufacturer PDFs](references/optics/README.md) · [Optical evidence](engineering/prototype-1/open-view.md) · [Display candidates](engineering/prototype-1/retinal.md) · [Battery calculations](engineering/prototype-1/battery-scenarios.csv) · [Geometry](engineering/prototype-1/geometry.md) · [HOE calculations](engineering/prototype-1/hoe.md) · [Thermal and fit](engineering/prototype-1/comfort.md)

### Detailed records
- [Single-ear industrial design](research/single-ear-design.md) — attachment geometry, finish options and a balance comparison for the first mockup.

- [Product thesis](research/product-thesis.md) — the product idea and experience principles.
- [Augma visual references](research/augma-visual-analysis.md) — form-factor and interface observations from the provided images.
- [AI and interaction model](research/ai-and-interaction.md) — how spatial context, AI, and input could work together.
- [Reality check](research/reality-check.md) — what is demonstrated today versus fictional or still speculative.
- [Sketchfab model register](research/sketchfab-models.md) — resolved model links, metadata, and download/license status.
- [Sources](research/sources.md) — links and provenance.
- [Prototype 1 engineering plan](engineering/prototype-1/README.md) — proposed scope, decisions, work breakdown, and BOM template.
- [Current technology landscape](research/current-technology.md) — direct retinal display, compute, privacy, and safety references.
- [P1 system architecture](engineering/prototype-1/system-architecture.md) — proposed modular internal layout under the confirmed constraints.
- [P1 electronics map](engineering/prototype-1/electronics-map.md) — functions, interfaces, data flow and order for the electronics groups.
- [P1 thermal management](engineering/prototype-1/thermal-management.md) — material options and the heat-spreading principles for a wearable.
- [Privacy model](engineering/prototype-1/privacy-model.md) — P1 data flow and privacy requirements.
- [Reference images](references/augma/) — the 11 images supplied for this research, kept as visual references.
- [ARIS visual board and source links](references/ARIS-visual-board.md) — an inline image gallery and one-page map to the supplied concept, model and engineering references.

[↑ Contents](#contents)
