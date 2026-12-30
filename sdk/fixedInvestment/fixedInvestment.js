const rest = require('../utils/rest.js');
const api = require('starkcore').api;
const check = require('starkcore').check;
const Resource = require('starkcore').Resource;
const Position = require('./position/position.js').Position;


class FixedInvestment extends Resource {
    /**
     *
     * FixedInvestment object
     *
     * @description A FixedInvestment applies your account balance in a digital fixed income product indexed to the CDI.
     * When you initialize a FixedInvestment, the entity will not be automatically
     * created in the Stark Bank API. The 'create' function sends the objects
     * to the Stark Bank API and returns the list of created objects.
     * Investments can be created at any time, but they only start to yield on the same day when created
     * on a business day from 10 AM to 5 PM, Brasília time (GMT-3). Investments created outside this window
     * start to yield on the next business day. The minimum amount to be invested is 100000 (= R$ 1,000.00),
     * and a partial withdrawal must leave at least 100000 (= R$ 1,000.00) in the investment.
     *
     * Parameters (required):
     * @param amount [integer]: amount available in the investment in cents. It changes with the yield, the taxes and every withdrawal. ex: 101360 (= R$ 1,013.60)
     * @param type [string]: investment type. Options: 'deposit' (uses the account balance)
     *
     * Parameters (optional):
     * @param due [Date or string, default null]: due datetime of the investment. If not informed, it is set by Stark Bank. ex: new Date('2027-11-13T09:30:00')
     * @param tags [list of strings, default []]: list of strings for reference when searching for investments. ex: ['reserve', 'monthly']
     *
     * Attributes (return-only):
     * @param id [string]: unique id returned when the FixedInvestment is created. ex: '5656565656565656'
     * @param nominalAmount [integer]: amount originally invested in cents. It does not change after withdrawals. ex: 100000 (= R$ 1,000.00)
     * @param yieldAmount [integer]: gross yield of the investment in cents. ex: 1754 (= R$ 17.54)
     * @param tax [integer]: total amount of taxes in cents, the sum of the amounts in taxes. ex: 394 (= R$ 3.94)
     * @param taxes [list of objects]: list of taxes with type and amount. ex: [{type: 'ir', amount: 394}]
     * @param startDate [string]: date the investment starts to yield. ex: '2025-02-13'
     * @param interest [float]: percentage of the index paid by the investment. ex: 100 (= 100% of the CDI)
     * @param interestType [string]: index the investment yields over. ex: 'cdi'
     * @param status [string]: current FixedInvestment status. ex: 'processing', 'active', 'failed' or 'voided'
     * @param transactions [list of objects]: ledger transactions linked to the investment. The first one is the deposit into the investment, and each following one is a withdrawal. ex: [{id: '5656565656565656'}]
     * @param created [string]: creation datetime for the FixedInvestment. ex: '2020-03-10 10:30:00.000'
     * @param updated [string]: latest update datetime for the FixedInvestment. ex: '2020-03-10 10:30:00.000'
     */
    constructor({
                    amount, type, due, tags, id, nominalAmount, yieldAmount, tax, taxes, startDate, interest,
                    interestType, status, transactions, created, updated
                }) {
        super(id);
        this.amount = amount;
        this.type = type;
        this.due = check.datetime(due);
        this.tags = tags;
        this.nominalAmount = nominalAmount;
        this.yieldAmount = yieldAmount;
        this.tax = tax;
        this.taxes = taxes;
        this.startDate = check.date(startDate);
        this.interest = interest;
        this.interestType = interestType;
        this.status = status;
        this.transactions = transactions;
        this.created = check.datetime(created);
        this.updated = check.datetime(updated);
    }
}

exports.FixedInvestment = FixedInvestment;
let resource = {'class': exports.FixedInvestment, 'name': 'FixedInvestment'};

exports.create = async function (investments, {user} = {}) {
    /**
     *
     * Create FixedInvestments
     *
     * @description Send a list of FixedInvestment objects for creation in the Stark Bank API
     *
     * Parameters (required):
     * @param investments [list of FixedInvestment objects]: list of FixedInvestment objects to be created in the API
     *
     * Parameters (optional):
     * @param user [Organization/Project object, default null]: Organization or Project object. Not necessary if starkbank.user was set before function call
     *
     * Return:
     * @returns list of FixedInvestment objects with updated attributes
     *
     */
    return rest.post(resource, investments, user);
};

