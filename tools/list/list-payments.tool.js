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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
var zod_1 = require("zod");
var list_xero_payments_handler_js_1 = require("../../handlers/list-xero-payments.handler.js");
var create_xero_tool_js_1 = require("../../helpers/create-xero-tool.js");
function paymentFormatter(payment) {
    var _a;
    return [
        "Payment ID: ".concat(payment.paymentID || "Unknown"),
        "Date: ".concat(payment.date || "Unknown date"),
        "Amount: ".concat(payment.amount || 0),
        payment.reference ? "Reference: ".concat(payment.reference) : null,
        payment.status ? "Status: ".concat(payment.status) : null,
        payment.paymentType ? "Payment Type: ".concat(payment.paymentType) : null,
        payment.updatedDateUTC ? "Last Updated: ".concat(payment.updatedDateUTC) : null,
        ((_a = payment.account) === null || _a === void 0 ? void 0 : _a.name)
            ? "Account: ".concat(payment.account.name, " (").concat(payment.account.accountID || "Unknown ID", ")")
            : null,
        payment.invoice
            ? [
                "Invoice:",
                "  Invoice Number: ".concat(payment.invoice.invoiceNumber || "Unknown"),
                "  Invoice ID: ".concat(payment.invoice.invoiceID || "Unknown"),
                payment.invoice.contact
                    ? "  Contact: ".concat(payment.invoice.contact.name || "Unknown", " (").concat(payment.invoice.contact.contactID || "Unknown ID", ")")
                    : null,
                payment.invoice.type ? "  Type: ".concat(payment.invoice.type) : null,
                payment.invoice.total !== undefined
                    ? "  Total: ".concat(payment.invoice.total)
                    : null,
                payment.invoice.amountDue !== undefined
                    ? "  Amount Due: ".concat(payment.invoice.amountDue)
                    : null,
            ]
                .filter(Boolean)
                .join("\n")
            : null,
    ]
        .filter(Boolean)
        .join("\n");
}
var ListPaymentsTool = (0, create_xero_tool_js_1.CreateXeroTool)("list-payments", "List payments in Xero. \n  This tool shows all payments made against invoices, including payment date, amount, and payment method.\n  You can filter payments by invoice number, invoice ID, payment ID, or invoice reference.\n  Ask the user if they want to see payments for a specific invoice, contact, payment or reference before running.\n  If many payments are returned, ask the user if they want to see the next page.", {
    page: zod_1.z.number().default(1),
    invoiceNumber: zod_1.z.string().optional(),
    invoiceId: zod_1.z.string().optional(),
    paymentId: zod_1.z.string().optional(),
    reference: zod_1.z.string().optional(),
}, function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
    var response, payments;
    var page = _b.page, invoiceNumber = _b.invoiceNumber, invoiceId = _b.invoiceId, paymentId = _b.paymentId, reference = _b.reference;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0: return [4 /*yield*/, (0, list_xero_payments_handler_js_1.listXeroPayments)(page, {
                    invoiceNumber: invoiceNumber,
                    invoiceId: invoiceId,
                    paymentId: paymentId,
                    reference: reference,
                })];
            case 1:
                response = _c.sent();
                if (response.error !== null) {
                    return [2 /*return*/, {
                            content: [
                                {
                                    type: "text",
                                    text: "Error listing payments: ".concat(response.error),
                                },
                            ],
                        }];
                }
                payments = response.result;
                return [2 /*return*/, {
                        content: __spreadArray([
                            {
                                type: "text",
                                text: "Found ".concat((payments === null || payments === void 0 ? void 0 : payments.length) || 0, " payments:"),
                            }
                        ], ((payments === null || payments === void 0 ? void 0 : payments.map(function (payment) { return ({
                            type: "text",
                            text: paymentFormatter(payment),
                        }); })) || []), true),
                    }];
        }
    });
}); });
exports.default = ListPaymentsTool;
