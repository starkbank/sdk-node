
declare module 'starkbank' {

    export class PublicKey {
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
        content: string | null
        created: string | null

        constructor(params: {
                content?: string | null, created?: string | null
            })
    }

    export namespace publicKey {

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
        function query(params?: {
            limit?: number | null,
            user?: Project | Organization | ApiClient | null
        }): Promise<PublicKey[]>;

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
        function page(params?: {
            cursor?: string | null,
            limit?: number | null,
            user?: Project | Organization | ApiClient | null
        }): Promise<[PublicKey[], string | null]>;
    }
}
