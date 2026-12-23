SPECTER v3.23.1 — Physik-, Planer- & Presets-Feinschliff (Globus v0.5.31)
==========================================================================
Stand: 23.12.2026 | Autor: Christopher Schmitt | 100 % Offline-First (OSINT)

NEU & KORRIGIERT IN v3.23.1:
----------------------------
1. Radar-Reichweitenberechnung (Physik-Feintuning):
   - Realistische vertikale Radarkeule (echter Cone of Silence + sauberer Roll-Off
     oberhalb der Dienstgipfelhöhe statt „grünem Kasten“).
   - Wirksame Wetter- & Sturm-Physik: Frequenzabhängige Regendämpfung (C/X/Ku/Ka),
     Abbau des Verdunstungsducts bei Regen/Sturm (-35 % / -78 %) & höherer See-Clutter.
   - Realistische Schiffs-Aufbautenhöhen aus der DB (Korvetten 65 ft, Fregatten 85 ft,
     Zerstörer/Kreuzer 110 ft, Träger 150 ft).

2. Missile Defense Planner → 3D-Globus:
   - Exaktes Multi-Token- & Vollname-Matching (CSS-20 / DF-41 bleibt DF-41, kein
     ungewollter Iskander-Fallback mehr).
   - Reiner, unbewaffneter Zielraum-Marker (keine künstliche Fake-Patriot am Zielort).
   - Vorgeschobene Radare / Forward-Looker (z. B. AN/TPY-2 Türkei) sichtbar im BMD-Panel.
   - Automatische Bounding-Box-Kamerazentrierung über Starter, Ziel, Abwehr & Looker.

3. Fleet-Builder & COMAO-Builder (Auto-Stationierung):
   - Manuell vergebene Rollen (z. B. Goalkeeper, C-UAS, MCM, SEAD, Strike) bleiben
     bei „⚡ Auto-Stationierung“ strikt erhalten (+ neuer Button „↺ Rollen Auto“).
   - Taktisch engere, realistischere Schirm-Radien im Fleet-Builder (Goalkeeper 1,8–2,5 NM,
     C-UAS 2,5–3,5 NM, MCM 3 NM voraus, ASW 4,5–5,5 NM, ASuW 6–7,5 NM, Picket 8–11 NM).

4. 3D-Globus Szenario-Presets-Menü (16 kuratierte 1-Klick-Lagen):
   - Eigener „⚡ Presets“-Button im unteren Globus-Dock mit Kategorie-Filter-Overlay
     (Ostsee & Nordflanke, Europa & BMD, Nahost/Rotes & Schwarzes Meer, Indopazifik).
   - 8 neue Lagen ergänzt (u. a. Nordsee KRITIS, GIUK ASW, Kola COMAO, Hormus ASuW,
     Rotes Meer ASPIDES, Schwarzes Meer USV, ICBM China→Berlin, Südchin. Meer CSG).
