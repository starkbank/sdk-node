declare module 'starkbank' {

    export class CostCenter {
        /**
         *
         * CostCenter object
         *
         * @description CostCenters group the PaymentRequests of your Workspace. Each cost center defines who can view and create
         * requests in it, the approval rules every request must satisfy before it is paid, and an optional policy
         * restricting which payment types and receivers are allowed.
         * Approving, denying and scheduling payment requests is done exclusively in the Web Banking, so every payment
         * goes through a manual check before it is sent.
         *
         * Parameters (required):
         * @param name [string]: cost center name, unique in the Workspace. Must start with '#' and have only lowercase letters and numbers, with words separated by '-' or '_'. ex: '#marketing'
         * @param users [list of costCenter.User objects or dictionaries]: entities with access to the cost center and their permissions.
         * @param rules [list of costCenter.Rule objects or dictionaries]: approval rules. At least one rule must have amountTrigger=1.
         * @param selfApproval [boolean]: whether the entity that created a payment request can also approve it. When false, make sure each rule has enough other eligibles. ex: false
         *
         * Parameters (optional):
         * @param policy [costCenter.Policy object or dictionary, default null]: restrictions on the payment types and receivers allowed in the cost center.
         *
         * Attributes (return-only):
         * @param id [string]: unique id returned when the cost center is created. ex: '5656565656565656'
         * @param emailBoxes [list of dictionaries]: email boxes bound to the cost center. Only returned when 'emailBoxes' is passed in the expand parameter, and on create and update responses.
         * @param badgeCount [integer]: number of payment requests in the cost center awaiting an action from the user making the call. ex: 0
         * @param created [string]: creation datetime for the cost center. ex: '2020-03-10 10:30:00.000'
         * @param updated [string]: latest update datetime for the cost center. ex: '2020-03-10 10:30:00.000'
         *
         */

        name: string
        users: costCenter.User[] | object[]
        rules: costCenter.Rule[] | object[]
        selfApproval: boolean
        policy: costCenter.Policy | object | null

        readonly id: string
        readonly emailBoxes: object[]
        readonly badgeCount: number
        readonly created: string
        readonly updated: string

        constructor(params: {
            name: string, users: costCenter.User[] | object[], rules: costCenter.Rule[] | object[],
            selfApproval: boolean, policy?: costCenter.Policy | object | null, id?: string | null,
            emailBoxes?: object[] | null, badgeCount?: number | null, created?: string | null,
            updated?: string | null
        })
    }

    export namespace costCenter {
        /**
         *
         * Create CostCenter
         *
         * @description Send a single CostCenter for creation in the Stark Bank API
         *
         * Parameters (required):
         * @param name [string]: cost center name, unique in the Workspace. Must start with '#' and have only lowercase letters and numbers, with words separated by '-' or '_'. ex: '#marketing'
         * @param users [list of costCenter.User objects or dictionaries]: entities with access to the cost center and their permissions.
         * @param rules [list of costCenter.Rule objects or dictionaries]: approval rules. At least one rule must have amountTrigger=1.
         * @param selfApproval [boolean]: whether the entity that created a payment request can also approve it. ex: false
         *
         * Parameters (optional):
         * @param policy [costCenter.Policy object or dictionary, default null]: restrictions on the payment types and receivers allowed in the cost center.
         * @param user [Organization/Project object, default null]: Organization or Project object. Not necessary if starkbank.user was set before function call
         *
         * Return:
         * @returns CostCenter object with updated attributes
         *
         */
        export function create(params: {
            name: string,
            users: User[] | object[],
            rules: Rule[] | object[],
            selfApproval: boolean,
            policy?: Policy | object | null,
            user?: Project | Organization | ApiClient | null
        }): Promise<CostCenter>;

        /**
         *
         * Retrieve a specific CostCenter
         *
         * @description Receive a single CostCenter object previously created in the Stark Bank API by its id
         *
         * Parameters (required):
         * @param id [string]: object unique id. ex: '5656565656565656'
         *
         * Parameters (optional):
         * @param expand [list of strings, default null]: fields to expand information. Options: ['emailBoxes']
         * @param user [Organization/Project object, default null]: Organization or Project object. Not necessary if starkbank.user was set before function call
         *
         * Return:
         * @returns CostCenter object with updated attributes
         *
         */
        export function get(id: string, params?: {
            expand?: string[] | null,
            user?: Project | Organization | ApiClient | null
        }): Promise<CostCenter>;

        /**
         *
         * Retrieve CostCenters
         *
         * @description Receive a generator of CostCenter objects previously created in the Stark Bank API.
         * When searching, matches may be spread across pages, so leave limit as null to read every page.
         *
         * Parameters (optional):
         * @param limit [integer, default null]: maximum number of objects to be retrieved. Unlimited if null. ex: 35
         * @param ids [list of strings, default null]: list of ids to filter retrieved objects. ex: ['5656565656565656', '4545454545454545']
         * @param search [string, default null]: search cost centers by name. ex: '#marketing'
         * @param user [Organization/Project object, default null]: Organization or Project object. Not necessary if starkbank.user was set before function call
         *
         * Return:
         * @returns generator of CostCenter objects with updated attributes
         *
         */
        export function query(params?: {
            limit?: number | null,
            ids?: string[] | null,
            search?: string | null,
            user?: Project | Organization | ApiClient | null
        }): Promise<CostCenter[]>;

        /**
         *
         * Retrieve paged CostCenters
         *
         * @description Receive a list of up to 100 CostCenter objects previously created in the Stark Bank API and the cursor to the next page.
         * Use this function instead of query if you want to manually page your requests.
         * When searching, matches may be spread across pages, so keep following the cursor until it is null.
         *
         * Parameters (optional):
         * @param cursor [string, default null]: cursor returned on the previous page function call
         * @param limit [integer, default 100]: maximum number of objects to be retrieved. It must be an integer between 1 and 100. ex: 50
         * @param ids [list of strings, default null]: list of ids to filter retrieved objects. ex: ['5656565656565656', '4545454545454545']
         * @param search [string, default null]: search cost centers by name. ex: '#marketing'
         * @param user [Organization/Project object, default null]: Organization or Project object. Not necessary if starkbank.user was set before function call
         *
         * Return:
         * @returns list of CostCenter objects with updated attributes and cursor to retrieve the next page of CostCenter objects
         *
         */
        export function page(params?: {
            cursor?: string | null,
            limit?: number | null,
            ids?: string[] | null,
            search?: string | null,
            user?: Project | Organization | ApiClient | null
        }): Promise<[CostCenter[], string | null]>;

        /**
         *
         * Update a CostCenter entity
         *
         * @description Update a CostCenter by passing its id. At least one parameter must be informed, and the ones left out are kept unchanged.
         * users and rules replace the whole list, so send every user or rule the cost center must keep.
         * A partial policy clears the restrictions it leaves out. To remove all restrictions, send a policy with every list empty.
         *
         * Parameters (required):
         * @param id [string]: CostCenter id. ex: '5656565656565656'
         *
         * Parameters (optional):
         * @param name [string, default null]: new cost center name, following the same format as on creation. ex: '#marketing-latam'
         * @param users [list of costCenter.User objects or dictionaries, default null]: new list of entities with access to the cost center.
         * @param rules [list of costCenter.Rule objects or dictionaries, default null]: new list of approval rules, following the same constraints as on creation.
         * @param selfApproval [boolean, default null]: whether the entity that created a payment request can also approve it. ex: true
         * @param policy [costCenter.Policy object or dictionary, default null]: new policy.
         * @param user [Organization/Project object, default null]: Organization or Project object. Not necessary if starkbank.user was set before function call
         *
         * Return:
         * @returns target CostCenter with updated attributes
         *
         */
        export function update(id: string, params?: {
            name?: string | null,
            users?: User[] | object[] | null,
            rules?: Rule[] | object[] | null,
            selfApproval?: boolean | null,
            policy?: Policy | object | null,
            user?: Project | Organization | ApiClient | null
        }): Promise<CostCenter>;

        /**
         *
         * Delete a CostCenter entity
         *
         * @description Delete a CostCenter previously created in the Stark Bank API. This action cannot be undone.
         * Payment requests still pending in the cost center are not canceled, so resolve them before deleting it.
         *
         * Parameters (required):
         * @param id [string]: CostCenter unique id. ex: '5656565656565656'
         *
         * Parameters (optional):
         * @param user [Organization/Project object, default null]: Organization or Project object. Not necessary if starkbank.user was set before function call
         *
         * Return:
         * @returns deleted CostCenter object
         *
         */
        function _delete(id: string, params?: { user?: Project | Organization | ApiClient | null }): Promise<CostCenter>;
        export { _delete as delete }

        export class User {
            /**
             *
             * costcenter.User object
             *
             * @description The costcenter.User object grants a member, project or other entity access to a CostCenter.
             *
             * Parameters (required):
             * @param id [string]: unique id of the entity receiving access. ex: '5656565656565656'
             * @param type [string]: entity type. Options: 'member', 'project', 'organization', 'box' or 'system'
             * @param permissions [list of strings]: permissions granted to the entity. Options: 'view' (see the cost center and its requests), 'request' (create payment requests) and 'schedule' (schedule approved requests in the Web Banking). ex: ['view', 'request']
             *
             * Attributes (return-only):
             * @param name [string]: entity name. ex: 'Tony Stark'
             * @param email [string]: entity email. ex: 'tony@starkbank.com'
             * @param pictureUrl [string]: entity profile picture URL
             * @param status [string]: entity status. ex: 'active'
             *
             */
            id: string
            type: string
            permissions: string[]

            readonly name: string
            readonly email: string
            readonly pictureUrl: string
            readonly status: string

            constructor(params: {
                id: string, type: string, permissions: string[], name?: string | null,
                email?: string | null, pictureUrl?: string | null, status?: string | null
            })
        }

        export class Rule {
            /**
             *
             * costcenter.Rule object
             *
             * @description The costcenter.Rule object defines the approvals a payment request needs before it is paid.
             * A rule is activated when the request amount is greater than or equal to its amountTrigger, and every
             * activated rule must collect approvalsRequired approvals from its eligibles.
             * At least one rule of the CostCenter must have amountTrigger=1, two rules cannot have the same set of
             * eligibles, and approvalsRequired cannot be greater than the number of eligibles.
             *
             * Parameters (required):
             * @param name [string]: rule name. ex: 'Default'
             * @param amountTrigger [integer]: minimum request amount, in cents, that activates the rule. Must be at least 1. ex: 1 (= R$ 0.01)
             * @param approvalsRequired [integer]: number of approvals the request needs from the eligibles. ex: 1
             * @param eligibles [list of costCenter.Eligible objects or dictionaries]: entities allowed to approve.
             *
             */
            name: string
            amountTrigger: number
            approvalsRequired: number
            eligibles: Eligible[] | object[]

            constructor(params: {
                name: string, amountTrigger: number, approvalsRequired: number, eligibles: Eligible[] | object[]
            })
        }

        export class Eligible {
            /**
             *
             * costcenter.Eligible object
             *
             * @description The costcenter.Eligible object identifies an entity allowed to approve the payment requests that activate a costcenter.Rule.
             *
             * Parameters (required):
             * @param id [string]: unique id of the entity allowed to approve. ex: '5656565656565656'
             * @param type [string]: entity type. Options: 'member', 'project', 'organization', 'box' or 'system'
             *
             * Attributes (return-only):
             * @param name [string]: entity name. ex: 'Tony Stark'
             * @param email [string]: entity email. ex: 'tony@starkbank.com'
             * @param pictureUrl [string]: entity profile picture URL
             * @param status [string]: entity status. ex: 'active'
             *
             */
            id: string
            type: string

            readonly name: string
            readonly email: string
            readonly pictureUrl: string
            readonly status: string

            constructor(params: {
                id: string, type: string, name?: string | null, email?: string | null,
                pictureUrl?: string | null, status?: string | null
            })
        }

        export class Policy {
            /**
             *
             * costcenter.Policy object
             *
             * @description The costcenter.Policy object restricts the payments that can be requested in a CostCenter.
             * An empty or missing list means no restriction on that dimension.
             * allowedTaxIds, allowedPixKeys and allowedAccounts are evaluated together: a payment passes if it matches
             * at least one of the restrictions it can be compared to. A payment that carries none of the restricted data,
             * such as a utility payment, is not blocked by them, so use paymentTypes to block those.
             * The policy is checked when the request is created and again right before the payment is sent.
             *
             * Parameters (optional):
             * @param paymentTypes [list of strings, default null]: allowed payment types. Options: 'transfer', 'boleto-payment', 'utility-payment', 'tax-payment', 'darf-payment', 'brcode-payment', 'starkcode-payment', 'transaction', 'str-bacen-payment', 'str-internal-request', 'str-external-request', 'str-institution-request' or 'str-institution-reversal'. ex: ['transfer', 'brcode-payment']
             * @param allowedTaxIds [list of strings, default null]: up to 100 receiver CPFs or CNPJs, with or without punctuation. ex: ['20.018.183/0001-80']
             * @param allowedPixKeys [list of strings, default null]: up to 100 receiver Pix keys. ex: ['tony@starkbank.com']
             * @param allowedAccounts [list of dictionaries, default null]: up to 100 receiver accounts, each with 'bankCode', 'branchCode', 'accountNumber' and 'taxId', all mandatory.
             *
             */
            paymentTypes: string[] | null
            allowedTaxIds: string[] | null
            allowedPixKeys: string[] | null
            allowedAccounts: object[] | null

            constructor(params?: {
                paymentTypes?: string[] | null, allowedTaxIds?: string[] | null,
                allowedPixKeys?: string[] | null, allowedAccounts?: object[] | null
            })
        }
    }
}
