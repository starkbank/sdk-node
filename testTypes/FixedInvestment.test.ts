///<reference types="../types/" />
import starkbank from "starkbank";
import assert from 'assert';
import { exampleProject } from './utils/user';


starkbank.user = exampleProject;

describe('TestFixedInvestmentInfoGet', function() {
    jest.setTimeout(10000);
    it('test_success', async () => {
        let investments = await starkbank.fixedInvestment.query({limit: 3, status: ['active', 'voided']});
        let i = 0;
        for await (let investment of investments) {
            let investmentId = investment.id;
            assert(typeof investmentId === 'string');
            investment = await starkbank.fixedInvestment.get(investmentId);
            assert(investmentId === investment.id);
            assert(typeof investment.nominalAmount === 'number');
            i += 1;
        }
        assert(i > 0);
    });
});

describe('TestFixedInvestmentGetPage', function () {
    jest.setTimeout(10000);
    it('test_success', async () => {
        let ids: string[] = [];
        let cursor: string | null = null;
        let page: starkbank.FixedInvestment[] | null = null;
        for (let i = 0; i < 2; i++) {
            [page, cursor] = await starkbank.fixedInvestment.page({ limit: 2, cursor: cursor });
            for (let entity of page) {
                assert(!ids.includes(entity.id));
                ids.push(entity.id);
            }
            if (cursor == null) {
                break;
            }
        }
        assert(ids.length > 0);
    });
});

describe('TestFixedInvestmentPosition', function () {
    jest.setTimeout(10000);
    it('test_success', async () => {
        let position: starkbank.fixedInvestment.Position = await starkbank.fixedInvestment.position({
            after: '2026-11-01',
            before: '2026-11-30',
        });
        assert(typeof position.depositedAmount === 'number');
        assert(typeof position.finalNominalAmount === 'number');
    });
});
