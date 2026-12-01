# Patient Lookup

The frontend Worker serves the lookup page and the JSON API. It calls the private data Worker through a Cloudflare service binding. The data Worker is the only Worker with access to the D1 `patients` table.

[Open the deployed Patient Lookup](https://isa-lecture12-patients-frontend.kevyn-anthoni.workers.dev/)

## Run locally

```sh
npm ci
npm run db:migrate:local
npm run dev
```

Open `http://localhost:8787`.

## API

Send `POST /api/patients/lookup` with an `application/json` body. Lookup matches the full name, ignores ASCII letter case, and trims surrounding whitespace.

```sh
curl -s http://localhost:8787/api/patients/lookup \
  -H 'Content-Type: application/json' \
  --data '{"name":"Sara Brown"}'
```

```json
{"patients":[{"patientid":1,"name":"Sara Brown","DoB":"1992-05-14"}]}
```

If multiple records share the name, the response includes each match. The API returns `404` for no match, `400` for invalid JSON or a missing or invalid name, `405` for the wrong method, `415` for the wrong media type, and `503` when the data Worker cannot complete the lookup.

## Deploy to Cloudflare

If Wrangler needs authentication, run `npx wrangler login` first.

```sh
npm run deploy
```

The deploy script deploys the data Worker with its D1 binding, applies migrations to D1, and deploys the frontend Worker. Wrangler prints the public frontend URL. The site and API are public and contain the three provided demo records.
