const assert = require('assert');
const starkbank = require('../index.js');
const starkcore = require('../node_modules/starkcore/starkcore/error.js');
const generateExampleFixedInvestmentsJson = require('./utils/fixedInvestment.js').generateExampleFixedInvestmentsJson;

starkbank.user = require('./utils/user').exampleProject;

const connectTimeoutCode = 'ETIMEDOUT';


function sleep(milliseconds) {
    return new Promise(resolve => setTimeout(resolve, milliseconds));
}

async function getUnlessUnreachable(id) {
    // sandbox connections sometimes never open; the core sets no client timeout, so the attempt fails only when
    // the OS gives up (~75s on macOS, ~127s on Linux) with ETIMEDOUT. A read is safe to repeat, so the wait skips it
    try {
        return await starkbank.fixedInvestment.get(id);
    } catch (e) {
        if (e.code !== connectTimeoutCode && e.cause?.code !== connectTimeoutCode) {
            throw e;
        }
        console.log(`investment ${id} unreachable, retrying`);
        return null;
    }
}

async function waitForStatus(id, status, maxPolls = 24) {
    // investments change status asynchronously, ~25s in sandbox for both 'active' and 'voided'; the limit counts
    // polls instead of wall-clock time so that one stalled connection does not use up the whole wait
    for (let poll = 0; poll < maxPolls; poll++) {
        let investment = await getUnlessUnreachable(id);
        if (investment && investment.status === status) {
            return investment;
        }
        await sleep(5000);
    }
    throw new Error(`investment ${id} did not reach ${status} in ${maxPolls} polls`);
}

async function createActiveInvestment(amount) {
    let investments = await starkbank.fixedInvestment.create(generateExampleFixedInvestmentsJson(1, amount));
    return waitForStatus(investments[0].id, 'active');
}

async function hasPendingWithdrawal(id) {
    // a withdrawal keeps the investment 'active' while it is processed, and the API rejects a new withdrawal with
    // invalidRequest until it ends, so a pending one is a 'withdrawing' log not yet matched by a 'withdrawn' log
    let pending = 0;
    try {
        for await (let log of await starkbank.fixedInvestment.log.query({investmentIds: [id]})) {
            if (log.type === 'withdrawing') {
                pending += 1;
            }
            if (log.type === 'withdrawn') {
                pending -= 1;
            }
        }
    } catch (e) {
        if (e.code !== connectTimeoutCode && e.cause?.code !== connectTimeoutCode) {
            throw e;
        }
        console.log(`logs of investment ${id} unreachable, retrying`);
        return true;
    }
    return pending > 0;
}

async function waitForWithdrawals(id, maxPolls = 24) {
    for (let poll = 0; poll < maxPolls; poll++) {
        if (!await hasPendingWithdrawal(id)) {
            return;
        }
        await sleep(5000);
    }
    throw new Error(`investment ${id} still had a pending withdrawal after ${maxPolls} polls`);
}

async function withdrawAll(id) {
    await waitForStatus(id, 'active');
    await waitForWithdrawals(id);
    await starkbank.fixedInvestment.patch([{id: id, amount: 0}]);
}

async function assertInputErrors(promise) {
    try {
        await promise;
    } catch (e) {
        assert(e instanceof starkcore.InputErrors);
        for (let error of e.errors) {
            console.log(error);
        }
        return;
    }
    throw new Error('Test should fail');
}


describe('TestFixedInvestmentPost', function () {
    this.timeout(900000);
    it('test_success', async () => {
        let investments = await starkbank.fixedInvestment.create(generateExampleFixedInvestmentsJson(1, 100000));
        try {
            assert(investments.length === 1);
            for (let investment of investments) {
                console.log(investment);
                assert(typeof investment.id === 'string');
                assert(investment instanceof starkbank.FixedInvestment);
                assert(investment.nominalAmount === 100000);
                assert(['processing', 'active'].includes(investment.status));
                assert(!isNaN(Date.parse(investment.due)));
                assert(!isNaN(Date.parse(investment.created)));
                assert(/^\d{4}-\d{2}-\d{2}$/.test(investment.startDate));
            }
        } finally {
            for (let investment of investments) {
                await withdrawAll(investment.id);
            }
        }
    });

    it('test_fail_amount_below_minimum', async () => {
        await assertInputErrors(starkbank.fixedInvestment.create(generateExampleFixedInvestmentsJson(1, 99999)));
    });
});

