declare module 'starkbank' {

    export class FixedInvestment {
        /**
         *
         * FixedInvestment object
         *
         * @description A FixedInvestment applies your account balance in a digital fixed income product indexed to the CDI.
         * When you initialize a FixedInvestment, the entity will not be automatically
         * created in the Stark Bank API. The 'create' function sends the objects
         * to the Stark Bank API and returns the list of created objects.
         * Investments can be created at any time, but they only start to yield on the same day when created
         * on a business day from 10 AM to 5 PM, Brasília time (GMT-3). Investments created outside this window
         * start to yield on the next business day. The minimum amount to be invested is 100000 (= R$ 1,000.00),
         * and a partial withdrawal must leave at least 100000 (= R$ 1,000.00) in the investment.
         *
         * Parameters (required):
         * @param amount [integer]: amount available in the investment in cents. It changes with the yield, the taxes and every withdrawal. ex: 101360 (= R$ 1,013.60)
         * @param type [string]: investment type. Options: 'deposit' (uses the account balance)
         *
         * Parameters (optional):
         * @param due [Date or string, default null]: due datetime of the investment. If not informed, it is set by Stark Bank. ex: new Date('2027-11-13T09:30:00')
         * @param tags [list of strings, default []]: list of strings for reference when searching for investments. ex: ['reserve', 'monthly']
         *
         * Attributes (return-only):
         * @param id [string]: unique id returned when the FixedInvestment is created. ex: '5656565656565656'
         * @param nominalAmount [integer]: amount originally invested in cents. It does not change after withdrawals. ex: 100000 (= R$ 1,000.00)
         * @param yieldAmount [integer]: gross yield of the investment in cents. ex: 1754 (= R$ 17.54)
         * @param tax [integer]: total amount of taxes in cents, the sum of the amounts in taxes. ex: 394 (= R$ 3.94)
         * @param taxes [list of objects]: list of taxes with type and amount. ex: [{type: 'ir', amount: 394}]
         * @param startDate [string]: date the investment starts to yield. ex: '2025-02-13'
         * @param interest [float]: percentage of the index paid by the investment. ex: 100 (= 100% of the CDI)
         * @param interestType [string]: index the investment yields over. ex: 'cdi'
         * @param status [string]: current FixedInvestment status. ex: 'processing', 'active', 'failed' or 'voided'
         * @param transactions [list of objects]: ledger transactions linked to the investment. The first one is the deposit into the investment, and each following one is a withdrawal. ex: [{id: '5656565656565656'}]
         * @param created [string]: creation datetime for the FixedInvestment. ex: '2020-03-10 10:30:00.000'
         * @param updated [string]: latest update datetime for the FixedInvestment. ex: '2020-03-10 10:30:00.000'
         */

        amount: number
        type: string
        due: string | null
        tags: string[] | null

        readonly id: string
        readonly nominalAmount: number
        readonly yieldAmount: number
        readonly tax: number
        readonly taxes: { type: string, amount: number }[]
        readonly startDate: string
        readonly interest: number
        readonly interestType: string
        readonly status: string
        readonly transactions: { id: string }[]
        readonly created: string
        readonly updated: string

        constructor(params: {
            amount: number, type: string, due?: Date | string | null, tags?: string[] | null, id?: string | null,
            nominalAmount?: number | null, yieldAmount?: number | null, tax?: number | null,
            taxes?: { type: string, amount: number }[] | null, startDate?: string | null, interest?: number | null,
            interestType?: string | null, status?: string | null, transactions?: { id: string }[] | null, created?: string | null, updated?: string | null
        })
    }

    export namespace fixedInvestment {
        /**
         *
         * Create FixedInvestments
         *
         * @description Send a list of FixedInvestment objects for creation in the Stark Bank API
         *
         * Parameters (required):
         * @param investments [list of FixedInvestment objects]: list of FixedInvestment objects to be created in the API
         *
         * Parameters (optional):
         * @param user [Organization/Project object, default null]: Organization or Project object. Not necessary if starkbank.user was set before function call
         *
         * Return:
         * @returns list of FixedInvestment objects with updated attributes
         *
         */
        function create(investments: FixedInvestment[], params?: { user?: Project | Organization | null }): Promise<FixedInvestment[]>;

