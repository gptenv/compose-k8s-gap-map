# Compose to Kubernetes Gap Map

Map normalized Docker Compose services to Kubernetes resource sketches and migration gaps.

**Paid endpoint (paused):** `POST /v1/map` — 0.04 USDC on Base through x402. This route currently returns HTTP 503 until a safe Base payout address is configured.
**Free example:** `GET /example` · **Health:** `GET /health` · **OpenAPI:** `GET /openapi.json` · **x402 discovery:** `GET /.well-known/x402`

Supply output from docker compose config --format json. The report is a migration sketch and does not deploy a cluster.

## Try the free example

```sh
curl -sS https://compose-k8s-gap-map.defcronyke.workers.dev/example
```

The paid route currently fails closed with HTTP 503 while the payout address is being rotated. Do not send a payment until the endpoint is re-enabled and its quote shows the reviewed recipient.

## Development

```sh
npm ci
npm run check
npm run deploy
```

Set the public Base USDC recipient in the Worker secret `PAY_TO` before deployment. The paid route fails closed if it is not configured. Never commit secrets.

Support: jeremy@jeremycarter.ca
