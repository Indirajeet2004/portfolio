# Netlify Forms Skill

This skill handles form submission logic in a React SPA on Netlify.

## Implementation
1. **Static Detection**: Include a hidden `<form>` in `index.html`.
2. **React Logic**: Use `fetch` with `application/x-www-form-urlencoded`.
3. **Spam Protection**: Always include a `bot-field` (honeypot).

## Field Naming
- Use `name="email"` for automatic Reply-To functionality in Netlify notifications.