        /**
         *
         * Withdraw from FixedInvestments
         *
         * @description Withdraw from one or more FixedInvestments by setting the amount that remains in each of them.
         * The difference is withdrawn. The investment stays active while the withdrawal is processed,
         * and a full withdrawal makes it voided.
         *
         * Parameters (required):
         * @param investments [list of objects]: list of withdrawals, each with the investment 'id' and the 'amount' in cents that remains in it. Send 0 to withdraw everything. For a partial withdrawal, at least 100000 (= R$ 1,000.00) must remain. ex: [{id: '5656565656565656', amount: 500000}]
         *
         * Parameters (optional):
         * @param user [Organization/Project object, default null]: Organization or Project object. Not necessary if starkbank.user was set before function call
         *
         * Return:
         * @returns list of FixedInvestment objects with updated attributes
         *
         */
        function patch(investments: { id: string, amount: number }[], params?: { user?: Project | Organization | null }): Promise<FixedInvestment[]>;

        /**
         *
         * Retrieve a specific FixedInvestment
         *
         * @description Receive a single FixedInvestment object previously created in the Stark Bank API by its id
         *
         * Parameters (required):
         * @param id [string]: object unique id. ex: '5656565656565656'
         *
         * Parameters (optional):
         * @param user [Organization/Project object, default null]: Organization or Project object. Not necessary if starkbank.user was set before function call
         *
         * Return:
         * @returns FixedInvestment object with updated attributes
         *
         */
        function get(id: string, params?: { user?: Project | Organization | null }): Promise<FixedInvestment>;

        /**
         *
         * Retrieve paged FixedInvestments
         *
         * @description Receive a list of up to 100 FixedInvestment objects previously created in the Stark Bank API and the cursor to the next page.
         * Use this function instead of query if you want to manually page your requests.
         *
         * Parameters (optional):
         * @param cursor [string, default null]: cursor returned on the previous page function call
         * @param limit [integer, default 100]: maximum number of objects to be retrieved. It must be an integer between 1 and 100. ex: 50
         * @param after [Date or string, default null]: date filter for objects created only after specified date. ex: '2020-03-10'
         * @param before [Date or string, default null]: date filter for objects created only before specified date. ex: '2020-03-10'
         * @param status [list of strings, default null]: filter for status of retrieved objects. ex: ['active', 'voided']
         * @param sort [string, default '-created']: sort order considered in response. Valid options are 'created' or '-created'.
         * @param user [Organization/Project object, default null]: Organization or Project object. Not necessary if starkbank.user was set before function call
         *
         * Return:
         * @returns list of FixedInvestment objects with updated attributes and cursor to retrieve the next page of FixedInvestment objects
         *
         */
        function page(params?: {
            cursor?: string | null,
            limit?: number | null,
            after?: Date | string | null,
            before?: Date | string | null,
            status?: string[] | null,
            sort?: string | null,
            user?: Project | Organization | null
        }): Promise<[FixedInvestment[], string | null]>;

        /**
         *
         * Retrieve FixedInvestments
         *
         * @description Receive a generator of FixedInvestment objects previously created in the Stark Bank API
         *
         * Parameters (optional):
         * @param limit [integer, default null]: maximum number of objects to be retrieved. Unlimited if null. ex: 35
         * @param after [Date or string, default null]: date filter for objects created only after specified date. ex: '2020-03-10'
         * @param before [Date or string, default null]: date filter for objects created only before specified date. ex: '2020-03-10'
         * @param status [list of strings, default null]: filter for status of retrieved objects. ex: ['active', 'voided']
         * @param sort [string, default '-created']: sort order considered in response. Valid options are 'created' or '-created'.
         * @param user [Organization/Project object, default null]: Organization or Project object. Not necessary if starkbank.user was set before function call
         *
         * Return:
         * @returns generator of FixedInvestment objects with updated attributes
         *
         */
        function query(params?: {
            limit?: number | null,
            after?: Date | string | null,
            before?: Date | string | null,
            status?: string[] | null,
            sort?: string | null,
            user?: Project | Organization | null
        }): Promise<FixedInvestment[]>;

