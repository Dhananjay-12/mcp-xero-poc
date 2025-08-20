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
var list_xero_organisation_details_handler_js_1 = require("../../handlers/list-xero-organisation-details.handler.js");
var get_external_link_js_1 = require("../../helpers/get-external-link.js");
var create_xero_tool_js_1 = require("../../helpers/create-xero-tool.js");
var ListOrganisationDetailsTool = (0, create_xero_tool_js_1.CreateXeroTool)("list-organisation-details", "Lists the organisation details from Xero. Use this tool to get information about the current Xero organisation.", {}, function () { return __awaiter(void 0, void 0, void 0, function () {
    var response, organisation, resolvedExternalLinks, addresses, paymentTerms, phones, organisationDetails;
    var _a, _b, _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0: return [4 /*yield*/, (0, list_xero_organisation_details_handler_js_1.listXeroOrganisationDetails)()];
            case 1:
                response = _d.sent();
                if (response.error !== null) {
                    return [2 /*return*/, {
                            content: [
                                {
                                    type: "text",
                                    text: "Error fetching organisation details: ".concat(response.error || "Unknown error"),
                                },
                            ],
                        }];
                }
                organisation = response.result;
                if (!organisation) {
                    return [2 /*return*/, {
                            content: [
                                {
                                    type: "text",
                                    text: "No organisation details found.",
                                },
                            ],
                        }];
                }
                resolvedExternalLinks = ((_a = organisation.externalLinks) === null || _a === void 0 ? void 0 : _a.map(function (link, index) { return "".concat(index + 1, ". ").concat(link.linkType, ": ").concat(link.url ? (0, get_external_link_js_1.getExternalLink)(link.url) : link.url); })) || [];
                addresses = ((_b = organisation.addresses) === null || _b === void 0 ? void 0 : _b.map(function (address, index) {
                    return "Address ".concat(index + 1, " (").concat(address.addressType || "", "): ").concat([
                        address.addressLine1,
                        address.addressLine2,
                        address.city,
                        address.postalCode,
                        address.country,
                    ]
                        .filter(Boolean)
                        .join(", "));
                }).join("\n")) || "No addresses available.";
                paymentTerms = organisation.paymentTerms
                    ? Object.entries(organisation.paymentTerms).map(function (_a, index) {
                        var key = _a[0], value = _a[1];
                        return "".concat(index + 1, ". ").concat(key, ": ").concat(value);
                    }).join("\n")
                    : "No payment terms available.";
                phones = ((_c = organisation.phones) === null || _c === void 0 ? void 0 : _c.map(function (phone, index) {
                    return "Phone ".concat(index + 1, ": ").concat(phone.phoneType || "Unknown type", " - ").concat(phone.phoneNumber || "No number");
                }).join("\n")) || "No phone numbers available.";
                organisationDetails = [
                    "Name: ".concat(organisation.name, " || \"No name available.\""),
                    "Legal Name: ".concat(organisation.legalName, " || \"No legal name available.\""),
                    "Pays Tax: ".concat(organisation.paysTax ? "Yes" : "No"),
                    "Short Code: ".concat(organisation.shortCode, " || \"No short code available.\""),
                    "Organisation ID: ".concat(organisation.organisationID, " || \"No organisation ID available.\""),
                    "Version: ".concat(organisation.version, " || \"No version available.\""),
                    organisation.organisationType ? "Organisation Type: ".concat(organisation.organisationType) : null,
                    "Base Currency: ".concat(organisation.baseCurrency, " || \"No base currency available.\""),
                    "Country Code: ".concat(organisation.countryCode, " || \"No country code available.\""),
                    "Timezone: ".concat(organisation.timezone, " || \"No timezone available.\""),
                    organisation.registrationNumber ? "Registration Number: ".concat(organisation.registrationNumber) : null,
                    organisation.taxNumber ? "Tax Number: ".concat(organisation.taxNumber) : null,
                    organisation.organisationEntityType ? "Organisation Entity Type: ".concat(organisation.organisationEntityType) : null,
                    "Financial Year End Day: ".concat(organisation.financialYearEndDay, " || \"No financial year end day set.\""),
                    "Financial Year End Month: ".concat(organisation.financialYearEndMonth, " || \"No financial year end month set.\""),
                    "Sales Tax Basis: ".concat(organisation.salesTaxBasis, " || \"No sales tax basis available.\""),
                    "Sales Tax Period: ".concat(organisation.salesTaxPeriod, " || \"No sales tax period available.\""),
                    organisation.periodLockDate ? "Period Lock Date: ".concat(organisation.periodLockDate) : null,
                    organisation.organisationStatus ? "Organisation Status: ".concat(organisation.organisationStatus) : null,
                    "Created Date: ".concat(organisation.createdDateUTC, " || \"No created date available.\""),
                    "Edition: ".concat(organisation.edition, " || \"No edition available.\""),
                    "Class: ".concat(organisation._class, " || \"No class available.\""),
                    "Is Demo Company: ".concat(organisation.isDemoCompany ? "Yes" : "No"),
                    organisation.lineOfBusiness ? "Line of Business: ".concat(organisation.lineOfBusiness) : null,
                    "Addresses:\n".concat(addresses),
                    "Phone Numbers:\n".concat(phones),
                    "External Links:\n".concat(resolvedExternalLinks.join("\n")),
                    "Payment Terms:\n".concat(paymentTerms),
                ].filter(Boolean).join("\n");
                return [2 /*return*/, {
                        content: [
                            {
                                type: "text",
                                text: "Organisation Details:",
                            },
                            {
                                type: "text",
                                text: organisationDetails,
                            },
                        ],
                    }];
        }
    });
}); });
exports.default = ListOrganisationDetailsTool;
