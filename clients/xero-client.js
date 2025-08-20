"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
exports.xeroClient = void 0;
var axios_1 = require("axios");
var dotenv_1 = require("dotenv");
var xero_node_1 = require("xero-node");
var ensure_error_js_1 = require("../helpers/ensure-error.js");
dotenv_1.default.config();
var client_id = process.env.XERO_CLIENT_ID;
var client_secret = process.env.XERO_CLIENT_SECRET;
var bearer_token = process.env.XERO_CLIENT_BEARER_TOKEN;
var grant_type = "client_credentials";
if (!bearer_token && (!client_id || !client_secret)) {
    throw Error("Environment Variables not set - please check your .env file");
}
var MCPXeroClient = /** @class */ (function (_super) {
    __extends(MCPXeroClient, _super);
    function MCPXeroClient(config) {
        var _this = _super.call(this, config) || this;
        _this.tenantId = "";
        _this.shortCode = "";
        return _this;
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    MCPXeroClient.prototype.updateTenants = function (fullOrgDetails) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, _super.prototype.updateTenants.call(this, fullOrgDetails)];
                    case 1:
                        _a.sent();
                        if (this.tenants && this.tenants.length > 0) {
                            this.tenantId = this.tenants[0].tenantId;
                        }
                        return [2 /*return*/, this.tenants];
                }
            });
        });
    };
    MCPXeroClient.prototype.getOrganisation = function () {
        return __awaiter(this, void 0, void 0, function () {
            var organisationResponse, organisation;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4 /*yield*/, this.authenticate()];
                    case 1:
                        _b.sent();
                        return [4 /*yield*/, this.accountingApi.getOrganisations(this.tenantId || "")];
                    case 2:
                        organisationResponse = _b.sent();
                        organisation = (_a = organisationResponse.body.organisations) === null || _a === void 0 ? void 0 : _a[0];
                        if (!organisation) {
                            throw new Error("Failed to retrieve organisation");
                        }
                        return [2 /*return*/, organisation];
                }
            });
        });
    };
    MCPXeroClient.prototype.getShortCode = function () {
        return __awaiter(this, void 0, void 0, function () {
            var organisation, error_1, err;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (!!this.shortCode) return [3 /*break*/, 4];
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, this.getOrganisation()];
                    case 2:
                        organisation = _b.sent();
                        this.shortCode = (_a = organisation.shortCode) !== null && _a !== void 0 ? _a : "";
                        return [3 /*break*/, 4];
                    case 3:
                        error_1 = _b.sent();
                        err = (0, ensure_error_js_1.ensureError)(error_1);
                        throw new Error("Failed to get Organisation short code: ".concat(err.message));
                    case 4: return [2 /*return*/, this.shortCode];
                }
            });
        });
    };
    return MCPXeroClient;
}(xero_node_1.XeroClient));
var CustomConnectionsXeroClient = /** @class */ (function (_super) {
    __extends(CustomConnectionsXeroClient, _super);
    function CustomConnectionsXeroClient(config) {
        var _this = _super.call(this, config) || this;
        _this.clientId = config.clientId;
        _this.clientSecret = config.clientSecret;
        return _this;
    }
    CustomConnectionsXeroClient.prototype.getClientCredentialsToken = function () {
        return __awaiter(this, void 0, void 0, function () {
            var scope, credentials, response, token, connectionsResponse, error_2, axiosError;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        scope = "accounting.transactions accounting.contacts accounting.settings accounting.reports.read payroll.settings payroll.employees payroll.timesheets";
                        credentials = Buffer.from("".concat(this.clientId, ":").concat(this.clientSecret)).toString("base64");
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, 4, , 5]);
                        return [4 /*yield*/, axios_1.default.post("https://identity.xero.com/connect/token", "grant_type=client_credentials&scope=".concat(encodeURIComponent(scope)), {
                                headers: {
                                    Authorization: "Basic ".concat(credentials),
                                    "Content-Type": "application/x-www-form-urlencoded",
                                    Accept: "application/json",
                                },
                            })];
                    case 2:
                        response = _b.sent();
                        token = response.data.access_token;
                        return [4 /*yield*/, axios_1.default.get("https://api.xero.com/connections", {
                                headers: {
                                    Authorization: "Bearer ".concat(token),
                                    Accept: "application/json",
                                },
                            })];
                    case 3:
                        connectionsResponse = _b.sent();
                        if (connectionsResponse.data && connectionsResponse.data.length > 0) {
                            this.tenantId = connectionsResponse.data[0].tenantId;
                        }
                        return [2 /*return*/, response.data];
                    case 4:
                        error_2 = _b.sent();
                        axiosError = error_2;
                        throw new Error("Failed to get Xero token: ".concat(((_a = axiosError.response) === null || _a === void 0 ? void 0 : _a.data) || axiosError.message));
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    CustomConnectionsXeroClient.prototype.authenticate = function () {
        return __awaiter(this, void 0, void 0, function () {
            var tokenResponse;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.getClientCredentialsToken()];
                    case 1:
                        tokenResponse = _a.sent();
                        this.setTokenSet({
                            access_token: tokenResponse.access_token,
                            expires_in: tokenResponse.expires_in,
                            token_type: tokenResponse.token_type,
                        });
                        return [2 /*return*/];
                }
            });
        });
    };
    return CustomConnectionsXeroClient;
}(MCPXeroClient));
var BearerTokenXeroClient = /** @class */ (function (_super) {
    __extends(BearerTokenXeroClient, _super);
    function BearerTokenXeroClient(config) {
        var _this = _super.call(this) || this;
        _this.bearerToken = config.bearerToken;
        return _this;
    }
    BearerTokenXeroClient.prototype.authenticate = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.setTokenSet({
                            access_token: this.bearerToken,
                        });
                        return [4 /*yield*/, this.updateTenants()];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    return BearerTokenXeroClient;
}(MCPXeroClient));
exports.xeroClient = bearer_token
    ? new BearerTokenXeroClient({
        bearerToken: bearer_token,
    })
    : new CustomConnectionsXeroClient({
        clientId: client_id,
        clientSecret: client_secret,
        grantType: grant_type,
    });
