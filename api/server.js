// // // import express from "express";
// // // import dotenv from "dotenv";
// // // import fetch from "node-fetch";
// // // import querystring from "querystring";

// // // dotenv.config();
// // // const app = express();
// // // app.use(express.json());

// // // let xeroTokens = null; // store tokens in memory for POC

// // // /* -------------------- OAuth Step 1: Connect -------------------- */
// // // app.get("/connect", (req, res) => {
// // //   const authUrl =
// // //     "https://login.xero.com/identity/connect/authorize?" +
// // //     querystring.stringify({
// // //       response_type: "code",
// // //       client_id: process.env.XERO_CLIENT_ID,
// // //       redirect_uri: process.env.XERO_REDIRECT_URI,
// // //       scope: process.env.XERO_SCOPES,
// // //       state: "poc123",
// // //     });
// // //   res.redirect(authUrl);
// // // });

// // // /* -------------------- OAuth Step 2: Callback -------------------- */
// // // app.get("/callback", async (req, res) => {
// // //   const code = req.query.code;
// // //   if (!code) {
// // //     return res.status(400).send("No code returned from Xero");
// // //   }

// // //   const tokenRes = await fetch("https://identity.xero.com/connect/token", {
// // //     method: "POST",
// // //     headers: {
// // //       "Content-Type": "application/x-www-form-urlencoded",
// // //       Authorization:
// // //         "Basic " +
// // //         Buffer.from(
// // //           process.env.XERO_CLIENT_ID + ":" + process.env.XERO_CLIENT_SECRET
// // //         ).toString("base64"),
// // //     },
// // //     body: querystring.stringify({
// // //       grant_type: "authorization_code",
// // //       code: code,
// // //       redirect_uri: process.env.XERO_REDIRECT_URI,
// // //     }),
// // //   });

// // //   const tokenData = await tokenRes.json();
// // //   if (tokenData.error) {
// // //     return res.status(400).json(tokenData);
// // //   }

// // //   xeroTokens = tokenData;
// // //   res.send("✅ Xero connected! You can now call /getInvoices");
// // // });

// // // /* -------------------- Example API Call -------------------- */
// // // app.get("/getInvoices", async (req, res) => {
// // //   if (!xeroTokens?.access_token) {
// // //     return res.status(401).send("Not connected to Xero. Visit /connect first.");
// // //   }

// // //   // Get tenant ID
// // //   const connRes = await fetch("https://api.xero.com/connections", {
// // //     headers: { Authorization: `Bearer ${xeroTokens.access_token}` },
// // //   });
// // //   const connections = await connRes.json();
// // //   if (!connections.length) {
// // //     return res.status(400).send("No Xero organisation connected.");
// // //   }
// // //   const tenantId = connections[0].tenantId;

// // //   // Call invoices API
// // //   const invoicesRes = await fetch(
// // //     "https://api.xero.com/api.xro/2.0/Invoices?Statuses=AUTHORISED",
// // //     {
// // //       headers: {
// // //         Authorization: `Bearer ${xeroTokens.access_token}`,
// // //         "Xero-tenant-id": tenantId,
// // //         Accept: "application/json",
// // //       },
// // //     }
// // //   );
// // //   const invoices = await invoicesRes.json();
// // //   res.json(invoices);
// // // });

// // // /* -------------------- Start server -------------------- */
// // // app.listen(process.env.PORT || 3000, () => {
// // //   console.log(`Server running on ${process.env.HOST}`);
// // // });

// // // import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
// // // import { SSEServerTransport } from "@modelcontextprotocol/sdk/server/sse.js";
// // // import express from "express";
// // // import fetch from "node-fetch";
// // // import dotenv from "dotenv";

// // // dotenv.config();
// // // const app = express();
// // // app.use(express.json());

// // // let xeroTokens = null;
// // // const server = new McpServer({ name: "xero-mcp", version: "1.0.0" });

