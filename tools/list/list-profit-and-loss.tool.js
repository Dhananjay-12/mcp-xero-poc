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
var list_xero_profit_and_loss_handler_js_1 = require("../../handlers/list-xero-profit-and-loss.handler.js");
var create_xero_tool_js_1 = require("../../helpers/create-xero-tool.js");
var ListProfitAndLossTool = (0, create_xero_tool_js_1.CreateXeroTool)("list-profit-and-loss", "Lists profit and loss report in Xero. This provides a summary of revenue, expenses, and profit or loss over a specified period of time.", {
    fromDate: zod_1.z.string().optional().describe("Optional start date in YYYY-MM-DD format"),
    toDate: zod_1.z.string().optional().describe("Optional end date in YYYY-MM-DD format"),
    periods: zod_1.z.number().optional().describe("Optional number of periods to compare"),
    timeframe: zod_1.z.enum(["MONTH", "QUARTER", "YEAR"]).optional().describe("Optional timeframe for the report (MONTH, QUARTER, YEAR)"),
    standardLayout: zod_1.z.boolean().optional().describe("Optional flag to use standard layout"),
    paymentsOnly: zod_1.z.boolean().optional().describe("Optional flag to include only accounts with payments"),
}, function (args) { return __awaiter(void 0, void 0, void 0, function () {
    var response, profitAndLossReport;
    var _a, _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0: return [4 /*yield*/, (0, list_xero_profit_and_loss_handler_js_1.listXeroProfitAndLoss)(args === null || args === void 0 ? void 0 : args.fromDate, args === null || args === void 0 ? void 0 : args.toDate, args === null || args === void 0 ? void 0 : args.periods, args === null || args === void 0 ? void 0 : args.timeframe, args === null || args === void 0 ? void 0 : args.standardLayout, args === null || args === void 0 ? void 0 : args.paymentsOnly)];
            case 1:
                response = _c.sent();
                if (response.error !== null) {
                    return [2 /*return*/, {
                            content: [
                                {
                                    type: "text",
                                    text: "Error listing profit and loss report: ".concat(response.error),
                                },
                            ],
                        }];
                }
                profitAndLossReport = response.result;
                return [2 /*return*/, {
                        content: [
                            {
                                type: "text",
                                text: "Profit and Loss Report: ".concat((_a = profitAndLossReport === null || profitAndLossReport === void 0 ? void 0 : profitAndLossReport.reportName) !== null && _a !== void 0 ? _a : "Unnamed"),
                            },
                            {
                                type: "text",
                                text: "Date Range: ".concat((_b = profitAndLossReport === null || profitAndLossReport === void 0 ? void 0 : profitAndLossReport.reportDate) !== null && _b !== void 0 ? _b : "Not specified"),
                            },
                            {
                                type: "text",
                                text: "Updated At: ".concat((profitAndLossReport === null || profitAndLossReport === void 0 ? void 0 : profitAndLossReport.updatedDateUTC) ? profitAndLossReport.updatedDateUTC.toISOString() : "Unknown"),
                            },
                            {
                                type: "text",
                                text: JSON.stringify(profitAndLossReport.rows, null, 2),
                            },
                        ],
                    }];
        }
    });
}); });
exports.default = ListProfitAndLossTool;
