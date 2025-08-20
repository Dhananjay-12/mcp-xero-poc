"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatTrackingOption = void 0;
var formatTrackingOption = function (option) {
    return [
        "Option ID: ".concat(option.trackingOptionID),
        "Name: ".concat(option.name),
        "Status: ".concat(option.status)
    ].join("\n");
};
exports.formatTrackingOption = formatTrackingOption;
