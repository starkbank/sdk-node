const SubResource = require('starkcore').SubResource;


class Position extends SubResource {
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
    constructor({
                    initialNominalAmount, depositedAmount, withdrawnAmount, yieldAmount, finalNominalAmount,
                    irPreview, regressiveAndFeePreview
                }) {
        super();
        this.initialNominalAmount = initialNominalAmount;
        this.depositedAmount = depositedAmount;
        this.withdrawnAmount = withdrawnAmount;
        this.yieldAmount = yieldAmount;
        this.finalNominalAmount = finalNominalAmount;
        this.irPreview = irPreview;
        this.regressiveAndFeePreview = regressiveAndFeePreview;
    }
}

exports.Position = Position;