// // // server.tool(
// // //   "getInvoices",
// // //   { status: { type: "string", required: false } },
// // //   async ({ status }) => {
// // //     if (!xeroTokens?.access_token) {
// // //       return {
// // //         content: [
// // //           { type: "text", text: "Not connected. Visit /connect first." },
// // //         ],
// // //       };
// // //     }

// // //     const connRes = await fetch("https://api.xero.com/connections", {
// // //       headers: { Authorization: `Bearer ${xeroTokens.access_token}` },
// // //     });
// // //     const connections = await connRes.json();
// // //     if (!connections.length) {
// // //       return { content: [{ type: "text", text: "No org connected" }] };
// // //     }

// // //     const tenantId = connections[0].tenantId;
// // //     const url = status
// // //       ? `https://api.xero.com/api.xro/2.0/Invoices?Statuses=${status}`
// // //       : `https://api.xero.com/api.xro/2.0/Invoices`;

// // //     const invoicesRes = await fetch(url, {
// // //       headers: {
// // //         Authorization: `Bearer ${xeroTokens.access_token}`,
// // //         "Xero-tenant-id": tenantId,
// // //         Accept: "application/json",
// // //       },
// // //     });

// // //     const invoices = await invoicesRes.json();
// // //     return { content: [{ type: "json", json: invoices }] };
// // //   }
// // // );

// // // /* SSE transport */
// // // const transports = {};
// // // app.get("/sse", async (req, res) => {
// // //   const transport = new SSEServerTransport("/messages", res);
// // //   transports[transport.sessionId] = transport;
// // //   res.on("close", () => delete transports[transport.sessionId]);
// // //   await server.connect(transport);
// // // });

// // // app.post("/messages", express.json(), async (req, res) => {
// // //   const sessionId = req.query.sessionId;
// // //   const transport = transports[sessionId];
// // //   if (!transport) {
// // //     res.status(400).send("No transport for sessionId");
// // //     return;
// // //   }
// // //   await transport.handlePostMessage(req, res);
// // // });

// // // /* Keep your existing OAuth routes here: /connect, /callback */

// // // app.listen(process.env.PORT || 3000, () => {
// // //   console.log(`Server running at ${process.env.HOST}`);
// // // });

// // import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
// // import { SSEServerTransport } from "@modelcontextprotocol/sdk/server/sse.js";
// // import express from "express";
// // import fetch from "node-fetch";
// // import querystring from "querystring";
// // import dotenv from "dotenv";

// // dotenv.config();
// // const app = express();
// // app.use(express.json());

// // let xeroTokens = null; // store tokens in memory for POC

// // /* -------------------- OAuth Step 1: Connect -------------------- */
// // app.get("/connect", (req, res) => {
// //   const authUrl =
// //     "https://login.xero.com/identity/connect/authorize?" +
// //     querystring.stringify({
// //       response_type: "code",
// //       client_id: process.env.XERO_CLIENT_ID,
// //       redirect_uri: process.env.XERO_REDIRECT_URI,
// //       scope: process.env.XERO_SCOPES,
// //       state: "poc123",
// //     });
// //   res.redirect(authUrl);
// // });

// // /* -------------------- OAuth Step 2: Callback -------------------- */
// // app.get("/callback", async (req, res) => {
// //   const code = req.query.code;
// //   if (!code) {
// //     return res.status(400).send("No code returned from Xero");
// //   }

// //   const tokenRes = await fetch("https://identity.xero.com/connect/token", {
// //     method: "POST",
// //     headers: {
// //       "Content-Type": "application/x-www-form-urlencoded",
// //       Authorization:
// //         "Basic " +
// //         Buffer.from(
// //           process.env.XERO_CLIENT_ID + ":" + process.env.XERO_CLIENT_SECRET
// //         ).toString("base64"),
// //     },
// //     body: querystring.stringify({
// //       grant_type: "authorization_code",
// //       code: code,
// //       redirect_uri: process.env.XERO_REDIRECT_URI,
// //     }),
// //   });

// //   const tokenData = await tokenRes.json();
// //   if (tokenData.error) {
// //     return res.status(400).json(tokenData);
// //   }

