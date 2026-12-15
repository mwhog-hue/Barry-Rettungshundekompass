# BARRY – der Rettungshunde-Kompass Kurhessen-Waldeck

Version 3.25 · Stand 15.12.2026

BARRY ist eine Offline-App für die Ausbildung in der Rettungshundearbeit. Man nutzt sie zum Üben und zum Nachschlagen.
Diese Fassung ist für die DRK-Rettungshundestaffeln in Kurhessen-Waldeck gedacht. Jede Staffel richtet sie für sich selbst ein.
Sie startet **leer**. Mitglieder, Hunde, Termine, Trainingsgelände, Fahrzeuge und Bücher der Rettungshundestaffel Region Kassel sind nicht enthalten.

## Was enthalten ist

- Übungsrad (Glücksrad) mit allen Übungsmodulen
- Fachfragen und Lernfragen mit Probeprüfung
- Taschenkarten. Die beiden Kasseler Karten zu Funk/Fahrzeug und Fahrzeugcheck/Tankkarte sind entfernt.
- Kalender, Ausbildungsplanung, Teilnahme, Dienstnachweis und Verwaltung für die eigene Staffel, mit vollem Funktionsumfang
- Verbund-Überblick über Personal, Führungskräfte, Fahrzeuge und Material der Nachbarstaffeln (siehe unten)
- Sanitätsdienst zum Nachlesen (Wissen & Material): 18 Lesekapitel (erste Minute, xABCDE, Sanitätskraft, Rettung, Hygiene, PSNV, Recht, Kindernotfälle, Reanimation, Einsatzablauf, Lagemeldung, MANV/MTF) mit Stichwortsuche – Selbstlernmaterial ohne Fortbildungsanrechnung
- Digitales Buchregal. Es ist zunächst leer; die Bücher werden als Dateien eingelesen (siehe unten).
- Unterlagen-Bibliothek. Sie ist zunächst leer; Unterlagenpakete lassen sich einlesen.

## Unterschiede zur staffelinternen BARRY (Region Kassel)

| | BARRY Kassel | BARRY Kurhessen-Waldeck |
|---|---|---|
| Daten der Staffel Kassel | ja | nein |
| Lehrbuch (Band 1), Praxisband (Band 2), Trainingsbuch | fest eingebaut | nur als Datei einlesbar |
| Trainingsorte, Fahrzeuge, Adresse, Logo | Kassel | trägt jede Staffel selbst ein |
| Speicher im Browser | `barry-core-v1` … | `barry-verbund-v1` … (getrennt) |
| Offline-Speicher (Service Worker) | Präfix `Barry-` | Präfix `BarryKW-` |

Beide Fassungen können auf demselben Gerät und unter derselben Internetadresse liegen, ohne sich gegenseitig Daten zu überschreiben.

## Installation

1. Alle Dateien dieses Ordners zusammen auf einen Webserver mit HTTPS legen, zum Beispiel GitHub Pages:
   - `index.html`
   - `sw.js`
   - `manifest.webmanifest`
   - `favicon.ico`
   - `kw-icon-192.png`
   - `kw-icon-512.png`
   - `kw-apple-touch-icon.png`
   - `kw-favicon-32.png`
2. Die Adresse im Browser öffnen.
3. Die App installieren:
   - Android/Chrome: Menü → „App installieren“.
   - iPhone/Safari: Teilen → „Zum Home-Bildschirm“.
4. Nach dem ersten Öffnen funktioniert BARRY auch ohne Internet.

**Wichtig:** Das Repository auf GitHub ist öffentlich. Dorthin gehören nur die Dateien oben, niemals:
- Datensicherungen
- Mitgliederlisten
- Buchdateien
- Unterlagen
- Zugangspakete

## Erste Einrichtung (Staffelleitung)

1. Beim ersten Start „Ich richte BARRY für die Staffel ein (Staffelleitung/Admin)“ wählen.
   - Einmalig mit Name **Admin** und Passwort **admin** anmelden.
   - BARRY verlangt danach sofort ein eigenes Passwort.
   - Dann den Namen der Staffel eintragen, zum Beispiel „DRK Rettungshundestaffel Korbach“, und die eigene Person als Leitung anlegen.
2. Unter Organisation die Trainingsgelände der eigenen Staffel eintragen. Mehrere Orte lassen sich mit „Mehrere Orte aus Datei einlesen“ auf einmal übernehmen (GPX, KML oder JSON mit Koordinaten).
3. Fahrzeuge, Adresse und Logo für die Ausdrucke unter Verwaltung eintragen.
4. Mitglieder anlegen und ihnen über Zugangspakete den Zugang geben.

