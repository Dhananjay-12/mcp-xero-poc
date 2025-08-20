// import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
// import { SSEServerTransport } from "@modelcontextprotocol/sdk/server/sse.js";
// import express from "express";
// import fetch from "node-fetch";
// import querystring from "querystring";
// import dotenv from "dotenv";

// dotenv.config();

// const app = express();
// app.use(express.json());

// let xeroTokens = null;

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
//   res.send(
//     "Xero connected! You can now call /api/server/getInvoices or use MCP"
//   );
// });

// app.get("/getInvoices", async (req, res) => {
//   if (!xeroTokens?.access_token) {
//     return res
//       .status(401)
//       .send("Not connected to Xero. Visit /api/server/connect first.");
//   }

//   const connRes = await fetch("https://api.xero.com/connections", {
//     headers: { Authorization: `Bearer ${xeroTokens.access_token}` },
//   });
//   const connections = await connRes.json();
//   if (!connections.length) {
//     return res.status(400).send("No Xero organisation connected.");
//   }
//   const tenantId = connections[0].tenantId;
//   console.log({ tenantId });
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

// /* -------------------- REST: Create Invoice -------------------- */

// app.post("/createInvoice", async (req, res) => {
//   if (!xeroTokens?.access_token) {
//     return res.status(401).send("Not connected to Xero. Visit /connect first.");
//   }

//   const { contactId, contactName, dueDate, lineItems } = req.body;

//   // Get tenant ID
//   const connRes = await fetch("https://api.xero.com/connections", {
//     headers: { Authorization: `Bearer ${xeroTokens.access_token}` },
//   });
//   const connections = await connRes.json();
//   if (!connections.length) {
//     return res.status(400).send("No Xero organisation connected.");
//   }
//   const tenantId = connections[0].tenantId;

//   let resolvedContactId = contactId;

//   // If only contactName is provided, try to resolve it to ContactID
//   if (!resolvedContactId && contactName) {
//     const contactsRes = await fetch(
//       `https://api.xero.com/api.xro/2.0/Contacts?where=Name=="${encodeURIComponent(
//         contactName
//       )}"`,
//       {
//         headers: {
//           Authorization: `Bearer ${xeroTokens.access_token}`,
//           "Xero-tenant-id": tenantId,
//           Accept: "application/json",
//         },
//       }
//     );
//     const contacts = await contactsRes.json();
//     if (contacts?.Contacts?.length) {
//       resolvedContactId = contacts.Contacts[0].ContactID;
//     } else {
//       return res
//         .status(400)
//         .send(`Could not find contact with name: ${contactName}`);
//     }
//   }

//   if (!resolvedContactId) {
//     return res
//       .status(400)
//       .send("Must provide either contactId or contactName.");
//   }

//   // Build invoice payload
//   const invoicePayload = {
//     Type: "ACCREC",
//     Contact: { ContactID: resolvedContactId },
//     Date: new Date().toISOString().split("T")[0],
//     DueDate: dueDate || new Date().toISOString().split("T")[0],
//     LineItems: lineItems,
//     Status: "AUTHORISED",
//   };

//   // Call Xero API
//   const createRes = await fetch("https://api.xero.com/api.xro/2.0/Invoices", {
//     method: "POST",
//     headers: {
//       Authorization: `Bearer ${xeroTokens.access_token}`,
//       "Xero-tenant-id": tenantId,
//       "Content-Type": "application/json",
//       Accept: "application/json",
//     },
//     body: JSON.stringify({ Invoices: [invoicePayload] }),
//   });

//   const createData = await createRes.json();
//   if (!createRes.ok) {
//     return res.status(createRes.status).json(createData);
//   }

//   res.json(createData);
// });

// /* -------------------- REST: Get Payments -------------------- */
// app.get("/getPayments", async (req, res) => {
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

//   const paymentsRes = await fetch("https://api.xero.com/api.xro/2.0/Payments", {
//     headers: {
//       Authorization: `Bearer ${xeroTokens.access_token}`,
//       "Xero-tenant-id": tenantId,
//       Accept: "application/json",
//     },
//   });

//   const payments = await paymentsRes.json();
//   res.json(payments);
// });

// /* -------------------- REST: Get Contacts -------------------- */
// app.get("/getContacts", async (req, res) => {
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

//   const contactsRes = await fetch("https://api.xero.com/api.xro/2.0/Contacts", {
//     headers: {
//       Authorization: `Bearer ${xeroTokens.access_token}`,
//       "Xero-tenant-id": tenantId,
//       Accept: "application/json",
//     },
//   });