exports.patch = async function (investments, {user} = {}) {
    /**
     *
     * Withdraw from FixedInvestments
     *
     * @description Withdraw from one or more FixedInvestments by setting the amount that remains in each of them.
     * The difference is withdrawn. The investment stays active while the withdrawal is processed,
     * and a full withdrawal makes it voided.
     *
     * Parameters (required):
     * @param investments [list of objects]: list of withdrawals, each with the investment 'id' and the 'amount' in cents that remains in it. Send 0 to withdraw everything. For a partial withdrawal, at least 100000 (= R$ 1,000.00) must remain. ex: [{id: '5656565656565656', amount: 500000}]
     *
     * Parameters (optional):
     * @param user [Organization/Project object, default null]: Organization or Project object. Not necessary if starkbank.user was set before function call
     *
     * Return:
     * @returns list of FixedInvestment objects with updated attributes
     *
     */
    return rest.patchMulti(resource, investments, user);
};

exports.get = async function (id, {user} = {}) {
    /**
     *
     * Retrieve a specific FixedInvestment
     *
     * @description Receive a single FixedInvestment object previously created in the Stark Bank API by its id
     *
     * Parameters (required):
     * @param id [string]: object unique id. ex: '5656565656565656'
     *
     * Parameters (optional):
     * @param user [Organization/Project object, default null]: Organization or Project object. Not necessary if starkbank.user was set before function call
     *
     * Return:
     * @returns FixedInvestment object with updated attributes
     *
     */
    return rest.getId(resource, id, user);
};

exports.query = async function ({limit, after, before, status, sort, user} = {}) {
    /**
     *
     * Retrieve FixedInvestments
     *
     * @description Receive a generator of FixedInvestment objects previously created in the Stark Bank API
     *
     * Parameters (optional):
     * @param limit [integer, default null]: maximum number of objects to be retrieved. Unlimited if null. ex: 35
     * @param after [Date or string, default null]: date filter for objects created only after specified date. ex: '2020-03-10'
     * @param before [Date or string, default null]: date filter for objects created only before specified date. ex: '2020-03-10'
     * @param status [list of strings, default null]: filter for status of retrieved objects. ex: ['active', 'voided']
     * @param sort [string, default '-created']: sort order considered in response. Valid options are 'created' or '-created'.
     * @param user [Organization/Project object, default null]: Organization or Project object. Not necessary if starkbank.user was set before function call
     *
     * Return:
     * @returns generator of FixedInvestment objects with updated attributes
     *
     */
    let query = {
        limit: limit,
        after: check.date(after),
        before: check.date(before),
        status: status,
        sort: sort,
    };
    return rest.getList(resource, query, user);
};

exports.page = async function ({cursor, limit, after, before, status, sort, user} = {}) {
    /**
     *
     * Retrieve paged FixedInvestments
     *
     * @description Receive a list of up to 100 FixedInvestment objects previously created in the Stark Bank API and the cursor to the next page.
     * Use this function instead of query if you want to manually page your requests.
     *
     * Parameters (optional):
     * @param cursor [string, default null]: cursor returned on the previous page function call
     * @param limit [integer, default 100]: maximum number of objects to be retrieved. It must be an integer between 1 and 100. ex: 50
     * @param after [Date or string, default null]: date filter for objects created only after specified date. ex: '2020-03-10'
     * @param before [Date or string, default null]: date filter for objects created only before specified date. ex: '2020-03-10'
     * @param status [list of strings, default null]: filter for status of retrieved objects. ex: ['active', 'voided']
     * @param sort [string, default '-created']: sort order considered in response. Valid options are 'created' or '-created'.
     * @param user [Organization/Project object, default null]: Organization or Project object. Not necessary if starkbank.user was set before function call
     *
     * Return:
     * @returns list of FixedInvestment objects with updated attributes and cursor to retrieve the next page of FixedInvestment objects
     *
     */
    let query = {
        cursor: cursor,
        limit: limit,
        after: check.date(after),
        before: check.date(before),
        status: status,
        sort: sort,
    };
    return rest.getPage(resource, query, user);
};

exports.position = async function ({after, before, user}) {
    /**
     *
     * Retrieve the FixedInvestment position
     *
     * @description Receive the consolidated position of your FixedInvestments between two dates
     *
     * Parameters (required):
     * @param after [Date or string]: start date of the position. ex: '2026-11-26'
     * @param before [Date or string]: end date of the position. ex: '2027-11-26'
     *
     * Parameters (optional):
     * @param user [Organization/Project object, default null]: Organization or Project object. Not necessary if starkbank.user was set before function call
     *
     * Return:
     * @returns FixedInvestment.Position object with the consolidated amounts of the period
     *
     */
    let query = {
        after: check.date(after),
        before: check.date(before),
    };
    let response = await rest.getRaw(`${api.endpoint(resource['name'])}/position`, query, null, true, user);
    return new Position(response.json()['response']);
};
