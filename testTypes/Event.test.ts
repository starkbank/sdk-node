///<reference types="../types/" />
import starkbank from "starkbank";
import assert from 'assert';
import { exampleProject } from './utils/user';


starkbank.user = exampleProject;


describe('TestEventGetAndAttempt', function(){
    jest.setTimeout(10000);
    it('test_success', async () => {
        const events = await starkbank.event.query({ limit: 5, isDelivered: false });
        for await (let event of events) {
            assert(typeof event.id == 'string');
            const attempts = await starkbank.event.attempt.query({ eventIds: [event.id], limit: 1 });
            for await (let attempt of attempts) {
                attempt = await starkbank.event.attempt.get(attempt.id as string);
                assert(typeof attempt == 'object');
            }
        }
    });
});


describe('TestEventInfoGetAndPatch', function(){
    jest.setTimeout(10000);
    it('test_success', async () => {
        let events = await starkbank.event.query({limit: 1, isDelivered: false});
        for await (let event of events) {
            assert(typeof event.id == 'string');
            event = await starkbank.event.get(event.id);
            assert(typeof event.id == 'string');
            assert(!event.isDelivered);
            event = await starkbank.event.update(event.id, { isDelivered: true });
            assert(event.isDelivered);
        }
    });
});

describe('TestEventParse', function(){
    jest.setTimeout(10000);
    it('test_success', async () => {
        let content = '{"event": {"attempt": 0, "created": "2026-12-18T19:51:53.538191+00:00", "delivered": null, "deliveredTo": [], "dependencyId": null, "id": "4674945324417024", "log": {"authentication": "", "created": "2026-12-18T19:50:20.462731+00:00", "errors": [], "id": "5865910508191744", "invoice": {"amount": 12591, "brcode": "00020101021226890014br.gov.bcb.pix2567brcode-h.sandbox.starkinfra.com/v2/7162a22bb40142a8a2b7f96a889e0b735204000053039865802BR5925Empresa Mock 20018183 Ltd6009Sao Paulo62070503***6304D97C", "created": "2026-12-18T19:50:20.457191+00:00", "descriptions": [], "discountAmount": 0, "discounts": [], "displayDescription": "", "due": "2026-12-20T19:50:20.073155+00:00", "expiration": 1, "fee": 0, "fine": 0.0, "fineAmount": 0, "id": "4740010601349120", "interest": 0.0, "interestAmount": 0, "link": "https://starkv2.sandbox.starkbank.com/invoicelink/7162a22bb40142a8a2b7f96a889e0b73", "metadata": {}, "name": "Sim", "nominalAmount": 12591, "pdf": "https://sandbox.api.starkbank.com/v2/invoice/7162a22bb40142a8a2b7f96a889e0b73.pdf", "reversalDisplayDescription": "", "rules": [], "splits": [], "status": "created", "tags": [], "taxId": "883.444.530-97", "transactionIds": [], "updated": "2026-12-18T19:50:24.635742+00:00"}, "type": "created"}, "nextAttemptTime": "2026-12-18T19:51:53.538191+00:00", "subscription": "invoice", "workspaceId": "6341320293482496"}}';
        let valid_signature = 'MEUCIEswQEcczGFzK6GUYodbxPnI9/7NhTWNImlCzxw40b5TAiEA+6Qhkcd1JhSHMAaCSIdPRL6sUb7V1gu/Y1pwKzMus5A=';

        let event = await starkbank.event.parse({
            content: content,
            signature: valid_signature
        });
    });

    it('test_success_positional_and_buffer', async () => {
        let content = '{"event": {"attempt": 0, "created": "2026-12-18T19:51:53.538191+00:00", "delivered": null, "deliveredTo": [], "dependencyId": null, "id": "4674945324417024", "log": {"authentication": "", "created": "2026-12-18T19:50:20.462731+00:00", "errors": [], "id": "5865910508191744", "invoice": {"amount": 12591, "brcode": "00020101021226890014br.gov.bcb.pix2567brcode-h.sandbox.starkinfra.com/v2/7162a22bb40142a8a2b7f96a889e0b735204000053039865802BR5925Empresa Mock 20018183 Ltd6009Sao Paulo62070503***6304D97C", "created": "2026-12-18T19:50:20.457191+00:00", "descriptions": [], "discountAmount": 0, "discounts": [], "displayDescription": "", "due": "2026-12-20T19:50:20.073155+00:00", "expiration": 1, "fee": 0, "fine": 0.0, "fineAmount": 0, "id": "4740010601349120", "interest": 0.0, "interestAmount": 0, "link": "https://starkv2.sandbox.starkbank.com/invoicelink/7162a22bb40142a8a2b7f96a889e0b73", "metadata": {}, "name": "Sim", "nominalAmount": 12591, "pdf": "https://sandbox.api.starkbank.com/v2/invoice/7162a22bb40142a8a2b7f96a889e0b73.pdf", "reversalDisplayDescription": "", "rules": [], "splits": [], "status": "created", "tags": [], "taxId": "883.444.530-97", "transactionIds": [], "updated": "2026-12-18T19:50:24.635742+00:00"}, "type": "created"}, "nextAttemptTime": "2026-12-18T19:51:53.538191+00:00", "subscription": "invoice", "workspaceId": "6341320293482496"}}';
        let valid_signature = 'MEUCIEswQEcczGFzK6GUYodbxPnI9/7NhTWNImlCzxw40b5TAiEA+6Qhkcd1JhSHMAaCSIdPRL6sUb7V1gu/Y1pwKzMus5A=';

        let positional = await starkbank.event.parse(content, valid_signature);
        assert(positional.id === '4674945324417024');

        let buffered = await starkbank.event.parse({
            content: Buffer.from(content),
            signature: valid_signature
        });
        assert(buffered.id === '4674945324417024');
    });

    it('test_invalid_signature', async () => {
        let content = '{"event": {"attempt": 0, "created": "2026-12-18T19:51:53.538191+00:00", "delivered": null, "deliveredTo": [], "dependencyId": null, "id": "4674945324417024", "log": {"authentication": "", "created": "2026-12-18T19:50:20.462731+00:00", "errors": [], "id": "5865910508191744", "invoice": {"amount": 12591, "brcode": "00020101021226890014br.gov.bcb.pix2567brcode-h.sandbox.starkinfra.com/v2/7162a22bb40142a8a2b7f96a889e0b735204000053039865802BR5925Empresa Mock 20018183 Ltd6009Sao Paulo62070503***6304D97C", "created": "2026-12-18T19:50:20.457191+00:00", "descriptions": [], "discountAmount": 0, "discounts": [], "displayDescription": "", "due": "2026-12-20T19:50:20.073155+00:00", "expiration": 1, "fee": 0, "fine": 0.0, "fineAmount": 0, "id": "4740010601349120", "interest": 0.0, "interestAmount": 0, "link": "https://starkv2.sandbox.starkbank.com/invoicelink/7162a22bb40142a8a2b7f96a889e0b73", "metadata": {}, "name": "Sim", "nominalAmount": 12591, "pdf": "https://sandbox.api.starkbank.com/v2/invoice/7162a22bb40142a8a2b7f96a889e0b73.pdf", "reversalDisplayDescription": "", "rules": [], "splits": [], "status": "created", "tags": [], "taxId": "883.444.530-97", "transactionIds": [], "updated": "2026-12-18T19:50:24.635742+00:00"}, "type": "created"}, "nextAttemptTime": "2026-12-18T19:51:53.538191+00:00", "subscription": "invoice", "workspaceId": "6341320293482496"}}';
        let invalid_signature = 'MEUCIEswQEcczGFzK6GUYodbxPnI9/7NhTWNImlCzxw40b5TAiEA+6Qhkcd1JhSHMAaCSIdPRL6sUb7V1gu/Y1pwKzMus6A=';

        try {
            await starkbank.event.parse({
                content: content,
                signature: invalid_signature
            });
            throw new Error('Oops, signature was accepted!');
        } catch (e) {
            if (!(e instanceof starkbank.error.InvalidSignatureError))
                throw e;
        }
    });

    it('test_malformed_signature', async () => {
        let content = '{"event": {"attempt": 0, "created": "2026-12-18T19:51:53.538191+00:00", "delivered": null, "deliveredTo": [], "dependencyId": null, "id": "4674945324417024", "log": {"authentication": "", "created": "2026-12-18T19:50:20.462731+00:00", "errors": [], "id": "5865910508191744", "invoice": {"amount": 12591, "brcode": "00020101021226890014br.gov.bcb.pix2567brcode-h.sandbox.starkinfra.com/v2/7162a22bb40142a8a2b7f96a889e0b735204000053039865802BR5925Empresa Mock 20018183 Ltd6009Sao Paulo62070503***6304D97C", "created": "2026-12-18T19:50:20.457191+00:00", "descriptions": [], "discountAmount": 0, "discounts": [], "displayDescription": "", "due": "2026-12-20T19:50:20.073155+00:00", "expiration": 1, "fee": 0, "fine": 0.0, "fineAmount": 0, "id": "4740010601349120", "interest": 0.0, "interestAmount": 0, "link": "https://starkv2.sandbox.starkbank.com/invoicelink/7162a22bb40142a8a2b7f96a889e0b73", "metadata": {}, "name": "Sim", "nominalAmount": 12591, "pdf": "https://sandbox.api.starkbank.com/v2/invoice/7162a22bb40142a8a2b7f96a889e0b73.pdf", "reversalDisplayDescription": "", "rules": [], "splits": [], "status": "created", "tags": [], "taxId": "883.444.530-97", "transactionIds": [], "updated": "2026-12-18T19:50:24.635742+00:00"}, "type": "created"}, "nextAttemptTime": "2026-12-18T19:51:53.538191+00:00", "subscription": "invoice", "workspaceId": "6341320293482496"}}';
        let malformed_signature = 'something is definitely wrong';

        try {
            await starkbank.event.parse({
                content: content,
                signature: malformed_signature
            });
            throw new Error('Oops, signature was accepted!');
        } catch (e) {
            if (!(e instanceof starkbank.error.InvalidSignatureError))
                throw e;
        }
    });
});

describe('TestEventGetPage', function () {
    jest.setTimeout(10000);
    it('test_success', async () => {
        let ids: string[] = [];
        let cursor: string | null = null;
        let page: starkbank.Event[] | null = null;    
        for (let i = 0; i < 2; i++) {
            [page, cursor] = await starkbank.event.page({ limit: 5, cursor: cursor });
            for (let entity of page) {
                assert(!ids.includes(entity.id));
                ids.push(entity.id);
            }
            if (cursor == null) {
                break;
            }
        }
        assert(ids.length == 10);
    });
});
