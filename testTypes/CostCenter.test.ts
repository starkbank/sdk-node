///<reference types="../types/" />
import starkbank from "starkbank";
import assert from 'assert';
const generateExampleCostCenter = require('./utils/costCenter').generateExampleCostCenter;

starkbank.user = require('./utils/user').exampleProject;


describe('TestCostCenterCreateGetUpdateDelete', function(){
    jest.setTimeout(30000);
    it('test_success', async () => {
        const example = generateExampleCostCenter();
        let center = await starkbank.costCenter.create({
            name: example.name,
            users: example.users,
            rules: example.rules,
            selfApproval: example.selfApproval,
            policy: example.policy,
        });
        assert(typeof center.id == 'string');
        try {
            center = await starkbank.costCenter.get(center.id, {expand: ['emailBoxes']});
            assert(typeof center.id == 'string');
            center = await starkbank.costCenter.update(center.id, {
                policy: new starkbank.costCenter.Policy({paymentTypes: ['transfer']}),
            });
            assert(typeof center.id == 'string');
        } finally {
            await starkbank.costCenter.delete(center.id);
        }
    });
});

describe('TestCostCenterQueryAndPage', function(){
    jest.setTimeout(30000);
    it('test_success', async () => {
        const centers = await starkbank.costCenter.query({limit: 2});
        for await (let center of centers) {
            assert(typeof center.id == 'string');
        }
        const [page, cursor] = await starkbank.costCenter.page({limit: 2});
        for (let center of page) {
            assert(typeof center.id == 'string');
        }
        assert(cursor === null || typeof cursor == 'string');
    });
});
