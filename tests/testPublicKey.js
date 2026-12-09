const assert = require('assert');
const starkcore = require('starkcore/starkcore/error.js');
const starkbank = require('../index.js');

starkbank.user = require('./utils/user').exampleProject;


describe('TestPublicKeyQuery', function(){
    this.timeout(10000);
    it('test_success', async () => {
        let publicKeys = [];
        for await (let publicKey of await starkbank.publicKey.query()) {
            assert(publicKey instanceof starkbank.PublicKey);
            assert(publicKey.content.includes('BEGIN PUBLIC KEY'));
            assert(typeof publicKey.created == 'string' && publicKey.created != '');
            publicKeys.push(publicKey);
        }
        assert(publicKeys.length >= 1);
        for (let i = 1; i < publicKeys.length; i++) {
            assert(Date.parse(publicKeys[i - 1].created) >= Date.parse(publicKeys[i].created));
        }
    });

    it('test_success_with_limit', async () => {
        let all = [];
        for await (let publicKey of await starkbank.publicKey.query()) {
            all.push(publicKey);
        }
        let limited = [];
        for await (let publicKey of await starkbank.publicKey.query({ limit: 1 })) {
            limited.push(publicKey);
        }
        assert(limited.length == 1);
        assert(limited[0].content == all[0].content);
    });

    it('test_failure_invalid_limit', async () => {
        try {
            for await (let publicKey of await starkbank.publicKey.query({ limit: 150 })) {
                throw new Error('Test should fail');
            }
            throw new Error('Test should fail');
        } catch (e) {
            assert(e instanceof starkcore.InputErrors);
            assert(e.errors.length == 1);
            assert(e.errors[0].code == 'invalidLimit');
        }
    });
});

describe('TestPublicKeyPage', function(){
    this.timeout(10000);
    it('test_success', async () => {
        let cursor = null;
        let contents = new Set();
        for (let i = 0; i < 2; i++) {
            let [publicKeys, nextCursor] = await starkbank.publicKey.page({ limit: 1, cursor: cursor });
            for (let publicKey of publicKeys) {
                assert(!contents.has(publicKey.content));
                contents.add(publicKey.content);
            }
            cursor = nextCursor;
            if (!cursor) {
                break;
            }
        }
        assert(contents.size >= 1);
    });
});
