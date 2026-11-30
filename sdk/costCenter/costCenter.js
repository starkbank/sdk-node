const rest = require('../utils/rest.js');
const check = require('starkcore').check;
const Resource = require('starkcore').Resource;
const parseObjects = require('../utils/parse.js').parseObjects;
const {User} = require('./user.js');
const userResource = require('./user.js').resource;
const {Rule} = require('./rule.js');
const ruleResource = require('./rule.js').resource;
const {Policy} = require('./policy.js');

class CostCenter extends Resource {
    /**
     *
     * CostCenter object
     *
     * @description CostCenters group the PaymentRequests of your Workspace. Each cost center defines who can view and create
     * requests in it, the approval rules every request must satisfy before it is paid, and an optional policy
     * restricting which payment types and receivers are allowed.
     * Approving, denying and scheduling payment requests is done exclusively in the Web Banking, so every payment
     * goes through a manual check before it is sent.
     *
     * Parameters (required):
     * @param name [string]: cost center name, unique in the Workspace. Must start with '#' and have only lowercase letters and numbers, with words separated by '-' or '_'. ex: '#marketing'
     * @param users [list of costCenter.User objects or dictionaries]: entities with access to the cost center and their permissions. ex: [new starkbank.costCenter.User({id: '5656565656565656', type: 'member', permissions: ['view', 'request']})]
     * @param rules [list of costCenter.Rule objects or dictionaries]: approval rules. At least one rule must have amountTrigger=1. ex: [new starkbank.costCenter.Rule({name: 'Default', amountTrigger: 1, approvalsRequired: 1, eligibles: [new starkbank.costCenter.Eligible({id: '5656565656565656', type: 'member'})]})]
     * @param selfApproval [boolean]: whether the entity that created a payment request can also approve it. When false, make sure each rule has enough other eligibles. ex: false
     *
     * Parameters (optional):
     * @param policy [costCenter.Policy object or dictionary, default null]: restrictions on the payment types and receivers allowed in the cost center. ex: new starkbank.costCenter.Policy({paymentTypes: ['transfer']})
     *
     * Attributes (return-only):
     * @param id [string]: unique id returned when the cost center is created. ex: '5656565656565656'
     * @param emailBoxes [list of dictionaries]: email boxes bound to the cost center. Only returned when 'emailBoxes' is passed in the expand parameter, and on create and update responses.
     * @param badgeCount [integer]: number of payment requests in the cost center awaiting an action from the user making the call. ex: 0
     * @param created [string]: creation datetime for the cost center. ex: '2020-03-10 10:30:00.000'
     * @param updated [string]: latest update datetime for the cost center. ex: '2020-03-10 10:30:00.000'
     *
     */
    constructor({
        name, users, rules, selfApproval, policy = null, id = null, emailBoxes = null, badgeCount = null,
        created = null, updated = null
    }) {
        super(id);
        this.name = name;
        this.users = parseObjects(users, userResource, User);
        this.rules = parseObjects(rules, ruleResource, Rule);
        this.selfApproval = selfApproval;
        this.policy = policy === null || policy instanceof Policy ? policy : Object.assign(new Policy(policy), policy);
        this.emailBoxes = emailBoxes;
        this.badgeCount = badgeCount;
        this.created = check.datetime(created);
        this.updated = check.datetime(updated);
    }
}

exports.CostCenter = CostCenter;
let resource = {'class': exports.CostCenter, 'name': 'CostCenter'};

exports.create = async function ({name, users, rules, selfApproval, policy = null, user}) {
    /**
     *
     * Create CostCenter
     *
     * @description Send a single CostCenter for creation in the Stark Bank API
     *
     * Parameters (required):
     * @param name [string]: cost center name, unique in the Workspace. Must start with '#' and have only lowercase letters and numbers, with words separated by '-' or '_'. ex: '#marketing'
     * @param users [list of costCenter.User objects or dictionaries]: entities with access to the cost center and their permissions. ex: [new starkbank.costCenter.User({id: '5656565656565656', type: 'member', permissions: ['view', 'request']})]
     * @param rules [list of costCenter.Rule objects or dictionaries]: approval rules. At least one rule must have amountTrigger=1. ex: [new starkbank.costCenter.Rule({name: 'Default', amountTrigger: 1, approvalsRequired: 1, eligibles: [new starkbank.costCenter.Eligible({id: '5656565656565656', type: 'member'})]})]
     * @param selfApproval [boolean]: whether the entity that created a payment request can also approve it. ex: false
     *
     * Parameters (optional):
     * @param policy [costCenter.Policy object or dictionary, default null]: restrictions on the payment types and receivers allowed in the cost center. ex: new starkbank.costCenter.Policy({paymentTypes: ['transfer']})
     * @param user [Organization/Project object, default null]: Organization or Project object. Not necessary if starkbank.user was set before function call
     *
     * Return:
     * @returns CostCenter object with updated attributes
     *
     */
    return rest.postSingle(resource, new CostCenter({name: name, users: users, rules: rules, selfApproval: selfApproval, policy: policy}), user);
};

