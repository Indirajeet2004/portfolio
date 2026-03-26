---
description: Build and verify the Seasonal Gothic Archive portfolio
---

# Build Workflow

1. Update portfolio data in `src/data/portfolioData.ts`.
2. Verify `netlify.toml` and `.env.example`.
3. Run build to check for compilation errors.
// turbo
4. npm run build
5. Verify that `dist/index.html` contains the hidden form.
6. Push to GitHub for Netlify auto-deploy.
