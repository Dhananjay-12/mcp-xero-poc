"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateXeroCreditNote = updateXeroCreditNote;
var xero_client_js_1 = require("../clients/xero-client.js");
var format_error_js_1 = require("../helpers/format-error.js");
var xero_node_1 = require("xero-node");
var get_client_headers_js_1 = require("../helpers/get-client-headers.js");
function getCreditNote(creditNoteId) {
    return __awaiter(this, void 0, void 0, function () {
        var response;
        var _a, _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0: return [4 /*yield*/, xero_client_js_1.xeroClient.authenticate()];
                case 1:
                    _c.sent();
                    return [4 /*yield*/, xero_client_js_1.xeroClient.accountingApi.getCreditNote(xero_client_js_1.xeroClient.tenantId, creditNoteId, // creditNoteId
                        undefined, // unitdp
                        (0, get_client_headers_js_1.getClientHeaders)())];
                case 2:
                    response = _c.sent();
                    return [2 /*return*/, (_b = (_a = response.body.creditNotes) === null || _a === void 0 ? void 0 : _a[0]) !== null && _b !== void 0 ? _b : null];
            }
        });
    });
}
function updateCreditNote(creditNoteId, lineItems, reference, contactId, date) {
    return __awaiter(this, void 0, void 0, function () {
        var creditNote, response;
        var _a, _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    creditNote = {
                        lineItems: lineItems,
                        reference: reference,
                        date: date,
                        contact: contactId ? { contactID: contactId } : undefined,
                    };
                    return [4 /*yield*/, xero_client_js_1.xeroClient.accountingApi.updateCreditNote(xero_client_js_1.xeroClient.tenantId, creditNoteId, // creditNoteId
                        {
                            creditNotes: [creditNote],
                        }, // creditNotes
                        undefined, // unitdp
                        undefined, // idempotencyKey
                        (0, get_client_headers_js_1.getClientHeaders)())];
                case 1:
                    response = _c.sent();
                    return [2 /*return*/, (_b = (_a = response.body.creditNotes) === null || _a === void 0 ? void 0 : _a[0]) !== null && _b !== void 0 ? _b : null];
            }
        });
    });
}
/**
 * Update an existing credit note in Xero
 */
function updateXeroCreditNote(creditNoteId, lineItems, reference, contactId, date) {
    return __awaiter(this, void 0, void 0, function () {
        var existingCreditNote, creditNoteStatus, updatedCreditNote, error_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 3, , 4]);
                    return [4 /*yield*/, getCreditNote(creditNoteId)];
                case 1:
                    existingCreditNote = _a.sent();
                    creditNoteStatus = existingCreditNote === null || existingCreditNote === void 0 ? void 0 : existingCreditNote.status;
                    // Only allow updates to DRAFT credit notes
                    if (creditNoteStatus !== xero_node_1.CreditNote.StatusEnum.DRAFT) {
                        return [2 /*return*/, {
                                result: null,
                                isError: true,
                                error: "Cannot update credit note because it is not a draft. Current status: ".concat(creditNoteStatus),
                            }];
                    }
                    return [4 /*yield*/, updateCreditNote(creditNoteId, lineItems, reference, contactId, date)];
                case 2:
                    updatedCreditNote = _a.sent();
                    if (!updatedCreditNote) {
                        throw new Error("Credit note update failed.");
                    }
                    return [2 /*return*/, {
                            result: updatedCreditNote,
                            isError: false,
                            error: null,
                        }];
                case 3:
                    error_1 = _a.sent();
                    return [2 /*return*/, {
                            result: null,
                            isError: true,
                            error: (0, format_error_js_1.formatError)(error_1),
                        }];
                case 4: return [2 /*return*/];
            }
        });
    });
}
