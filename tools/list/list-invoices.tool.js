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
var list_xero_invoices_handler_js_1 = require("../../handlers/list-xero-invoices.handler.js");
var create_xero_tool_js_1 = require("../../helpers/create-xero-tool.js");
var format_line_item_js_1 = require("../../helpers/format-line-item.js");
var ListInvoicesTool = (0, create_xero_tool_js_1.CreateXeroTool)("list-invoices", "List invoices in Xero. This includes Draft, Submitted, and Paid invoices. \
  Ask the user if they want to see invoices for a specific contact, \
  invoice number, or to see all invoices before running. \
  Ask the user if they want the next page of invoices after running this tool \
  if 10 invoices are returned. \
  If they want the next page, call this tool again with the next page number \
  and the contact or invoice number if one was provided in the previous call.", {
    page: zod_1.z.number(),
    contactIds: zod_1.z.array(zod_1.z.string()).optional(),
    invoiceNumbers: zod_1.z
        .array(zod_1.z.string())
        .optional()
        .describe("If provided, invoice line items will also be returned"),
}, function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
    var response, invoices, returnLineItems;
    var _c;
    var page = _b.page, contactIds = _b.contactIds, invoiceNumbers = _b.invoiceNumbers;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0: return [4 /*yield*/, (0, list_xero_invoices_handler_js_1.listXeroInvoices)(page, contactIds, invoiceNumbers)];
            case 1:
                response = _d.sent();
                if (response.error !== null) {
                    return [2 /*return*/, {
                            content: [
                                {
                                    type: "text",
                                    text: "Error listing invoices: ".concat(response.error),
                                },
                            ],
                        }];
                }
                invoices = response.result;
                returnLineItems = ((_c = invoiceNumbers === null || invoiceNumbers === void 0 ? void 0 : invoiceNumbers.length) !== null && _c !== void 0 ? _c : 0) > 0;
                return [2 /*return*/, {
                        content: __spreadArray([
                            {
                                type: "text",
                                text: "Found ".concat((invoices === null || invoices === void 0 ? void 0 : invoices.length) || 0, " invoices:"),
                            }
                        ], ((invoices === null || invoices === void 0 ? void 0 : invoices.map(function (invoice) {
                            var _a;
                            return ({
                                type: "text",
                                text: [
                                    "Invoice ID: ".concat(invoice.invoiceID),
                                    "Invoice: ".concat(invoice.invoiceNumber),
                                    invoice.reference ? "Reference: ".concat(invoice.reference) : null,
                                    "Type: ".concat(invoice.type || "Unknown"),
                                    "Status: ".concat(invoice.status || "Unknown"),
                                    invoice.contact
                                        ? "Contact: ".concat(invoice.contact.name, " (").concat(invoice.contact.contactID, ")")
                                        : null,
                                    invoice.date ? "Date: ".concat(invoice.date) : null,
                                    invoice.dueDate ? "Due Date: ".concat(invoice.dueDate) : null,
                                    invoice.lineAmountTypes
                                        ? "Line Amount Types: ".concat(invoice.lineAmountTypes)
                                        : null,
                                    invoice.subTotal ? "Sub Total: ".concat(invoice.subTotal) : null,
                                    invoice.totalTax ? "Total Tax: ".concat(invoice.totalTax) : null,
                                    "Total: ".concat(invoice.total || 0),
                                    invoice.totalDiscount
                                        ? "Total Discount: ".concat(invoice.totalDiscount)
                                        : null,
                                    invoice.currencyCode ? "Currency: ".concat(invoice.currencyCode) : null,
                                    invoice.currencyRate
                                        ? "Currency Rate: ".concat(invoice.currencyRate)
                                        : null,
                                    invoice.updatedDateUTC
                                        ? "Last Updated: ".concat(invoice.updatedDateUTC)
                                        : null,
                                    invoice.fullyPaidOnDate
                                        ? "Fully Paid On: ".concat(invoice.fullyPaidOnDate)
                                        : null,
                                    invoice.amountDue ? "Amount Due: ".concat(invoice.amountDue) : null,
                                    invoice.amountPaid ? "Amount Paid: ".concat(invoice.amountPaid) : null,
                                    invoice.amountCredited
                                        ? "Amount Credited: ".concat(invoice.amountCredited)
                                        : null,
                                    invoice.hasErrors ? "Has Errors: Yes" : null,
                                    invoice.isDiscounted ? "Is Discounted: Yes" : null,
                                    returnLineItems
                                        ? "Line Items: ".concat((_a = invoice.lineItems) === null || _a === void 0 ? void 0 : _a.map(format_line_item_js_1.formatLineItem))
                                        : null,
                                ]
                                    .filter(Boolean)
                                    .join("\n"),
                            });
                        })) || []), true),
                    }];
        }
    });
}); });
exports.default = ListInvoicesTool;
