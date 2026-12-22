# Specter v3.22.0 — GitHub Pages & PWA Update-Paket

**Stand:** 22.12.2026 • **App:** Specter v3.22.0 • **3D-Globus:** v0.5.28 • **SW-Cache:** `specter-ghp-v3.22.0`

## Enthaltene Dateien
- `index.html` — Vollständige Specter v3.22.0 PWA (inkl. 1.385 OSINT-Systemen, 18 Fachreitern, Schema v2.1, OSINT-Kompendium v3.3 mit 150 Folien / 50 NTDS-Schaubildern & 3D-Globus v0.5.28)
- `manifest.json` & `sw.js` — PWA-Manifest & Service Worker (`specter-ghp-v3.22.0`, behält `specter-blueprints-v1` offline bei)
- `icon-64.png`, `icon-192.png`, `icon-512.png`, `favicon.ico`, `.nojekyll`

## Hinweis zu `assets/blueprints/` (1.108 2D-CAD-Blueprints)
Alle 1.108 2D-CAD-Blueprints (`assets/blueprints/*.svg` + `manifest.json`) sind seit v3.21.2 unverändert im Repository `TacHaven.github.io` vorhanden. Beim Entpacken dieses Update-Pakets ins Repo-Stammverzeichnis bleiben `assets/blueprints/` sowie `src-tauri/` & `.github/` vollständig unberührt erhalten.

## Neuerungen in v3.22.0
1. **Missile Defense Planner (Host & 3D-Globus/2D-Karte):** 5 Flugprofile (`ballistic`, `quasibm`, `hcm`, `lacm`, `seaskim`), korrigierte Modelle für 3M22 Zirkon (Scramjet-HCM ~32 km) & AS-24 Killjoy (ALBM mit 55.000-ft-Starthöhe), einstellbare Starthöhe, AAW-/CIWS-Abwehr, zuschaltbare Radarkeulen & platzierbare Forward-Looker-Radare (z. B. AN/TPY-2 Kürecik/Türkei mit 2-Pass-LOR/EOR-Cueing).
2. **Radar-Reichweitenberechnung:** Stufenlose Regler (+ Auto-Reset) für Länge (NM) und Höhe (ft) der Reichweitenkeule sowie 20 Gegner-RCS-Presets.
3. **India-Time-Waffenwahl (3D-Globus & KI):** Effektor-Dropdown pro beteiligter Einheit (inkl. Rohrwaffen `GUN` wie 127/130/76 mm bei Nahdistanz) mit smarter Distanz-Vorauswahl & Live-TOT-Neuberechnung.
4. **Synchronisierte Ein-Knopf-Live-Simulation (3D-Globus & 2D-Karte):** Gemeinsamer Play-Start & Zeitraffer (`1×`, `2×`, `5×`, `10×`, `30×`, `60×`) für gleichzeitige Einheitenbewegung und Gefechtsablauf inkl. verankerter Abschussposition und dynamischer Zielverfolgung.