//   const contacts = await contactsRes.json();
//   res.json(contacts);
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

// server.tool(
//   "createInvoice",
//   {
//     contactId: { type: "string", required: true },
//     dueDate: { type: "string", required: false }, // format: YYYY-MM-DD
//     lineItems: { type: "array", required: false },
//   },
//   async ({ contactId, dueDate, lineItems }) => {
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

//     const invoicePayload = {
//       Invoices: [
//         {
//           Type: "ACCREC",
//           Contact: { ContactID: contactId },
//           Date: new Date().toISOString().split("T")[0],
//           DueDate: dueDate || null,
//           LineItems:
//             lineItems && lineItems.length
//               ? lineItems
//               : [
//                   {
//                     Description: "Example Item",
//                     Quantity: 1,
//                     UnitAmount: 100,
//                     AccountCode: "200",
//                   },
//                 ],
//           Status: "AUTHORISED",
//         },
//       ],
//     };

//     const invoiceRes = await fetch(
//       "https://api.xero.com/api.xro/2.0/Invoices",
//       {
//         method: "POST",
//         headers: {
//           Authorization: `Bearer ${xeroTokens.access_token}`,
//           "Xero-tenant-id": tenantId,
//           Accept: "application/json",
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(invoicePayload),
//       }
//     );

//     const invoiceData = await invoiceRes.json();
//     return { content: [{ type: "json", json: invoiceData }] };
//   }
// );

// server.tool("getPayments", async () => {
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

//   const paymentsRes = await fetch("https://api.xero.com/api.xro/2.0/Payments", {
//     headers: {
//       Authorization: `Bearer ${xeroTokens.access_token}`,
//       "Xero-tenant-id": tenantId,
//       Accept: "application/json",
//     },
//   });
//   const payments = await paymentsRes.json();
//   return { content: [{ type: "json", json: payments }] };
// });

// /* -------------------- SSE Transport -------------------- */
// const transports = {};
// app.get("/sse", async (req, res) => {
//   const transport = new SSEServerTransport("/server/messages", res);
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

// app.listen(process.env.PORT || 3000, () => {
//   console.log(`Server running on port ${process.env.PORT || 3000}`);
// });
// import express, { Request, Response } from "express";
// import fetch from "node-fetch";
// import querystring from "querystring";
// import dotenv from "dotenv";
// import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
// import { ToolFactory } from "../tools/tool-factory.js"; // <-- drop .ts when importing in TS

// dotenv.config();

// const app = express();
// app.use(express.json());

// let xeroTokens: any = null; // TODO: define proper type if you want stricter typing

// /* -------------------- AUTH -------------------- */
// app.get("/connect", (_req: Request, res: Response) => {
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

// app.get("/callback", async (req: Request, res: Response) => {
//   const code = req.query.code as string;
//   if (!code) return res.status(400).send("No code returned from Xero");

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
//       code,
//       redirect_uri: process.env.XERO_REDIRECT_URI,
//     }),
//   });

//   const tokenData = await tokenRes.json();
//   if ((tokenData as any).error) return res.status(400).json(tokenData);

//   xeroTokens = tokenData;
//   res.send("✅ Xero connected! Now you can call endpoints.");
// });

// /* -------------------- MCP TOOLS -> REST -------------------- */
// // const server = new McpServer({ name: "xero-mcp", version: "1.0.0" });
// // ToolFactory(server); // registers all Get/Create/List/Delete/Update tools

// // // `server.tools` isn’t typed well in MCP SDK, so cast to any for now
// // for (const [toolName, tool] of Object.entries<any>(server.tool)) {
// //   app.post(`/xero/${toolName}`, async (req: Request, res: Response) => {
// //     try {
// //       // attach tokens so tools can access Xero
// //       const result = await tool.handler({ ...req.body, xeroTokens });
// //       res.json(result);
// //     } catch (err: any) {
// //       console.error(err);
// //       res.status(500).json({ error: err.message || "Unknown error" });
// //     }
// //   });
// // }

// /* -------------------- MCP TOOLS -> REST -------------------- */
// const server = new McpServer({ name: "xero-mcp", version: "1.0.0" });
// const tools = ToolFactory(server); // <-- change ToolFactory to return a map/list of tools

// // Loop through our registered tools
// for (const [toolName, tool] of Object.entries<any>(tools)) {
//   app.post(`/xero/${toolName}`, async (req: Request, res: Response) => {
//     try {
//       const result = await tool.handler({ ...req.body, xeroTokens });
//       res.json(result);
//     } catch (err: any) {
//       console.error(err);
//       res.status(500).json({ error: err.message || "Unknown error" });
//     }
//   });

