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
exports.updateXeroInvoice = updateXeroInvoice;
var xero_client_js_1 = require("../clients/xero-client.js");
var format_error_js_1 = require("../helpers/format-error.js");
var xero_node_1 = require("xero-node");
var get_client_headers_js_1 = require("../helpers/get-client-headers.js");
function getInvoice(invoiceId) {
    return __awaiter(this, void 0, void 0, function () {
        var response;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: return [4 /*yield*/, xero_client_js_1.xeroClient.authenticate()];
                case 1:
                    _b.sent();
                    return [4 /*yield*/, xero_client_js_1.xeroClient.accountingApi.getInvoice(xero_client_js_1.xeroClient.tenantId, invoiceId, // invoiceId
                        undefined, // unitdp
                        (0, get_client_headers_js_1.getClientHeaders)())];
                case 2:
                    response = _b.sent();
                    return [2 /*return*/, (_a = response.body.invoices) === null || _a === void 0 ? void 0 : _a[0]];
            }
        });
    });
}
function updateInvoice(invoiceId, lineItems, reference, dueDate, date, contactId) {
    return __awaiter(this, void 0, void 0, function () {
        var invoice, response;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    invoice = {
                        lineItems: lineItems,
                        reference: reference,
                        dueDate: dueDate,
                        date: date,
                        contact: contactId ? { contactID: contactId } : undefined,
                    };
                    return [4 /*yield*/, xero_client_js_1.xeroClient.accountingApi.updateInvoice(xero_client_js_1.xeroClient.tenantId, invoiceId, // invoiceId
                        {
                            invoices: [invoice],
                        }, // invoices
                        undefined, // unitdp
                        undefined, // idempotencyKey
                        (0, get_client_headers_js_1.getClientHeaders)())];
                case 1:
                    response = _b.sent();
                    return [2 /*return*/, (_a = response.body.invoices) === null || _a === void 0 ? void 0 : _a[0]];
            }
        });
    });
}
/**
 * Update an existing invoice in Xero
 */
function updateXeroInvoice(invoiceId, lineItems, reference, dueDate, date, contactId) {
    return __awaiter(this, void 0, void 0, function () {
        var existingInvoice, invoiceStatus, updatedInvoice, error_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 3, , 4]);
                    return [4 /*yield*/, getInvoice(invoiceId)];
                case 1:
                    existingInvoice = _a.sent();
                    invoiceStatus = existingInvoice === null || existingInvoice === void 0 ? void 0 : existingInvoice.status;
                    // Only allow updates to DRAFT invoices
                    if (invoiceStatus !== xero_node_1.Invoice.StatusEnum.DRAFT) {
                        return [2 /*return*/, {
                                result: null,
                                isError: true,
                                error: "Cannot update invoice because it is not a draft. Current status: ".concat(invoiceStatus),
                            }];
                    }
                    return [4 /*yield*/, updateInvoice(invoiceId, lineItems, reference, dueDate, date, contactId)];
                case 2:
                    updatedInvoice = _a.sent();
                    if (!updatedInvoice) {
                        throw new Error("Invoice update failed.");
                    }
                    return [2 /*return*/, {
                            result: updatedInvoice,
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
