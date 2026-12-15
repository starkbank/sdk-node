///<reference types="../types/" />
import starkbank, { BoletoCustomer } from "starkbank";
import assert from 'assert';

starkbank.user = require('./utils/user').exampleProject;

async function firstCustomer(): Promise<BoletoCustomer> {
    for await (let customer of await starkbank.boletoCustomer.query({ limit: 3 })) {
        return customer;
    }
    throw new Error('no customer found');
}

describe('TestBoletoCustomerQuery', function(){
    jest.setTimeout(30000);
    it('test_success', async () => {
        let first = await firstCustomer();
        let ids: string[] = [];
        for await (let customer of await starkbank.boletoCustomer.query({ taxId: first.taxId, limit: 10 })) {
            assert(customer.taxId == first.taxId);
            ids.push(customer.id);
        }
        assert(ids.includes(first.id));
    });
});

describe('TestBoletoCustomerPage', function () {
    jest.setTimeout(30000);
    it('test_success', async () => {
        let first = await firstCustomer();
        let [page] = await starkbank.boletoCustomer.page({ taxId: first.taxId, limit: 10 });
        for (let customer of page) {
            assert(customer.taxId == first.taxId);
        }
        assert(page.map(customer => customer.id).includes(first.id));
    });

    it('test_cursor_success', async () => {
        let ids: string[] = [];
        let cursor: string | null = null;
        let page: BoletoCustomer[] | null = null;
        for (let i = 0; i < 2; i++) {
            [page, cursor] = await starkbank.boletoCustomer.page({ limit: 2, cursor: cursor });
            for (let customer of page) {
                assert(!ids.includes(customer.id));
                ids.push(customer.id);
            }
            if (cursor == null) {
                break;
            }
        }
        assert(ids.length > 0);
    });
});

describe('TestBoletoCustomerGet', function(){
    jest.setTimeout(30000);
    it('test_success', async () => {
        let first = await firstCustomer();
        let customer = await starkbank.boletoCustomer.get(first.id);
        assert(customer.id == first.id);
        assert(customer.name == first.name);
        assert(customer.taxId == first.taxId);
        assert(customer.chargeCount != null);
    });
});

describe('TestBoletoCustomerGetInvalid', function(){
    jest.setTimeout(30000);
    it('test_failure', async () => {
        try {
            await starkbank.boletoCustomer.get('0');
        } catch (e: any) {
            assert(e.errors[0].code == 'invalidCustomer');
            return;
        }
        assert.fail('expected invalidCustomer');
    });
});
