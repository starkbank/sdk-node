const starkbank = require('../../index.js');


exports.generateExampleFixedInvestmentsJson = function (n = 1, amount = 100000) {
    let investments = [];
    for (let i = 0; i < n; i++) {
        investments.push(new starkbank.FixedInvestment({
            amount: amount,
            type: 'deposit',
            tags: ['node-sdk', 'test'],
        }));
    }
    return investments;
};
