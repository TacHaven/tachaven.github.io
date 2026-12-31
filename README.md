# Specter — OSINT Tactical Suite (v3.40.3 • 3D-Globus v0.5.68)

Offline-fähige taktische OSINT-Analyse-, Simulations- und Referenz-Suite (Web/PWA für GitHub Pages, Intranet/Air-Gap & Tauri v2 Desktop).

## Highlights in v3.40.3 / v3.40.2 / v3.40.1 / v3.40.0 (3D-Globus v0.5.68)
- **Prio-0-Hotfix v3.40.3 (3D-Globus v0.5.68):** Polymorpher 3D-Projektionskern (`project3D` für 4-Parameter-Vektoren & 5-Parameter-Koordinaten inkl. `.vis`/`.visible`-Parität und `projectPoint`-Alias), fehlertolerante Einzel-Kapselung aller 3D-Overlays (`_safe3DDraw`), volle 3D-Sichtbarkeit für platzierte Einheiten, Satelliten-Umlaufbahnen (inkl. 3D-Bodenspur im Nahzoom), Live-Seelage (AIS mit Simple-GET-Fallback) & Live-Fluglage (ADS-B), vollständige Aufhebung der `10 / 15`-Einheitenlimitierung sowie 0-Fehler-Bereinigung von Smoke-Test (`ai_doctrine_v338`, `release_v340_phase16`) und 50-Einheiten-Dauerlauf.
- **Prio-0-Hotfix v3.40.2 (3D-Globus v0.5.67):** Vollständige TDZ-/Boot-Reihenfolge-Härtung im 3D-Globus & 2D-Karten-Hauptskript (`lanOpzState` & alle 312 Top-Level-States TDZ-frei initialisiert, geordneter Gesamt-Startup am Skriptende nach allen Modulen sowie 550-ms-/Opaque-Origin-Guard für IndexedDB unter Android `content://` / `blob:null`).
- **Prio-0-Hotfix v3.40.1:** Sofortiger nicht-blockierender Startaufbau aller 1.397 Datenbanksysteme vor asynchronen Storage-Zugriffen (inkl. `content://`-Guard, 550-ms-IndexedDB-Timeout & `syncedPayload`-Validierung), Korrektur von Smoke-Test Phase 15 (`bidir`), Phase 16 (`await specterSha256Hex` & `.specter-pack`-Signatur-/Tamper-Check) sowie Dauerlauf-Benchmark (`computeWayneHughesSalvo`).
- **Zwei-Geräte-LAN-/WLAN-Modus (OPZ Blue vs. Red & White Cell):** Echtzeit- und WEGO-Rundenkopplung über lokales WebRTC (Offline-QR-/Text-Handshake ohne Signaling-Server), 0-Leak-Fog-of-War-Filterung, asymmetrische Rollen-Sperre, Schiedsrichter-/White-Cell-Rolle sowie taktischer Brevity-Funk- und Pause-Sync.
- **Geführter Einstieg & Offline-Bedienerhandbuch:** Interaktive Schritt-für-Schritt-Übungsmissionen im 3D-Globus mit Live-Checkpoints sowie ein kontext-verlinktes, durchsuchbares Offline-Bedienerhandbuch (`F1` / `?` in allen 18 Modulen und 4 Planern).
- **Endo- und Exo-Atmosphärische 3D-Schichten:** Zuschaltbare 3D-Sphären inkl. 100-km-Kármán-Linie, Höhen-Sub-Strip und physikalisch berechneten Durchstoß- und Endo/Exo-BMD-Übergabe-Markern (mit kollisionsfreiem Screen-Space-Staggering).
- **3D-Einheiten-Inspektor — Detail-Welle 4:** Verfeinerte charakteristische Baugruppen quer durch alle Fachreiter (1.397 / 1.397 Einheiten abgedeckt, 0 Fallback-Boxen).
- **Air-Gapped Strict Mode & `.specter-pack`-Verteilung:** Harter früher Netzwerk-Blocker (`fetch`, `XHR`, `WebSocket`, `EventSource`) mit permanentem Header-Siegel sowie deterministisch per FIPS-180-4-SHA-256 signierte `.specter-pack`-Pakete und Offline-PWA-Cache-Updates.

*100 % OFFEN / OSINT — keine amtliche Anwendung. © 2026 Christopher Schmitt.*
