const assert = require('assert');
const starkbank = require('../index.js');

starkbank.user = require('./utils/user').exampleProject;


function assertPosition(position) {
    assert(position instanceof starkbank.fixedInvestment.Position);
    let amounts = [
        position.initialNominalAmount,
        position.depositedAmount,
        position.withdrawnAmount,
        position.yieldAmount,
        position.finalNominalAmount,
        position.irPreview,
        position.regressiveAndFeePreview,
    ];
    for (let amount of amounts) {
        assert(Number.isInteger(amount));
    }
}

describe('TestFixedInvestmentPosition', function () {
    this.timeout(20000);
    it('test_success', async () => {
        let before = new Date();
        let after = new Date(before.getTime() - 30 * 24 * 60 * 60 * 1000);
        let position = await starkbank.fixedInvestment.position({after: after, before: before});
        console.log(position);
        assertPosition(position);
    });

    it('test_success_string_dates', async () => {
        let before = new Date();
        let after = new Date(before.getTime() - 24 * 60 * 60 * 1000);
        let position = await starkbank.fixedInvestment.position({
            after: after.toISOString().substring(0, 10),
            before: before.toISOString().substring(0, 10),
        });
        assertPosition(position);
    });
});
