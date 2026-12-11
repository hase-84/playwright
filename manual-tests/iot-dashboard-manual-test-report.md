# IoT Dashboard Manual Test Report

- **Scenario:** Broad smoke test of the dashboard and its visible controls.
- **URL:** https://playground.bondaracademy.com/pages/iot-dashboard
- **Date:** 2026-12-11
- **Browser:** Chromium, desktop viewport

## Steps and outcomes

1. Loaded the page and inspected its accessibility snapshot and full-page layout. The dashboard rendered with device cards, temperature/humidity chart, energy and traffic charts, room map, Contacts/Recent widget, and Security Cameras widget.
2. Toggled Light, Roller Shades, Wireless Audio, and Coffee Maker off and back on. Each card updated its displayed state; all four were restored to **ON**.
3. Switched between Temperature and Humidity. The displayed metric changed (24 Celsius to 87) and switching back restored Temperature.
4. Changed the energy chart period from week to month and year, then restored week. Changed Traffic Consumption from month to week, then restored month. Both selectors exposed week/month/year choices.
5. Selected Kitchen, Bedroom, Hallway, and Living Room on the room map. The selected room was highlighted; the final selection was Living Room.
6. Switched between Contacts and Recent. Recent displayed a different list with activity times; Contacts was restored.
7. Used the Security Cameras display controls. One icon action collapsed the grid to Camera #1; the other restored Cameras #1–#4. Tried Pause, Logs, Search, and Setup; no visible content or control-label change was observed.
8. Changed the theme from Light to Dark and back to Light.
9. Checked browser diagnostics: no console errors or warnings; all 31 observed network requests returned HTTP 200.
10. Restored the dashboard’s initial state before finishing: Light theme, all devices ON, Temperature, energy week, traffic month, Contacts, and four camera tiles.

## Issues and accessibility concerns

- **Camera actions:** Pause, Logs, Search, and Setup did not produce an observable UI change during this pass. Their expected behavior could not be confirmed.
- **Unlabelled icon controls:** The two Security Cameras header buttons have no accessible name, `aria-label`, or `title`. Several header icon links/buttons also have no accessible text or label.
- **Room map keyboard access:** The clickable room-map SVG regions have no role, `tabindex`, or accessible label. They respond to pointer clicks and show a selected-room highlight, but are not keyboard-focusable in the inspected markup.

## Evidence

- [Initial full-page screenshot](./iot-dashboard-initial.png)
- [Final full-page screenshot after restoring the initial state](./iot-dashboard-final.png)
