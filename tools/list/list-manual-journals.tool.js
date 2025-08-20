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
var list_xero_manual_journals_handler_js_1 = require("../../handlers/list-xero-manual-journals.handler.js");
var create_xero_tool_js_1 = require("../../helpers/create-xero-tool.js");
var zod_1 = require("zod");
var ListManualJournalsTool = (0, create_xero_tool_js_1.CreateXeroTool)("list-manual-journals", "List all manual journals from Xero.\nAsk the user if they want to see a specific manual journal or all manual journals before running.\nCan optionally pass in manual journal ID to retrieve a specific journal, or a date to filter journals modified after that date.\nThe response presents a complete overview of all manual journals currently registered in your Xero account, with their details. \nAsk the user if they want the next page of manual journals after running this tool if 10 manual journals are returned.\nIf they want the next page, call this tool again with the next page number, modified date, and the manual journal ID if one was provided in the previous call.", {
    manualJournalId: zod_1.z
        .string()
        .optional()
        .describe("Optional ID of the manual journal to retrieve"),
    modifiedAfter: zod_1.z
        .string()
        .optional()
        .describe("Optional date YYYY-MM-DD to filter journals modified after this date"),
    page: zod_1.z.number().optional().describe("Optional page number for pagination"),
    // TODO: where, order
}, function (args) { return __awaiter(void 0, void 0, void 0, function () {
    var response, manualJournals;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (0, list_xero_manual_journals_handler_js_1.listXeroManualJournals)(args === null || args === void 0 ? void 0 : args.page, args === null || args === void 0 ? void 0 : args.manualJournalId, args === null || args === void 0 ? void 0 : args.modifiedAfter)];
            case 1:
                response = _a.sent();
                if (response.isError) {
                    return [2 /*return*/, {
                            content: [
                                {
                                    type: "text",
                                    text: "Error listing manual journals: ".concat(response.error),
                                },
                            ],
                        }];
                }
                manualJournals = response.result;
                return [2 /*return*/, {
                        content: __spreadArray([
                            {
                                type: "text",
                                text: "Found ".concat((manualJournals === null || manualJournals === void 0 ? void 0 : manualJournals.length) || 0, " manual journals:"),
                            }
                        ], ((manualJournals === null || manualJournals === void 0 ? void 0 : manualJournals.map(function (journal) { return ({
                            type: "text",
                            text: [
                                "Manual Journal ID: ".concat(journal.manualJournalID),
                                journal.narration
                                    ? "Description: ".concat(journal.narration)
                                    : "No description",
                                journal.date ? "Date: ".concat(journal.date) : null,
                                journal.journalLines
                                    ? journal.journalLines.map(function (line) { return ({
                                        type: "text",
                                        text: [
                                            "Line Amount: ".concat(line.lineAmount),
                                            line.accountCode
                                                ? "Account Code: ".concat(line.accountCode)
                                                : "No account code",
                                            line.description
                                                ? "Description: ".concat(line.description)
                                                : "No description",
                                            line.taxType ? "Tax Type: ".concat(line.taxType) : "No tax type",
                                            "Tax Amount: ".concat(line.taxAmount),
                                        ]
                                            .filter(Boolean)
                                            .join("\n"),
                                    }); })
                                    : [{ type: "text", text: "No journal lines" }],
                                journal.lineAmountTypes
                                    ? "Line Amount Types: ".concat(journal.lineAmountTypes)
                                    : "No line amount types",
                                journal.status ? "Status: ".concat(journal.status) : "No status",
                                journal.url ? "URL: ".concat(journal.url) : "No URL",
                                "Show on Cash Basis Reports: ".concat(journal.showOnCashBasisReports),
                                "Has Attachments: ".concat(journal.hasAttachments),
                                journal.updatedDateUTC
                                    ? "Last Updated: ".concat(journal.updatedDateUTC.toLocaleDateString())
                                    : "No last updated date",
                            ]
                                .filter(Boolean)
                                .join("\n"),
                        }); })) || []), true),
                    }];
        }
    });
}); });
exports.default = ListManualJournalsTool;
