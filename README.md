World Digital Clock

This small static web app displays the current time in multiple IANA time zones and updates every second.

Files added:
- index.html — the HTML page
- styles.css — simple styling
- script.js — JavaScript that manages clocks and persistence via localStorage

How to use
1. Open index.html in a browser (double-click or serve with a static server).
2. Use the preset dropdown or type a valid IANA time zone (e.g., "Asia/Kathmandu") and click Add.
3. Remove a clock by clicking the × button on its card.

Notes
- The app uses the Intl.DateTimeFormat API; most modern browsers support the IANA time zones. If a timezone is invalid, you will be notified.
- Clocks persist in localStorage under the key "world-clock-zones-v1".

You can improve this by adding localization, better timezone lookup/autocomplete, or displaying daylight savings offsets.