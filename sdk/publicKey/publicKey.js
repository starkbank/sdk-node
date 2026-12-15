const rest = require('../utils/rest.js');
const check = require('starkcore').check;
const SubResource = require('starkcore').SubResource;


class PublicKey extends SubResource {
    /**
     *
     * PublicKey object
     *
     * @description The PublicKey object contains a public key used by Stark Bank to sign its responses, such as webhook messages.
     * Use it to verify that a message really came from Stark Bank. The most recent PublicKey is the one currently
     * in use by the API; older ones can be used to verify older messages.
     *
     * Attributes (return-only):
     * @param content [string]: PEM-encoded public key content. ex: "-----BEGIN PUBLIC KEY-----\nMFYwEAYHKoZIzj0CAQYFK4EEAAoDQgAE...\n-----END PUBLIC KEY-----"
     * @param created [string]: creation datetime for the PublicKey. ex: '2020-03-10 10:30:00.000'
     *
     */
    constructor({ content = null, created = null }) {
        super();
        this.content = content;
        this.created = check.datetime(created);
    }
}

exports.PublicKey = PublicKey;

exports.query = async function* ({ limit, user } = {}) {
    /**
     *
     * Retrieve PublicKeys
     *
     * @description Receive a generator of PublicKey objects, ordered by creation date from newest to oldest
     *
     * Parameters (optional):
     * @param limit [integer, default null]: maximum number of objects to be retrieved. It must be an integer between 1 and 100. Unlimited if null. ex: 1
     * @param user [Organization/Project object, default null]: Organization or Project object. Not necessary if starkbank.user was set before function call
     *
     * Return:
     * @returns generator of PublicKey objects with updated attributes
     *
     */
    let cursor = null;
    while (true) {
        let [publicKeys, nextCursor] = await exports.page({ cursor: cursor, limit: limit, user: user });
        for (let publicKey of publicKeys) {
            yield publicKey;
        }
        if (limit || !nextCursor) {
            return;
        }
        cursor = nextCursor;
    }
};

exports.page = async function ({ cursor, limit, user } = {}) {
    /**
     *
     * Retrieve paged PublicKeys
     *
     * @description Receive a list of up to 100 PublicKey objects, ordered by creation date from newest to oldest,
     * and the cursor to the next page. Use this function instead of query if you want to manually page your requests.
     *
     * Parameters (optional):
     * @param cursor [string, default null]: cursor returned on the previous page function call
     * @param limit [integer, default 100]: maximum number of objects to be retrieved. It must be an integer between 1 and 100. ex: 50
     * @param user [Organization/Project object, default null]: Organization or Project object. Not necessary if starkbank.user was set before function call
     *
     * Return:
     * @returns list of PublicKey objects with updated attributes
     * @returns cursor to retrieve the next page of PublicKey objects
     *
     */
    // rest.getPage can't be used: starkcore derives the list key from the resource name's last word ("keys"),
    // but this endpoint returns "publicKeys"
    let response = await rest.getRaw('public-key', { cursor: cursor, limit: limit }, null, true, user);
    let json = response.json();
    let publicKeys = json['publicKeys'].map(publicKeyJson => new PublicKey(publicKeyJson));
    return [publicKeys, json['cursor']];
};
