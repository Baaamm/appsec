# Lab: Rechnungs-App mit absichtlicher Lücke

**Nie öffentlich erreichbar machen.** Die App ist absichtlich verwundbar.

## Aufbau
- `backend/`: API in TypeScript, ohne Pakete
- `frontend/`: eine HTML-Seite, von nginx ausgeliefert, leitet `/api/` ans Backend
- `k8s/`: Deployments und Services
- `tests/`: `smoke.sh` (läuft die App?) und `security.sh` (ist die Lücke zu?)

## Die Action, Schritt für Schritt
| Befehl | Bedeutung |
|---|---|
| `npm test` | Unit-Tests des Backends |
| `kind create cluster` | Kubernetes-Cluster im GitHub-Runner starten |
| `docker build` | Image aus dem Dockerfile bauen |
| `kind load docker-image` | Image in den Cluster kopieren |
| `kubectl apply -f lab/k8s/` | Deployments und Services anlegen |
| `kubectl rollout status` | warten, bis die Pods bereit sind |
| `kubectl port-forward` | Port 8080 des Runners mit dem Frontend verbinden |

## Deine Aufgabe
Die Action ist am Anfang rot: `security.sh` findet die IDOR-Lücke.
Behebe sie in `backend/src/invoices.ts`, bis die Action grün ist.

## Später
Postgres und Keycloak.
