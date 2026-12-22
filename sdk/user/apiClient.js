const User = require('./user').User;


class ApiClient extends User {
    /**
    *
    * ApiClient object
    *
    * @description The ApiClient object is an authentication entity for the SDK that
    * represents an API Client credential, with or without a specific Workspace.
    * All requests to the Stark Bank API must be authenticated via an SDK user,
    * which must have been previously created at the Stark Bank website
    * [https://web.sandbox.starkbank.com] or [https://web.starkbank.com]
    * before you can use it in this SDK. ApiClients may be passed as the user parameter on
    * each request or may be defined as the default user at the start (See README).
    * If you are accessing a specific Workspace using ApiClient credentials, you should
    * specify the workspace ID when building the ApiClient object or by request, using
    * the starkbank.apiClient.replace(apiClient, workspaceId) function, which creates a copy
    * of the apiClient object with the altered workspace ID.
    *
    * Parameters (required):
    * @param id [string]: unique id required to identify the API Client. ex: '5656565656565656'
    * @param privateKey [string]: PEM string of the private key linked to the API Client.
    * @param environment [string]: environment where the API Client is being used. ex: 'sandbox' or 'production'
    *
    * Parameters (optional):
    * @param workspaceId [string, default null]: unique id of the accessed Workspace, if any. ex: null or '4848484848484848'
    *
    * Attributes (return-only):
    * @param pem [string]: private key in pem format.
    *
    */
    constructor({id, privateKey, environment, workspaceId=null}) {
        super({id, privateKey, environment});
        this.workspaceId = workspaceId;
    }

    accessId() {
        if (this.workspaceId)
            return 'api-client/' + this.id + '/workspace/' + this.workspaceId;
        return 'api-client/' + this.id;
    }
}

exports.ApiClient = ApiClient;

exports.replace = function (apiClient, workspaceId) {
    return new ApiClient({
        id: apiClient.id,
        environment: apiClient.environment,
        privateKey: apiClient.pem,
        workspaceId: workspaceId
    });
};
