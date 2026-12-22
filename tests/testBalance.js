const assert = require('assert');
const starkbank = require('../index.js');

const exampleApiClient = require('./utils/user').exampleApiClient;

starkbank.user = require('./utils/user').exampleProject;
starkbank.Balance
describe('TestBalanceGet', function(){
    this.timeout(10000);
    it('test_success', async () => {
        let balance = await starkbank.balance.get();
        assert(typeof balance.amount == 'number');
    });
});

describe('TestBalanceGetWithApiClient', function(){
    this.timeout(10000);
    it('test_success', async function () {
        if (!exampleApiClient) {
            this.skip();
        }
        let balance = await starkbank.balance.get({user: exampleApiClient});
        assert(typeof balance.amount == 'number');
    });
});
