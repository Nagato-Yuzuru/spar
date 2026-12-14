// Probe paths follow the Kubernetes /livez and /readyz names under a /-/
// prefix (as in Prometheus' /-/healthy), kept apart from the /api/* surface.
// readyz will check the Worker's dependencies once it has any.
const PROBE_PATHS = new Set(["/-/livez", "/-/readyz"]);

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (PROBE_PATHS.has(url.pathname)) {
      return new Response("ok");
    }
    return new Response("Not Found", { status: 404 });
  },
} satisfies ExportedHandler<Env>;