describe('TestFixedInvestmentQuery', function () {
    this.timeout(20000);
    it('test_success_after_before', async () => {
        let before = new Date();
        let after = new Date(before.getTime() - 30 * 24 * 60 * 60 * 1000);
        let investments = await starkbank.fixedInvestment.query({after: after, before: before, limit: 10});
        for await (let investment of investments) {
            assert(investment instanceof starkbank.FixedInvestment);
            let created = new Date(investment.created);
            assert(created >= new Date(after.getTime() - 24 * 60 * 60 * 1000));
            assert(created <= new Date(before.getTime() + 24 * 60 * 60 * 1000));
        }
    });

    it('test_success_status_list', async () => {
        let status = ['active', 'voided'];
        let investments = await starkbank.fixedInvestment.query({status: status, limit: 10});
        for await (let investment of investments) {
            assert(status.includes(investment.status));
        }
    });
});

describe('TestFixedInvestmentPage', function () {
    this.timeout(20000);
    it('test_success', async () => {
        let ids = [];
        let cursor = null;
        let page = null;
        for (let i = 0; i < 2; i++) {
            [page, cursor] = await starkbank.fixedInvestment.page({limit: 2, cursor: cursor});
            for (let investment of page) {
                assert(!ids.includes(investment.id));
                ids.push(investment.id);
            }
            if (cursor == null) {
                break;
            }
        }
        assert(ids.length > 0);
    });
});

describe('TestFixedInvestmentPatch', function () {
    // up to 4 status waits per test, each of which may hit stalled connections
    this.timeout(900000);
    it('test_success_partial', async () => {
        let investment = await createActiveInvestment(200000);
        try {
            let investments = await starkbank.fixedInvestment.patch([{id: investment.id, amount: 100000}]);
            assert(investments.length === 1);
            for (let patched of investments) {
                console.log(patched);
                assert(patched instanceof starkbank.FixedInvestment);
                assert(patched.id === investment.id);
                assert(patched.amount === 100000);
                assert(patched.status === 'active');
            }
        } finally {
            await withdrawAll(investment.id);
        }
    });

    it('test_success_full', async () => {
        let investment = await createActiveInvestment(100000);
        let investments = await starkbank.fixedInvestment.patch([{id: investment.id, amount: 0}]);
        assert(investments[0].id === investment.id);
        await waitForStatus(investment.id, 'voided');
    });

    it('test_success_full_multiple', async () => {
        let created = await starkbank.fixedInvestment.create(generateExampleFixedInvestmentsJson(2, 100000));
        let ids = created.map(investment => investment.id);
        for (let id of ids) {
            await waitForStatus(id, 'active');
        }
        let investments = await starkbank.fixedInvestment.patch(ids.map(id => ({id: id, amount: 0})));
        assert.deepStrictEqual(new Set(investments.map(investment => investment.id)), new Set(ids));
        for (let id of ids) {
            await waitForStatus(id, 'voided');
        }
    });

    it('test_fail_remaining_below_minimum', async () => {
        let investment = await createActiveInvestment(100000);
        try {
            await assertInputErrors(starkbank.fixedInvestment.patch([{id: investment.id, amount: 50000}]));
            let unchanged = await starkbank.fixedInvestment.get(investment.id);
            assert(unchanged.amount === investment.amount);
        } finally {
            await withdrawAll(investment.id);
        }
    });

    it('test_fail_withdrawn_below_minimum', async () => {
        let investment = await createActiveInvestment(200000);
        try {
            await assertInputErrors(starkbank.fixedInvestment.patch([{id: investment.id, amount: investment.amount - 50000}]));
            let unchanged = await starkbank.fixedInvestment.get(investment.id);
            assert(unchanged.amount === investment.amount);
        } finally {
            await withdrawAll(investment.id);
        }
    });

    it('test_fail_invalid_id', async () => {
        await assertInputErrors(starkbank.fixedInvestment.patch([{id: '123', amount: 0}]));
    });
});

describe('TestFixedInvestmentGet', function () {
    this.timeout(20000);
    it('test_success', async () => {
        let investments = await starkbank.fixedInvestment.query({limit: 1});
        let i = 0;
        for await (let investment of investments) {
            let investmentId = investment.id;
            investment = await starkbank.fixedInvestment.get(investmentId);
            console.log(investment);
            assert(investment.id === investmentId);
            assert(!isNaN(Date.parse(investment.updated)));
            assert(/^\d{4}-\d{2}-\d{2}$/.test(investment.startDate));
            i += 1;
        }
        assert(i === 1);
    });

    it('test_fail_invalid_id', async () => {
        await assertInputErrors(starkbank.fixedInvestment.get('123'));
    });
});
