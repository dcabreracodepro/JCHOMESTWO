// Permissive CORS headers for server routes called cross-origin (e.g. the
// GitHub Pages static marketing site posting to the live app's booking API).
export const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export function corsOptions() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export function corsJson(body, init = {}) {
  return Response.json(body, {
    ...init,
    headers: { ...CORS_HEADERS, ...(init.headers || {}) },
  });
}