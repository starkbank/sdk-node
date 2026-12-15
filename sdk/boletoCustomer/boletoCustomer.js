const rest = require('../utils/rest.js');
const Resource = require('starkcore').Resource;


class BoletoCustomer extends Resource {
    /**
     *
     * BoletoCustomer object
     *
     * @description The BoletoCustomer is the payer of your boletos, one per tax ID in your workspace.
     * Each new boleto for that tax ID updates the customer's name and address.
     * It is created by the Stark Bank API when a boleto is created and can only be retrieved.
     *
     * Attributes (return-only):
     * @param id [string]: unique id returned when the customer is created. ex: '5656565656565656'
     * @param name [string]: payer full name. ex: 'Anthony Edward Stark'
     * @param taxId [string]: payer tax ID (CPF or CNPJ). ex: '012.345.678-90'
     * @param email [string]: payer email, or null. ex: 'tony@starkbank.com'
     * @param phone [string]: payer phone, or null. ex: '+55 11 99999-9999'
     * @param tags [list of strings]: list of strings for tagging. ex: ['travel', 'food']
     * @param address [object]: payer address with streetLine1, streetLine2, district, city, zipCode and stateCode
     *
     */
    constructor({
                    id = null, name = null, taxId = null, email = null, phone = null, tags = null, address = null
                }) {
        super(id);
        this.name = name;
        this.taxId = taxId;
        this.email = email;
        this.phone = phone;
        this.tags = tags;
        this.address = address;
    }
}

exports.BoletoCustomer = BoletoCustomer;

const path = 'boleto/customer';

exports.get = async function (id, {user} = {}) {
    /**
     *
     * Retrieve a specific BoletoCustomer
     *
     * @description Receive a single BoletoCustomer object by passing its id
     *
     * Parameters (required):
     * @param id [string]: object unique id. ex: '5656565656565656'
     *
     * Parameters (optional):
     * @param user [Project object]: Project object. Not necessary if starkbank.user was set before function call
     *
     * Return:
     * @returns BoletoCustomer object with updated attributes
     *
     */
    let response = await rest.getRaw(`${path}/${id}`, {}, null, true, user);
    return new BoletoCustomer(response.content['customer']);
};

exports.page = async function ({cursor, limit, taxId, tags, user} = {}) {
    /**
     *
     * Retrieve paged BoletoCustomers
     *
     * @description Receive a list of up to 100 BoletoCustomer objects and the cursor to the next page.
     * Use this function instead of query if you want to manually page your requests.
     *
     * Parameters (optional):
     * @param cursor [string, default null]: cursor returned on the previous page function call
     * @param limit [integer, default null]: maximum number of objects to be retrieved, from 1 to 100. ex: 35
     * @param taxId [string, default null]: tax ID to filter retrieved objects. ex: '012.345.678-90'
     * @param tags [list of strings, default null]: tags to filter retrieved objects. ex: ['tony', 'stark']
     * @param user [Project object, default null]: Project object. Not necessary if starkbank.user was set before function call
     *
     * Return:
     * @returns list of BoletoCustomer objects with updated attributes and cursor to retrieve the next page of BoletoCustomer objects
     *
     */
    let query = {
        cursor: cursor,
        limit: limit,
        taxId: taxId,
        tags: tags,
    };
    let response = await rest.getRaw(path, query, null, true, user);
    let customers = response.content['customers'].map(customer => new BoletoCustomer(customer));
    return [customers, response.content['cursor']];
};

exports.query = async function* ({limit, taxId, tags, user} = {}) {
    /**
     *
     * Retrieve BoletoCustomers
     *
     * @description Receive a generator of BoletoCustomer objects
     *
     * Parameters (optional):
     * @param limit [integer, default null]: maximum number of objects to be retrieved. Unlimited if null. ex: 35
     * @param taxId [string, default null]: tax ID to filter retrieved objects. ex: '012.345.678-90'
     * @param tags [list of strings, default null]: tags to filter retrieved objects. ex: ['tony', 'stark']
     * @param user [Project object, default null]: Project object. Not necessary if starkbank.user was set before function call
     *
     * Return:
     * @returns generator of BoletoCustomer objects with updated attributes
     *
     */
    let cursor = null;
    let remaining = limit ? limit : null;
    do {
        let pageLimit = remaining ? Math.min(100, remaining) : 100;
        let [customers, nextCursor] = await exports.page({cursor: cursor, limit: pageLimit, taxId: taxId, tags: tags, user: user});
        cursor = nextCursor;
        if (remaining) {
            remaining -= customers.length;
        }
        yield* customers;
    } while (cursor && (remaining === null || remaining > 0));
};
