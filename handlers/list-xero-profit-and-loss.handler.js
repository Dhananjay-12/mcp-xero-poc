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
exports.listXeroProfitAndLoss = listXeroProfitAndLoss;
var xero_client_js_1 = require("../clients/xero-client.js");
var format_error_js_1 = require("../helpers/format-error.js");
var get_client_headers_js_1 = require("../helpers/get-client-headers.js");
/**
 * Internal function to fetch profit and loss data from Xero
 */
function fetchProfitAndLoss(fromDate, toDate, periods, timeframe, standardLayout, paymentsOnly) {
    return __awaiter(this, void 0, void 0, function () {
        var response;
        var _a, _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0: return [4 /*yield*/, xero_client_js_1.xeroClient.authenticate()];
                case 1:
                    _c.sent();
                    return [4 /*yield*/, xero_client_js_1.xeroClient.accountingApi.getReportProfitAndLoss(xero_client_js_1.xeroClient.tenantId, fromDate, toDate, periods, timeframe, undefined, // trackingCategoryID
                        undefined, // trackingOptionID
                        undefined, // trackingCategoryID2
                        undefined, // trackingOptionID2
                        standardLayout, paymentsOnly, (0, get_client_headers_js_1.getClientHeaders)())];
                case 2:
                    response = _c.sent();
                    return [2 /*return*/, (_b = (_a = response.body.reports) === null || _a === void 0 ? void 0 : _a[0]) !== null && _b !== void 0 ? _b : null];
            }
        });
    });
}
/**
 * List profit and loss report from Xero
 * @param fromDate Optional start date for the report (YYYY-MM-DD)
 * @param toDate Optional end date for the report (YYYY-MM-DD)
 * @param periods Optional number of periods for the report
 * @param timeframe Optional timeframe for the report (MONTH, QUARTER, YEAR)
 * @param trackingCategoryID Optional tracking category ID
 * @param trackingOptionID Optional tracking option ID
 * @param trackingCategoryID2 Optional second tracking category ID
 * @param trackingOptionID2 Optional second tracking option ID
 * @param standardLayout Optional boolean to use standard layout
 * @param paymentsOnly Optional boolean to include only accounts with payments
 */
function listXeroProfitAndLoss(fromDate, toDate, periods, timeframe, standardLayout, paymentsOnly) {
    return __awaiter(this, void 0, void 0, function () {
        var profitAndLoss, error_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, fetchProfitAndLoss(fromDate, toDate, periods, timeframe, paymentsOnly)];
                case 1:
                    profitAndLoss = _a.sent();
                    if (!profitAndLoss) {
                        return [2 /*return*/, {
                                result: null,
                                isError: true,
                                error: "Failed to fetch profit and loss data from Xero.",
                            }];
                    }
                    return [2 /*return*/, {
                            result: profitAndLoss,
                            isError: false,
                            error: null,
                        }];
                case 2:
                    error_1 = _a.sent();
                    return [2 /*return*/, {
                            result: null,
                            isError: true,
                            error: (0, format_error_js_1.formatError)(error_1),
                        }];
                case 3: return [2 /*return*/];
            }
        });
    });
}
