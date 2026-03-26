# Netlify Custom Domain Setup

Follow these steps to connect your own domain (e.g., `indirajeet.dev`) to your portfolio.

## Step 1: Add Domain in Netlify
1. Go to your site dashboard in Netlify.
2. Navigate to **Site configuration** > **Domain management**.
3. Click **Add a domain** and enter your purchased domain name.
4. Verify ownership as prompted.

## Step 2: Configure DNS
If your domain is registered with another provider (GoDaddy, Namecheap, etc.):
- **Option A (Recommended): Netlify DNS**
  - Point your domain's Name Servers to Netlify's servers (provided in the dashboard).
- **Option B: External DNS**
  - Create an **A record** pointing `@` (apex) to `75.2.60.5`.
  - Create a **CNAME record** pointing `www` to your `[your-site].netlify.app`.

## Step 3: HTTPS & Primary Domain
- Netlify will automatically provision a **Let's Encrypt SSL certificate**. This may take a few hours after DNS propagation.
- Set your preferred version (e.g., the apex domain) as the **Primary domain**. Netlify will automatically redirect other aliases to it.

## Recommended Domain Names
- `indirajeetnarayan.com` (Professional)
- `indirajeet.dev` (Short / Tech-focused)
- `narayan.tech` (Memorable)
