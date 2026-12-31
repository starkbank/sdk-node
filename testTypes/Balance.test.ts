///<reference types="../types/" />

import starkbank from "starkbank";
import assert from 'assert';
import { exampleApiClient } from './utils/user';

starkbank.user = require('./utils/user').exampleProject;

describe('TestBalanceGet', function(){
    it('test_success', async () => {
        let balance = await starkbank.balance.get();
        assert(typeof balance.amount == 'number');
    });
});

describe('TestBalanceGetWithApiClient', function(){
    (exampleApiClient ? it : it.skip)('test_success', async () => {
        let balance = await starkbank.balance.get({user: exampleApiClient});
        assert(typeof balance.amount == 'number');
    });
});