//   app.get(`/xero/${toolName}`, async (_req, res) => {
//     try {
//       const result = await tool.handler({ xeroTokens });
//       res.json(result);
//     } catch (err: any) {
//       res.status(500).json({ error: err.message });
//     }
//   });
// }

// /* -------------------- START -------------------- */
// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => {
//   console.log(`🚀 Server running on port ${PORT}`);
// });

// import express, { Request, Response } from "express";
// import fetch from "node-fetch";
// import querystring from "querystring";
// import dotenv from "dotenv";
// import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
// import { ToolFactory } from "../tools/tool-factory.js";

// dotenv.config();

// const app = express();
// app.use(express.json());
// console.log("🟢 Server bootstrapping...");

// let xeroTokens: any = null;

// /* -------------------- AUTH -------------------- */
// app.get("/connect", (_req: Request, res: Response) => {
//   console.log("➡️  /connect called");
//   const authUrl =
//     "https://login.xero.com/identity/connect/authorize?" +
//     querystring.stringify({
//       response_type: "code",
//       client_id: process.env.XERO_CLIENT_ID,
//       redirect_uri: process.env.XERO_REDIRECT_URI,
//       scope: process.env.XERO_SCOPES,
//       state: "poc123",
//     });
//   console.log("🔗 Redirecting to:", authUrl);
//   res.redirect(authUrl);
// });

// import { xeroClient } from "../clients/xero-client.js";

// app.get("/callback", async (req, res) => {
//   const code = req.query.code as string;
//   if (!code) return res.status(400).send("No code returned from Xero");

//   console.log("🔑 Exchanging code for tokens...");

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
//       code,
//       redirect_uri: process.env.XERO_REDIRECT_URI,
//     }),
//   });

//   const tokenData = await tokenRes.json();
//   if ((tokenData as any).error) return res.status(400).json(tokenData);

//   // Save tokens globally
//   xeroTokens = tokenData;

//   // 🔑 Also tell the xeroClient about them
//   await xeroClient.setTokenSet(tokenData);

//   // 🔑 Load tenant ID
//   const tenants = await xeroClient.updateTenants();
//   console.log("✅ Tenants:", tenants);
//   xeroClient.tenantId = tenants[0].tenantId;

//   console.log("✅ Xero tokens stored and client updated");
//   res.send("✅ Xero connected! Now you can call endpoints.");
// });

// // app.get("/callback", async (req: Request, res: Response) => {
// //   console.log("➡️  /callback called with query:", req.query);
// //   const code = req.query.code as string;
// //   if (!code) {
// //     console.error("❌ No code returned from Xero");
// //     return res.status(400).send("No code returned from Xero");
// //   }

// //   console.log("🔑 Exchanging code for tokens...");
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
// //       code,
// //       redirect_uri: process.env.XERO_REDIRECT_URI,
// //     }),
// //   });

// //   const tokenData = await tokenRes.json();
// //   if ((tokenData as any).error) {
// //     console.error("❌ Token exchange failed:", tokenData);
// //     return res.status(400).json(tokenData);
// //   }

// //   xeroTokens = tokenData;
// //   console.log("✅ Xero tokens stored");
// //   res.send("✅ Xero connected! Now you can call endpoints.");
// // });

// /* -------------------- MCP TOOLS -> REST -------------------- */
// const server = new McpServer({ name: "xero-mcp", version: "1.0.0" });
// console.log("🟡 MCP Server created");

// // keep a local map of tool definitions
// const tools: Record<string, any> = {};

// // wrap server.tool so we also collect tools in our map
// const originalToolFn = server.tool.bind(server);
// (server as any).tool = (
//   name: string,
//   description: string,
//   schema: any,
//   handler: any
// ) => {
//   tools[name] = { name, description, schema, handler };
//   console.log(`✅ Registered tool via ToolFactory: ${name}`);
//   return originalToolFn(name, description, schema, handler);
// };

// // now register tools (this fills up our `tools` object)
// console.log("⚙️  Calling ToolFactory...");
// ToolFactory(server);
// console.log("⚙️  ToolFactory finished");

// // expose GET + POST for each tool
// for (const [toolName, tool] of Object.entries(tools)) {
//   console.log(`📡 Exposing REST endpoints for tool: ${toolName}`);

