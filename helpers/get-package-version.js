"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPackageVersion = getPackageVersion;
var fs_1 = require("fs");
var url_1 = require("url");
var path_1 = require("path");
/**
 * Gets the package version from package.json
 * @returns The package version string
 */
function getPackageVersion() {
    var __filename = (0, url_1.fileURLToPath)(import.meta.url);
    var __dirname = (0, path_1.dirname)(__filename);
    var packagePath = (0, path_1.join)(__dirname, '../../package.json');
    try {
        var packageJson = JSON.parse((0, fs_1.readFileSync)(packagePath, 'utf-8'));
        return packageJson.version;
    }
    catch (error) {
        console.warn('Failed to read package version:', error);
        return '0.0.0'; // Fallback version
    }
}
