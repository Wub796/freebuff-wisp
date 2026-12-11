# freebuff wisp backend

A small [wisp-js](https://github.com/MercuryWorkshop/wisp-js) server for Koyeb.

> The repository `MercuryWorkshop/wisp` does not exist. The current Wisp server
> from Mercury Workshop is `@mercuryworkshop/wisp-js` (Node.js). `wisp-server-node`
> is deprecated. There is no `ghcr.io/mercuryworkshop/wisp` image.

## Run locally

```bash
npm ci
npm start
```

The server listens on `0.0.0.0:3000`. Check it with:

```bash
curl http://127.0.0.1:3000/health
```

The Wisp WebSocket endpoint is `ws://127.0.0.1:3000/` (any path that ends in `/`).

## Docker

```bash
docker build -t freebuff-wisp .
docker run --rm -p 3000:3000 freebuff-wisp
```

## Koyeb

Use the Dockerfile builder with HTTP port `3000`, route `/` to port `3000`,
health check `GET /health` on port `3000`, one `free` instance in `fra` or `was`.
Set `api.freebuff.is-a.dev` as the custom domain and point its CNAME at the
`<org-id>.cname.koyeb.app` value that Koyeb shows for your organization.

See `../KOYEB.md` for dashboard and CLI steps.
