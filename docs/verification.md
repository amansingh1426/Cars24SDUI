# Verification

Use Node 22.18+ and run `npm ci && npm test && npm run typecheck`. Start `node scripts/config-server.mjs` and inspect `curl http://127.0.0.1:8080/v1/home`. This endpoint is for local preview. The renderer uses the bundled v1 file.

Build the web demo with `docker build -t sdui . && docker run -p 8080:80 sdui` after stopping the preview endpoint. Compare the rendered page with the screenshots. Next, add signed remote configuration, caching and screenshot regression checks.