Den Namen der Staffel bitte genau und dauerhaft gleich schreiben. BARRY erkennt an ihm, welche Kalenderdateien von der eigenen Staffel stammen.

## Bücher einlesen

Bücher erhaltet ihr als Dateien (`BARRY_Buch_….json`) von der Rettungshundestaffel Region Kassel. Ob ein Buch weitergegeben wird, entscheidet die Leitung, die es erhalten hat.

So liest du ein Buch ein:
1. Wissen & Material → Unterlagen & Ausbildungshandbuch öffnen.
2. Das Buchregal öffnen.
3. Auf „Buchdatei einlesen“ tippen.

Die Bücher bleiben nur auf diesem Gerät gespeichert.

| Datei | Für wen |
|---|---|
| Band 1 Lehrbuch, Band 2 Praxisband, Trainingsbuch | Mitglieder und Ausbildende |
| Band 3 Ausbilderhandbuch, Einbändige Ausgabe | **nur Ausbildende** – nicht in Messenger-Gruppen, nicht auf GitHub |

## Kalender anderer Staffeln

Unter Organisation & Termine → Kalender → „🗓️ Kalender anderer Staffeln“ liest du die Ausbildungspläne von Kassel, Hofgeismar, Korbach, Schwalm-Eder oder weiteren Staffeln ein. Möglich sind ein BARRY-Kalender (`.json`) oder eine Kalenderdatei (`.ics`).

- Mit der Auswahl oben im Kalender zeigst du an:
  - die eigene Staffel (Hauptanzeige),
  - eine einzelne andere Staffel,
  - oder alle Staffeln zusammen.
- 🔒 Termine anderer Staffeln kannst du nur **ansehen**. Ändern oder löschen kann sie nur die Staffel selbst; Neues kommt mit ihrer nächsten Datei.
- Jede Kalenderdatei ab BARRY 3.19 trägt eine **Staffel-Kennung**. BARRY ordnet die Datei danach zu:
  - Eine Datei der eigenen Staffel wird hier abgewiesen.
  - Kommt der Plan einer anderen Staffel versehentlich über „Terminplan einlesen“, bleiben die eigenen Termine unverändert. BARRY bietet stattdessen an, ihn als fremden Kalender anzuzeigen.
- Den eigenen Plan für Nachbarstaffeln gibst du mit **„🤝 Kalender für andere Staffeln“** aus. Diese Datei enthält:
  - nur die Ansicht für Mitglieder,
  - keine Löschvermerke,
  - keine Koordinaten der Trainingsorte,
  - keinen Km-Satz,
  - keine internen Hinweise.

## Verbund-Überblick: Personal, Führung, Fahrzeuge, Material

Unter Organisation & Termine → **🤝 Verbund** sieht die Führung die Angaben aller Staffeln im Überblick, damit man sich im gemeinsamen Einsatz gegenseitig unterstützen kann:
- Kennzahlen je Staffel und als Summe Verbund: geprüfte Teams, Teams in Ausbildung, Helfer, Führungskräfte (TF/GF/ZF/VF), Ausbilder, Fahrzeuge mit Sitz- und Hundeplätzen, BOS-Funk, Sanitätsmaterial.
- Liste der Führungskräfte.
- Alle Blätter der Erfassungsliste als Tabellen: Teams, Helfer, Fahrzeuge, Sanitätsmaterial, Funk, Einsatzleitung und allgemeines Einsatzmaterial.

Wer es sieht:
- Den Reiter sehen nur die Staffelleitung und Führungskräfte (GF, ZF, VF).
- Die eigene Staffel erscheint bei Leitung und Ausbildenden. Nur deren Geräte haben den vollständigen Bestand.

Austausch:
- **📤 Verbund-Meldung ausgeben** (nur Leitung): Die Datei ist verschlüsselt und trägt die Staffel-Kennung. Sie enthält Namen, Hunde und Qualifikationen, aber kein Telefon und keine E-Mail. Das Passwort gebt ihr getrennt von der Datei weiter.
- **📥 Verbund-Datei einlesen**: Möglich sind die Verbund-Meldung einer anderen Staffel oder ihre ausgefüllte Excel-Liste „Erfassung Personal und Material“.
- **⤓ Gesamt-Excel aller Staffeln** (nur Leitung): die Erfassungsliste mit allen eingelesenen Staffeln und der Übersicht „Summe Verbund“.

