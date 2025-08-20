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
var update_xero_contact_handler_js_1 = require("../../handlers/update-xero-contact.handler.js");
var zod_1 = require("zod");
var get_deeplink_js_1 = require("../../helpers/get-deeplink.js");
var ensure_error_js_1 = require("../../helpers/ensure-error.js");
var create_xero_tool_js_1 = require("../../helpers/create-xero-tool.js");
var UpdateContactTool = (0, create_xero_tool_js_1.CreateXeroTool)("update-contact", "Update a contact in Xero.\
 When a contact is updated, a deep link to the contact in Xero is returned. \
 This deep link can be used to view the contact in Xero directly. \
 This link should be displayed to the user.", {
    contactId: zod_1.z.string(),
    name: zod_1.z.string(),
    firstName: zod_1.z.string().optional(),
    lastName: zod_1.z.string().optional(),
    email: zod_1.z.string().email().optional(),
    phone: zod_1.z.string().optional(),
    address: zod_1.z
        .object({
        addressLine1: zod_1.z.string(),
        addressLine2: zod_1.z.string().optional(),
        city: zod_1.z.string().optional(),
        region: zod_1.z.string().optional(),
        postalCode: zod_1.z.string().optional(),
        country: zod_1.z.string().optional(),
    })
        .optional(),
}, function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
    var response, contact, deepLink, _c, error_1, err;
    var contactId = _b.contactId, name = _b.name, firstName = _b.firstName, lastName = _b.lastName, email = _b.email, phone = _b.phone, address = _b.address;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                _d.trys.push([0, 5, , 6]);
                return [4 /*yield*/, (0, update_xero_contact_handler_js_1.updateXeroContact)(contactId, name, firstName, lastName, email, phone, address)];
            case 1:
                response = _d.sent();
                if (response.isError) {
                    return [2 /*return*/, {
                            content: [
                                {
                                    type: "text",
                                    text: "Error updating contact: ".concat(response.error),
                                },
                            ],
                        }];
                }
                contact = response.result;
                if (!contact.contactID) return [3 /*break*/, 3];
                return [4 /*yield*/, (0, get_deeplink_js_1.getDeepLink)(get_deeplink_js_1.DeepLinkType.CONTACT, contact.contactID)];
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
                                    "Contact updated: ".concat(contact.name, " (ID: ").concat(contact.contactID, ")"),
                                    deepLink ? "Link to view: ".concat(deepLink) : null,
                                ]
                                    .filter(Boolean)
                                    .join("\n"),
                            },
                        ],
                    }];
            case 5:
                error_1 = _d.sent();
                err = (0, ensure_error_js_1.ensureError)(error_1);
                return [2 /*return*/, {
                        content: [
                            {
                                type: "text",
                                text: "Error creating contact: ".concat(err.message),
                            },
                        ],
                    }];
            case 6: return [2 /*return*/];
        }
    });
}); });
exports.default = UpdateContactTool;
