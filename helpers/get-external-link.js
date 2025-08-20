"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getExternalLink = void 0;
/**
 * Helper function to encode a URL for external links
 * @param url The URL to encode for external linking
 * @returns The encoded URL string
 */
var getExternalLink = function (url) {
    return encodeURIComponent(url);
};
exports.getExternalLink = getExternalLink;
