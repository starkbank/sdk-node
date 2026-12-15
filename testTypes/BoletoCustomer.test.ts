///<reference types="../types/" />
import starkbank, { BoletoCustomer } from "starkbank";
import assert from 'assert';
const generateExampleBoletosJson = require('./utils/boleto.js').generateExampleBoletosJson;

starkbank.user = require('./utils/user').exampleProject;

async function queryOneCustomer(): Promise<[any, BoletoCustomer[]]> {
    let boletos = await starkbank.boleto.create(generateExampleBoletosJson(1));
    let customers: BoletoCustomer[] = [];
    for await (let customer of await starkbank.boletoCustomer.query({ taxId: boletos[0].taxId, limit: 10 })) {
        customers.push(customer);
    }
    return [boletos[0], customers];
}

describe('TestBoletoCustomerQuery', function(){
    jest.setTimeout(30000);
    it('test_success', async () => {
        let [boleto, customers] = await queryOneCustomer();
        assert(customers.length == 1);
        assert(customers[0].taxId == boleto.taxId);
        assert(typeof customers[0].id == 'string' && customers[0].id.length > 0);
    });
});

describe('TestBoletoCustomerPage', function () {
    jest.setTimeout(30000);
    it('test_success', async () => {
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
        let [, customers] = await queryOneCustomer();
        let customer = await starkbank.boletoCustomer.get(customers[0].id);
        assert(customer.id == customers[0].id);
        assert(customer.name == customers[0].name);
        assert(customer.taxId == customers[0].taxId);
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
