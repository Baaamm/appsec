# Lektion 2: Login und Sessions

## Login
- Gleiche Fehlermeldung für unbekannte E-Mail und falsches Passwort (gegen User Enumeration)
- Versuche begrenzen (Rate Limit)

## Passwörter
Mit Argon2id oder bcrypt speichern: absichtlich langsam, mit Salt.
SHA-256 ist zu schnell und lässt sich massenhaft durchprobieren.

## Session-Cookie
- HttpOnly: JavaScript kann es nicht lesen
- Secure: nur über HTTPS
- SameSite: schränkt das Mitsenden von fremden Seiten ein (CSRF)
- Ablaufzeit setzen
- Nie die User-ID selbst als Ausweis verwenden

## Session Fixation
Nach dem Login eine neue Session-ID erzeugen.

## Logout
Die Session auf dem Server löschen, nicht nur das Cookie.

## JWT
- `verify` statt `decode`, erlaubte Algorithmen festlegen
- Der Inhalt ist nur kodiert, nicht verschlüsselt: keine Geheimnisse hineinschreiben

## Zum Wiederholen
Warum Argon2id oder bcrypt statt SHA-256? In eigenen Worten erklären.