// //   xeroTokens = tokenData;
// //   res.send("✅ Xero connected! You can now call /getInvoices or use MCP");
// // });

// // /* -------------------- REST: Get Invoices -------------------- */
// // app.get("/getInvoices", async (req, res) => {
// //   if (!xeroTokens?.access_token) {
// //     return res.status(401).send("Not connected to Xero. Visit /connect first.");
// //   }

// //   // Get tenant ID
// //   const connRes = await fetch("https://api.xero.com/connections", {
// //     headers: { Authorization: `Bearer ${xeroTokens.access_token}` },
// //   });
// //   const connections = await connRes.json();
// //   if (!connections.length) {
// //     return res.status(400).send("No Xero organisation connected.");
// //   }
// //   const tenantId = connections[0].tenantId;

// //   const status = req.query.status || "AUTHORISED";

// //   // Call invoices API
// //   const invoicesRes = await fetch(
// //     `https://api.xero.com/api.xro/2.0/Invoices?Statuses=${status}`,
// //     {
// //       headers: {
// //         Authorization: `Bearer ${xeroTokens.access_token}`,
// //         "Xero-tenant-id": tenantId,
// //         Accept: "application/json",
// //       },
// //     }
// //   );
// //   const invoices = await invoicesRes.json();
// //   res.json(invoices);
// // });

// // /* -------------------- MCP Server Setup -------------------- */
// // const server = new McpServer({ name: "xero-mcp", version: "1.0.0" });

// // server.tool(
// //   "getInvoices",
// //   { status: { type: "string", required: false } },
// //   async ({ status }) => {
// //     if (!xeroTokens?.access_token) {
// //       return {
// //         content: [
// //           { type: "text", text: "Not connected. Visit /connect first." },
// //         ],
// //       };
// //     }

// //     const connRes = await fetch("https://api.xero.com/connections", {
// //       headers: { Authorization: `Bearer ${xeroTokens.access_token}` },
// //     });
// //     const connections = await connRes.json();
// //     if (!connections.length) {
// //       return { content: [{ type: "text", text: "No org connected" }] };
// //     }

// //     const tenantId = connections[0].tenantId;
// //     const url = status
// //       ? `https://api.xero.com/api.xro/2.0/Invoices?Statuses=${status}`
// //       : `https://api.xero.com/api.xro/2.0/Invoices`;

// //     const invoicesRes = await fetch(url, {
// //       headers: {
// //         Authorization: `Bearer ${xeroTokens.access_token}`,
// //         "Xero-tenant-id": tenantId,
// //         Accept: "application/json",
// //       },
// //     });

// //     const invoices = await invoicesRes.json();
// //     return { content: [{ type: "json", json: invoices }] };
// //   }
// // );
// // server.tool("getContacts", async () => {
// //   if (!xeroTokens?.access_token) {
// //     return {
// //       content: [{ type: "text", text: "Not connected. Visit /connect first." }],
// //     };
// //   }

// //   const connRes = await fetch("https://api.xero.com/connections", {
// //     headers: { Authorization: `Bearer ${xeroTokens.access_token}` },
// //   });
// //   const connections = await connRes.json();
// //   if (!connections.length) {
// //     return { content: [{ type: "text", text: "No org connected" }] };
// //   }

// //   const tenantId = connections[0].tenantId;

// //   const contactsRes = await fetch("https://api.xero.com/api.xro/2.0/Contacts", {
// //     headers: {
// //       Authorization: `Bearer ${xeroTokens.access_token}`,
// //       "Xero-tenant-id": tenantId,
// //       Accept: "application/json",
// //     },
// //   });
// //   const contacts = await contactsRes.json();
// //   return { content: [{ type: "json", json: contacts }] };
// // });

// // /* -------------------- SSE Transport -------------------- */
// // const transports = {};
// // app.get("/sse", async (req, res) => {
// //   const transport = new SSEServerTransport("/messages", res);
// //   transports[transport.sessionId] = transport;
// //   res.on("close", () => delete transports[transport.sessionId]);
// //   await server.connect(transport);
// // });