exports.get = async function (id, {expand, user} = {}) {
    /**
     *
     * Retrieve a specific CostCenter
     *
     * @description Receive a single CostCenter object previously created in the Stark Bank API by its id
     *
     * Parameters (required):
     * @param id [string]: object unique id. ex: '5656565656565656'
     *
     * Parameters (optional):
     * @param expand [list of strings, default null]: fields to expand information. Options: ['emailBoxes']
     * @param user [Organization/Project object, default null]: Organization or Project object. Not necessary if starkbank.user was set before function call
     *
     * Return:
     * @returns CostCenter object with updated attributes
     *
     */
    return rest.getId(resource, id, user, {expand: expand});
};

exports.query = async function ({limit, ids, search, user} = {}) {
    /**
     *
     * Retrieve CostCenters
     *
     * @description Receive a generator of CostCenter objects previously created in the Stark Bank API.
     * When searching, matches may be spread across pages, so leave limit as null to read every page.
     *
     * Parameters (optional):
     * @param limit [integer, default null]: maximum number of objects to be retrieved. Unlimited if null. ex: 35
     * @param ids [list of strings, default null]: list of ids to filter retrieved objects. ex: ['5656565656565656', '4545454545454545']
     * @param search [string, default null]: search cost centers by name. ex: '#marketing'
     * @param user [Organization/Project object, default null]: Organization or Project object. Not necessary if starkbank.user was set before function call
     *
     * Return:
     * @returns generator of CostCenter objects with updated attributes
     *
     */
    let query = {
        limit: limit,
        ids: ids,
        search: search,
    };
    return rest.getList(resource, query, user);
};

exports.page = async function ({cursor, limit, ids, search, user} = {}) {
    /**
     *
     * Retrieve paged CostCenters
     *
     * @description Receive a list of up to 100 CostCenter objects previously created in the Stark Bank API and the cursor to the next page.
     * Use this function instead of query if you want to manually page your requests.
     * When searching, matches may be spread across pages, so keep following the cursor until it is null.
     *
     * Parameters (optional):
     * @param cursor [string, default null]: cursor returned on the previous page function call
     * @param limit [integer, default 100]: maximum number of objects to be retrieved. It must be an integer between 1 and 100. ex: 50
     * @param ids [list of strings, default null]: list of ids to filter retrieved objects. ex: ['5656565656565656', '4545454545454545']
     * @param search [string, default null]: search cost centers by name. ex: '#marketing'
     * @param user [Organization/Project object, default null]: Organization or Project object. Not necessary if starkbank.user was set before function call
     *
     * Return:
     * @returns list of CostCenter objects with updated attributes and cursor to retrieve the next page of CostCenter objects
     *
     */
    let query = {
        cursor: cursor,
        limit: limit,
        ids: ids,
        search: search,
    };
    return rest.getPage(resource, query, user);
};

exports.update = async function (id, {name, users, rules, selfApproval, policy, user} = {}) {
    /**
     *
     * Update a CostCenter entity
     *
     * @description Update a CostCenter by passing its id. At least one parameter must be informed, and the ones left out are kept unchanged.
     * users and rules replace the whole list, so send every user or rule the cost center must keep.
     * A partial policy clears the restrictions it leaves out. To remove all restrictions, send a policy with every list empty.
     *
     * Parameters (required):
     * @param id [string]: CostCenter id. ex: '5656565656565656'
     *
     * Parameters (optional):
     * @param name [string, default null]: new cost center name, following the same format as on creation. ex: '#marketing-latam'
     * @param users [list of costCenter.User objects or dictionaries, default null]: new list of entities with access to the cost center.
     * @param rules [list of costCenter.Rule objects or dictionaries, default null]: new list of approval rules, following the same constraints as on creation.
     * @param selfApproval [boolean, default null]: whether the entity that created a payment request can also approve it. ex: true
     * @param policy [costCenter.Policy object or dictionary, default null]: new policy. ex: new starkbank.costCenter.Policy({paymentTypes: ['transfer', 'boleto-payment']})
     * @param user [Organization/Project object, default null]: Organization or Project object. Not necessary if starkbank.user was set before function call
     *
     * Return:
     * @returns target CostCenter with updated attributes
     *
     */
    let payload = {
        name: name,
        users: users,
        rules: rules,
        selfApproval: selfApproval,
        policy: policy,
    };
    return rest.patchId(resource, id, payload, user);
};

exports.delete = async function (id, {user} = {}) {
    /**
     *
     * Delete a CostCenter entity
     *
     * @description Delete a CostCenter previously created in the Stark Bank API. This action cannot be undone.
     * Payment requests still pending in the cost center are not canceled, so resolve them before deleting it.
     *
     * Parameters (required):
     * @param id [string]: CostCenter unique id. ex: '5656565656565656'
     *
     * Parameters (optional):
     * @param user [Organization/Project object, default null]: Organization or Project object. Not necessary if starkbank.user was set before function call
     *
     * Return:
     * @returns deleted CostCenter object
     *
     */
    return rest.deleteId(resource, id, user);
};