//   app.post(`/xero/${toolName}`, async (req: Request, res: Response) => {
//     console.log(`➡️  POST /xero/${toolName}`, req.body);
//     try {
//       const result = await tool.handler({ ...req.body, xeroTokens });
//       console.log(`✅ Tool ${toolName} executed successfully`);
//       res.json(result);
//     } catch (err: any) {
//       console.error(`❌ Error in tool ${toolName}:`, err);
//       res.status(500).json({ error: err.message || "Unknown error" });
//     }
//   });

//   app.get(`/xero/${toolName}`, async (req: Request, res: Response) => {
//     try {
//       console.log(`🔑 Calling tool ${toolName} with tokens:`, xeroTokens);
//       const result = await tool.handler({ ...req.query, xeroTokens });
//       res.json(result);
//     } catch (err: any) {
//       console.error(`❌ Error in ${toolName}:`, err);
//       res.status(500).json({ error: err.message || "Unknown error" });
//     }
//   });
// }

// console.log("✅ All registered tools:", Object.keys(tools));

// /* -------------------- START -------------------- */
// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => {
//   console.log(`🚀 Server running on port ${PORT}`);
// });

// import express, { Request, Response } from "express";
// import fetch from "node-fetch";
// import querystring from "querystring";
// import dotenv from "dotenv";
// import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
// import { ToolFactory } from "../tools/tool-factory.js";
// import { xeroClient } from "../clients/xero-client.js";
// import { TokenSet } from "openid-client";

// dotenv.config();

// const app = express();
// app.use(express.json());
// console.log("🟢 Server bootstrapping...");

// // we don’t really need this anymore, but keep for logging
// let xeroTokens: TokenSet | null = null;

// /* -------------------- AUTH -------------------- */
// app.get("/connect", (_req: Request, res: Response) => {
//   console.log("➡️  /connect called");
//   const authUrl =
//     "https://login.xero.com/identity/connect/authorize?" +
//     querystring.stringify({
//       response_type: "code",
//       client_id: process.env.XERO_CLIENT_ID,
//       redirect_uri: process.env.XERO_REDIRECT_URI,
//       scope: process.env.XERO_SCOPES,
//       state: "poc123",
//     });
//   console.log("🔗 Redirecting to:", authUrl);
//   res.redirect(authUrl);
// });

// app.get("/callback", async (req: Request, res: Response) => {
//   const code = req.query.code as string;
//   if (!code) {
//     console.error("❌ No code returned from Xero");
//     return res.status(400).send("No code returned from Xero");
//   }

//   console.log("🔑 Exchanging code for tokens...");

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
//       code,
//       redirect_uri: process.env.XERO_REDIRECT_URI,
//     }),
//   });

//   const tokenData = (await tokenRes.json()) as TokenSet;
//   if ((tokenData as any).error) {
//     console.error("❌ Token exchange failed:", tokenData);
//     return res.status(400).json(tokenData);
//   }

//   // Save tokens locally
//   xeroTokens = tokenData;

//   // Update xeroClient
//   await xeroClient.setTokenSet(tokenData);

//   const tenants = await xeroClient.updateTenants();
//   if (!tenants.length) {
//     console.error("❌ No tenants found for this account");
//     return res.status(500).send("No tenants found");
//   }

//   xeroClient.tenantId = tenants[0].tenantId;

//   console.log("✅ Xero tokens stored and client updated");
//   res.send("✅ Xero connected! Now you can call endpoints.");
// });

// /* -------------------- MCP TOOLS -> REST -------------------- */
// const server = new McpServer({ name: "xero-mcp", version: "1.0.0" });
// console.log("🟡 MCP Server created");

// // keep a local map of tool definitions
// const tools: Record<string, any> = {};

// // wrap server.tool so we also collect tools in our map
// const originalToolFn = server.tool.bind(server);
// (server as any).tool = (
//   name: string,
//   description: string,
//   schema: any,
//   handler: any
// ) => {
//   tools[name] = { name, description, schema, handler };
//   console.log(`✅ Registered tool via ToolFactory: ${name}`);
//   return originalToolFn(name, description, schema, handler);
// };

// // now register tools (this fills up our `tools` object)
// console.log("⚙️  Calling ToolFactory...");
// ToolFactory(server);
// console.log("⚙️  ToolFactory finished");

// // expose GET + POST for each tool
// for (const [toolName, tool] of Object.entries(tools)) {
//   console.log(`📡 Exposing REST endpoints for tool: ${toolName}`);

//   app.post(`/xero/${toolName}`, async (req: Request, res: Response) => {
//     console.log(`➡️  POST /xero/${toolName}`, req.body);
//     try {
//       // pass xeroClient instead of raw tokens
//       const result = await tool.handler({ ...req.body, xeroClient });
//       console.log(`✅ Tool ${toolName} executed successfully`);
//       res.json(result);
//     } catch (err: any) {
//       console.error(`❌ Error in tool ${toolName}:`, err);
//       res.status(500).json({ error: err.message || "Unknown error" });
//     }
//   });

