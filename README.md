# IYAABA webapp

Testversie van de webapp van Stichting IYAABA.

Live: https://belovedshakir-lab.github.io/iyaaba-app/

## Ledensysteem

- Database en login: Supabase-project `iyaaba` (eu-central-1).
- `iy-backend.js`: verbinding met Supabase (publishable key, beveiligd met Row Level Security).
- `scan.html`: passen scannen bij de ingang (rol scanner of beheer).
- `beheer.html`: ledenbeheer voor het bestuur (rol beheer).
- Edge functions: `mollie-create-payment` en `mollie-webhook`. Werken zodra het geheim `MOLLIE_API_KEY` in Supabase is ingesteld.
