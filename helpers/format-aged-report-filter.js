"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatAgedReportFilter = void 0;
var formatAgedReportFilter = function (fromDate, toDate) {
    if (!fromDate && !toDate) {
        return undefined;
    }
    var formattedFromDate = fromDate ? "from ".concat(fromDate) : "";
    var formattedToDate = toDate ? "to ".concat(toDate) : "";
    return "Showing invoices ".concat(formattedFromDate, " ").concat(formattedToDate);
};
exports.formatAgedReportFilter = formatAgedReportFilter;