Schutz der Daten:
- Angaben anderer Staffeln sind nur zum Ansehen (🔒). Neues kommt mit ihrer nächsten Datei.
- Die Angaben bleiben nur auf dem Gerät, auf dem sie eingelesen wurden. Sie gehen in keine Zugangs-, Staffel- oder Gemeinsam-Pakete.
- Namen erscheinen in BARRY wie sonst außerhalb der Verwaltung als „Vorname N.“. Vollständig stehen sie in der Gesamt-Excel.
- Die Staffel-Kennung für die Listen ergibt sich aus dem Staffelnamen. Ändern kannst du sie unter Verwaltung → Stärkemeldung & Listen.

## Unterlagen

Unterlagenpakete (ZIP) liest du über „📦 Unterlagenpaket einlesen“ ein. Die mitgegebenen Angaben werden übernommen, auch wenn die Unterlage in der eigenen Bibliothek noch nicht verzeichnet ist: Titel, Ordner, Art, Herausgeber und Stand.

Eigene Unterlagen gibst du mit „📤 Meine Unterlagen weitergeben“ weiter.

Unterlagen mit dem Vermerk „Nur für den Dienstgebrauch“ werden nicht weitergegeben. Das gilt insbesondere für den Fachfragenkatalog des DRK.

## Hund im Ruhestand oder ausgeschieden

Im Hunde-Fenster unter **Status** stehen zur Wahl:
- aktiv
- im Ruhestand (Rente)
- ausgeschieden (z. B. abgegeben, verstorben)
- inaktiv / archiviert

Dazu gehört ein Datum „seit“. Für die Prüfungen eines Hundes im Ruhestand oder eines ausgeschiedenen Hundes mahnt BARRY keine Wiederholung mehr an; dort steht dann „Wiederholung entfällt“. Die Nachweise bleiben erhalten. Mit „♻️ Wiederherstellen“ wird der Hund wieder aktiv.

## Gerät zurücksetzen

Den Knopf gibt es unter Mein Profil, unter Verwaltung → Datensicherung und am Anmeldebildschirm.

Zur Wahl stehen zwei Umfänge:
- **Nur den BARRY-Bestand:** Personen, Hunde, Termine, Trainings, Anmeldung und Sicherheitskopien.
- **Alles von BARRY auf diesem Gerät:** zusätzlich Unterlagen, Anlagen, Bücher, Trainingstagebuch, Übungsrad-Stand und Offline-Speicher.

So ist es abgesichert:
- Bestätigt wird durch Eintippen von LÖSCHEN und eine letzte Rückfrage.
- Die Leitung bekommt vorher „Bestand jetzt sichern“ angeboten.
- Es wird nur diese Fassung gelöscht. Die Kasseler BARRY und andere Apps unter derselben Adresse bleiben unberührt.

## Onboarding-Mappe für neue Mitglieder

Unter **Organisation & Termine → 📘 Onboarding-Mappe** (nur Leitung) entsteht die Mappe für neue Mitglieder als Druck oder PDF (A4 quer).

- Ansprechpartner kommen aus den Rollen Staffelleitung und Bereitschaftsleitung (Name und Telefon aus Verwaltung → Personen). Nach einer Wahl genügt es, die Rollen anzupassen; die Amtsbezeichnung legst du einmal fest.
- Weitere Ansprechpartner (Kreisverband, Ortsverein) pflegst du als Liste.
- Fahrzeuge, Sanitätsmaterial und wichtige Termine der nächsten 12 Monate kommen automatisch dazu.
- Die Texte sind allgemein gehalten. Stellen mit „[bitte ergänzen]“ füllst du einmal unter „Textbausteine“ für deine Staffel aus.

Eine Übersicht aller fest eingebauten Inhalte und einlesbaren Dateien steht in der Hilfe unter „📦 Einlesepakete und Daten je Fassung“.

## Daten und Datenschutz

- Alle Daten bleiben im Browser des jeweiligen Geräts. Es gibt keinen Server und kein Konto.
- Datensicherungen regelmäßig unter Verwaltung → Datensicherung erstellen und sicher aufbewahren.
- Sicherungen, Mitgliederlisten und Zugangspakete enthalten personenbezogene Daten. Sie werden nur im nötigen Kreis weitergegeben, nicht per Messenger.

## Aktualisieren

1. Bei einer neuen Version immer **`index.html` und `sw.js` gemeinsam** ersetzen.
2. In `sw.js` die Versionsnummer in `CACHE_VERSION` hochzählen.
3. Beim nächsten Öffnen holen sich die Geräte die neue Fassung. Die gespeicherten Daten bleiben erhalten.

## Herausgeberin

Michaela Weiße, DRK Rettungshundestaffel Region Kassel.
Bei Programmierung und Aufbereitung wurde KI unterstützend eingesetzt (Claude, Anthropic).
Fachliche Quellenangaben in den Übungen und Fragen nennen weiterhin die Kasseler Unterlagen, aus denen sie stammen.
