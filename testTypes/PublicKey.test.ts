///<reference types="../types/" />
import starkbank from "starkbank";
import assert from 'assert';

starkbank.user = require('./utils/user').exampleProject;


describe('TestPublicKeyQuery', function(){
    jest.setTimeout(10000);
    it('test_success', async () => {
        let publicKeys = await starkbank.publicKey.query({ limit: 1 });
        for await (let publicKey of publicKeys) {
            assert(publicKey.content!.includes('BEGIN PUBLIC KEY'));
        }
    });
});

describe('TestPublicKeyPage', function(){
    jest.setTimeout(10000);
    it('test_success', async () => {
        let [publicKeys, cursor] = await starkbank.publicKey.page({ limit: 1 });
        assert(publicKeys.length == 1);
    });
});
