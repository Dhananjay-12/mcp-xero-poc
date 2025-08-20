"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.billDeepLink = exports.manualJournalDeepLink = exports.bankTransactionDeepLink = exports.paymentDeepLink = exports.quoteDeepLink = exports.creditNoteDeepLink = exports.contactDeepLink = exports.invoiceDeepLink = void 0;
var invoiceDeepLink = function (orgShortCode, invoiceId) {
    return " https://go.xero.com/app/".concat(orgShortCode, "/invoicing/view/").concat(invoiceId);
};
exports.invoiceDeepLink = invoiceDeepLink;
var contactDeepLink = function (orgShortCode, contactId) {
    return " https://go.xero.com/app/".concat(orgShortCode, "/contacts/contact/").concat(contactId);
};
exports.contactDeepLink = contactDeepLink;
var creditNoteDeepLink = function (orgShortCode, creditNoteId) {
    return "https://go.xero.com/organisationlogin/default.aspx?shortcode=".concat(orgShortCode, "&redirecturl=/AccountsPayable/ViewCreditNote.aspx?creditNoteID=").concat(creditNoteId);
};
exports.creditNoteDeepLink = creditNoteDeepLink;
var quoteDeepLink = function (orgShortCode, quoteId) {
    return "https://go.xero.com/app/".concat(orgShortCode, "/quotes/view/").concat(quoteId);
};
exports.quoteDeepLink = quoteDeepLink;
var paymentDeepLink = function (orgShortCode, paymentId) {
    return "https://go.xero.com/organisationlogin/default.aspx?shortcode=".concat(orgShortCode, "&redirecturl=/Bank/ViewTransaction.aspx?bankTransactionID=").concat(paymentId);
};
exports.paymentDeepLink = paymentDeepLink;
var bankTransactionDeepLink = function (accountId, bankTransactionId) {
    return "https://go.xero.com/Bank/ViewTransaction.aspx?bankTransactionID=".concat(bankTransactionId, "&accountID=").concat(accountId);
};
exports.bankTransactionDeepLink = bankTransactionDeepLink;
var manualJournalDeepLink = function (journalId) {
    return "https://go.xero.com/Journal/View.aspx?invoiceID=".concat(journalId);
};
exports.manualJournalDeepLink = manualJournalDeepLink;
var billDeepLink = function (orgShortCode, billId) {
    return "https://go.xero.com/organisationlogin/default.aspx?shortcode=".concat(orgShortCode, "&redirecturl=/AccountsPayable/Edit.aspx?InvoiceID=").concat(billId);
};
exports.billDeepLink = billDeepLink;
