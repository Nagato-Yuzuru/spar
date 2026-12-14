import { exports } from "cloudflare:workers";
import { expect, test } from "vite-plus/test";

test.each(["/-/livez", "/-/readyz"])("GET %s reports ok", async (path) => {
  const response = await exports.default.fetch(`https://spar.test${path}`);

  expect(response.status).toBe(200);
  expect(await response.text()).toBe("ok");
});

test("unknown API paths return 404", async () => {
  const response = await exports.default.fetch("https://spar.test/api/nope");

  expect(response.status).toBe(404);
});
