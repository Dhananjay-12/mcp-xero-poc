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
var update_xero_quote_handler_js_1 = require("../../handlers/update-xero-quote.handler.js");
var get_deeplink_js_1 = require("../../helpers/get-deeplink.js");
var create_xero_tool_js_1 = require("../../helpers/create-xero-tool.js");
var lineItemSchema = zod_1.z.object({
    description: zod_1.z.string(),
    quantity: zod_1.z.number(),
    unitAmount: zod_1.z.number(),
    accountCode: zod_1.z.string(),
    taxType: zod_1.z.string(),
});
var UpdateQuoteTool = (0, create_xero_tool_js_1.CreateXeroTool)("update-quote", "Update a quote in Xero. Only works on draft quotes.\
  All line items must be provided. Any line items not provided will be removed. Including existing line items.\
  Do not modify line items that have not been specified by the user. \
 When a quote is updated, a deep link to the quote in Xero is returned. \
 This deep link can be used to view the quote in Xero directly. \
 This link should be displayed to the user.", {
    quoteId: zod_1.z.string(),
    lineItems: zod_1.z.array(lineItemSchema).optional().describe("All line items must be provided. Any line items not provided will be removed. Including existing line items. \
      Do not modify line items that have not been specified by the user"),
    reference: zod_1.z.string().optional(),
    terms: zod_1.z.string().optional(),
    title: zod_1.z.string().optional(),
    summary: zod_1.z.string().optional(),
    quoteNumber: zod_1.z.string().optional(),
    contactId: zod_1.z.string().optional(),
    date: zod_1.z.string().optional(),
    expiryDate: zod_1.z.string().optional(),
}, function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
    var result, quote, deepLink, _c;
    var _d;
    var quoteId = _b.quoteId, lineItems = _b.lineItems, reference = _b.reference, terms = _b.terms, title = _b.title, summary = _b.summary, quoteNumber = _b.quoteNumber, contactId = _b.contactId, date = _b.date, expiryDate = _b.expiryDate;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0: return [4 /*yield*/, (0, update_xero_quote_handler_js_1.updateXeroQuote)(quoteId, lineItems, reference, terms, title, summary, quoteNumber, contactId, date, expiryDate)];
            case 1:
                result = _e.sent();
                if (result.isError) {
                    return [2 /*return*/, {
                            content: [
                                {
                                    type: "text",
                                    text: "Error updating quote: ".concat(result.error),
                                },
                            ],
                        }];
                }
                quote = result.result;
                if (!quote.quoteID) return [3 /*break*/, 3];
                return [4 /*yield*/, (0, get_deeplink_js_1.getDeepLink)(get_deeplink_js_1.DeepLinkType.QUOTE, quote.quoteID)];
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
                                    "Quote updated successfully:",
                                    "ID: ".concat(quote === null || quote === void 0 ? void 0 : quote.quoteID),
                                    "Contact: ".concat((_d = quote === null || quote === void 0 ? void 0 : quote.contact) === null || _d === void 0 ? void 0 : _d.name),
                                    "Total: ".concat(quote === null || quote === void 0 ? void 0 : quote.total),
                                    "Status: ".concat(quote === null || quote === void 0 ? void 0 : quote.status),
                                    deepLink ? "Link to view: ".concat(deepLink) : null,
                                ].join("\n"),
                            },
                        ],
                    }];
        }
    });
}); });
exports.default = UpdateQuoteTool;
