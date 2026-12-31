# Lektion 1: Broken Access Control

## Worum geht es?
- **Authentifizierung** prüft, *wer* du bist.
- **Autorisierung** prüft, *was* du darfst.

Broken Access Control heißt: Die zweite Prüfung fehlt oder ist falsch.
Sie steht auf Platz 1 der OWASP Top 10.

## Die Übung
`invoice-service.js` liefert Rechnungen aus. Darin steckt eine Schwachstelle.

Beantworte zuerst:
1. Was ist die Schwachstelle?
2. Wie nutzt du sie aus?
3. Wie behebst du sie, und wie verhinderst du, dass sie zurückkommt?

Dann behebe sie.

## Befehle
Du brauchst Node.js ab Version 20. Pakete musst du nicht installieren.

In den Ordner der Lektion wechseln:

    cd lektionen/01-broken-access-control

Die Tests starten:

    node --test

Am Anfang schlägt ein Test fehl. Das ist Absicht. Ziel: alle Tests grün.
