exports.version = '2.46.0';

exports.apiVersion = 'v2';
exports.timeout = 2000;
exports.cache = {};
exports.user = {};
exports.language = "en-US";
exports.httpsAgent = null;

exports.setUser = function (user) {
    exports.user = user;
}

exports.getUser = function () {
    return exports.user;
}

exports.setLanguage = function (language) {
    let acceptedLanguages = ["en-US", "pt-BR"];
    if (!acceptedLanguages.includes(language)) {
        throw new Exception("language must be one of " . join(", ", acceptedLanguages));
    }
    exports.language = language;
}

exports.getLanguage = function () {
    return exports.language
}

exports.setHttpsAgent = function (httpsAgent) {
    exports.httpsAgent = httpsAgent;
    require('starkcore').setHttpsAgent(httpsAgent);
}

exports.getHttpsAgent = function () {
    return exports.httpsAgent;
}

exports.requestMethodsPrefix = "Joker"

// Modules
exports.corporateCard = require('./sdk/corporateCard')
exports.corporateWithdrawal = require('./sdk/corporateWithdrawal')
exports.corporateTransaction = require('./sdk/corporateTransaction')
exports.corporatePurchase = require('./sdk/corporatePurchase');
exports.corporateInvoice = require('./sdk/corporateInvoice');
exports.corporateHolder = require('./sdk/corporateHolder'); 
exports.corporateRule = require('./sdk/corporateRule');
exports.cardMethod = require('./sdk/cardMethod');
exports.merchantCategory = require('./sdk/merchantCategory')
exports.merchantCountry = require('./sdk/merchantCountry')
exports.transaction = require('./sdk/transaction');
exports.balance = require('./sdk/balance');
exports.corporateBalance = require('./sdk/corporateBalance')
exports.boleto = require('./sdk/boleto');
exports.boletoHolmes = require('./sdk/boletoHolmes');
exports.boletoCustomer = require('./sdk/boletoCustomer');
exports.boletoLink = require('./sdk/boletoLink');
exports.invoice = require('./sdk/invoice');
exports.invoicePullRequest = require('./sdk/invoicePullRequest');
exports.invoicePullSubscription = require('./sdk/invoicePullSubscription');
exports.dictKey = require('./sdk/dictKey');
exports.dynamicBrcode = require('./sdk/dynamicBrcode');
exports.deposit = require('./sdk/deposit');
exports.fixedInvestment = require('./sdk/fixedInvestment');
exports.brcodePayment = require('./sdk/brcodePayment');
exports.transfer = require('./sdk/transfer');
exports.boletoPayment = require('./sdk/boletoPayment');
exports.utilityPayment = require('./sdk/utilityPayment');
exports.paymentRequest = require('./sdk/paymentRequest');
exports.costCenter = require('./sdk/costCenter');
exports.taxPayment = require('./sdk/taxPayment');
exports.darfPayment = require('./sdk/darfPayment');
exports.paymentPreview = require('./sdk/paymentPreview');
exports.webhook = require('./sdk/webhook');
exports.workspace = require('./sdk/workspace');
exports.event = require('./sdk/event');
exports.institution = require('./sdk/institution')
exports.publicKey = require('./sdk/publicKey');
exports.merchantSession = require('./sdk/merchantSession');
exports.merchantPurchase = require('./sdk/merchantPurchase');
exports.merchantCard = require('./sdk/merchantCard');
exports.merchantInstallment = require('./sdk/merchantInstallment');
exports.verifiedAccount = require('./sdk/verifiedAccount');
exports.verifiedTransfer = require('./sdk/verifiedTransfer');
exports.split = require('./sdk/split');
exports.splitProfile = require('./sdk/splitProfile');
exports.splitReceiver = require('./sdk/splitReceiver');
exports.key = require('./sdk/key.js');
exports.error = require('./sdk/error.js');
exports.organization = require('./sdk/user/organization.js')
exports.apiClient = require('./sdk/user/apiClient.js')
exports.request = require('./sdk/request/request.js')


// Classes
exports.CorporateCard = exports.corporateCard.CorporateCard;
exports.CorporateWithdrawal = exports.corporateWithdrawal.CorporateWithdrawal;
exports.CorporateTransaction = exports.corporateTransaction.CorporateTransaction;
exports.CorporatePurchase = exports.corporatePurchase.CorporatePurchase;
exports.CorporateInvoice = exports.corporateInvoice.CorporateInvoice;
exports.Permission = exports.corporateHolder.Permission;
exports.CorporateHolder = exports.corporateHolder.CorporateHolder;
exports.CorporateRule = exports.corporateRule.CorporateRule;
exports.CardMethod = exports.cardMethod.CardMethod;
exports.MerchantCategory = exports.merchantCategory.MerchantCategory;
exports.MerchantCountry = exports.merchantCountry.MerchantCountry;
exports.Project = require('./sdk/user').Project;
exports.Organization = require('./sdk/user').Organization;
exports.ApiClient = require('./sdk/user').ApiClient;
exports.Transaction = exports.transaction.Transaction;
exports.Balance = exports.balance.Balance;
exports.CorporateBalance = exports.corporateBalance.CorporateBalance
exports.Boleto = exports.boleto.Boleto;
exports.BoletoHolmes = exports.boletoHolmes.BoletoHolmes;
exports.BoletoCustomer = exports.boletoCustomer.BoletoCustomer;
exports.BoletoLink = exports.boletoLink.BoletoLink;
exports.Invoice = exports.invoice.Invoice;
exports.InvoicePullRequest = exports.invoicePullRequest.InvoicePullRequest;
exports.InvoicePullSubscription = exports.invoicePullSubscription.InvoicePullSubscription;
exports.DictKey = exports.dictKey.DictKey;
exports.DynamicBrcode = exports.dynamicBrcode.DynamicBrcode;
exports.Deposit = exports.deposit.Deposit;
exports.FixedInvestment = exports.fixedInvestment.FixedInvestment;
exports.BrcodePayment = exports.brcodePayment.BrcodePayment;
exports.BoletoPayment = exports.boletoPayment.BoletoPayment;
exports.UtilityPayment = exports.utilityPayment.UtilityPayment;
exports.PaymentRequest = exports.paymentRequest.PaymentRequest;
exports.CostCenter = exports.costCenter.CostCenter;
exports.TaxPayment = exports.taxPayment.TaxPayment;
exports.DarfPayment = exports.darfPayment.DarfPayment;
exports.Transfer = exports.transfer.Transfer;
exports.Webhook = exports.webhook.Webhook;
exports.Workspace = exports.workspace.Workspace;
exports.Event = exports.event.Event;
exports.Institution = exports.institution.Institution;
exports.PublicKey = exports.publicKey.PublicKey;
exports.PaymentPreview = exports.paymentPreview.PaymentPreview;
exports.MerchantSession = exports.merchantSession.MerchantSession;
exports.MerchantPurchase = exports.merchantPurchase.MerchantPurchase;
exports.MerchantCard = exports.merchantCard.MerchantCard;
exports.MerchantInstallment = exports.merchantInstallment.MerchantInstallment;
exports.VerifiedAccount = exports.verifiedAccount.VerifiedAccount;
exports.VerifiedTransfer = exports.verifiedTransfer.VerifiedTransfer;
exports.Split = exports.split.Split;
exports.SplitProfile = exports.splitProfile.SplitProfile;
exports.SplitReceiver = exports.splitReceiver.SplitReceiver;
