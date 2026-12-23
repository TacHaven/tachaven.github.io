SPECTER v3.23.4 — Prio-0-Hotfix (Globus/2D-Karte, Radar-Reichweite & 20+ Presets)
=================================================================================
Stand: 23.12.2026 | Autor: Christopher Schmitt | 3D-Globus v0.5.34 | 100 % Offline (OSINT)

BEHOBENE KRITISCHE FEHLER AUS v3.23.3:
1. 3D-Globus & 2D-Karte wieder vollständig funktionsfähig (v0.5.34):
   - Überzählige schließende Klammer `}` in loadScenario() nach nordsee_zukunft2035 entfernt
     (hatte den kompletten Globus- & 2D-Karten-Start per SyntaxError blockiert).
   - Fehlerhaftes `} else if` zu Beginn von handleMapToolClick() auf `if` korrigiert.
   - Abgeschnittenen Aufruf `atAoiAt(lat, lon)` auf `setSatAoiAt(lat, lon)` repariert.

2. Radar-Reichweitenberechnung (#calc-radarrng) wieder voll funktionsfähig:
   - getRrSeaAreaProfile() liefert jetzt wieder das erwartete `area`-Objekt (behob den
     TypeError bei res.env.area.name in renderRadarRng(), PNG-/PPTX-Export & Briefing).
   - Alle 15 defekten Wortgrenzen-Regexes (\x08 -> \b) in parseRadarForRange() repariert.
   - 3 fehlerhafte Seegebiets-IDs in den neuen Radar-Presets korrigiert
     (nordmeer -> nordmeer_barents, taiwanstrasse -> westpazifik, giuk_gap -> giuk).
   - Alle neuen Höhen-/Elevations-/Wetter-Upgrades aus v3.23.3 (TRS-4D 65.000 ft / 70°,
     Elevationswinkel 15°–89°, Erdkrümmung, manuelles Wetter-Override, 1-m²-Kalibrierung
     für NATO, RUS & CHN) bleiben 100 % erhalten und greifen nun fehlerfrei.

3. Einheitliches Preset-Menü (≥ 20 Presets pro Rechner & Planer) gehärtet:
   - _runAsuwCustom() initialisiert `openEdit` und `overrides` sauber.
   - _runBmdCustom() setzt korrekt `aewCueing`, `kFactor` und `showRadarLobes`.
   - _runTfPreset() und _runComaoPreset() befüllen alle Fähigkeits-Gates (AAW/ASW/ASuW/caps)
     vollständig für Auto-Stationierung und Cross-Range-Prüfung.

QUALITÄTSPRÜFUNG (REGEL #9):
- Host-JS (alle 3 Skriptblöcke) & 3D-Globus-JS: 0 Lexer-/Syntaxfehler, 0 Steuerzeichen.
- Alle JSON-Payloads (1.385 Systeme / 18 Reiter, 150 Kompendium-Folien, 50 WebP-Grafiken,
  896 Globus-Einheiten) & Gzip-Roundtrip bit-identisch verifiziert.
- Service Worker Cache auf `specter-ghp-v3.23.4` angehoben.
