# coffee_commerce_frontend

Next.js storefront for Naulomatic coffee commerce.

## Local setup

```bash
npm install
npm run dev
```

App runs on `http://localhost:3100` and proxies `/api` + `/uploads` to `http://localhost:4100`.

## Deploy on Vercel

1. Import this repo into Vercel.
2. Set the build environment variable:

| Variable | Value |
| --- | --- |
| `BACKEND_URL` | `https://your-api.onrender.com` (no trailing slash) |

`BACKEND_URL` is read at build time by `next.config.mjs` for API and upload rewrites.

3. Deploy.
4. Put the Vercel URL into the backend `CLIENT_ORIGIN` on Render, then redeploy or restart the API.

## Images

- Static shop imagery lives in `public/images` and `public/videos` and is served by Vercel.
- Hero video/poster and admin uploads come from the backend `/uploads` path (rewritten to Render).
