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
exports.updateXeroQuote = updateXeroQuote;
var xero_client_js_1 = require("../clients/xero-client.js");
var format_error_js_1 = require("../helpers/format-error.js");
var xero_node_1 = require("xero-node");
var get_client_headers_js_1 = require("../helpers/get-client-headers.js");
function getQuote(quoteId) {
    return __awaiter(this, void 0, void 0, function () {
        var response;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: return [4 /*yield*/, xero_client_js_1.xeroClient.authenticate()];
                case 1:
                    _b.sent();
                    return [4 /*yield*/, xero_client_js_1.xeroClient.accountingApi.getQuote(xero_client_js_1.xeroClient.tenantId, // tenantId
                        quoteId, // quoteId
                        (0, get_client_headers_js_1.getClientHeaders)())];
                case 2:
                    response = _b.sent();
                    return [2 /*return*/, (_a = response.body.quotes) === null || _a === void 0 ? void 0 : _a[0]];
            }
        });
    });
}
function updateQuote(quoteId, lineItems, reference, terms, title, summary, quoteNumber, contactId, date, expiryDate, existingQuote) {
    return __awaiter(this, void 0, void 0, function () {
        var quote, response;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    quote = {
                        lineItems: lineItems,
                        reference: reference,
                        terms: terms,
                        title: title,
                        summary: summary,
                        quoteNumber: quoteNumber,
                        expiryDate: expiryDate,
                    };
                    // Only add contact if contactId is provided, otherwise use existing
                    if (contactId) {
                        quote.contact = { contactID: contactId };
                    }
                    else if (existingQuote === null || existingQuote === void 0 ? void 0 : existingQuote.contact) {
                        quote.contact = existingQuote.contact;
                    }
                    // Only add date if provided, otherwise use existing
                    if (date) {
                        quote.date = date;
                    }
                    else if (existingQuote === null || existingQuote === void 0 ? void 0 : existingQuote.date) {
                        quote.date = existingQuote.date;
                    }
                    return [4 /*yield*/, xero_client_js_1.xeroClient.accountingApi.updateQuote(xero_client_js_1.xeroClient.tenantId, quoteId, // quoteId
                        {
                            quotes: [quote],
                        }, // quotes
                        undefined, // idempotencyKey
                        (0, get_client_headers_js_1.getClientHeaders)())];
                case 1:
                    response = _b.sent();
                    return [2 /*return*/, (_a = response.body.quotes) === null || _a === void 0 ? void 0 : _a[0]];
            }
        });
    });
}
/**
 * Update an existing quote in Xero
 */
function updateXeroQuote(quoteId, lineItems, reference, terms, title, summary, quoteNumber, contactId, date, expiryDate) {
    return __awaiter(this, void 0, void 0, function () {
        var existingQuote, quoteStatus, updatedQuote, error_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 3, , 4]);
                    return [4 /*yield*/, getQuote(quoteId)];
                case 1:
                    existingQuote = _a.sent();
                    quoteStatus = existingQuote === null || existingQuote === void 0 ? void 0 : existingQuote.status;
                    // Only allow updates to DRAFT quotes
                    if (quoteStatus !== xero_node_1.QuoteStatusCodes.DRAFT) {
                        return [2 /*return*/, {
                                result: null,
                                isError: true,
                                error: "Cannot update quote because it is not a draft. Current status: ".concat(quoteStatus),
                            }];
                    }
                    return [4 /*yield*/, updateQuote(quoteId, lineItems, reference, terms, title, summary, quoteNumber, contactId, date, expiryDate, existingQuote)];
                case 2:
                    updatedQuote = _a.sent();
                    if (!updatedQuote) {
                        throw new Error("Quote update failed.");
                    }
                    return [2 /*return*/, {
                            result: updatedQuote,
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
