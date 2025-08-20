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
var create_xero_tool_js_1 = require("../../helpers/create-xero-tool.js");
var create_xero_manual_journal_handler_js_1 = require("../../handlers/create-xero-manual-journal.handler.js");
var get_deeplink_js_1 = require("../../helpers/get-deeplink.js");
var ensure_error_js_1 = require("../../helpers/ensure-error.js");
var CreateManualJournalTool = (0, create_xero_tool_js_1.CreateXeroTool)("create-manual-journal", "Create a manual journal in Xero.\
  Retrieve a list of account codes in Xero to use for the journal lines.\
  Journal lines must contain at least two individual journal lines with account codes, \
  use basic accounting account types pairing when not specified, \
  and make sure journal line pairs have credit and debit balanced.", {
    narration: zod_1.z
        .string()
        .describe("Description of manual journal being posted"),
    manualJournalLines: zod_1.z
        .array(zod_1.z.object({
        lineAmount: zod_1.z
            .number()
            .describe("Total for manual journal line. Debits are positive, credits are negative value"),
        accountCode: zod_1.z.string().describe("Account code for the journal line"),
        description: zod_1.z
            .string()
            .optional()
            .describe("Optional description for manual journal line"),
        taxType: zod_1.z
            .string()
            .optional()
            .describe("Optional tax type for the manual journal line"),
        // TODO: TODO: tracking can be added here
    }))
        .describe("The manualJournalLines element must contain at least two individual manualJournalLine sub-elements"),
    date: zod_1.z.string().optional().describe("Optional date in YYYY-MM-DD format"),
    lineAmountTypes: zod_1.z
        .enum(["EXCLUSIVE", "INCLUSIVE", "NO_TAX"])
        .optional()
        .describe("Optional line amount types (EXCLUSIVE, INCLUSIVE, NO_TAX), NO_TAX by default"),
    status: zod_1.z
        .enum(["DRAFT", "POSTED", "DELETED", "VOID", "ARCHIVED"])
        .optional()
        .describe("Optional status of the manual journal (DRAFT, POSTED, DELETED, VOID, ARCHIVED), DRAFT by default"),
    url: zod_1.z
        .string()
        .optional()
        .describe("Optional URL link to a source document"),
    showOnCashBasisReports: zod_1.z
        .boolean()
        .optional()
        .describe("Optional boolean to show on cash basis reports, default is true"),
}, function (args) { return __awaiter(void 0, void 0, void 0, function () {
    var response, manualJournal, deepLink, _a, error_1, err;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 5, , 6]);
                return [4 /*yield*/, (0, create_xero_manual_journal_handler_js_1.createXeroManualJournal)(args.narration, args.manualJournalLines, args.date, args.lineAmountTypes, args.status, args.url, args.showOnCashBasisReports)];
            case 1:
                response = _b.sent();
                if (response.isError) {
                    return [2 /*return*/, {
                            content: [
                                {
                                    type: "text",
                                    text: "Error creating manual journal: ".concat(response.error),
                                },
                            ],
                        }];
                }
                manualJournal = response.result;
                if (!manualJournal.manualJournalID) return [3 /*break*/, 3];
                return [4 /*yield*/, (0, get_deeplink_js_1.getDeepLink)(get_deeplink_js_1.DeepLinkType.MANUAL_JOURNAL, manualJournal.manualJournalID)];
            case 2:
                _a = _b.sent();
                return [3 /*break*/, 4];
            case 3:
                _a = null;
                _b.label = 4;
            case 4:
                deepLink = _a;
                return [2 /*return*/, {
                        content: [
                            {
                                type: "text",
                                text: [
                                    "Manual journal created: ".concat(manualJournal.narration, " (ID: ").concat(manualJournal.manualJournalID, ")"),
                                    manualJournal.date ? "Date: ".concat(manualJournal.date) : null,
                                    manualJournal.status
                                        ? "Status: ".concat(manualJournal.status)
                                        : "No status",
                                    manualJournal.journalLines
                                        ? manualJournal.journalLines.map(function (line) { return ({
                                            type: "text",
                                            text: [
                                                "Line Amount: ".concat(line.lineAmount),
                                                line.accountCode
                                                    ? "Account Code: ".concat(line.accountCode)
                                                    : "No account code",
                                                line.description
                                                    ? "Description: ".concat(line.description)
                                                    : "No description",
                                                line.taxType
                                                    ? "Tax Type: ".concat(line.taxType)
                                                    : "No tax type",
                                                "Tax Amount: ".concat(line.taxAmount),
                                            ]
                                                .filter(Boolean)
                                                .join("\n"),
                                        }); })
                                        : [{ type: "text", text: "No journal lines" }],
                                    "Show on Cash Basis Reports: ".concat(manualJournal.showOnCashBasisReports),
                                    deepLink ? "Link to view: ".concat(deepLink) : null,
                                ]
                                    .filter(Boolean)
                                    .join("\n"),
                            },
                        ],
                    }];
            case 5:
                error_1 = _b.sent();
                err = (0, ensure_error_js_1.ensureError)(error_1);
                return [2 /*return*/, {
                        content: [
                            {
                                type: "text",
                                text: "Error creating manual journal: ".concat(err.message),
                            },
                        ],
                    }];
            case 6: return [2 /*return*/];
        }
    });
}); });
exports.default = CreateManualJournalTool;
