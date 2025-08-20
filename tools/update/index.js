"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateTools = void 0;
var approve_payroll_timesheet_tool_js_1 = require("./approve-payroll-timesheet.tool.js");
var revert_payroll_timesheet_tool_js_1 = require("./revert-payroll-timesheet.tool.js");
var update_bank_transaction_tool_js_1 = require("./update-bank-transaction.tool.js");
var update_contact_tool_js_1 = require("./update-contact.tool.js");
var update_credit_note_tool_js_1 = require("./update-credit-note.tool.js");
var update_invoice_tool_js_1 = require("./update-invoice.tool.js");
var update_item_tool_js_1 = require("./update-item.tool.js");
var update_payroll_timesheet_add_line_tool_js_1 = require("./update-payroll-timesheet-add-line.tool.js");
var update_payroll_timesheet_update_line_tool_js_1 = require("./update-payroll-timesheet-update-line.tool.js");
var update_manual_journal_tool_js_1 = require("./update-manual-journal-tool.js");
var update_quote_tool_js_1 = require("./update-quote.tool.js");
var update_tracking_category_tool_js_1 = require("./update-tracking-category.tool.js");
var update_tracking_options_tool_js_1 = require("./update-tracking-options.tool.js");
exports.UpdateTools = [
    update_contact_tool_js_1.default,
    update_credit_note_tool_js_1.default,
    update_invoice_tool_js_1.default,
    update_manual_journal_tool_js_1.default,
    update_quote_tool_js_1.default,
    update_item_tool_js_1.default,
    update_bank_transaction_tool_js_1.default,
    approve_payroll_timesheet_tool_js_1.default,
    update_payroll_timesheet_add_line_tool_js_1.default,
    update_payroll_timesheet_update_line_tool_js_1.default,
    revert_payroll_timesheet_tool_js_1.default,
    update_tracking_category_tool_js_1.default,
    update_tracking_options_tool_js_1.default
];
