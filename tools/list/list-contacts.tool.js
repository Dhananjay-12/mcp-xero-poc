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
var list_xero_contacts_handler_js_1 = require("../../handlers/list-xero-contacts.handler.js");
var create_xero_tool_js_1 = require("../../helpers/create-xero-tool.js");
var zod_1 = require("zod");
var ListContactsTool = (0, create_xero_tool_js_1.CreateXeroTool)("list-contacts", "List all contacts in Xero. This includes Suppliers and Customers.", {
    page: zod_1.z.number().optional().describe("Optional page number to retrieve for pagination. \
      If not provided, the first page will be returned. If 100 contacts are returned, \
      call this tool again with the next page number."),
}, function (params) { return __awaiter(void 0, void 0, void 0, function () {
    var page, response, contacts;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                page = params.page;
                return [4 /*yield*/, (0, list_xero_contacts_handler_js_1.listXeroContacts)(page)];
            case 1:
                response = _a.sent();
                if (response.isError) {
                    return [2 /*return*/, {
                            content: [
                                {
                                    type: "text",
                                    text: "Error listing contacts: ".concat(response.error),
                                },
                            ],
                        }];
                }
                contacts = response.result;
                return [2 /*return*/, {
                        content: __spreadArray([
                            {
                                type: "text",
                                text: "Found ".concat((contacts === null || contacts === void 0 ? void 0 : contacts.length) || 0, " contacts").concat(page ? " (page ".concat(page, ")") : '', ":"),
                            }
                        ], ((contacts === null || contacts === void 0 ? void 0 : contacts.map(function (contact) {
                            var _a;
                            return ({
                                type: "text",
                                text: [
                                    "Contact: ".concat(contact.name),
                                    "ID: ".concat(contact.contactID),
                                    contact.firstName ? "First Name: ".concat(contact.firstName) : null,
                                    contact.lastName ? "Last Name: ".concat(contact.lastName) : null,
                                    contact.emailAddress
                                        ? "Email: ".concat(contact.emailAddress)
                                        : "No email",
                                    contact.accountsReceivableTaxType
                                        ? "AR Tax Type: ".concat(contact.accountsReceivableTaxType)
                                        : null,
                                    contact.accountsPayableTaxType
                                        ? "AP Tax Type: ".concat(contact.accountsPayableTaxType)
                                        : null,
                                    "Type: ".concat([
                                        contact.isCustomer ? "Customer" : null,
                                        contact.isSupplier ? "Supplier" : null,
                                    ]
                                        .filter(Boolean)
                                        .join(", ") || "Unknown"),
                                    contact.defaultCurrency
                                        ? "Default Currency: ".concat(contact.defaultCurrency)
                                        : null,
                                    contact.updatedDateUTC
                                        ? "Last Updated: ".concat(contact.updatedDateUTC)
                                        : null,
                                    "Status: ".concat(contact.contactStatus || "Unknown"),
                                    ((_a = contact.contactGroups) === null || _a === void 0 ? void 0 : _a.length)
                                        ? "Groups: ".concat(contact.contactGroups.map(function (g) { return g.name; }).join(", "))
                                        : null,
                                    contact.hasAttachments ? "Has Attachments: Yes" : null,
                                    contact.hasValidationErrors ? "Has Validation Errors: Yes" : null,
                                ]
                                    .filter(Boolean)
                                    .join("\n"),
                            });
                        })) || []), true),
                    }];
        }
    });
}); });
exports.default = ListContactsTool;
