// Cloudflare Pages runs this for /v and /v/ only (vercel.json did the same on Vercel). Old links carry the
// id in the query, ?id=…; the page itself lives at /v/<id>/. Without it the request falls through to the
// static files.
export function onRequest({ request, next }) {
  const url = new URL(request.url);
  const value = url.searchParams.get("id");
  return value
    ? Response.redirect(new URL(`/v/${encodeURIComponent(value)}/`, url), 308)
    : next();
}
