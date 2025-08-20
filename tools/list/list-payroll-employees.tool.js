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
var list_xero_payroll_employees_handler_js_1 = require("../../handlers/list-xero-payroll-employees.handler.js");
var create_xero_tool_js_1 = require("../../helpers/create-xero-tool.js");
var ListPayrollEmployeesTool = (0, create_xero_tool_js_1.CreateXeroTool)("list-payroll-employees", "List all payroll employees in Xero.\nThis retrieves comprehensive employee details including names, User IDs, dates of birth, email addresses, gender, phone numbers, start dates, engagement types (Permanent, FixedTerm, or Casual), titles, and when records were last updated.\nThe response presents a complete overview of all staff currently registered in your Xero payroll, with their personal and employment information. If there are many employees, ask the user if they would like to see more detailed information about specific employees before proceeding.", {}, function () { return __awaiter(void 0, void 0, void 0, function () {
    var response, employees;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (0, list_xero_payroll_employees_handler_js_1.listXeroPayrollEmployees)()];
            case 1:
                response = _a.sent();
                if (response.isError) {
                    return [2 /*return*/, {
                            content: [
                                {
                                    type: "text",
                                    text: "Error listing payroll employees: ".concat(response.error),
                                },
                            ],
                        }];
                }
                employees = response.result;
                return [2 /*return*/, {
                        content: __spreadArray([
                            {
                                type: "text",
                                text: "Found ".concat((employees === null || employees === void 0 ? void 0 : employees.length) || 0, " payroll employees:"),
                            }
                        ], ((employees === null || employees === void 0 ? void 0 : employees.map(function (employee) { return ({
                            type: "text",
                            text: [
                                "Employee: ".concat(employee.employeeID),
                                employee.email ? "Email: ".concat(employee.email) : "No email",
                                employee.gender ? "Gender: ".concat(employee.gender) : null,
                                employee.phoneNumber ? "Phone: ".concat(employee.phoneNumber) : null,
                                employee.startDate ? "Start Date: ".concat(employee.startDate) : null,
                                employee.engagementType ? "Engagement Type: ".concat(employee.engagementType) : "No status", // Permanent, FixedTerm, Casual
                                employee.title ? "Title: ".concat(employee.title) : null,
                                employee.firstName ? "First Name: ".concat(employee.firstName) : null,
                                employee.lastName ? "Last Name: ".concat(employee.lastName) : null,
                                employee.updatedDateUTC ? "Last Updated: ".concat(employee.updatedDateUTC) : null,
                            ]
                                .filter(Boolean)
                                .join("\n"),
                        }); })) || []), true),
                    }];
        }
    });
}); });
exports.default = ListPayrollEmployeesTool;
