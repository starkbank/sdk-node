declare module 'starkbank' {

    export class BoletoCustomer {
        /**
         *
         * BoletoCustomer object
         *
         * @description The BoletoCustomer is the payer of your boletos, one per tax ID in your workspace.
         * Each new boleto for that tax ID updates the customer's name and address.
         * It is created by the Stark Bank API when a boleto is created and can only be retrieved.
         *
         * Attributes (return-only):
         * @param id [string]: unique id returned when the customer is created. ex: '5656565656565656'
         * @param name [string]: payer full name. ex: 'Anthony Edward Stark'
         * @param taxId [string]: payer tax ID (CPF or CNPJ). ex: '012.345.678-90'
         * @param email [string]: payer email, or null. ex: 'tony@starkbank.com'
         * @param phone [string]: payer phone, or null. ex: '+55 11 99999-9999'
         * @param tags [list of strings]: list of strings for tagging. ex: ['travel', 'food']
         * @param address [object]: payer address with streetLine1, streetLine2, district, city, zipCode and stateCode
         *
         */

        readonly id: string
        readonly name: string
        readonly taxId: string
        readonly email: string | null
        readonly phone: string | null
        readonly tags: string[] | null
        readonly address: { [key: string]: string }

        constructor(params: {
            id?: string | null, name?: string | null, taxId?: string | null, email?: string | null,
            phone?: string | null, tags?: string[] | null, address?: { [key: string]: string } | null
        })
    }

    export namespace boletoCustomer {

        /**
         *
         * Retrieve a specific BoletoCustomer
         *
         * @description Receive a single BoletoCustomer object by passing its id
         *
         * Parameters (required):
         * @param id [string]: object unique id. ex: '5656565656565656'
         *
         * Parameters (optional):
         * @param user [Project object]: Project object. Not necessary if starkbank.user was set before function call
         *
         * Return:
         * @returns BoletoCustomer object with updated attributes
         *
         */
        function get(id: string, params?: { user?: Project | Organization | null }): Promise<BoletoCustomer>;

        /**
         *
         * Retrieve paged BoletoCustomers
         *
         * @description Receive a list of up to 100 BoletoCustomer objects and the cursor to the next page.
         * Use this function instead of query if you want to manually page your requests.
         *
         * Parameters (optional):
         * @param cursor [string, default null]: cursor returned on the previous page function call
         * @param limit [integer, default null]: maximum number of objects to be retrieved, from 1 to 100. ex: 35
         * @param taxId [string, default null]: tax ID to filter retrieved objects. ex: '012.345.678-90'
         * @param tags [list of strings, default null]: tags to filter retrieved objects. ex: ['tony', 'stark']
         * @param user [Project object, default null]: Project object. Not necessary if starkbank.user was set before function call
         *
         * Return:
         * @returns list of BoletoCustomer objects with updated attributes and cursor to retrieve the next page of BoletoCustomer objects
         *
         */
        function page(params?: {
            cursor?: string | null,
            limit?: number | null,
            taxId?: string | null,
            tags?: string[] | null,
            user?: Project | Organization | null
        }): Promise<[BoletoCustomer[], string | null]>;

        /**
         *
         * Retrieve BoletoCustomers
         *
         * @description Receive a generator of BoletoCustomer objects
         *
         * Parameters (optional):
         * @param limit [integer, default null]: maximum number of objects to be retrieved. Unlimited if null. ex: 35
         * @param taxId [string, default null]: tax ID to filter retrieved objects. ex: '012.345.678-90'
         * @param tags [list of strings, default null]: tags to filter retrieved objects. ex: ['tony', 'stark']
         * @param user [Project object, default null]: Project object. Not necessary if starkbank.user was set before function call
         *
         * Return:
         * @returns generator of BoletoCustomer objects with updated attributes
         *
         */
        function query(params?: {
            limit?: number | null,
            taxId?: string | null,
            tags?: string[] | null,
            user?: Project | Organization | null
        }): Promise<BoletoCustomer[]>;
    }
}
