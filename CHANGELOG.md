# Changelog

All notable changes to this project will be documented in this file.

## 1.0.1 - 2026-08-08

- Fixed blank digit faces caused by resolving the face height against the enlarged digit font size.
- Added a regression test for the clipped face geometry.

## 1.0.0 - 2026-08-08

- Rewrote the card without the legacy FlipClock dependency.
- Added a wall-clock scheduler aligned to exact minute or second boundaries.
- Added immediate resynchronization after browser visibility and focus changes.
- Added lifecycle cleanup so Home Assistant state updates cannot leak timers.
- Added automatic light and dark theme support through Home Assistant variables.
- Added localized dates, 12/24-hour modes, seconds, and extra timezones.
- Added component and scheduler regression tests.
- Added HACS validation, build, and release workflows.
