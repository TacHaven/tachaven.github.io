SPECTER v3.23.5 — Prio-0-Hotfix (3D-Globus-Sichtbarkeit & Layout-Härtung, v0.5.35)
========================================================================================
Stand: 23.12.2026 | Autor: Christopher Schmitt | 3D-Globus v0.5.35 | 100 % Offline (OSINT)

BEHOBEN:
- 3D-Globus & 2D-Karte Sichtbarkeits-/Layout-Härtung (v0.5.35):
  * Defensiver Guard vor ctx.drawImage(_globeBaseCache.canvas, ...) bei noch nicht initialisiertem Cache.
  * Wiederherstellung des Haupt-2D-Kontexts (ctx) im renderLoop-Catch-Block nach Ausnahmefällen.
  * Verzögertes Layout-/Resize- & Redraw-Settlement (120 ms / 450 ms) nach bootSpecterGlobeInit().
  * Explizite Sichtbarkeits-/Opacity-Sicherung auf #stageCanvas und #globe3dFrame beim Mounten.
- Alle Fixes aus v3.23.4 (Radar-Reichweite, 55× \b-Regex, Seegebiets-IDs, Preset-Runner) & Höhen-/Wetter-Upgrades bleiben erhalten.
- Service Worker Cache auf specter-ghp-v3.23.5 angehoben.
