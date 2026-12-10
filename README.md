# Audit English Trainer V2.4 – iPhone Edition

## GitHub Pages (einmalig)
1. ZIP entpacken. Auf github.com anmelden und ein neues Repository `audit-english` erstellen. Für GitHub Free ein öffentliches Repository verwenden. Keine vertraulichen Unternehmensdaten hochladen.
2. Add file > Upload files: index.html, sw.js, manifest.webmanifest, alle drei PNG-Dateien und optional README.md sowie .nojekyll direkt im Repository-Hauptverzeichnis hochladen (nicht den ZIP-Ordner). Commit changes.
3. Settings > Pages > Build and deployment > Deploy from a branch. Branch main, Ordner / (root), Save.
4. Auf die erfolgreiche Bereitstellung warten. Die angezeigte HTTPS-Adresse öffnen, typischerweise https://BENUTZERNAME.github.io/audit-english/ . Enforce HTTPS aktivieren, sofern verfügbar.

## iPhone
1. HTTPS-Adresse in Safari öffnen. Warten, bis Offline-Paket bereit angezeigt wird.
2. Teilen > Zum Home-Bildschirm > Hinzufügen (gegebenenfalls Als Web-App öffnen aktivieren).
3. App über das neue Symbol öffnen, online erneut auf Offline-Paket bereit warten.
4. Flugmodus aktivieren, App schließen und neu öffnen. Lernkarten und Satzbau testen. Falls dies fehlschlägt, online erneut öffnen und Speicher/Browser prüfen.

## Lernstand
Lernstand sichern exportiert JSON; über Dateien sichern. Lernstand laden importiert die Datei und ersetzt nach Bestätigung den bisherigen Stand. Lokale Daten sind an Browser/App und Webadresse gebunden; alte HTML-Dateien übertragen ihren Stand nicht automatisch. iOS kann lokale Daten bei Speicherknappheit oder beim Löschen von Websitedaten entfernen. Regelmäßig exportieren. Keine Lernstände an GitHub hochladen.

## Updates
Vor Updates Lernstand sichern. Dateien im selben Repository ersetzen. Bei Änderungen die CACHE-Konstante in sw.js auf eine neue Version setzen. App online öffnen, dann erneut starten. Offline-Funktion prüfen.

## Datenschutz und Grenzen
Kein Backend, keine Analyse- oder Tracking-Skripte, keine externen Bibliotheken. GitHub erhält normale HTTP-Zugriffsdaten. Das öffentliche Repository enthält die Lerninhalte, nicht den lokal gespeicherten Lernstand. Beispielsätze sind Übungsbeispiele. Ein echter iPhone-Test steht aus.

## V2.4
Kopfbereich entfernt, Abstaende reduziert. Bestehende Webadresse und Lernstand bleiben unveraendert.

Version 2.4: Kompakte Symbolbuttons mit zugänglichen Beschriftungen.

## Updateverwaltung V2.4
Alle Dateien inklusive version.json ins bestehende Repository hochladen. Die App zeigt unten die aktive Version und eine manuelle Updateprüfung (Kreispfeil). Beim Start und bei Rückkehr in die App wird automatisch geprüft. Ist ein neuer Worker bereit, erscheint ein Download-Symbol; antippen, um ihn zu aktivieren. Der Lernstand bleibt bei gleicher URL und unverändertem lokalen Speicher erhalten. Beim erstmaligen Wechsel von V2.3 kann ein erneuter Online-Start nötig sein, da der alte Worker noch keine Updateoberfläche besitzt. Vorher Lernstand exportieren. Bei zukünftigen Releases APP_VERSION, version.json und CACHE gemeinsam erhöhen. GitHub-Deployment vollständig abwarten. Offline- und Updateverhalten auf dem iPhone testen.