// // app.post("/messages", express.json(), async (req, res) => {
// //   const sessionId = req.query.sessionId;
// //   const transport = transports[sessionId];
// //   if (!transport) {
// //     res.status(400).send("No transport for sessionId");
// //     return;
// //   }
// //   await transport.handlePostMessage(req, res);
// // });

// // /* -------------------- Start server -------------------- */
// // // app.listen(process.env.PORT || 3000, () => {
// // //   console.log(`Server running at ${process.env.HOST}`);
// // // });

// // export default app;
// import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
// import { SSEServerTransport } from "@modelcontextprotocol/sdk/server/sse.js";
// import express from "express";
// import fetch from "node-fetch";
// import querystring from "querystring";
// import dotenv from "dotenv";

// dotenv.config();

// const app = express();
// app.use(express.json());

// let xeroTokens = null; // store tokens in memory for POC

// /* -------------------- OAuth Step 1: Connect -------------------- */
// app.get("/connect", (req, res) => {
//   const authUrl =
//     "https://login.xero.com/identity/connect/authorize?" +
//     querystring.stringify({
//       response_type: "code",
//       client_id: process.env.XERO_CLIENT_ID,
//       redirect_uri: process.env.XERO_REDIRECT_URI,
//       scope: process.env.XERO_SCOPES,
//       state: "poc123",
//     });
//   res.redirect(authUrl);
// });

// /* -------------------- OAuth Step 2: Callback -------------------- */
// app.get("/callback", async (req, res) => {
//   const code = req.query.code;
//   if (!code) {
//     return res.status(400).send("No code returned from Xero");
//   }

//   const tokenRes = await fetch("https://identity.xero.com/connect/token", {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/x-www-form-urlencoded",
//       Authorization:
//         "Basic " +
//         Buffer.from(
//           process.env.XERO_CLIENT_ID + ":" + process.env.XERO_CLIENT_SECRET
//         ).toString("base64"),
//     },
//     body: querystring.stringify({
//       grant_type: "authorization_code",
//       code: code,
//       redirect_uri: process.env.XERO_REDIRECT_URI,
//     }),
//   });

//   const tokenData = await tokenRes.json();
//   if (tokenData.error) {
//     return res.status(400).json(tokenData);
//   }

//   xeroTokens = tokenData;
//   res.send("✅ Xero connected! You can now call /getInvoices or use MCP");
// });

// /* -------------------- REST: Get Invoices -------------------- */
// app.get("/getInvoices", async (req, res) => {
//   if (!xeroTokens?.access_token) {
//     return res.status(401).send("Not connected to Xero. Visit /connect first.");
//   }

//   const connRes = await fetch("https://api.xero.com/connections", {
//     headers: { Authorization: `Bearer ${xeroTokens.access_token}` },
//   });
//   const connections = await connRes.json();
//   if (!connections.length) {
//     return res.status(400).send("No Xero organisation connected.");
//   }
//   const tenantId = connections[0].tenantId;

//   const status = req.query.status || "AUTHORISED";

//   const invoicesRes = await fetch(
//     `https://api.xero.com/api.xro/2.0/Invoices?Statuses=${status}`,
//     {
//       headers: {
//         Authorization: `Bearer ${xeroTokens.access_token}`,
//         "Xero-tenant-id": tenantId,
//         Accept: "application/json",
//       },
//     }
//   );
//   const invoices = await invoicesRes.json();
//   res.json(invoices);
// });

// /* -------------------- MCP Server Setup -------------------- */
// const server = new McpServer({ name: "xero-mcp", version: "1.0.0" });

// server.tool(
//   "getInvoices",
//   { status: { type: "string", required: false } },
//   async ({ status }) => {
//     if (!xeroTokens?.access_token) {
//       return {
//         content: [
//           { type: "text", text: "Not connected. Visit /connect first." },
//         ],
//       };
//     }

