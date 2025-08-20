"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ensureError = ensureError;
function ensureError(value) {
    if (value instanceof Error)
        return value;
    var stringified = "[Unable to stringify the thrown value]";
    try {
        stringified = JSON.stringify(value);
    }
    catch (_a) {
        /* empty */
    }
    var error = new Error("Error thrown: ".concat(stringified));
    return error;
}
