///<reference types="../types/" />
import starkbank from "starkbank";
import assert from 'assert';
import { exampleProject } from './utils/user';


starkbank.user = exampleProject;

describe('TestFixedInvestmentLogInfoGet', function(){
    jest.setTimeout(10000);
    it('test_success', async () => {
        let logs = await starkbank.fixedInvestment.log.query({limit: 1});
        let i = 0;
        for await (let log of logs) {
            assert(typeof log.id == 'string');
            log = await starkbank.fixedInvestment.log.get(log.id);
            assert(typeof log.investment.id == 'string');
            i += 1;
        }
        assert(i === 1);
    });
});

describe('TestFixedInvestmentLogGetPage', function () {
    jest.setTimeout(10000);
    it('test_success', async () => {
        let ids: string[] = [];
        let cursor: string | null = null;
        let page: starkbank.fixedInvestment.Log[] | null = null;
        for (let i = 0; i < 2; i++) {
            [page, cursor] = await starkbank.fixedInvestment.log.page({ limit: 2, cursor: cursor });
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