//     const connRes = await fetch("https://api.xero.com/connections", {
//       headers: { Authorization: `Bearer ${xeroTokens.access_token}` },
//     });
//     const connections = await connRes.json();
//     if (!connections.length) {
//       return { content: [{ type: "text", text: "No org connected" }] };
//     }

//     const tenantId = connections[0].tenantId;
//     const url = status
//       ? `https://api.xero.com/api.xro/2.0/Invoices?Statuses=${status}`
//       : `https://api.xero.com/api.xro/2.0/Invoices`;

//     const invoicesRes = await fetch(url, {
//       headers: {
//         Authorization: `Bearer ${xeroTokens.access_token}`,
//         "Xero-tenant-id": tenantId,
//         Accept: "application/json",
//       },
//     });

//     const invoices = await invoicesRes.json();
//     return { content: [{ type: "json", json: invoices }] };
//   }
// );

// server.tool("getContacts", async () => {
//   if (!xeroTokens?.access_token) {
//     return {
//       content: [{ type: "text", text: "Not connected. Visit /connect first." }],
//     };
//   }

//   const connRes = await fetch("https://api.xero.com/connections", {
//     headers: { Authorization: `Bearer ${xeroTokens.access_token}` },
//   });
//   const connections = await connRes.json();
//   if (!connections.length) {
//     return { content: [{ type: "text", text: "No org connected" }] };
//   }

//   const tenantId = connections[0].tenantId;

//   const contactsRes = await fetch("https://api.xero.com/api.xro/2.0/Contacts", {
//     headers: {
//       Authorization: `Bearer ${xeroTokens.access_token}`,
//       "Xero-tenant-id": tenantId,
//       Accept: "application/json",
//     },
//   });
//   const contacts = await contactsRes.json();
//   return { content: [{ type: "json", json: contacts }] };
// });

// /* -------------------- SSE Transport -------------------- */
// const transports = {};
// app.get("/sse", async (req, res) => {
//   const transport = new SSEServerTransport("/messages", res);
//   transports[transport.sessionId] = transport;
//   res.on("close", () => delete transports[transport.sessionId]);
//   await server.connect(transport);
// });

// app.post("/messages", express.json(), async (req, res) => {
//   const sessionId = req.query.sessionId;
//   const transport = transports[sessionId];
//   if (!transport) {
//     res.status(400).send("No transport for sessionId");
//     return;
//   }
//   await transport.handlePostMessage(req, res);
// });

// /* -------------------- Export for Vercel -------------------- */
// export default app;
// api/server.js
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { SSEServerTransport } from "@modelcontextprotocol/sdk/server/sse.js";
import express from "express";
import fetch from "node-fetch";
import querystring from "querystring";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

let xeroTokens = null; // store tokens in memory for POC

/* -------------------- OAuth Step 1: Connect -------------------- */
app.get("/connect", (req, res) => {
  const authUrl =
    "https://login.xero.com/identity/connect/authorize?" +
    querystring.stringify({
      response_type: "code",
      client_id: process.env.XERO_CLIENT_ID,
      redirect_uri: process.env.XERO_REDIRECT_URI,
      scope: process.env.XERO_SCOPES,
      state: "poc123",
    });
  res.redirect(authUrl);
});

/* -------------------- OAuth Step 2: Callback -------------------- */
app.get("/callback", async (req, res) => {
  const code = req.query.code;
  if (!code) {
    return res.status(400).send("No code returned from Xero");
  }

  const tokenRes = await fetch("https://identity.xero.com/connect/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization:
        "Basic " +
        Buffer.from(
          process.env.XERO_CLIENT_ID + ":" + process.env.XERO_CLIENT_SECRET
        ).toString("base64"),
    },
    body: querystring.stringify({
      grant_type: "authorization_code",
      code: code,
      redirect_uri: process.env.XERO_REDIRECT_URI,
    }),
  });

  const tokenData = await tokenRes.json();
  if (tokenData.error) {
    return res.status(400).json(tokenData);
  }

  xeroTokens = tokenData;
  res.send(
    "✅ Xero connected! You can now call /api/server/getInvoices or use MCP"
  );
});

