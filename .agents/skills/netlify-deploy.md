# Netlify Deployment Skill

This skill covers the production deployment patterns for Netlify.

## Requirements
- `netlify.toml` at repo root.
- Build command: `npm run build`.
- Publish directory: `dist`.
- SPA Rewrite: `/*` -> `/index.html`.

## Best Practices
- Keep secrets in Netlify UI.
- Use `VITE_*` only for public client-safe values.
