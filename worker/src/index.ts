export interface Env {}

/**
 * Cultural Pulse Worker (Phase 1)
 * - GET /api/health
 * - CORS enabled for local dev + Pages
 */
export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    // CORS preflight
    if (request.method === "OPTIONS") {
      return cors(new Response(null, { status: 204 }));
    }

    // Health endpoint
    if (url.pathname === "/api/health" && request.method === "GET") {
      return cors(
        json({
          ok: true,
          service: "cultural-pulse-worker",
          timestamp: new Date().toISOString(),
        })
      );
    }

    // 404 fallback
    return cors(
      json(
        {
          ok: false,
          error: "Not found",
          hint: "Try GET /api/health",
          path: url.pathname,
        },
        404
      )
    );
  },
};

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

function cors(res: Response): Response {
  const headers = new Headers(res.headers);
  headers.set("access-control-allow-origin", "*");
  headers.set("access-control-allow-methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
  headers.set("access-control-allow-headers", "content-type,authorization");
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
}