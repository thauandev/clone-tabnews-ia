// @vitest-environment node
import { createServer } from "node:http";
import next from "next";
import { afterAll, beforeAll, expect, test } from "vitest";

// Sobe o Next.js em uma porta livre, para o teste não depender de um servidor
// já em execução nem de um build anterior.
// A pasta própria evita conflito com o lock de um `npm run dev` aberto.
process.env.NEXT_DIST_DIR = ".next/vitest";
const app = next({ dev: true });
let server;
let baseUrl;

beforeAll(async () => {
  await app.prepare();
  server = createServer(app.getRequestHandler());
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
}, 60_000);

afterAll(async () => {
  server?.closeAllConnections();
  await new Promise((resolve) => (server ? server.close(resolve) : resolve()));
  await app.close();
});

test("GET / retorna status 200", async () => {
  const response = await fetch(`${baseUrl}/`);

  expect(response.status).toBe(200);
}, 60_000);

test("GET em um endereço que não existe retorna status 404", async () => {
  const response = await fetch(`${baseUrl}/endereco-que-nao-existe`);

  expect(response.status).toBe(404);
}, 60_000);
