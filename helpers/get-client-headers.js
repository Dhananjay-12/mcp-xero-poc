"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getClientHeaders = void 0;
var get_package_version_js_1 = require("./get-package-version.js");
var getClientHeaders = function () {
    return {
        headers: {
            "user-agent": "xero-mcp-server-".concat((0, get_package_version_js_1.getPackageVersion)()),
        },
    };
};
exports.getClientHeaders = getClientHeaders;
