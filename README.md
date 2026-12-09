# Compose to Kubernetes Gap Map

Map normalized Docker Compose services to Kubernetes resource sketches and migration gaps.

**Paid endpoint:** `POST /v1/map` — 0.04 USDC on Base through x402.
**Free example:** `GET /example` · **Health:** `GET /health` · **OpenAPI:** `GET /openapi.json` · **x402 discovery:** `GET /.well-known/x402`

Supply output from docker compose config --format json. The report is a migration sketch and does not deploy a cluster.

## Try the free example

```sh
curl -sS https://compose-k8s-gap-map.defcronyke.workers.dev/example
```

An unsigned request to the paid route returns the x402 quote without charging. Use a funded wallet only after reviewing the amount, network and recipient shown in the response.

## Development

```sh
npm ci
npm run check
npm run deploy
```

Set the public Base USDC recipient in the Worker secret `PAY_TO` before deployment. The paid route fails closed if it is not configured. Never commit secrets.

Support: jeremy@jeremycarter.ca
