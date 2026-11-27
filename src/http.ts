import express from "express";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { createServer, VERSION } from "./server.js";

const app = express();
app.use(express.json({ limit: "200kb" }));

// Stateless: a fresh server + transport per request (scales to zero on Cloud Run).
app.post("/mcp", async (req, res) => {
  const server = createServer();
  const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
  res.on("close", () => { transport.close(); server.close(); });
  try {
    await server.connect(transport);
    await transport.handleRequest(req, res, req.body);
  } catch (e) {
    console.error(e);
    if (!res.headersSent) res.status(500).json({ jsonrpc: "2.0", error: { code: -32603, message: "Internal error" }, id: null });
  }
});
const notAllowed = (_req: express.Request, res: express.Response) =>
  res.status(405).json({ jsonrpc: "2.0", error: { code: -32000, message: "Method not allowed" }, id: null });
app.get("/mcp", notAllowed);
app.delete("/mcp", notAllowed);

app.get("/", (_req, res) =>
  res.type("text/plain").send(`Blustripes Books & Tax MCP server v${VERSION}\nConnect your AI app to: <this-url>/mcp\nhttps://www.blu-stripes.com`),
);

const port = Number(process.env.PORT ?? 8080);
app.listen(port, () => console.log(`listening on :${port}/mcp`));
