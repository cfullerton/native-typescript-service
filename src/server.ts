import { createServer } from "node:http";

type ServiceStatus = {
  status: "ok";
  runtime: string;
  time: string;
};

const port = Number(process.env.PORT ?? 3000);

const server = createServer((request, response) => {
  if (request.url !== "/health") {
    response.writeHead(404, { "content-type": "application/json" });
    response.end(JSON.stringify({ error: "not found" }));
    return;
  }

  const status: ServiceStatus = {
    status: "ok",
    runtime: process.version,
    time: new Date().toISOString(),
  };

  response.writeHead(200, { "content-type": "application/json" });
  response.end(JSON.stringify(status));
});

server.listen(port, () => {
  console.log(`listening on http://localhost:${port}`);
});
