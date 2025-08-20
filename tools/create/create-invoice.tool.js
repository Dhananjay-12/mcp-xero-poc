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
var create_xero_invoice_handler_js_1 = require("../../handlers/create-xero-invoice.handler.js");
var get_deeplink_js_1 = require("../../helpers/get-deeplink.js");
var create_xero_tool_js_1 = require("../../helpers/create-xero-tool.js");
var xero_node_1 = require("xero-node");
var trackingSchema = zod_1.z.object({
    name: zod_1.z.string().describe("The name of the tracking category. Can be obtained from the list-tracking-categories tool"),
    option: zod_1.z.string().describe("The name of the tracking option. Can be obtained from the list-tracking-categories tool"),
    trackingCategoryID: zod_1.z.string().describe("The ID of the tracking category. \
    Can be obtained from the list-tracking-categories tool"),
});
var lineItemSchema = zod_1.z.object({
    description: zod_1.z.string().describe("The description of the line item"),
    quantity: zod_1.z.number().describe("The quantity of the line item"),
    unitAmount: zod_1.z.number().describe("The price per unit of the line item"),
    accountCode: zod_1.z.string().describe("The account code of the line item - can be obtained from the list-accounts tool"),
    taxType: zod_1.z.string().describe("The tax type of the line item - can be obtained from the list-tax-rates tool"),
    itemCode: zod_1.z.string().describe("The item code of the line item - can be obtained from the list-items tool \
    If the item is not listed, add without an item code and ask the user if they would like to add an item code.").optional(),
    tracking: zod_1.z.array(trackingSchema).describe("Up to 2 tracking categories and options can be added to the line item. \
    Can be obtained from the list-tracking-categories tool. \
    Only use if prompted by the user.").optional(),
});
var CreateInvoiceTool = (0, create_xero_tool_js_1.CreateXeroTool)("create-invoice", "Create an invoice in Xero.\
 When an invoice is created, a deep link to the invoice in Xero is returned. \
 This deep link can be used to view the invoice in Xero directly. \
 This link should be displayed to the user.", {
    contactId: zod_1.z.string().describe("The ID of the contact to create the invoice for. \
      Can be obtained from the list-contacts tool."),
    lineItems: zod_1.z.array(lineItemSchema),
    type: zod_1.z.enum(["ACCREC", "ACCPAY"]).describe("The type of invoice to create. \
      ACCREC is for sales invoices, Accounts Receivable, or customer invoices. \
      ACCPAY is for purchase invoices, Accounts Payable invoices, supplier invoices, or bills. \
      If the type is not specified, the default is ACCREC."),
    reference: zod_1.z.string().describe("A reference number for the invoice.").optional(),
    date: zod_1.z.string().describe("The date the invoice was created (YYYY-MM-DD format).").optional(),
}, function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
    var xeroInvoiceType, result, invoice, deepLink, _c;
    var _d;
    var contactId = _b.contactId, lineItems = _b.lineItems, type = _b.type, reference = _b.reference, date = _b.date;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                xeroInvoiceType = type === "ACCREC" ? xero_node_1.Invoice.TypeEnum.ACCREC : xero_node_1.Invoice.TypeEnum.ACCPAY;
                return [4 /*yield*/, (0, create_xero_invoice_handler_js_1.createXeroInvoice)(contactId, lineItems, xeroInvoiceType, reference, date)];
            case 1:
                result = _e.sent();
                if (result.isError) {
                    return [2 /*return*/, {
                            content: [
                                {
                                    type: "text",
                                    text: "Error creating invoice: ".concat(result.error),
                                },
                            ],
                        }];
                }
                invoice = result.result;
                if (!invoice.invoiceID) return [3 /*break*/, 3];
                return [4 /*yield*/, (0, get_deeplink_js_1.getDeepLink)(invoice.type === xero_node_1.Invoice.TypeEnum.ACCREC ? get_deeplink_js_1.DeepLinkType.INVOICE : get_deeplink_js_1.DeepLinkType.BILL, invoice.invoiceID)];
            case 2:
                _c = _e.sent();
                return [3 /*break*/, 4];
            case 3:
                _c = null;
                _e.label = 4;
            case 4:
                deepLink = _c;
                return [2 /*return*/, {
                        content: [
                            {
                                type: "text",
                                text: [
                                    "Invoice created successfully:",
                                    "ID: ".concat(invoice === null || invoice === void 0 ? void 0 : invoice.invoiceID),
                                    "Contact: ".concat((_d = invoice === null || invoice === void 0 ? void 0 : invoice.contact) === null || _d === void 0 ? void 0 : _d.name),
                                    "Type: ".concat(invoice === null || invoice === void 0 ? void 0 : invoice.type),
                                    "Date: ".concat(invoice === null || invoice === void 0 ? void 0 : invoice.date),
                                    "Total: ".concat(invoice === null || invoice === void 0 ? void 0 : invoice.total),
                                    "Status: ".concat(invoice === null || invoice === void 0 ? void 0 : invoice.status),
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
exports.default = CreateInvoiceTool;
