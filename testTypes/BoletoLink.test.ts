///<reference types="../types/" />
import starkbank from "starkbank";
import assert from 'assert';
const generateExampleBoletosJson = require('./utils/boleto.js').generateExampleBoletosJson;

starkbank.user = require('./utils/user').exampleProject;

async function customerId(): Promise<string> {
    let boletos = await starkbank.boleto.create(generateExampleBoletosJson(1));
    for await (let customer of await starkbank.boletoCustomer.query({ taxId: boletos[0].taxId, limit: 1 })) {
        return customer.id;
    }
    throw new Error('customer not found');
}

async function errorCode(promise: Promise<any>): Promise<string | null> {
    try {
        await promise;
    } catch (e: any) {
        return e.errors[0].code;
    }
    return null;
}

describe('TestBoletoLinkCreate', function(){
    jest.setTimeout(30000);
    it('test_success', async () => {
        let link = await starkbank.boletoLink.create(await customerId());
        assert(/^[0-9a-f]{32}$/.test(link.id));
        assert(link.url.endsWith('/boletolink/' + link.id));
    });
});

describe('TestBoletoLinkCreateTwice', function(){
    jest.setTimeout(30000);
    it('test_success', async () => {
        let id = await customerId();
        let first = await starkbank.boletoLink.create(id);
        let second = await starkbank.boletoLink.create(id);
        assert(first.id == second.id);
        assert(first.url == second.url);
    });
});

describe('TestBoletoLinkCreateInvalidCustomer', function(){
    jest.setTimeout(30000);
    it('test_failure', async () => {
        assert(await errorCode(starkbank.boletoLink.create('0')) == 'invalidCustomer');
    });
});

describe('TestBoletoLinkCreateInvalidEmail', function(){
    jest.setTimeout(30000);
    it('test_failure', async () => {
        let id = await customerId();
        assert(await errorCode(starkbank.boletoLink.create(id, { emails: ['not-an-email'] })) == 'invalidEmail');
    });
});
