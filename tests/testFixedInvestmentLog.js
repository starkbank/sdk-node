const assert = require('assert');
const starkbank = require('../index.js');
const starkcore = require('../node_modules/starkcore/starkcore/error.js');

starkbank.user = require('./utils/user').exampleProject;


describe('TestFixedInvestmentLogQuery', function () {
    this.timeout(20000);
    it('test_success_investment_ids', async () => {
        let investmentIds = new Set();
        let firstLogs = await starkbank.fixedInvestment.log.query({limit: 10});
        for await (let log of firstLogs) {
            investmentIds.add(log.investment.id);
        }
        assert(investmentIds.size > 0);
        let count = 0;
        let logs = await starkbank.fixedInvestment.log.query({limit: 50, investmentIds: [...investmentIds]});
        for await (let log of logs) {
            assert(log instanceof starkbank.fixedInvestment.log.Log);
            assert(log instanceof starkbank.fixedInvestment.Log);
            assert(log.investment instanceof starkbank.FixedInvestment);
            assert(investmentIds.has(log.investment.id));
            assert(!isNaN(Date.parse(log.created)));
            count += 1;
        }
        assert(count > 0);
    });

    it('test_success_withdrawn_amounts', async function () {
        let logs = await starkbank.fixedInvestment.log.query({limit: 100});
        for await (let log of logs) {
            if (log.type !== 'withdrawn') {
                continue;
            }
            console.log(log);
            let taxes = log.taxes.reduce((sum, tax) => sum + tax.amount, 0);
            assert(typeof log.transactionId === 'string');
            assert(log.transactionAmount === log.withdrawnInvestedAmount + log.yieldAmount - taxes);
            return;
        }
        this.skip();
    });
});

describe('TestFixedInvestmentLogPage', function () {
    this.timeout(20000);
    it('test_success', async () => {
        let ids = [];
        let cursor = null;
        let page = null;
        for (let i = 0; i < 2; i++) {
            [page, cursor] = await starkbank.fixedInvestment.log.page({limit: 2, cursor: cursor});
            for (let log of page) {
                assert(!ids.includes(log.id));
                ids.push(log.id);
            }
            if (cursor == null) {
                break;
            }
        }
        assert(ids.length > 0);
    });
});

describe('TestFixedInvestmentLogGet', function () {
    this.timeout(20000);
    it('test_success', async () => {
        let logs = await starkbank.fixedInvestment.log.query({limit: 1});
        let i = 0;
        for await (let log of logs) {
            let logId = log.id;
            log = await starkbank.fixedInvestment.log.get(logId);
            console.log(log);
            assert(log.id === logId);
            assert(log.investment instanceof starkbank.FixedInvestment);
            i += 1;
        }
        assert(i === 1);
    });

    it('test_fail_invalid_id', async () => {
        try {
            await starkbank.fixedInvestment.log.get('123');
        } catch (e) {
            assert(e instanceof starkcore.InputErrors);
            for (let error of e.errors) {
                console.log(error);
            }
            return;
        }
        throw new Error('Test should fail');
    });
});
