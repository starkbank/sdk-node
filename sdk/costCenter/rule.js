const SubResource = require('starkcore').SubResource;
const parseObjects = require('../utils/parse.js').parseObjects;
const {Eligible} = require('./eligible.js');
const eligibleResource = require('./eligible.js').resource;

class Rule extends SubResource {
    /**
     *
     * costcenter.Rule object
     *
     * @description The costcenter.Rule object defines the approvals a payment request needs before it is paid.
     * A rule is activated when the request amount is greater than or equal to its amountTrigger, and every
     * activated rule must collect approvalsRequired approvals from its eligibles.
     * At least one rule of the CostCenter must have amountTrigger=1, two rules cannot have the same set of
     * eligibles, and approvalsRequired cannot be greater than the number of eligibles.
     *
     * Parameters (required):
     * @param name [string]: rule name. ex: 'Default'
     * @param amountTrigger [integer]: minimum request amount, in cents, that activates the rule. Must be at least 1. ex: 1 (= R$ 0.01)
     * @param approvalsRequired [integer]: number of approvals the request needs from the eligibles. ex: 1
     * @param eligibles [list of costcenter.Eligible objects or dictionaries]: entities allowed to approve. ex: [new starkbank.costCenter.Eligible({id: '5656565656565656', type: 'member'})]
     *
     */
    constructor({name, amountTrigger, approvalsRequired, eligibles}) {
        super();
        this.name = name;
        this.amountTrigger = amountTrigger;
        this.approvalsRequired = approvalsRequired;
        this.eligibles = parseObjects(eligibles, eligibleResource, Eligible);
    }
}

exports.Rule = Rule;
exports.resource = {'class': exports.Rule, 'name': 'Rule'};
