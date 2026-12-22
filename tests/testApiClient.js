const assert = require('assert');
const axios = require('axios');
const starkbank = require('../index.js');

const [privateKey] = starkbank.key.create();
const apiClientId = '5656565656565656';
const workspaceId = '4848484848484848';
const otherWorkspaceId = '1212121212121212';

function buildApiClient(params = {}) {
    return new starkbank.ApiClient({
        environment: 'sandbox',
        id: apiClientId,
        privateKey: privateKey,
        ...params
    });
}

describe('TestApiClientAccessId', function(){
    it('test_success_without_workspace', () => {
        assert.strictEqual(buildApiClient().accessId(), 'api-client/5656565656565656');
        assert.strictEqual(buildApiClient({workspaceId: null}).accessId(), 'api-client/5656565656565656');
        assert.strictEqual(buildApiClient({workspaceId: ''}).accessId(), 'api-client/5656565656565656');
    });

    it('test_success_with_workspace', () => {
        assert.strictEqual(
            buildApiClient({workspaceId: workspaceId}).accessId(),
            'api-client/5656565656565656/workspace/4848484848484848'
        );
    });
});

describe('TestApiClientReplace', function(){
    it('test_success', () => {
        let apiClient = buildApiClient({workspaceId: workspaceId});
        let replaced = starkbank.apiClient.replace(apiClient, otherWorkspaceId);

        assert(replaced instanceof starkbank.ApiClient);
        assert.notStrictEqual(replaced, apiClient);
        assert.strictEqual(replaced.id, apiClient.id);
        assert.strictEqual(replaced.pem, apiClient.pem);
        assert.strictEqual(replaced.environment, apiClient.environment);
        assert.strictEqual(replaced.accessId(), 'api-client/5656565656565656/workspace/1212121212121212');
        assert.strictEqual(apiClient.accessId(), 'api-client/5656565656565656/workspace/4848484848484848');
    });

    it('test_success_without_workspace', () => {
        let apiClient = buildApiClient({workspaceId: workspaceId});
        let replaced = starkbank.apiClient.replace(apiClient, null);

        assert.strictEqual(replaced.accessId(), 'api-client/5656565656565656');
        assert.strictEqual(apiClient.accessId(), 'api-client/5656565656565656/workspace/4848484848484848');
    });
});

describe('TestApiClientRequest', function(){
    const originalAdapter = axios.defaults.adapter;
    let originalUser;
    let accessIds;

    beforeEach(() => {
        originalUser = starkbank.user;
        accessIds = [];
        axios.defaults.adapter = async (config) => {
            accessIds.push(config.headers['Access-Id']);
            return {
                status: 200,
                data: {balances: [{id: apiClientId, amount: 100, currency: 'BRL', updated: '2026-01-01T00:00:00+00:00'}]},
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
        let apiClient = buildApiClient({workspaceId: workspaceId});
        let balance = await starkbank.balance.get({user: apiClient});

        assert.strictEqual(balance.amount, 100);
        assert.deepStrictEqual(accessIds, [apiClient.accessId()]);
    });

    it('test_success_default_user', async () => {
        starkbank.user = buildApiClient();
        await starkbank.balance.get();

        starkbank.setUser(buildApiClient({workspaceId: workspaceId}));
        await starkbank.balance.get();

        assert.deepStrictEqual(accessIds, [
            'api-client/5656565656565656',
            'api-client/5656565656565656/workspace/4848484848484848'
        ]);
    });
});

describe('TestApiClientInvalidPrivateKey', function(){
    it('test_fail', () => {
        let params = {environment: 'sandbox', id: apiClientId, privateKey: 'invalid'};
        let organizationError;
        try {
            new starkbank.Organization(params);
        } catch (e) {
            organizationError = e;
        }

        assert(organizationError instanceof Error);
        assert.throws(() => new starkbank.ApiClient(params), {message: organizationError.message});
    });
});

describe('TestApiClientExampleUser', function(){
    const userPath = require.resolve('./utils/user');
    const originalEnv = {...process.env};

    function loadExampleUsers(env) {
        delete process.env.SANDBOX_API_CLIENT_ID;
        delete process.env.SANDBOX_API_CLIENT_PRIVATE_KEY;
        Object.assign(process.env, env);
        delete require.cache[userPath];
        return require(userPath);
    }

    beforeEach(() => {
        process.env.SANDBOX_PRIVATE_KEY = privateKey;
        process.env.SANDBOX_ORGANIZATION_PRIVATE_KEY = privateKey;
    });

    afterEach(() => {
        for (let name of Object.keys(process.env)) {
            if (!(name in originalEnv)) {
                delete process.env[name];
            }
        }
        Object.assign(process.env, originalEnv);
        delete require.cache[userPath];
    });

    it('test_success_missing_credentials', () => {
        let environments = [
            {},
            {SANDBOX_API_CLIENT_ID: apiClientId},
            {SANDBOX_API_CLIENT_PRIVATE_KEY: privateKey}
        ];
        for (let env of environments) {
            let users = loadExampleUsers(env);
            assert.strictEqual(users.exampleApiClient, null);
            assert(users.exampleProject instanceof starkbank.Project);
            assert(users.exampleOrganization instanceof starkbank.Organization);
        }
    });

    it('test_success_with_credentials', () => {
        let users = loadExampleUsers({
            SANDBOX_API_CLIENT_ID: apiClientId,
            SANDBOX_API_CLIENT_PRIVATE_KEY: privateKey
        });
        assert.strictEqual(users.exampleApiClient.accessId(), 'api-client/5656565656565656');
    });
});
