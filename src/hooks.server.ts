import type { Handle } from "@sveltejs/kit";

// Security headers sent with every response rendered by SvelteKit (pages,
// endpoints, redirects). Static files served directly by Netlify get the same
// set from the [[headers]] block in netlify.toml — keep the two in sync.
const SECURITY_HEADERS: Record<string, string> = {
  "Strict-Transport-Security": "max-age=31536000",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "SAMEORIGIN",
  "Permissions-Policy":
    'camera=(), microphone=(), geolocation=(), payment=(self "https://checkout.stripe.com")',
};

export const handle: Handle = async ({ event, resolve }) => {
  // Fill the %lang% placeholder in app.html with the URL's language
  const lang = event.params.lang ?? "en";
  const response = await resolve(event, {
    transformPageChunk: ({ html }) => html.replace("%lang%", lang),
  });

  for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
    if (!response.headers.has(name)) {
      response.headers.set(name, value);
    }
  }
  return response;
};
