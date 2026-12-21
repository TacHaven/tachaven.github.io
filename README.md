# Specter — OSINT Tactical Suite (TacHaven)

**Live-App (Web & PWA):** https://tachaven.github.io/

**Basisversion:** Specter `v3.19.2` / 3D-Globus `v0.5.25` / OSINT-Kompendium `v3.2` (122 Folien, 43 NTDS-Schaubilder)  
**Datenstandard:** Strikt OFFEN / OSINT (keinerlei eingestufte Daten)  
**Urheberrecht:** © 2026 Christopher Schmitt

## Enthaltene Dateien (GitHub Pages / PWA — Schritt 1 Alpha)
- `index.html` — Pfadsichere Specter-PWA (Offline-First, kompatibel mit Root `/` und Unterordnern, Tauri-kompatibel)
- `manifest.json` — Web-App-Manifest für Desktop- & Handy-PWA-Installation
- `sw.js` — Service Worker (`specter-ghp-v3.19.2`) mit Offline-Cache & automatischer Update-Erkennung
- `icon-64.png`, `icon-192.png`, `icon-512.png`, `favicon.ico` — Specter Variante-1-Branding
- `.nojekyll` — Deaktiviert Jekyll-Verarbeitung auf GitHub Pages für direkte, unverfälschte Auslieferung
- `.gitignore` — Schützt vor versehentlichem Upload privater Schlüssel oder späterer Tauri-Build-Ordner

## Installation als App (PWA)
- **Windows (Edge / Chrome):** `https://tachaven.github.io/` öffnen → in der Adressleiste auf **„App installieren“** klicken.
- **Android / iOS:** `https://tachaven.github.io/` im Browser öffnen → **„Zum Startbildschirm hinzufügen“** / **„App installieren“**.
