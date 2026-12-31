///<reference types="../types/" />

import starkbank from "starkbank";
import assert from 'assert';
import axios from 'axios';

const [privateKey] = starkbank.key.create();

const apiClient = new starkbank.ApiClient(
    {
        environment: 'sandbox',
        id: '5656565656565656',
        privateKey: privateKey,
        workspaceId: null
    }
);

describe('TestApiClientAccessId', function(){
    it('test_success', () => {
        const accessId: string = apiClient.accessId();
        assert.strictEqual(accessId, 'api-client/5656565656565656');
    });
});

describe('TestApiClientType', function(){
    it('type_success', () => {
        // @ts-expect-error: compiles only if ApiClient is declared, since a missing declaration would resolve to any
        const accessId: number = apiClient.accessId();
        assert.strictEqual(typeof accessId, 'string');
    });
});

describe('TestApiClientReplace', function(){
    it('test_success', () => {
        const replaced: starkbank.ApiClient = starkbank.apiClient.replace(apiClient, '4848484848484848');
        assert(replaced instanceof starkbank.ApiClient);
        assert.strictEqual(replaced.accessId(), 'api-client/5656565656565656/workspace/4848484848484848');
        assert.strictEqual(apiClient.accessId(), 'api-client/5656565656565656');
    });
});

describe('TestApiClientUser', function(){
    const originalAdapter = axios.defaults.adapter;
    let originalUser: starkbank.Project | starkbank.Organization | starkbank.ApiClient;
    let accessId: unknown;

    beforeEach(() => {
        originalUser = starkbank.getUser();
        axios.defaults.adapter = async (config) => {
            accessId = config.headers['Access-Id'];
            return {
                status: 200,
                statusText: 'OK',
                data: {balances: [{id: '5656565656565656', amount: 100, currency: 'BRL', updated: '2026-01-01T00:00:00+00:00'}]},
                headers: {},
                config: config
            };
        };
    });

    afterEach(() => {
        axios.defaults.adapter = originalAdapter;
        starkbank.setUser(originalUser);
    });

    it('test_success_user_parameter', async () => {
        const balance = await starkbank.balance.get({user: apiClient});
        assert.strictEqual(balance.amount, 100);
        assert.strictEqual(accessId, 'api-client/5656565656565656');
    });

    it('test_success_set_user', async () => {
        const user: starkbank.Project | starkbank.Organization | starkbank.ApiClient = apiClient;
        starkbank.setUser(user);
        assert.strictEqual(starkbank.getUser(), apiClient);
        await starkbank.balance.get();
        assert.strictEqual(accessId, 'api-client/5656565656565656');
    });
});
