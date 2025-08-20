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
var zod_1 = require("zod");
var create_xero_payment_handler_js_1 = require("../../handlers/create-xero-payment.handler.js");
var get_deeplink_js_1 = require("../../helpers/get-deeplink.js");
var create_xero_tool_js_1 = require("../../helpers/create-xero-tool.js");
var CreatePaymentTool = (0, create_xero_tool_js_1.CreateXeroTool)("create-payment", "Create a payment against an invoice in Xero.\
 This tool records a payment transaction against an invoice. \
 You'll need to provide the invoice ID, account ID to make the payment from, and the amount. \
 The amount must be positive and should not exceed the remaining amount due on the invoice. \
 A payment can only be created for an invoice that is status AUTHORIZED \
 A payment can only be created for an invoice that is not fully paid \
 When a payment is created, a deep link to the payment in Xero is returned. \
 This deep link can be used to view the payment in Xero directly. \
 This link should be displayed to the user.", {
    invoiceId: zod_1.z.string().describe("The ID of the invoice to pay"),
    accountId: zod_1.z
        .string()
        .describe("The ID of the account the payment is made from"),
    amount: zod_1.z
        .number()
        .positive()
        .describe("The amount of the payment (must be positive)"),
    date: zod_1.z
        .string()
        .optional()
        .describe("Optional payment date in YYYY-MM-DD format"),
    reference: zod_1.z
        .string()
        .optional()
        .describe("Optional payment reference/description"),
}, function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
    var result, payment, deepLink, _c;
    var invoiceId = _b.invoiceId, accountId = _b.accountId, amount = _b.amount, date = _b.date, reference = _b.reference;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0: return [4 /*yield*/, (0, create_xero_payment_handler_js_1.createXeroPayment)({
                    invoiceId: invoiceId,
                    accountId: accountId,
                    amount: amount,
                    date: date,
                    reference: reference,
                })];
            case 1:
                result = _d.sent();
                if (result.isError) {
                    return [2 /*return*/, {
                            content: [
                                {
                                    type: "text",
                                    text: "Error creating payment: ".concat(result.error),
                                },
                            ],
                        }];
                }
                payment = result.result;
                if (!payment.paymentID) return [3 /*break*/, 3];
                return [4 /*yield*/, (0, get_deeplink_js_1.getDeepLink)(get_deeplink_js_1.DeepLinkType.PAYMENT, payment.paymentID)];
            case 2:
                _c = _d.sent();
                return [3 /*break*/, 4];
            case 3:
                _c = null;
                _d.label = 4;
            case 4:
                deepLink = _c;
                return [2 /*return*/, {
                        content: [
                            {
                                type: "text",
                                text: [
                                    "Invoice created successfully:",
                                    "ID: ".concat(payment === null || payment === void 0 ? void 0 : payment.paymentID),
                                    "Reference: ".concat(payment === null || payment === void 0 ? void 0 : payment.reference),
                                    "Invoice Number: ".concat(payment === null || payment === void 0 ? void 0 : payment.invoiceNumber),
                                    "Amount: ".concat(payment === null || payment === void 0 ? void 0 : payment.amount),
                                    "Status: ".concat(payment === null || payment === void 0 ? void 0 : payment.status),
                                    deepLink ? "Link to view: ".concat(deepLink) : null,
                                ]
                                    .filter(Boolean)
                                    .join("\n"),
                            },
                        ],
                    }];
        }
    });
}); });
exports.default = CreatePaymentTool;
