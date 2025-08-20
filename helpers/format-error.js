"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatError = formatError;
var axios_1 = require("axios");
/**
 * Format error messages in a user-friendly way
 */
function formatError(error) {
    var _a, _b, _c;
    if (error instanceof axios_1.AxiosError) {
        var status_1 = (_a = error.response) === null || _a === void 0 ? void 0 : _a.status;
        var detail = (_c = (_b = error.response) === null || _b === void 0 ? void 0 : _b.data) === null || _c === void 0 ? void 0 : _c.Detail;
        switch (status_1) {
            case 401:
                return "Authentication failed. Please check your Xero credentials.";
            case 403:
                return "You don't have permission to access this resource in Xero.";
            case 404:
                return "The requested resource was not found in Xero.";
            case 429:
                return "Too many requests to Xero. Please try again in a moment.";
            default:
                return detail || "An error occurred while communicating with Xero.";
        }
    }
    return error instanceof Error
        ? error.message
        : "An unexpected error occurred: ".concat(error);
}
