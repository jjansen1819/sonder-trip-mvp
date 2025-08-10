# Matching API (Docker)

Build and run locally:
```bash
docker build -t sonder-match-api .
docker run -p 4000:4000 sonder-match-api
```

Deploy on Render/Fly/Railway:
- Use this Dockerfile as the image source.
- Expose port 4000.
- No env vars required for the demo.


## Health checks & metrics
- Health: `GET /healthz` → `{ status: "ok", uptime_ms, requests, matches }`
- Metrics: `GET /metrics` → Prometheus text format
  - `api_requests_total`
  - `api_matches_total`
  - `api_uptime_ms`

Example Render health check:
- Path: `/healthz`
- Expect JSON containing `"status":"ok"`
