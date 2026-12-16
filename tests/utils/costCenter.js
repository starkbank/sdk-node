const crypto = require('crypto');
const starkbank = require('../../index.js');
const exampleProject = require('./user').exampleProject;

exports.generateExampleCostCenter = function () {
    return new starkbank.CostCenter({
        name: `#sdk-test-${crypto.randomBytes(6).toString('hex')}`,
        selfApproval: false,
        users: [
            new starkbank.costCenter.User({
                id: exampleProject.id,
                type: 'project',
                permissions: ['view', 'request']
            })
        ],
        rules: [
            new starkbank.costCenter.Rule({
                name: 'Default',
                amountTrigger: 1,
                approvalsRequired: 1,
                eligibles: [new starkbank.costCenter.Eligible({id: exampleProject.id, type: 'project'})]
            })
        ],
        policy: new starkbank.costCenter.Policy({
            paymentTypes: ['transfer', 'brcode-payment'],
            allowedTaxIds: ['20018183000180']
        })
    });
};
