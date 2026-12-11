# freebuff wisp backend

A small [wisp-js](https://github.com/MercuryWorkshop/wisp-js) server for Render.

> The repository `MercuryWorkshop/wisp` does not exist. The current Wisp server
> from Mercury Workshop is `@mercuryworkshop/wisp-js` (Node.js). `wisp-server-node`
> is deprecated. There is no `ghcr.io/mercuryworkshop/wisp` image.

## Run locally

```bash
npm ci
npm start
```

The server listens on `0.0.0.0:3000` by default. Check it with:

```bash
curl http://127.0.0.1:3000/health
```

The Wisp WebSocket endpoint is `ws://127.0.0.1:3000/` (any path that ends in `/`).

## Docker

```bash
docker build -t freebuff-wisp .
docker run --rm -p 3000:3000 freebuff-wisp
```

## Render

The live service was created with `render services create`. `render.yaml` is a
validated Blueprint for re-creating it; do not apply both to the same workspace,
because that can create a second service.

```bash
render blueprints validate render.yaml
```

Render sets `PORT` (default `10000`). The server reads `process.env.PORT`,
binds to `0.0.0.0`, and serves the HTTP health check at `/health`.

Free web services spin down after 15 minutes without HTTP requests or WebSocket
messages. The next request takes about one minute to start the service. Render
does not impose a fixed WebSocket connection timeout, but connections close
when the instance stops or deploys. Each workspace gets 750 free instance hours
per month.

The deployed frontends use the Render URL
`wss://freebuff-wisp.onrender.com/`.

No custom domain is used. is-a.dev does not allow proxy services (Terms
section 4.12), so the planned `api.freebuff.is-a.dev` domain is not active.
