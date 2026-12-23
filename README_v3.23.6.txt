SPECTER v3.23.6 — Prio-0-Hotfix (Root-Cause-Fix: 3D-Globus & 2D-Karte wieder sichtbar, v0.5.36)
==================================================================================================
Stand: 23.12.2026 | Autor: Christopher Schmitt | 3D-Globus v0.5.36 | 100 % Offline (OSINT)

BEHOBENE FEHLER:
1. 3D-Globus & 2D-Karte (Prio-0 Root Cause in globe3dPayload, v0.5.36):
   - Uncaught ReferenceError behoben: In den Tooltip-Event-Listenern stand 5x `hideSpTip`
     statt `_hideSpTip`. Dieser Fehler brach das Globus-Skript vor `bootSpecterGlobeInit()`
     und `requestAnimationFrame(renderLoop)` ab — Zoom und Basen-Klicks liefen bereits,
     aber es wurde kein einziger Frame auf das Canvas gezeichnet.
   - 3 weitere Funktionsnamen-Mismatches im 3D-Globus korrigiert:
     * `toggleRuler` -> `toggleRulerTool(false)` (Escape schließt aktives Messlineal)
     * `findUnitAt` -> `findHitUnit` (Doppelklick auf Einheit zoomt nicht mehr weg)
     * `pushAiEvent` -> `pushAiLog` (LIVE-Modus-Meldung im KI-Ereignislog)
2. Haupt-App (Prio-1 Nebenfund):
   - `sendDetailToGlobe()` nutzte undefiniertes `getItemById(currentDetailId)` statt
     `allItems.find(x => x.id === currentDetailId)` („Auf 3D-Globus platzieren“ repariert).
3. Service Worker Cache auf `specter-ghp-v3.23.6` angehoben.
