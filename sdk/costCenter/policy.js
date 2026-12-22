const SubResource = require('starkcore').SubResource;

class Policy extends SubResource {
    /**
     *
     * costcenter.Policy object
     *
     * @description The costcenter.Policy object restricts the payments that can be requested in a CostCenter.
     * An empty or missing list means no restriction on that dimension.
     * allowedTaxIds, allowedPixKeys and allowedAccounts are evaluated together: a payment passes if it matches
     * at least one of the restrictions it can be compared to. A payment that carries none of the restricted data,
     * such as a utility payment, is not blocked by them, so use paymentTypes to block those.
     * The policy is checked when the request is created and again right before the payment is sent.
     *
     * Parameters (optional):
     * @param paymentTypes [list of strings, default null]: allowed payment types. Options: 'transfer', 'boleto-payment', 'utility-payment', 'tax-payment', 'darf-payment', 'brcode-payment', 'starkcode-payment', 'transaction', 'str-bacen-payment', 'str-internal-request', 'str-external-request', 'str-institution-request' or 'str-institution-reversal'. ex: ['transfer', 'brcode-payment']
     * @param allowedTaxIds [list of strings, default null]: up to 100 receiver CPFs or CNPJs, with or without punctuation. ex: ['20.018.183/0001-80']
     * @param allowedPixKeys [list of strings, default null]: up to 100 receiver Pix keys. ex: ['tony@starkbank.com']
     * @param allowedAccounts [list of dictionaries, default null]: up to 100 receiver accounts, each with 'bankCode', 'branchCode', 'accountNumber' and 'taxId', all mandatory. ex: [{bankCode: '20018183', branchCode: '0001', accountNumber: '6341320293413440', taxId: '20.018.183/0001-80'}]
     *
     */
    constructor({paymentTypes = null, allowedTaxIds = null, allowedPixKeys = null, allowedAccounts = null} = {}) {
        super();
        this.paymentTypes = paymentTypes;
        this.allowedTaxIds = allowedTaxIds;
        this.allowedPixKeys = allowedPixKeys;
        this.allowedAccounts = allowedAccounts;
    }
}

exports.Policy = Policy;
exports.resource = {'class': exports.Policy, 'name': 'Policy'};
