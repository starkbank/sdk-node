import starkbank from "starkbank";

export const exampleProject = new starkbank.Project(
    {
        environment: 'sandbox',
        id: process.env.SANDBOX_ID || "", // '5656565656565656',
        privateKey: process.env.SANDBOX_PRIVATE_KEY || "" // '-----BEGIN EC PRIVATE KEY-----\nMHQCAQEEIMCwW74H6egQkTiz87WDvLNm7fK/cA+ctA2vg/bbHx3woAcGBSuBBAAK\noUQDQgAE0iaeEHEgr3oTbCfh8U2L+r7zoaeOX964xaAnND5jATGpD/tHec6Oe9U1\nIF16ZoTVt1FzZ8WkYQ3XomRD4HS13A==\n-----END EC PRIVATE KEY-----'
    }
);

export const exampleOrganization = new starkbank.Organization(
    {
        environment: 'sandbox',
        id: process.env.SANDBOX_ORGANIZATION_ID || "", // '5656565656565656',
        privateKey: process.env.SANDBOX_ORGANIZATION_PRIVATE_KEY || "" // '-----BEGIN EC PRIVATE KEY-----\nMHQCAQEEIMCwW74H6egQkTiz87WDvLNm7fK/cA+ctA2vg/bbHx3woAcGBSuBBAAK\noUQDQgAE0iaeEHEgr3oTbCfh8U2L+r7zoaeOX964xaAnND5jATGpD/tHec6Oe9U1\nIF16ZoTVt1FzZ8WkYQ3XomRD4HS13A==\n-----END EC PRIVATE KEY-----'
    }
);

const apiClientId = process.env.SANDBOX_API_CLIENT_ID;
const apiClientPrivateKey = process.env.SANDBOX_API_CLIENT_PRIVATE_KEY;

export const exampleApiClient = apiClientId && apiClientPrivateKey
    ? new starkbank.ApiClient(
        {
            environment: 'sandbox',
            id: apiClientId,
            privateKey: apiClientPrivateKey
        }
    )
    : null;