        /**
         *
         * Retrieve the FixedInvestment position
         *
         * @description Receive the consolidated position of your FixedInvestments between two dates
         *
         * Parameters (required):
         * @param after [Date or string]: start date of the position. ex: '2026-11-26'
         * @param before [Date or string]: end date of the position. ex: '2027-11-26'
         *
         * Parameters (optional):
         * @param user [Organization/Project object, default null]: Organization or Project object. Not necessary if starkbank.user was set before function call
         *
         * Return:
         * @returns FixedInvestment.Position object with the consolidated amounts of the period
         *
         */
        function position(params: {
            after: Date | string,
            before: Date | string,
            user?: Project | Organization | null
        }): Promise<fixedInvestment.Position>;

        export class Position {
            /**
             *
             * FixedInvestment.Position object
             *
             * @description The FixedInvestment.Position object displays the consolidated position of your
             * FixedInvestments between two dates. It is returned by fixedInvestment.position().
             *
             * Attributes (return-only):
             * @param initialNominalAmount [integer]: nominal amount invested at the start date, in cents. ex: 161265163 (= R$ 1,612,651.63)
             * @param depositedAmount [integer]: amount deposited into investments in the period, in cents. ex: 1900000 (= R$ 19,000.00)
             * @param withdrawnAmount [integer]: amount withdrawn from investments in the period, in cents. ex: 417054 (= R$ 4,170.54)
             * @param yieldAmount [integer]: gross yield in the period, in cents. ex: 81894 (= R$ 818.94)
             * @param finalNominalAmount [integer]: nominal amount invested at the end date, in cents. ex: 162829295 (= R$ 1,628,292.95)
             * @param irPreview [integer]: preview of the income tax (IR) due, in cents. ex: 1256365 (= R$ 12,563.65)
             * @param regressiveAndFeePreview [integer]: preview of the regressive tax and fees due, in cents. ex: 3824 (= R$ 38.24)
             *
             */

            readonly initialNominalAmount: number
            readonly depositedAmount: number
            readonly withdrawnAmount: number
            readonly yieldAmount: number
            readonly finalNominalAmount: number
            readonly irPreview: number
            readonly regressiveAndFeePreview: number

            constructor(params: {
                initialNominalAmount: number, depositedAmount: number, withdrawnAmount: number, yieldAmount: number,
                finalNominalAmount: number, irPreview: number, regressiveAndFeePreview: number
            })
        }

        export class Log {
            /**
             *
             * FixedInvestment Log object
             *
             * @description Every time a FixedInvestment entity is modified, a corresponding FixedInvestment Log
             * is generated for the entity. This log is never generated by the
             * user, but it can be retrieved to check additional information
             * on the FixedInvestment.
             * In withdrawal logs: transactionAmount = withdrawnInvestedAmount + yieldAmount - taxes.
             *
             * Attributes:
             * @param id [string]: unique id returned when the log is created. ex: '5656565656565656'
             * @param investment [FixedInvestment]: FixedInvestment entity to which the log refers to, as it was at that point.
             * @param type [string]: type of the FixedInvestment event which triggered the log creation. ex: 'withdrawing' or 'withdrawn'
             * @param description [string]: human readable description of what happened. ex: 'Withdraw confirmed in the amount of R$ 2.095,20.'
             * @param errors [list of strings]: list of errors linked to this FixedInvestment event
             * @param taxes [list of objects]: taxes charged in this step, with type and amount. ex: [{type: 'ir', amount: 810}]
             * @param transactionId [string]: ledger transaction id tied to this step. ex: '4630817543012352'
             * @param transactionAmount [integer]: amount of the ledger transaction tied to this step, in cents. ex: 209520 (= R$ 2,095.20)
             * @param withdrawnInvestedAmount [integer]: invested amount withdrawn in this step, in cents. ex: 206700 (= R$ 2,067.00)
             * @param yieldAmount [integer]: yield withdrawn in this step, in cents. ex: 3630 (= R$ 36.30)
             * @param created [string]: creation datetime for the log. ex: '2020-03-10 10:30:00.000'
             *
             */

