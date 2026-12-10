Raag Finder — installable web app (PWA)
=======================================
This folder is a complete web app. To get live-mic singing on iPhone/Android,
it must be served over HTTPS (browsers block the microphone otherwise).

FASTEST (no account): https://app.netlify.com/drop
  1. Open that page on a computer.
  2. Drag this whole "pwa" folder onto it.
  3. You get an https link in seconds. Open it in Safari on your iPhone.
  4. Tap Share -> "Add to Home Screen". Launch it from the icon.
  5. Tap "Record & detect", allow the mic, sing a sargam.

GITHUB PAGES (free, permanent):
  1. Create a repo, put these files in it (or in a /docs folder).
  2. Settings -> Pages -> deploy from branch -> root (or /docs).
  3. Open the https://<you>.github.io/<repo>/ link on your phone; Add to Home Screen.

LOCAL TEST (computer): run  `python3 -m http.server`  in this folder,
then open http://localhost:8000  (localhost counts as secure, so the mic works).

Files: index.html (the app), manifest.webmanifest, sw.js (offline), icon-*.png
