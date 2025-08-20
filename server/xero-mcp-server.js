"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.XeroMcpServer = void 0;
var mcp_js_1 = require("@modelcontextprotocol/sdk/server/mcp.js");
var XeroMcpServer = /** @class */ (function () {
    function XeroMcpServer() {
    }
    XeroMcpServer.GetServer = function () {
        if (XeroMcpServer.instance === null) {
            XeroMcpServer.instance = new mcp_js_1.McpServer({
                name: "Xero MCP Server",
                version: "1.0.0",
                capabilities: {
                    tools: {},
                },
            });
        }
        return XeroMcpServer.instance;
    };
    XeroMcpServer.instance = null;
    return XeroMcpServer;
}());
exports.XeroMcpServer = XeroMcpServer;
