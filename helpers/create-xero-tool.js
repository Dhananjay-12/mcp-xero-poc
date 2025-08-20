"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateXeroTool = void 0;
var CreateXeroTool = 
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function (name, description, schema, handler) {
    return function () { return ({
        name: name,
        description: description,
        schema: schema,
        handler: handler,
    }); };
};
exports.CreateXeroTool = CreateXeroTool;
