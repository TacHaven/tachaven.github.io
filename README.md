# Specter — OSINT Tactical App (v3.34.10 / 3D-Globus v0.5.57 — Prio-0 Smoke-Test-Hotfix)

**Release-Typ:** Cockpit-UX & RTS-Bedienungs-Release (4-Ecken-HUD-Raster, Kartenlinsen & Fokus-Dimming, Basis/Experte-Umschalter, Domänenspezifische Kontext-Befehlsleiste, RTS-Kontrollgruppen 1–5, Smooth WASD/Pfeiltasten/Q·E-Kamera, 30-Sek.-Kurzhilfe & FOW-konformer Hover-Quick-Peek)  
**Stand:** 25.12.2026  
**Basis:** 100 % Offline-First HTML5/PWA + Tauri • 1.385 OSINT-Systeme (18 Fachreiter, Schema v2.1) • 18 Offline-Module + 4-Reiter-Planer-Hub • 1.385/1.385 High-Detail Smooth-Mesh 3D-Einheiten (Welle 2 komplett) • OSINT-Kompendium v4.0 (172 Folien / 56 NTDS-Schaubilder / 51 Kapitel + 11B) • 3D-Globus v0.5.57 (Cockpit-UX, WEGO, Fog of War, ESM-Crossfix, RTS-Rechtsklick & Kontrollgruppen 1–5, WASD-Kamera, Hover-Peek, Auto-Selbstschutz, Kampagne, Replay-Scrubber, OPZ-Drills, ORBAT, Trigger-ROE, Subsystem-Schaden, Link-16/CEC/DDIL & Live-Verkehr).

## Inhalte dieses GitHub-Update-Pakets
- `index.html` — Haupt-App **Specter v3.34.10** (bit-identisch zu `Specter_v3.34.10.html`)
- `sw.js` — Service Worker (`specter-ghp-v3.34.10`, Network-First für App-Kern, Cache-First für unveränderliche Blueprints)
- `manifest.json` — PWA-Manifest (relative Pfade für GitHub Pages & Tauri)
- `README.md` — Release-Hinweis

## Neu in v3.34.10 (25.12.2026 — Prio-0 Hotfix nach erstem Tauri-Smoke-Test)
- **ASuW-Sättigungsrechner (`renderAsuw` / `computeWayneHughesSalvo`):** Echten `ReferenceError: asuwState is not defined` behoben, der alle 21 ASuW-Presets blockierte; Übergabe der realen `asuwReg`- & `asuwTargets`-Werte (inkl. `totalLaunched` & `totalSinkEq` für das Wayne-Hughes-Salvo-Model).
- **DEV-Volltest-Presets (`aaw`, `tf`, `comao`):** Fehlerhafte Preset-Felder korrigiert (AAW-Bedrohungen auf `{oniks, zirkon, kalibr, owa}` + `Number()||0`-Absicherung in `renderCalc`; Fleet- & COMAO-Bedrohungen auf 4-Feld-Tupel `[lbl, cat, brg, distNm]`) — 0 `NaN`-Ausgaben mehr.
- **Smoke-Test Quiz-Check:** Temporäres `quizRun`-Objekt (mit `try/finally`-Restore) und Prüfung auf `qSample.q || qSample.prompt`, sodass der Frage-Generator ohne vorher manuell gestartete Quiz-Runde korrekt getestet wird.

## Neu in v3.34.10 (25.12.2026 — Phase-2-Abschluss-QA nach Regel #9 & DEV-Kurztest-Nachzug, 10/10 komplett)

- **WEGO Hot-Seat-Sichtschutz gehärtet (`#wegoHandoffModal`):** Sichtschutz-Overlay als direktes `<body>`-Kind verankert, damit `body.wego-privacy-lock > *:not(#wegoHandoffModal)` sämtliche Karten-, HUD-, Log- und Bedienelemente zu 100 % ausblendet, während Countdown-Karte und Freigabe-Buttons vollständig sichtbar und bedienbar bleiben.
- **Rechner-Hub Pin-Fix & Globus-CSS-Hygiene:** Alle 18 Pin-Buttons (`📌`) im 4-Domänen-Rechner-Hub auf saubere Event-Syntax bereinigt; fehlende CSS-Variable `--text-dim` im 3D-Globus sauber über alle 3 Farbschemata (`--muted`) definiert.
- **DEV-Kurztest- & Smoke-Test-Nachzug auf alle Phase-2-Neuerungen:** 1-Klick-Smoke-Test-Runner um **Phase 8 (Phase-2 UX-Check: 4-Domänen-Hub, 17× Erweiterte Physik, 5s-Undo & Opt-in)** erweitert; Globus `DEV-1` bis `DEV-5` inkl. 8-Stufen-Walkthrough (Kartenlinsen, Basis↔Experte, 420+ White-Shipping & Clustering), 1-Klick-Sichtschutz-Test (8 s) und 10-Punkte-Tauri-Sichtprüfungsliste aktualisiert.

