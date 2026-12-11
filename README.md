# Travel English Trainer V1.5

90 Vokabeln und Redewendungen, 180 zweisprachige Beispielsätze, 15 Themen, 8 Lernmodi. Eigenständige PWA auf Basis des Audit Trainers V2.4.

## GitHub Pages
1. Neues öffentliches Repository `travel-english` erstellen (nicht das Audit-Repository überschreiben).
2. ZIP entpacken und alle enthaltenen Dateien direkt ins Repository hochladen, einschließlich `.nojekyll` sofern sichtbar. Commit changes.
3. Settings → Pages → Deploy from a branch → main → / (root) → Save.
4. Nach erfolgreichem Deployment die URL `https://iso27001.github.io/travel-english/` in Safari öffnen.
5. Teilen → Zum Home-Bildschirm → Hinzufügen. App vom Home-Bildschirm starten, online auf Offline-Paket bereit warten. Flugmodus aktivieren und neu starten, um Offline-Funktion zu testen.

Lernstand wird lokal unter eigenen Travel-Schlüsseln gespeichert. Export/Import über Pfeilsymbole; Sicherung vor Löschen der Webdaten. Keine Sprachfunktion. Für Updates alle geänderten Dateien einschließlich sw.js und version.json hochladen; Versionsnummer und Cache-Namen bei jeder Veröffentlichung erhöhen. Update-Symbol in der App verwenden. iOS kann lokale Daten unter Umständen entfernen. Keine vertraulichen Daten ins öffentliche Repository hochladen.

Lesetraining: 3 Übungen; Dialoge: 4; Situationsfragen: 6. Themenfilter gilt für Vokabelmodi. Physischer iPhone-Test und GitHub-Deployment stehen aus.

## Independent App Edition
Manifest-ID, Start-URL und Scope sind fest auf /travel-english/ gesetzt. Der Service Worker akzeptiert nur diesen Scope und validiert App-ID und Release beim Installieren. Cache-Bereinigung betrifft nur Travel-Caches. Die bisherigen Travel-Lernstandsschluessel bleiben erhalten. Alle Dateien gemeinsam in main hochladen. Bei einer falschen bisherigen Home-Bildschirm-Verknuepfung diese erst nach Sicherung des Lernstands entfernen und die richtige URL erneut hinzufuegen. Keine gemeinsamen Website-Daten loeschen.

V1.5: Kartenhintergrund grün/rot nach Bewertung; nächste Karte manuell wählen.

V1.5: 300 vocabulary entries; existing IDs retained.


## V1.6 Offline Dictionary
315 lokale Eintraege, DE/EN-Suche, automatisch vorab erzeugte IPA, lokale Browserstimmen. Keine externen APIs. Unbekannte Woerter werden nicht uebersetzt.

## V1.7 Hybrid Dictionary
Local-first search; select input language for online fallback. MyMemory and Free Dictionary API receive search terms, without keys. Online results are cached in localStorage. Cards with a translated example can be saved under Meine Vokabeln. Missing examples are not invented. Online services may be unavailable or rate-limited. Local voice required. Custom cards and dictionary cache are device-local and not included in the existing learning-state export. Approximate reading aid is rule-based, not authoritative. No live service or iPhone test performed.


V1.8: 16 Reise-Dialoge, 22 Situationsfragen. Neue Reise-Dialoge mit aufklappbarer deutscher Uebersetzung.
