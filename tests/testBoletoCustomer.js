const assert = require('assert');
const starkbank = require('../index.js');

starkbank.user = require('./utils/user').exampleProject;

async function firstCustomer() {
    for await (let customer of await starkbank.boletoCustomer.query({limit: 3})) {
        return customer;
    }
    assert.fail('no customer found');
}

describe('TestBoletoCustomerQuery', function () {
    this.timeout(30000);
    it('test_success', async () => {
        let first = await firstCustomer();
        let ids = [];
        for await (let customer of await starkbank.boletoCustomer.query({taxId: first.taxId, limit: 10})) {
            assert(customer.taxId === first.taxId);
            ids.push(customer.id);
        }
        assert(ids.includes(first.id));
    });
});

describe('TestBoletoCustomerPage', function () {
    this.timeout(30000);
    it('test_success', async () => {
        let first = await firstCustomer();
        let [page] = await starkbank.boletoCustomer.page({taxId: first.taxId, limit: 10});
        for (let customer of page) {
            assert(customer.taxId === first.taxId);
        }
        assert(page.map(customer => customer.id).includes(first.id));
    });

    it('test_cursor_success', async () => {
        let ids = [];
        let cursor = null;
        for (let i = 0; i < 2; i++) {
            let [page, next] = await starkbank.boletoCustomer.page({limit: 2, cursor: cursor});
            for (let customer of page) {
                assert(!ids.includes(customer.id));
                ids.push(customer.id);
            }
            cursor = next;
            if (cursor == null) {
                break;
            }
        }
        assert(ids.length > 0);
    });
});

describe('TestBoletoCustomerGet', function () {
    this.timeout(30000);
    it('test_success', async () => {
        let first = await firstCustomer();
        let customer = await starkbank.boletoCustomer.get(first.id);
        assert(customer.id === first.id);
        assert(customer.name === first.name);
        assert(customer.taxId === first.taxId);
        assert(customer.chargeCount != null);
    });
});

describe('TestBoletoCustomerGetInvalid', function () {
    this.timeout(30000);
    it('test_failure', async () => {
        try {
            await starkbank.boletoCustomer.get('0');
        } catch (e) {
            assert(e.errors[0].code === 'invalidCustomer');
            return;
        }
        assert.fail('expected invalidCustomer');
    });
});