## Neu in v3.34.10 (25.12.2026 — Haupt-App-Entschlackung, Phase 2 / Punkt 6)

- **4 klare Domänen-Gruppen & Schnellleiste im 18er-Rechner-Hub:** Alle 18 Offline-Module sind übersichtlich in **See/ASuW/ASW/MCM**, **Luft/IAMD/BMD**, **Radar/EW/Funk** und **Weltraum/Logistik/Lage/Training** gegliedert — inkl. lokaler Schnellleiste (*Zuletzt genutzt & Angepinnt*) und direktem Pin-Button (`📌`) auf jeder Kachel.
- **Einklappbare Feineinstellungen (`⚙️ Erweiterte Physik`) in 5 komplexen Suiten:** Radar-Reichweite, ASW-Suite, ASMD/EW, Space/ISR und IAMD zeigen sofort die wichtigsten Primäreingaben, während Spezialregler (Swerling, AREPS/M-Profil, ITU-R-Regen, Wenz-Lärm, Nebenkeulen, LTAN/Off-Nadir, INS/NOAA-R, Terrarium-Relief, Exo-Decoys) sauber verlustfrei einklappbar sind.
- **5-Sekunden-Undo-Toast (`↩ Rückgängig`):** Jeder Preset-Wechsel und jedes Leeren/Zurücksetzen in allen Rechner-Modulen sowie in den 4 Planern (Fleet, COMAO, BMD, Amphib) bietet für 5 Sekunden einen direkten Ein-Klick-Undo-Button.
- **Einheitliches „Cockpit-Zustand merken“:** Der Schalter in ⚙️ Optionen steuert nun konsistent sowohl den 3D-Globus als auch die eingeklappte Haupt-Seitenleiste (inkl. gemeinsamem Zurücksetzen).

## Neu in v3.34.10 (25.12.2026 — Cockpit-UX & RTS-Steuerung, 3D-Globus v0.5.57)
- **Punkt 1 — 4-Ecken-HUD-Raster, angedocktes LIVE-Dock & 5-Sek.-Undo-Toast:** Kollisionsfreies Cockpit-Layout, einklappbares Master-Simulations-Dock (`#masterSimDock`) und direkte Rückgängig-Aktion im Toast.
- **Punkt 2 — Kartenlinsen, Layer-Suche, Fokus-Dimming & Einfluss-Chips:** Kuratierte 1-Klick-Linsen im Layer-Menü, Live-Suche über Layer, Fokus-Dimming bei ausgewählter Einheit und kompakte Status-Indikatoren.
- **Punkt 3 — Basis- / Experten-Modus (`🎓 Basis` ↔ `⚙️ Experte`):** Einsteigerfreundliche, aufgeräumte Ansicht für schnellen Einstieg bei vollem Zugriff auf alle Profi-Werkzeuge auf Knopfdruck; synchronisiert zwischen Host & Globus.
- **Punkt 3 Alpha — Domänenspezifische untere Kontext-Befehlsleiste (`#unitCtxBar`) & Mobile-Basis-Automatik:** Zeigt bei Markierung direkt passende Schnellbefehle je Domäne (See / Luft / U-Boot / Land / Verband) und startet auf schmalen Displays (`<= 960 px`) automatisch im Basis-Modus.
- **Punkt 5 Bravo — Multi-AIS-Aggregator, Hochdichte-White-Shipping & See-Clustering:**
  - **Multi-AIS-Aggregator (`#selLtAisProv`):** Kombiniert Fintraffic Digitraffic (Ostsee, CC BY 4.0, bis 600 Schiffe nach Kamera-Nähe), Kystverket / BarentsWatch (Norwegen/Nordmeer/Spitzbergen, NLOD, BYOK) und AISHub (Global, BYOK) mit MMSI-Deduplizierung bis `900` Live-AIS-Schiffe & MID-Flaggencodes.
  - **Hochdichte-Offline-White-Shipping (`420+` Schiffe):** 8 neue regionale Küsten-/Fähr-Korridore (Deutsche Bucht/WHV, Ostsee-Fährnetz, Norwegen/Barentssee, Ärmelkanal/Irische See, Adria/Ägäis, Taiwanstraße, Tsushima, US-Ostküste/GIUK) mit 3 Dichtestufen (`90` / `220` / `420+`).
  - **Maritimes Zoom-LOD & Spatial Clustering (`🧩 Cluster`):** Bündelt dichte White-Shipping-Tracks im Weitwinkel-Zoom zu klickbaren Seeverkehrs-Clustern (Schattenflotte / Dark-AIS bleibt stets ungeclustert als Warnmarker sichtbar).