            readonly id: string
            readonly investment: FixedInvestment
            readonly type: string
            readonly description: string
            readonly errors: string[]
            readonly taxes: { type: string, amount: number }[]
            readonly transactionId: string
            readonly transactionAmount: number
            readonly withdrawnInvestedAmount: number
            readonly yieldAmount: number
            readonly created: string

            constructor(params: {
                id: string, investment: FixedInvestment, type: string, description: string, errors: string[],
                taxes: { type: string, amount: number }[], transactionId: string, transactionAmount: number,
                withdrawnInvestedAmount: number, yieldAmount: number, created: string
            })
        }

        namespace log {
            /**
             *
             * Retrieve a specific FixedInvestment Log
             *
             * @description Receive a single FixedInvestment Log object previously created by the Stark Bank API by its id
             *
             * Parameters (required):
             * @param id [string]: object unique id. ex: '5656565656565656'
             *
             * Parameters (optional):
             * @param user [Organization/Project object, default null]: Organization or Project object. Not necessary if starkbank.user was set before function call
             *
             * Return:
             * @returns FixedInvestment Log object with updated attributes
             *
             */
            function get(id: string, params?: { user?: Project | Organization | null }): Promise<fixedInvestment.Log>;

            /**
             *
             * Retrieve paged FixedInvestment Logs
             *
             * @description Receive a list of up to 100 FixedInvestment.Log objects previously created in the Stark Bank API and the cursor to the next page.
             * Use this function instead of query if you want to manually page your requests.
             *
             * Parameters (optional):
             * @param cursor [string, default null]: cursor returned on the previous page function call
             * @param limit [integer, default 100]: maximum number of objects to be retrieved. It must be an integer between 1 and 100. ex: 50
             * @param after [Date or string, default null]: date filter for objects created only after specified date. ex: '2020-03-10'
             * @param before [Date or string, default null]: date filter for objects created only before specified date. ex: '2020-03-10'
             * @param investmentIds [list of strings, default null]: list of FixedInvestment ids to filter logs. ex: ['5656565656565656', '4545454545454545']
             * @param user [Organization/Project object, default null]: Organization or Project object. Not necessary if starkbank.user was set before function call
             *
             * Return:
             * @returns list of FixedInvestment Log objects with updated attributes and cursor to retrieve the next page of FixedInvestment.Log objects
             *
             */
            function page(params?: {
                cursor?: string | null,
                limit?: number | null,
                after?: Date | string | null,
                before?: Date | string | null,
                investmentIds?: string[] | null,
                user?: Project | Organization | null
            }): Promise<[fixedInvestment.Log[], string | null]>;

            /**
             *
             * Retrieve FixedInvestment Logs
             *
             * @description Receive a generator of FixedInvestment Log objects previously created in the Stark Bank API
             *
             * Parameters (optional):
             * @param limit [integer, default null]: maximum number of objects to be retrieved. Unlimited if null. ex: 35
             * @param after [Date or string, default null]: date filter for objects created only after specified date. ex: '2020-03-10'
             * @param before [Date or string, default null]: date filter for objects created only before specified date. ex: '2020-03-10'
             * @param investmentIds [list of strings, default null]: list of FixedInvestment ids to filter logs. ex: ['5656565656565656', '4545454545454545']
             * @param user [Organization/Project object, default null]: Organization or Project object. Not necessary if starkbank.user was set before function call
             *
             * Return:
             * @returns generator of FixedInvestment Log objects with updated attributes
             *
             */
            function query(params?: {
                limit?: number | null,
                after?: Date | string | null,
                before?: Date | string | null,
                investmentIds?: string[] | null,
                user?: Project | Organization | null
            }): Promise<fixedInvestment.Log[]>;
        }
    }
}
