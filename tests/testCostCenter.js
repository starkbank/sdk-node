const assert = require('assert');
const starkbank = require('../index.js');
const starkcore = require('../node_modules/starkcore/starkcore/error.js');
const generateExampleCostCenter = require('./utils/costCenter').generateExampleCostCenter;
const exampleProject = require('./utils/user').exampleProject;

starkbank.user = exampleProject;

let createdIds = [];

async function createExampleCostCenter() {
    const example = generateExampleCostCenter();
    const center = await starkbank.costCenter.create({
        name: example.name,
        users: example.users,
        rules: example.rules,
        selfApproval: example.selfApproval,
        policy: example.policy
    });
    createdIds.push(center.id);
    return center;
}

async function expectInputError(promise, code) {
    try {
        await promise;
    } catch (e) {
        assert(e instanceof starkcore.InputErrors);
        assert(e.errors.map(error => error.code).includes(code));
        return;
    }
    assert.fail(`expected InputErrors with code ${code}`);
}

async function collect(generator) {
    let items = [];
    for await (let item of generator) {
        items.push(item);
    }
    return items;
}

// Sandbox deletes can time out; a leftover center must not fail the suite.
async function deleteCreatedCenters() {
    this.timeout(20000);
    for (let id of createdIds) {
        try {
            await starkbank.costCenter.delete(id);
        } catch (e) {
            continue;
        }
    }
    createdIds = [];
}


describe('TestCostCenterCreateGetDelete', function () {
    this.timeout(30000);
    afterEach(deleteCreatedCenters);
    it('test_success', async () => {
        const center = await createExampleCostCenter();
        assert(typeof center.id == 'string');
        assert.deepStrictEqual(center.policy.allowedTaxIds, ['20.018.183/0001-80']);
        assert(center.rules[0].eligibles[0].id === exampleProject.id);

        const fetched = await starkbank.costCenter.get(center.id, {expand: ['emailBoxes']});
        assert(fetched.id === center.id);
        assert(fetched.name === center.name);
        assert(fetched.users[0].id === exampleProject.id);

        const deleted = await starkbank.costCenter.delete(center.id);
        assert(deleted.id === center.id);

        await expectInputError(starkbank.costCenter.get(center.id), 'invalidCostCenter');
    });
});

describe('TestCostCenterCreateWithDictionaries', function () {
    this.timeout(30000);
    afterEach(deleteCreatedCenters);
    it('test_success', async () => {
        const example = generateExampleCostCenter();
        const center = await starkbank.costCenter.create({
            name: example.name,
            selfApproval: true,
            users: [{id: exampleProject.id, type: 'project', permissions: ['view']}],
            rules: [{
                name: 'Default',
                amountTrigger: 1,
                approvalsRequired: 1,
                eligibles: [{id: exampleProject.id, type: 'project'}]
            }]
        });
        createdIds.push(center.id);
        assert(center.policy === null);
        assert(center.selfApproval === true);
    });
});

describe('TestCostCenterUpdate', function () {
    this.timeout(30000);
    afterEach(deleteCreatedCenters);
    it('test_success', async () => {
        const center = await createExampleCostCenter();
        const name = `${center.name}-updated`;

        let updated = await starkbank.costCenter.update(center.id, {
            name: name,
            policy: new starkbank.costCenter.Policy({paymentTypes: ['transfer', 'boleto-payment']})
        });
        assert(updated.name === name);
        assert.deepStrictEqual(updated.policy.paymentTypes, ['transfer', 'boleto-payment']);
        assert.deepStrictEqual(updated.policy.allowedTaxIds, []);
        assert(updated.rules.length === 1);

        updated = await starkbank.costCenter.update(center.id, {
            policy: new starkbank.costCenter.Policy({
                paymentTypes: [],
                allowedTaxIds: [],
                allowedPixKeys: [],
                allowedAccounts: []
            })
        });
        assert.deepStrictEqual(updated.policy.paymentTypes, []);

        const example = generateExampleCostCenter();
        updated = await starkbank.costCenter.update(center.id, {users: example.users, rules: example.rules});
        assert(updated.users[0].id === exampleProject.id);
    });

    it('test_empty_update', async () => {
        const center = await createExampleCostCenter();
        await expectInputError(starkbank.costCenter.update(center.id), 'invalidJson');
    });
});

describe('TestCostCenterInvalid', function () {
    this.timeout(30000);
    afterEach(deleteCreatedCenters);
    it('test_invalid_name', async () => {
        const example = generateExampleCostCenter();
        await expectInputError(starkbank.costCenter.create({
            name: 'Invalid Name',
            users: example.users,
            rules: example.rules,
            selfApproval: example.selfApproval
        }), 'invalidName');
    });

    it('test_duplicate_name', async () => {
        const center = await createExampleCostCenter();
        const example = generateExampleCostCenter();
        await expectInputError(starkbank.costCenter.create({
            name: center.name,
            users: example.users,
            rules: example.rules,
            selfApproval: example.selfApproval
        }), 'invalidCostCenter');
    });
});

describe('TestCostCenterQuery', function () {
    this.timeout(30000);
    afterEach(deleteCreatedCenters);
    it('test_success', async () => {
        const center = await createExampleCostCenter();
        let centers = await collect(await starkbank.costCenter.query({ids: [center.id]}));
        assert.deepStrictEqual(centers.map(found => found.id), [center.id]);

        centers = await collect(await starkbank.costCenter.query({limit: 5}));
        assert(centers.length > 0 && centers.length <= 5);
    });

    it('test_search', async () => {
        const center = await createExampleCostCenter();
        const centers = await collect(await starkbank.costCenter.query({search: center.name}));
        assert(centers.map(found => found.id).includes(center.id));
    });
});

describe('TestCostCenterPage', function () {
    this.timeout(60000);
    afterEach(deleteCreatedCenters);
    it('test_success', async () => {
        for (let i = 0; i < 3; i++) {
            await createExampleCostCenter();
        }

        let [centers, cursor] = await starkbank.costCenter.page({limit: 2});
        assert(centers.length === 2);
        assert(typeof cursor == 'string');

        let ids = new Set(centers.map(center => center.id));
        [centers, cursor] = await starkbank.costCenter.page({limit: 2, cursor: cursor});
        for (let center of centers) {
            assert(!ids.has(center.id));
            ids.add(center.id);
        }
        assert(ids.size >= 3);
    });
});
