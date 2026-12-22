export const config = { path: "/api/tmdb/*" };

export default async function handler(request: Request) {
  if (request.method !== "GET") {
    return new Response(null, { status: 405, headers: { Allow: "GET" } });
  }

  const url = new URL(request.url);
  const path = url.pathname.slice("/api/tmdb".length);
  if (!/^\/(?:discover\/movie|search\/movie|movie\/[0-9]+)$/.test(path)) {
    return new Response(null, { status: 404 });
  }

  const token = process.env.TMDB_ACCESS_TOKEN;
  if (!token) {
    return Response.json({ code: "TMDB_NOT_CONFIGURED" }, { status: 503 });
  }

  const upstream = new URL(`https://api.themoviedb.org/3${path}`);
  upstream.search = url.search;
  upstream.searchParams.delete("api_key");

  try {
    const response = await fetch(upstream, {
      headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
      redirect: "error",
    });
    return new Response(response.body, {
      status: response.status,
      headers: { "Content-Type": "application/json" },
    });
  } catch {
    return Response.json({ error: "Movie service is unavailable" }, { status: 502 });
  }
}