//   app.get(`/xero/${toolName}`, async (req: Request, res: Response) => {
//     try {
//       console.log(`➡️  GET /xero/${toolName}`, req.query);
//       const result = await tool.handler({ ...req.query, xeroClient });
//       res.json(result);
//     } catch (err: any) {
//       console.error(`❌ Error in ${toolName}:`, err);
//       res.status(500).json({ error: err.message || "Unknown error" });
//     }
//   });
// }

// console.log("✅ All registered tools:", Object.keys(tools));

// /* -------------------- START -------------------- */
// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => {
//   console.log(`🚀 Server running on port ${PORT}`);
// });
import express, { Request, Response } from "express";
import fetch from "node-fetch";
import querystring from "querystring";
import dotenv from "dotenv";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { ToolFactory } from "../tools/tool-factory.js";
import { xeroClient } from "../clients/xero-client.js";
import { TokenSet } from "openid-client";

dotenv.config();

const app = express();
app.use(express.json());
console.log("🟢 Server bootstrapping...");

/* -------------------- AUTH -------------------- */
app.get("/connect", (_req: Request, res: Response) => {
  console.log("➡️  /connect called");
  const authUrl =
    "https://login.xero.com/identity/connect/authorize?" +
    querystring.stringify({
      response_type: "code",
      client_id: process.env.XERO_CLIENT_ID,
      redirect_uri: process.env.XERO_REDIRECT_URI,
      scope: process.env.XERO_SCOPES,
      state: "poc123",
    });
  console.log("🔗 Redirecting to:", authUrl);
  res.redirect(authUrl);
});

app.get("/callback", async (req: Request, res: Response) => {
  const code = req.query.code as string;
  if (!code) {
    console.error("❌ No code returned from Xero");
    return res.status(400).send("No code returned from Xero");
  }

  console.log("🔑 Exchanging code for tokens...");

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
      code,
      redirect_uri: process.env.XERO_REDIRECT_URI,
    }),
  });

  const tokenData = (await tokenRes.json()) as TokenSet;
  if ((tokenData as any).error) {
    console.error("❌ Token exchange failed:", tokenData);
    return res.status(400).json(tokenData);
  }

  console.log("✅ Token exchange success:", tokenData);

  // 🔑 Store tokens in the global xeroClient
  await xeroClient.setTokenSet(tokenData);

  // 🔑 Load tenantId
  const tenants = await xeroClient.updateTenants();
  if (!tenants.length) {
    console.error("❌ No tenants found for this account");
    return res.status(500).send("No tenants found");
  }

  xeroClient.tenantId = tenants[0].tenantId;
  console.log("✅ Tenant set:", xeroClient.tenantId);

  res.send("✅ Xero connected! Now you can call /xero/list-contacts etc.");
});

/* -------------------- MCP TOOLS -> REST -------------------- */
const server = new McpServer({ name: "xero-mcp", version: "1.0.0" });

const tools: Record<string, any> = {};
const originalToolFn = server.tool.bind(server);

(server as any).tool = (
  name: string,
  description: string,
  schema: any,
  handler: any
) => {
  tools[name] = { name, description, schema, handler };
  console.log(`✅ Registered tool: ${name}`);
  return originalToolFn(name, description, schema, handler);
};

ToolFactory(server);

// expose GET + POST for each tool
for (const [toolName, tool] of Object.entries(tools)) {
  app.post(`/xero/${toolName}`, async (req: Request, res: Response) => {
    try {
      console.log(`➡️  POST /xero/${toolName}`, req.body);
      const result = await tool.handler(req.body);
      console.log(`✅ Tool ${toolName} executed`);
      res.json(result);
    } catch (err: any) {
      console.error(`❌ Error in tool ${toolName}:`, err);
      res.status(500).json({ error: err.message || "Unknown error" });
    }
  });

  app.get(`/xero/${toolName}`, async (req: Request, res: Response) => {
    try {
      console.log(`➡️  GET /xero/${toolName}`, req.query);
      const result = await tool.handler(req.query);
      console.log(`✅ Tool ${toolName} executed`);
      res.json(result);
    } catch (err: any) {
      console.error(`❌ Error in ${toolName}:`, err);
      res.status(500).json({ error: err.message || "Unknown error" });
    }
  });
}

/* -------------------- START -------------------- */
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
