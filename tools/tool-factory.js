"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ToolFactory = ToolFactory;
var index_js_1 = require("./create/index.js");
var index_js_2 = require("./delete/index.js");
var index_js_3 = require("./get/index.js");
var index_js_4 = require("./list/index.js");
var index_js_5 = require("./update/index.js");
function ToolFactory(server) {
    index_js_2.DeleteTools.map(function (tool) { return tool(); }).forEach(function (tool) {
        return server.tool(tool.name, tool.description, tool.schema, tool.handler);
    });
    index_js_3.GetTools.map(function (tool) { return tool(); }).forEach(function (tool) {
        return server.tool(tool.name, tool.description, tool.schema, tool.handler);
    });
    index_js_1.CreateTools.map(function (tool) { return tool(); }).forEach(function (tool) {
        return server.tool(tool.name, tool.description, tool.schema, tool.handler);
    });
    index_js_4.ListTools.map(function (tool) { return tool(); }).forEach(function (tool) {
        return server.tool(tool.name, tool.description, tool.schema, tool.handler);
    });
    index_js_5.UpdateTools.map(function (tool) { return tool(); }).forEach(function (tool) {
        return server.tool(tool.name, tool.description, tool.schema, tool.handler);
    });
}
