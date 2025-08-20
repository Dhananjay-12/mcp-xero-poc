"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatLineItem = void 0;
var formatLineItem = function (lineItem) {
    return [
        "Item ID: ".concat(lineItem.item),
        "Item Code: ".concat(lineItem.itemCode),
        "Description: ".concat(lineItem.description),
        "Quantity: ".concat(lineItem.quantity),
        "Unit Amount: ".concat(lineItem.unitAmount),
        "Account Code: ".concat(lineItem.accountCode),
        "Tax Type: ".concat(lineItem.taxType),
        "Tracking: ".concat(lineItem.tracking),
        "Line Amount: ".concat(lineItem.lineAmount),
    ].join("\n");
};
exports.formatLineItem = formatLineItem;
