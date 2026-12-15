const rest = require('../utils/rest.js');
const Resource = require('starkcore').Resource;


class BoletoLink extends Resource {
    /**
     *
     * BoletoLink object
     *
     * @description The BoletoLink is a page where the payer sees every boleto issued to them.
     * The link never expires and cannot be revoked: send it only to the payer.
     * Creating it again for the same customer returns the same link.
     *
     * Attributes (return-only):
     * @param id [string]: unique id of the link. ex: '0a1b2c3d4e5f60718293a4b5c6d7e8f9'
     * @param url [string]: payer page url. ex: 'https://my-workspace.sandbox.starkbank.com/boletolink/0a1b2c3d4e5f60718293a4b5c6d7e8f9'
     *
     */
    constructor({id = null, url = null}) {
        super(id);
        this.url = url;
    }
}

exports.BoletoLink = BoletoLink;

exports.create = async function (customerId, {emails, user} = {}) {
    /**
     *
     * Create a BoletoLink
     *
     * @description Create the link to the payer page of a BoletoCustomer, optionally sending it by email
     *
     * Parameters (required):
     * @param customerId [string]: BoletoCustomer unique id. ex: '5656565656565656'
     *
     * Parameters (optional):
     * @param emails [list of strings, default null]: emails to send the link to. Each call sends it again. ex: ['tony@starkbank.com']
     * @param user [Project object]: Project object. Not necessary if starkbank.user was set before function call
     *
     * Return:
     * @returns BoletoLink object with updated attributes
     *
     */
    let payload = {customerId: customerId};
    if (emails) {
        payload.emails = emails;
    }
    let response = await rest.postRaw('boleto-link', payload, null, true, user);
    return new BoletoLink(response.content['sharedlink']);
};
