# Lernnotizen: Broken Access Control

## IDOR
Der Server liefert ein Objekt aus, ohne den Besitzer zu prüfen.
Die User-ID kommt aus der Session oder einem geprüften Token, nie aus dem Request.

## Reichen UUIDs?
Nein. IDs stehen in URLs, Logs, Links und API-Antworten. Der Server prüft jeden Zugriff.

## 403 oder 404?
404 bei fremden Objekten verrät nicht, dass sie existieren.
403, wenn der Nutzer das Objekt kennt, die Aktion aber nicht darf.

## Mass Assignment
Nur erlaubte Felder übernehmen (Allowlist, Secure by Default).

## Zu viele Daten in der Antwort
Nur zurückgeben, was der Client braucht.

## Broken Function Level Authorization
Rollen werden auf dem Server geprüft. Ein versteckter Button schützt nicht.

## Nichts vergessen bei vielen Endpunkten
- Zentrale Middleware oder Annotation (Interceptor)
- Standardmäßig alles verbieten, Zugriff ausdrücklich freigeben
- Test, der alle Routen durchgeht und ungeschützte meldet
