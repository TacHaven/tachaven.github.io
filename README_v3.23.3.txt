SPECTER v3.23.3 — Stabilitäts-, Realismus- & Preset-Update (Globus v0.5.33)
==========================================================================
Stand: 23.12.2026 | Autor: Christopher Schmitt | 100 % Offline-First (OSINT)

1. KRITISCHE BUGFIXES & STABILITÄT:
   - 3D-Globus Einfrieren / leere Fläche & --0000Z-Uhr behoben:
     * bootSpecterGlobeInit() ans Skript-Ende verschoben (kein TDZ-Fehler mehr).
     * Tauri-WebView nutzt jetzt stabiles srcdoc statt Blob-URL.
     * specter:importTaskForce per try/catch + erzwungenem resizeCanvas() abgesichert.
   - Hängender Tooltip am Bildschirmrand („Specter 3D-Globus“) behoben:
     * title-Attribut am Iframe durch aria-label ersetzt + Auto-Hide bei Iframe/Leave/Blur/Scroll/Esc.
   - Englisch-Option inkl. Globus-MutationObserver komplett entfernt (fest Deutsch).
   - 3D-Einheiten-Inspektor: „OBEN“-Perspektive korrigiert + „↺ Reset“-Kamera-Button ergänzt.

2. RADAR-REICHWEITENBERECHNUNG (NATO + RUSSLAND + CHINA):
   - Einstellbarer Elevations-/Öffnungswinkel (15°–89°) + Erdkrümmung in der Winkelgeometrie.
   - Realistische OSINT-Höhendecken (TRS-4D ~65.000 ft / 70° statt 111.000 ft) + manuell änderbar.
   - Manuelles Wetter-/Umwelt-Override (Seegang SS 0–8, Verdunstungsduct, k-Faktor, dB-Dämpfung)
     komplett entkoppelt von der Seegebiets-/Jahreszeiten-Vorauswahl.
   - Spaltengenauer Radar-Parser & 1-m²-Kalibrierung für alle 103 NATO-, russischen & chinesischen Radare
     (behebt Furke-2 28k ft, Nebo-M 25k ft, Ka-31/Il-38 85 ft, Big Bird/Byelka-Band, Irbis/Top Plate AESA,
     Band Stand Passiv-ESM vs. Aktiv-Radar).

3. REALISMUS-UPDATES IN RECHNERN, PLANERN & DATENBANK (AUDITS ALPHA–DELTA):
   - SATCOM-Azimut auf der Südhalbkugel exakt korrigiert; HF-NVIS-LUF winkelabhängig skaliert.
   - Verbund-AAW trennt Flächen-SAM (VLS) vs. Nahschutz (RAM); Yasen-M auf 32 FK / F123B auf 32 ESSM korrigiert.
   - Cross-Range: SAM-Mindestabstand (Totzone) + strengere Hyperschall-G-Reserve.
   - ASuW-Sättigung: Getrennte Trichter-Auswertung je FK-Klasse (keine Mischsalven-Mittelung),
     sättigbarer Softkill & Einzelachsen-CIWS-Abschattung.
   - COMAO vs. IADS: Eindring-Stealth getrennt von Stand-Off-EW + Tiefstflug-Horizont gegen Fern-SAMs.
   - C-UAS/Ökonomie: Realistische Schicht-Pk mit Durchläufern + korrekte HALE/MALE-Stückpreise.
   - ASW (P-8A ~5 h On-Station-Sorties), MCM (Pipelining-Untergrenze + SS 5+ Warnung),
     Transit-Logistik (Admiralitätsformel v² + KC-135 82 t), Sat-EO (SSO-Tagknoten-Limit).
   - Missile Defense Planner: Kepler-Ballistik (Apogäum & Flugzeit), Globus-LACM-KPI (12 km)
     + optionales Aufklappmenü „Radar-Umwelt & Wetter-Einfluss“ inkl. 1-Klick-Brücke zum Radar-Rechner.
   - Datenbank & Globus-Katalog: Arrow 3 (100–250 km), F124/F127-Höhen, Iskander-M/S-400/Bastion-P/F125,
     17 taktische Radare sowie HALE-/MiG-31-/J-20-RCS kalibriert.

4. EINHEITLICHES PRESET-MENÜ (≥ 20 PRESETS ÜBERALL) + „LEEREN“:
   - Jeder Rechner, alle 3 Planer (Fleet-Builder, COMAO-Builder, BMD-Planer) und der 3D-Globus (22 Presets)
     besitzen jetzt das einheitliche „⚡ Presets“-Auswahlmenü mit ≥ 20 kuratierten OSINT-Lagen
     sowie einen „🧹 Preset abwählen / Leeren“-Button für freies Arbeiten.
