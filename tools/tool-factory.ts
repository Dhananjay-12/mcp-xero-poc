import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";

import { CreateTools } from "./create/index.js";
import { DeleteTools } from "./delete/index.js";
import { GetTools } from "./get/index.js";
import { ListTools } from "./list/index.js";
import { UpdateTools } from "./update/index.js";

export function ToolFactory(server: McpServer) {
  console.log("🔹 ToolFactory called with server:", server);

  DeleteTools.map((tool) => tool()).forEach((tool) => {
    console.log("✅ Registering Delete tool:", tool.name);
    server.tool(tool.name, tool.description, tool.schema, tool.handler);
  });

  GetTools.map((tool) => tool()).forEach((tool) => {
    console.log("✅ Registering Get tool:", tool.name);
    server.tool(tool.name, tool.description, tool.schema, tool.handler);
  });

  CreateTools.map((tool) => tool()).forEach((tool) => {
    console.log("✅ Registering Create tool:", tool.name);
    server.tool(tool.name, tool.description, tool.schema, tool.handler);
  });

  ListTools.map((tool) => tool()).forEach((tool) => {
    console.log("✅ Registering List tool:", tool.name);
    server.tool(tool.name, tool.description, tool.schema, tool.handler);
  });

  UpdateTools.map((tool) => tool()).forEach((tool) => {
    console.log("✅ Registering Update tool:", tool.name);
    server.tool(tool.name, tool.description, tool.schema, tool.handler);
  });

  console.log("🎉 ToolFactory finished registering all tools");
}

// // tools/tool-factory.ts
// // import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
// // import { CreateTools } from "./create/index.js";
// // import { DeleteTools } from "./delete/index.js";
// // import { GetTools } from "./get/index.js";
// // import { ListTools } from "./list/index.js";
// // import { UpdateTools } from "./update/index.js";

// // export function ToolFactory(server: McpServer) {
// //   const toolMap: Record<string, any> = {};

// //   const register = (tools: any[]) => {
// //     tools
// //       .map((tool) => tool())
// //       .forEach((tool) => {
// //         server.tool(tool.name, tool.description, tool.schema, tool.handler);
// //         toolMap[tool.name] = tool;
// //       });
// //   };

// //   register(DeleteTools);
// //   register(GetTools);
// //   register(CreateTools);
// //   register(ListTools);
// //   register(UpdateTools);

// //   return toolMap; // <-- now your server.ts can loop this
// // }

// import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
// import { CreateTools } from "./create/index.js";
// import { DeleteTools } from "./delete/index.js";
// import { GetTools } from "./get/index.js";
// import { ListTools } from "./list/index.js";
// import { UpdateTools } from "./update/index.js";

// export function ToolFactory(server: McpServer) {
//   const toolMap: Record<string, any> = {};

//   const allTools = [
//     ...DeleteTools.map((tool) => tool()),
//     ...GetTools.map((tool) => tool()),
//     ...CreateTools.map((tool) => tool()),
//     ...ListTools.map((tool) => tool()),
//     ...UpdateTools.map((tool) => tool()),
//   ];

//   allTools.forEach((tool) => {
//     server.tool(tool.name, tool.description, tool.schema, tool.handler);
//     toolMap[tool.name] = tool; // keep reference for REST exposure
//   });

//   return toolMap;
// }
