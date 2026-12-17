// Cloudflare Pages runs this for /p and /p/ only (vercel.json did the same on Vercel). Old links carry the
// name in the query, ?name=…; the page itself lives at /p/<name>/. Without it the request falls through to the
// static files.
export function onRequest({ request, next }) {
  const url = new URL(request.url);
  const value = url.searchParams.get("name");
  return value
    ? Response.redirect(new URL(`/p/${encodeURIComponent(value)}/`, url), 308)
    : next();
}
