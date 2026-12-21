# Specter — OSINT Tactical Suite (TacHaven)

**Live-App (Web & PWA):** https://tachaven.github.io/  
**Windows-App (.exe mit Auto-Updater):** https://github.com/TacHaven/TacHaven.github.io/releases/latest

**Basisversion:** Specter `v3.19.2` / 3D-Globus `v0.5.25` / OSINT-Kompendium `v3.2` (122 Folien, 43 NTDS-Schaubilder)  
**Datenstandard:** Strikt OFFEN / OSINT (keinerlei eingestufte Daten)  
**Urheberrecht:** © 2026 Christopher Schmitt

## Nutzung & Installation
- **Windows-Setup (`.exe`, empfohlen für PCs):** Unter **Releases** die aktuelle `Specter_*_x64-setup.exe` laden und installieren (bei Erststart ggf. *Weitere Informationen → Trotzdem ausführen*). Künftige Updates erkennt Specter beim Start automatisch.
- **Web & Desktop-PWA:** `https://tachaven.github.io/` in Edge/Chrome öffnen → in der Adressleiste auf **„App installieren“** klicken.
- **Handy-PWA (Android / iOS):** `https://tachaven.github.io/` im mobilen Browser öffnen → **„Zum Startbildschirm hinzufügen“** / **„App installieren“**.

## Projektstruktur
- `index.html`, `manifest.json`, `sw.js`, `icon-*.png`, `favicon.ico` — GitHub Pages & Offline-PWA (Schritt 1 Alpha)
- `src-tauri/` — Tauri-v2-Desktop-Hülle inkl. signiertem GitHub-Auto-Updater (Schritt 1 Bravo)
- `.github/workflows/release-windows.yml` — Automatischer Cloud-Build der Windows-`.exe` & `latest.json` via GitHub Actions
