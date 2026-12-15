const assert = require('assert');
const starkbank = require('../index.js');

starkbank.user = require('./utils/user').exampleProject;

async function customerId() {
    for await (let customer of await starkbank.boletoCustomer.query({limit: 1})) {
        return customer.id;
    }
    assert.fail('no customer found');
}

async function errorCode(promise) {
    try {
        await promise;
    } catch (e) {
        return e.errors[0].code;
    }
    return null;
}

describe('TestBoletoLinkCreate', function () {
    this.timeout(30000);
    it('test_success', async () => {
        let link = await starkbank.boletoLink.create(await customerId());
        assert(/^[0-9a-f]{32}$/.test(link.id));
        assert(link.url.endsWith('/boletolink/' + link.id));
    });
});

describe('TestBoletoLinkCreateTwice', function () {
    this.timeout(30000);
    it('test_success', async () => {
        let id = await customerId();
        let first = await starkbank.boletoLink.create(id);
        let second = await starkbank.boletoLink.create(id);
        assert(first.id === second.id);
        assert(first.url === second.url);
    });
});

describe('TestBoletoLinkCreateInvalidCustomer', function () {
    this.timeout(30000);
    it('test_failure', async () => {
        assert(await errorCode(starkbank.boletoLink.create('0')) === 'invalidCustomer');
    });
});

describe('TestBoletoLinkCreateInvalidEmail', function () {
    this.timeout(30000);
    it('test_failure', async () => {
        let id = await customerId();
        assert(await errorCode(starkbank.boletoLink.create(id, {emails: ['not-an-email']})) === 'invalidEmail');
    });
});
