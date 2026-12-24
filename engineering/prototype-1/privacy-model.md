# Prototype 1 privacy model

Privacy is an ARIS system requirement. P1 should make the wearer’s sensing and data path understandable and controllable.

## P1 defaults

- The core demo runs locally on ARIS; no phone or cloud is required.
- Camera frames and audio are processed in volatile memory for the active task, then discarded.
- No background recording, bystander identification, gaze history, or cloud upload by default.
- Store only settings and user-approved task state; do not retain raw camera or microphone streams by default.
- Network radios stay off for the core demo unless a specific, user-visible feature is being tested.

## Controls and indications

- Provide a physical, easy-to-find sensor/compute disable control.
- Use a visible external indicator whenever a camera or microphone is actively capturing data; software must not be able to falsely show inactive while a sensor is active.
- Provide a clear on-screen state for local AI processing, sensor availability, and any network transfer.
- Make voice activation explicit and provide a non-voice fallback.
- Show the wearer a way to review and delete locally retained data.

## Data-path rules

| Data | P1 handling |
|---|---|
| World-facing camera frames | Process locally for the active scenario; do not persist by default |
| IMU/head pose | Use transiently for stabilization/anchoring; do not keep a movement history by default |
| Gaze/pupil information | Collect only if the retinal engine requires it; keep local and transient unless separately justified |
| Microphone/audio | Activate only for explicit voice action; do not keep raw audio by default |
| AI prompt/context | Local model/inference for the core scenario; network transmission off by default |
| Diagnostics | Store numeric timing/error data; exclude imagery, speech, and stable identifiers by default |

## Security and verification gates

- Document all sensors, processors, radios, and data flows before integration.
- Require secure boot and signed firmware for the integrated prototype where supported by the selected platform.
- Use encrypted storage for any user-approved retained data and provide a wipe path.
- Test that the physical disable control cuts the intended sensor paths.
- Test that the indicator follows hardware capture state, not just app state.
- Record what data is collected, why, where it is processed, and when it is deleted.

These are P1 design requirements, not a claim that the prototype already meets a regulatory or certification standard.
