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
exports.listXeroPayments = listXeroPayments;
var xero_client_js_1 = require("../clients/xero-client.js");
var format_error_js_1 = require("../helpers/format-error.js");
var get_client_headers_js_1 = require("../helpers/get-client-headers.js");
function getPayments() {
    return __awaiter(this, arguments, void 0, function (page, _a) {
        var whereConditions, where, response;
        var _b;
        if (page === void 0) { page = 1; }
        var invoiceNumber = _a.invoiceNumber, invoiceId = _a.invoiceId, paymentId = _a.paymentId, reference = _a.reference;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0: return [4 /*yield*/, xero_client_js_1.xeroClient.authenticate()];
                case 1:
                    _c.sent();
                    whereConditions = [];
                    if (invoiceId) {
                        whereConditions.push("Invoice.InvoiceID==guid(\"".concat(invoiceId, "\")"));
                    }
                    if (invoiceNumber) {
                        whereConditions.push("Invoice.InvoiceNumber==\"".concat(invoiceNumber, "\""));
                    }
                    if (paymentId) {
                        whereConditions.push("PaymentID==guid(\"".concat(paymentId, "\")"));
                    }
                    if (reference) {
                        whereConditions.push("Reference==\"".concat(reference, "\""));
                    }
                    where = whereConditions.length > 0 ? whereConditions.join(" AND ") : undefined;
                    return [4 /*yield*/, xero_client_js_1.xeroClient.accountingApi.getPayments(xero_client_js_1.xeroClient.tenantId, undefined, // ifModifiedSince
                        where, "UpdatedDateUTC DESC", // order
                        page, // page
                        10, // pageSize
                        (0, get_client_headers_js_1.getClientHeaders)())];
                case 2:
                    response = _c.sent();
                    return [2 /*return*/, (_b = response.body.payments) !== null && _b !== void 0 ? _b : []];
            }
        });
    });
}
/**
 * List payments from Xero
 */
function listXeroPayments() {
    return __awaiter(this, arguments, void 0, function (page, _a) {
        var payments, error_1;
        if (page === void 0) { page = 1; }
        var invoiceNumber = _a.invoiceNumber, invoiceId = _a.invoiceId, paymentId = _a.paymentId, reference = _a.reference;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _b.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, getPayments(page, {
                            invoiceNumber: invoiceNumber,
                            invoiceId: invoiceId,
                            paymentId: paymentId,
                            reference: reference,
                        })];
                case 1:
                    payments = _b.sent();
                    return [2 /*return*/, {
                            result: payments,
                            isError: false,
                            error: null,
                        }];
                case 2:
                    error_1 = _b.sent();
                    return [2 /*return*/, {
                            result: null,
                            isError: true,
                            error: (0, format_error_js_1.formatError)(error_1),
                        }];
                case 3: return [2 /*return*/];
            }
        });
    });
}