/* -------------------- REST: Get Invoices -------------------- */
app.get("/getInvoices", async (req, res) => {
  if (!xeroTokens?.access_token) {
    return res
      .status(401)
      .send("Not connected to Xero. Visit /api/server/connect first.");
  }

  // Get tenant ID
  const connRes = await fetch("https://api.xero.com/connections", {
    headers: { Authorization: `Bearer ${xeroTokens.access_token}` },
  });
  const connections = await connRes.json();
  if (!connections.length) {
    return res.status(400).send("No Xero organisation connected.");
  }
  const tenantId = connections[0].tenantId;

  const status = req.query.status || "AUTHORISED";

  // Call invoices API
  const invoicesRes = await fetch(
    `https://api.xero.com/api.xro/2.0/Invoices?Statuses=${status}`,
    {
      headers: {
        Authorization: `Bearer ${xeroTokens.access_token}`,
        "Xero-tenant-id": tenantId,
        Accept: "application/json",
      },
    }
  );
  const invoices = await invoicesRes.json();
  res.json(invoices);
});

/* -------------------- MCP Server Setup -------------------- */
const server = new McpServer({ name: "xero-mcp", version: "1.0.0" });

server.tool(
  "getInvoices",
  { status: { type: "string", required: false } },
  async ({ status }) => {
    if (!xeroTokens?.access_token) {
      return {
        content: [
          { type: "text", text: "Not connected. Visit /connect first." },
        ],
      };
    }

    const connRes = await fetch("https://api.xero.com/connections", {
      headers: { Authorization: `Bearer ${xeroTokens.access_token}` },
    });
    const connections = await connRes.json();
    if (!connections.length) {
      return { content: [{ type: "text", text: "No org connected" }] };
    }

    const tenantId = connections[0].tenantId;
    const url = status
      ? `https://api.xero.com/api.xro/2.0/Invoices?Statuses=${status}`
      : `https://api.xero.com/api.xro/2.0/Invoices`;

    const invoicesRes = await fetch(url, {
      headers: {
        Authorization: `Bearer ${xeroTokens.access_token}`,
        "Xero-tenant-id": tenantId,
        Accept: "application/json",
      },
    });

    const invoices = await invoicesRes.json();
    return { content: [{ type: "json", json: invoices }] };
  }
);

server.tool("getContacts", async () => {
  if (!xeroTokens?.access_token) {
    return {
      content: [{ type: "text", text: "Not connected. Visit /connect first." }],
    };
  }

  const connRes = await fetch("https://api.xero.com/connections", {
    headers: { Authorization: `Bearer ${xeroTokens.access_token}` },
  });
  const connections = await connRes.json();
  if (!connections.length) {
    return { content: [{ type: "text", text: "No org connected" }] };
  }

  const tenantId = connections[0].tenantId;
  const contactsRes = await fetch("https://api.xero.com/api.xro/2.0/Contacts", {
    headers: {
      Authorization: `Bearer ${xeroTokens.access_token}`,
      "Xero-tenant-id": tenantId,
      Accept: "application/json",
    },
  });
  const contacts = await contactsRes.json();
  return { content: [{ type: "json", json: contacts }] };
});

/* -------------------- SSE Transport -------------------- */
const transports = {};
app.get("/sse", async (req, res) => {
  const transport = new SSEServerTransport("/server/messages", res);
  transports[transport.sessionId] = transport;
  res.on("close", () => delete transports[transport.sessionId]);
  await server.connect(transport);
});

app.post("/messages", express.json(), async (req, res) => {
  const sessionId = req.query.sessionId;
  const transport = transports[sessionId];
  if (!transport) {
    res.status(400).send("No transport for sessionId");
    return;
  }
  await transport.handlePostMessage(req, res);
});

app.listen(process.env.PORT || 3000, () => {
  console.log(`Server running on port ${process.env.PORT || 3000}`);
});

/* ✅ Export Express app for Vercel */
export default app;