- **Punkt 5 Alpha — Dichteres Live-Verkehrs- & Tracker-Netz (Multi-ADS-B / Mode-S / MLAT, Zoom-Clustering & BYOK):**
  - **Viewport-Multi-Kachel-Abfrage & Multi-Provider-Fallback (`adsb.lol` ODbL 1.0 → `adsb.fi` → `OpenSky Network`):** Teilt Weitraum-Einsatzgebiete in 1–5 überlappende 250-NM-Kacheln auf, dedupliziert über ICAO24-Hex bis `1.200` Live-Flugtracks inkl. MLAT-/Mode-S- & Notfall-Squawk-Erkennung und fällt ohne Netz/CORS sauber auf den Offline-Air-Simulator zurück.
  - **Zoom-LOD & Spatial Clustering (`🧩 Cluster`):** Bündelt bei Weitwinkel-Zoom dichte Lufttracks performanzsicher zu klickbaren Cluster-Bubbles (Klick zoomt direkt hinein und fächert Einzeltracks auf).
  - **Lokale BYOK-API-Schlüssel-Verwaltung (`⚙️ Optionen` → `#trackerByokOptionsCard`):** Optionale eigene Keys (`adsb.lol`, `OpenSky`, vorbereitet für `BarentsWatch`/`AISHub`) werden rein lokal im Browser/Tauri-Profil gespeichert und nicht exportiert; alle Live-Feeds bleiben Opt-in (standardmäßig AUS gemäß Regel #14).
- **Punkt 4 — WEGO Hot-Seat-Übergabeschalter, 0–120-s-Timer & blickdichter Sichtschutz („Raumwechsel-Pause“):**
  - **Vorab konfigurierbarer Übergabeschalter & Timer (`0–120 s`):** Im WEGO-Panel (`#wegoHotseatCfgBox`) sowie direkt über die Timer-Pill (`#wegoBanTimerBtn` / `#wegoTimerPop`) am WEGO-Banner frei per Schieberegler oder Schnellwahl (`0 / 15 / 30 / 60 / 90 / 120 s`) einstellbar, lokal gespeichert und im Szenario-JSON persistent.
  - **100 % blickdichter Sichtschutz (`body.wego-privacy-lock` / `#wegoHandoffModal`):** Deckt beim Wechsel BLUE ↔ RED (inkl. Rundenwechsel nach AAR) sämtliche Einheiten, Tracks, Wegpunkte, Peillinien, HUD-Zahlen, Einfluss-Chips, Kontext-Leiste, Logs, Toasts & Shortcuts restlos ab — ohne Gegner-Befehlszahlen zu leaken.
  - **Live-Countdown mit Kreisring, Pause & +15 s:** Wahlweise manuelle Freigabe nach Ablauf (`00:00`) oder automatisches Öffnen sowie jederzeitiges vorzeitiges Übernehmen (`⚡ Vorzeitig übernehmen`).
- **Punkt 3 Charlie — Klick-Auswahlfächer, 3-Chip-Log-Filter, Klick-to-Focus & FOW-/WEGO-Abstimmung:**
  - **Klick-Auswahlfächer (`#unitFanMenu`):** Bei überlappenden Symbolen (Verbände, Häfen, COMAO-Kerne) öffnet ein Klick/Tap einen kompakten Auswahlfächer mit 1-Klick-Einheitenwahl, direkter Verbandswahl und Befehlsmenü-Trigger (Desktop & Touch, strikt FOW-konform).
  - **3-Chip-Filter & Klick-to-Focus im Brevity- & KI-Log:** Filter-Chips (`Alle` | `💥 Treffer/Schaden` | `🚨 Alarme/ROE`) mit Live-Zählern sowie 1-Klick-Kameraschwenk mit animiertem Fokus-Ping in 3D & 2D.
  - **KI- & WEGO-/FOW-Abstimmung (Regel #8 & #12):** Verdeckte Gegner-KI-Planungen und unsichtbare Kontakte bleiben im OPZ-FOW/WEGO-Modus geschützt; Perspektivwechsel BLUE ↔ RED ↔ ALLE aktualisiert Logs & Auswahlfächer sofort.
- **Punkt 3 Bravo — RTS-Kontrollgruppen `1–5`, WASD-Kamera, 30-Sek.-Kurzhilfe & Hover-Quick-Peek:**
  - **Kontrollgruppen `1–5` (`#ctrlGrpBar`):** `Shift+1–5` speichert Einheit/Verband, `1–5` wählt aus, Doppeldruck fokussiert weich (Rechtsklick auf Pill leert Slot); `G` schaltet jederzeit 3D ↔ 2D um.
  - **Smooth Kamera (`WASD` / Pfeiltasten / `Q·E`):** Zoomabhängig skaliertes Schwenken & Zoomen in 3D & 2D; Auto-Fit kollisionsfrei auf `Shift+A` / `0`.
  - **30-Sek.-Kurzhilfe (`?`):** 4-Schritte-Schnelleinstieg inkl. aller aktuellen Shortcuts im `#helpPopover`.
  - **Hover-Quick-Peek (`#unitHoverPeek`):** FOW-konforme Kurz-Karte am Cursor (Seite, Name, Kurs, Fahrt, Höhe/Tiefe, EMCON, Reichweite, Verband & Subsystem-Schaden).

## Hotfix v3.34.10 (25.12.2026 — Prio-0-Hotfix)
- **Funk-, LOS- & SATCOM-Rechner (`#calc-comms`):** Eingabefelder (u. a. Antennenhöhen bei Link 16, Frequenzen, Leistung, Koordinaten) behalten beim Tippen stabil den Fokus, unterstützen deutsches Dezimalkomma und bieten 1-Klick-Höhen-Presets (Schiff/Helo/Jet/AEW).
- **3D-Globus & 2D-Karte — WEGO-Wargaming-Schalter & BLUE/RED-Ansicht (`v0.5.57`):** Defekten Topbar-Aufruf (`setSidebarTab` → `setSideTab('analysis')` inkl. automatischem Aufklappen eingeklappter Seitenleisten) behoben, `#wegoBannerHud` kollisionsfrei unter `#masterSimDock` platziert, direkte `🔵 BLUE` / `👥 B↔R` / `🔴 RED` / `✕`-Schnellschalter im WEGO-Banner ergänzt sowie WEGO- & OPZ-Fog-of-War-Perspektive sauber synchronisiert.

## Neu in v3.33.0 (Basis) (Punkte 1–9)
- **Punkt 1 — Eigene ORBAT- / Verbands-Vorlagen-Bibliothek:** 8 kuratierte BLUE/RED-Standard-ORBATs + eigene speicherbare Verbände in Fleet-Builder, COMAO-Builder, Strg+K-Befehlspalette und direkt im 3D-Globus inkl. Voll-Profil-Backup (`specter-profile-backup-v2`) für Desktop↔Handy-Synchronisation.
- **Punkt 2 — Aktive Trigger-Zonen & ROE-Sperrgebiete:** Eingezeichnete Zonen (MEZ, Sperrgebiet, 12-SM-Grenze) überwachen live Einflüge/Durchfahrten mit Brevity-Alarm (`INTRUDER` / `ZONE BREACH`) und optionaler ROE-Freigabe für die KI (`KI_FREE_INTRUDER` / `KI_FREE_ALL`).
- **Punkt 3 — Differenziertes Schadensmodell:** Realistische Subsystem-Schäden statt Binär-Ausfall — **Mobility Kill** (Fahrtverlust), **Sensor Kill** (Radar-Ausfall → Looker-Abhängigkeit), **Firepower Kill** (VLS-/Starter-Ausfall) und **Sinking** inkl. sichtbarer Status-Marker, Live-Simulations- & WEGO-Auswertung sowie Szenario-Persistenz.
- **Punkt 4 — Taktische Funk-/Datenlink-Abdeckung direkt auf 3D-Globus:** Live-Anzeige von Link-16- und CEC-Verbindungslinien (inkl. Relais-Kette über E-2D / AWACS / GlobalEye) sowie lokalen **DDIL-Ausfallzonen** bei gegnerischem EW-Jamming inkl. direkter Auswirkung auf Looker-Shooter-Feuerleitung.
- **Punkt 5 — Großes Kompendium-Update v4.0 (5 Alpha & 5 Bravo):** Ausbau von 150 auf **172 Folien** und von 50 auf **56 NTDS-Schaubilder** (2× Supersampling, 6 neue Grafiken), logische 9-Domänen-Gliederung, Nachzug aller Suiten (ASMD/EW, Space/NavWar, IAMD/BMD, ASW/SVP/LLA/SGR/Amphibik, WEGO/Fog-of-War/Crossfix/ROE/Schaden) sowie neues umfassendes Referenzkapitel **Militärische Großübungen & Manöver (NATO, EU, DEU, RUS & CHN — strikt OFFEN/OSINT)** direkt verknüpft mit dem 3D-Globus-Sondergebiete-Layer.
- **Punkt 6 — Live-Verkehrs-Feeds (ADS-B / regionales Live-AIS + weltweiter Offline-White-Shipping-Simulator):** Opt-in Live-Feeds (standardmäßig AUS gemäß DSGVO/Regel #14) über offene Community-/Behörden-APIs kombiniert mit einem 100-%-Offline-White-Shipping- & Luftverkehrs-Simulator (SLOCs/VTGs & Schattenflotten-Kontakte) in 3D-Globus, 2D-Karte & LIVE-Modus.
- **Punkt 7 — Go-Live-Abschluss-Check (§ 5 DDG, Regel #14 & OPZ-Teaser-Konzept):** Interaktiver Go-Live-Status- & Compliance-Checker in `⚙️ Optionen` inkl. lokaler Impressums-Konfiguration (§ 5 DDG), vollständiger Quellen-/Lizenz-Nachweise (NASA Blue Marble, Natural Earth, ETOPO1, AWS/Mapzen Terrarium, OurAirports, Fintraffic/adsb.lol), Opt-in-Audit & integriertem OPZ-Teaser-Skript.
- **Punkt 8 — High-Detail 3D-Inspektor-Ausbau Welle 2 (8 Alpha, 8 Bravo & 8 Charlie — Regel #16):** Vollständiger Smooth-Mesh-Ausbau aller 18 DB-Fachreiter auf **1.385 / 1.385 (100 %)** klassenspezifische Einzelgeometrien (Überwasser, Amphibik, U-Boote, Luftfahrzeuge, Flugkörper, UxS inkl. API-Bugfix, Landstreitkräfte, Land-IADS, Radar, EloKa, Laser, Weltraum, Rohrwaffen, Bomben, Handwaffen, Unterwasserwaffen, Sonare & C4ISR).
- **Punkt 9 — Querschnittliche Fehlerüberprüfung (Regel #9):** Voll-QA über Host (`38.380` JS-Zeilen, `869` Fkt.), 3D-Globus `v0.5.57` (`37.747` JS-Zeilen, `1.020` Fkt.), `sw.js`, `manifest.json`, alle CSS-Variablen, Inline-Handler, DOM-IDs, Embedded-JSON-Blöcke, Live-Traffic-UI-Sync in `applyScenarioPayload`/`resetCleanSlate`, Kompendium-v4.0-Zähler-Harmonisierung, 0 Regel-#13-Treffer & ZIP-CRC-32-Integrität.

## Neu in Hotfix v3.34.10 (3D-Globus v0.5.57)
- **Zentraler Opt-in-Schalter „🧪 Entwickler- & Testmodus“** in `⚙️ Optionen` (standardmäßig **AUS** — im Normalbetrieb 0 DEV-Einträge sichtbar).
- **Automatischer 1-Klick-Smoke-Test-Runner** (~5–10 s) für alle 21 Preset-Kategorien, Fach-Unterreiter, ORBATs, OPZ-Drills, 18-Domänen-3D-Inspektor-Stichprobe, Kompendium v4.0 & 3D-Globus-Ping.
- **100-%-Offline-Test- & Fehler-Log (Option B):** Lokales Fehlerprotokoll ohne Server-/Drive-Upload mit Kopieren & `.txt`/`.json`-Export.
- **5× 30-Sek.-`🧪 DEV-Kurztests` (DEV-1 bis DEV-5)** im 3D-Globus & 2D-Karte inkl. Auto-Layer-Durchlauf, Schnell-Exporten & abhakbarer 3-Min.-Tauri-Sichtprüfungsliste.
- **21× `🧪 DEV-Volltest`-Presets** ganz oben im Einheitlichen Preset-Menü aller 18 Rechner & 4 Planer.
