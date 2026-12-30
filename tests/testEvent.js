const assert = require('assert');
const starkcore = require('starkcore');
const starkbank = require('../index.js');
const Ellipticcurve = require('starkbank-ecdsa');

starkbank.user = require('./utils/user').exampleProject;


describe('TestEventGetAndAttempt', function(){
    this.timeout(10000);
    it('test_success', async () => {
        const events = await starkbank.event.query({ limit: 5, isDelivered: false });
        for await (let event of events) {
            assert(typeof event.id == 'string');
            const attempts = await starkbank.event.attempt.query({ eventIds: [event.id], limit: 1 });
            for await (let attempt of attempts) {
                attempt = await starkbank.event.attempt.get(attempt.id);
                assert(typeof attempt == 'object');
            }
        }
    });
});


describe('TestEventInfoGetAndPatch', function(){
    this.timeout(10000);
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
    this.timeout(10000);
    it('test_success', async () => {
        content = '{"event": {"attempt": 0, "created": "2026-12-18T19:51:53.538191+00:00", "delivered": null, "deliveredTo": [], "dependencyId": null, "id": "4674945324417024", "log": {"authentication": "", "created": "2026-12-18T19:50:20.462731+00:00", "errors": [], "id": "5865910508191744", "invoice": {"amount": 12591, "brcode": "00020101021226890014br.gov.bcb.pix2567brcode-h.sandbox.starkinfra.com/v2/7162a22bb40142a8a2b7f96a889e0b735204000053039865802BR5925Empresa Mock 20018183 Ltd6009Sao Paulo62070503***6304D97C", "created": "2026-12-18T19:50:20.457191+00:00", "descriptions": [], "discountAmount": 0, "discounts": [], "displayDescription": "", "due": "2026-12-20T19:50:20.073155+00:00", "expiration": 1, "fee": 0, "fine": 0.0, "fineAmount": 0, "id": "4740010601349120", "interest": 0.0, "interestAmount": 0, "link": "https://starkv2.sandbox.starkbank.com/invoicelink/7162a22bb40142a8a2b7f96a889e0b73", "metadata": {}, "name": "Sim", "nominalAmount": 12591, "pdf": "https://sandbox.api.starkbank.com/v2/invoice/7162a22bb40142a8a2b7f96a889e0b73.pdf", "reversalDisplayDescription": "", "rules": [], "splits": [], "status": "created", "tags": [], "taxId": "883.444.530-97", "transactionIds": [], "updated": "2026-12-18T19:50:24.635742+00:00"}, "type": "created"}, "nextAttemptTime": "2026-12-18T19:51:53.538191+00:00", "subscription": "invoice", "workspaceId": "6341320293482496"}}';
        valid_signature = 'MEUCIEswQEcczGFzK6GUYodbxPnI9/7NhTWNImlCzxw40b5TAiEA+6Qhkcd1JhSHMAaCSIdPRL6sUb7V1gu/Y1pwKzMus5A=';

        let event = await starkbank.event.parse({
            content: content,
            signature: valid_signature
        });
    });

    it('test_success_with_rotated_cached_key', async () => {
        let content = '{"event": {"attempt": 0, "created": "2026-12-18T19:51:53.538191+00:00", "delivered": null, "deliveredTo": [], "dependencyId": null, "id": "4674945324417024", "log": {"authentication": "", "created": "2026-12-18T19:50:20.462731+00:00", "errors": [], "id": "5865910508191744", "invoice": {"amount": 12591, "brcode": "00020101021226890014br.gov.bcb.pix2567brcode-h.sandbox.starkinfra.com/v2/7162a22bb40142a8a2b7f96a889e0b735204000053039865802BR5925Empresa Mock 20018183 Ltd6009Sao Paulo62070503***6304D97C", "created": "2026-12-18T19:50:20.457191+00:00", "descriptions": [], "discountAmount": 0, "discounts": [], "displayDescription": "", "due": "2026-12-20T19:50:20.073155+00:00", "expiration": 1, "fee": 0, "fine": 0.0, "fineAmount": 0, "id": "4740010601349120", "interest": 0.0, "interestAmount": 0, "link": "https://starkv2.sandbox.starkbank.com/invoicelink/7162a22bb40142a8a2b7f96a889e0b73", "metadata": {}, "name": "Sim", "nominalAmount": 12591, "pdf": "https://sandbox.api.starkbank.com/v2/invoice/7162a22bb40142a8a2b7f96a889e0b73.pdf", "reversalDisplayDescription": "", "rules": [], "splits": [], "status": "created", "tags": [], "taxId": "883.444.530-97", "transactionIds": [], "updated": "2026-12-18T19:50:24.635742+00:00"}, "type": "created"}, "nextAttemptTime": "2026-12-18T19:51:53.538191+00:00", "subscription": "invoice", "workspaceId": "6341320293482496"}}';
        let validSignature = 'MEUCIEswQEcczGFzK6GUYodbxPnI9/7NhTWNImlCzxw40b5TAiEA+6Qhkcd1JhSHMAaCSIdPRL6sUb7V1gu/Y1pwKzMus5A=';
        let rotatedKey = new Ellipticcurve.PrivateKey().publicKey();
        starkcore.cache['stark-public-key'] = rotatedKey;

        let event = await starkbank.event.parse({
            content: content,
            signature: validSignature
        });

        assert(event.id === '4674945324417024');
        assert(starkcore.cache['stark-public-key'] !== rotatedKey);
    });

    it('test_key_fetch_error_is_not_an_invalid_signature', async () => {
        let content = '{"event": {"subscription": "transfer", "id": "6234355449987072", "created": "2020-04-03T13:20:40.784479+00:00"}}';
        let fetchError = new Error('public key request failed');
        let verify = starkcore.parse.verify;
        starkcore.parse.verify = async () => { throw fetchError; };
        try {
            await assert.rejects(
                starkbank.event.parse({content: content, signature: 'MEYCIQCmFCAn2Z+6qEHmf8paI08Ee5ZJ9+KvLWSS3ddp8+RF3AIhALlK7ltfRvMCXhjS7cy8SPlcSlpQtjBxmhN6ClFC0Tv6'}),
                (e) => e === fetchError
            );
        } finally {
            starkcore.parse.verify = verify;
        }
    });

    it('test_invalid_signature', async () => {
        content = '{"event": {"attempt": 0, "created": "2026-12-18T19:51:53.538191+00:00", "delivered": null, "deliveredTo": [], "dependencyId": null, "id": "4674945324417024", "log": {"authentication": "", "created": "2026-12-18T19:50:20.462731+00:00", "errors": [], "id": "5865910508191744", "invoice": {"amount": 12591, "brcode": "00020101021226890014br.gov.bcb.pix2567brcode-h.sandbox.starkinfra.com/v2/7162a22bb40142a8a2b7f96a889e0b735204000053039865802BR5925Empresa Mock 20018183 Ltd6009Sao Paulo62070503***6304D97C", "created": "2026-12-18T19:50:20.457191+00:00", "descriptions": [], "discountAmount": 0, "discounts": [], "displayDescription": "", "due": "2026-12-20T19:50:20.073155+00:00", "expiration": 1, "fee": 0, "fine": 0.0, "fineAmount": 0, "id": "4740010601349120", "interest": 0.0, "interestAmount": 0, "link": "https://starkv2.sandbox.starkbank.com/invoicelink/7162a22bb40142a8a2b7f96a889e0b73", "metadata": {}, "name": "Sim", "nominalAmount": 12591, "pdf": "https://sandbox.api.starkbank.com/v2/invoice/7162a22bb40142a8a2b7f96a889e0b73.pdf", "reversalDisplayDescription": "", "rules": [], "splits": [], "status": "created", "tags": [], "taxId": "883.444.530-97", "transactionIds": [], "updated": "2026-12-18T19:50:24.635742+00:00"}, "type": "created"}, "nextAttemptTime": "2026-12-18T19:51:53.538191+00:00", "subscription": "invoice", "workspaceId": "6341320293482496"}}';
        invalid_signature = 'MEUCIEswQEcczGFzK6GUYodbxPnI9/7NhTWNImlCzxw40b5TAiEA+6Qhkcd1JhSHMAaCSIdPRL6sUb7V1gu/Y1pwKzMus6A=';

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
        content = '{"event": {"attempt": 0, "created": "2026-12-18T19:51:53.538191+00:00", "delivered": null, "deliveredTo": [], "dependencyId": null, "id": "4674945324417024", "log": {"authentication": "", "created": "2026-12-18T19:50:20.462731+00:00", "errors": [], "id": "5865910508191744", "invoice": {"amount": 12591, "brcode": "00020101021226890014br.gov.bcb.pix2567brcode-h.sandbox.starkinfra.com/v2/7162a22bb40142a8a2b7f96a889e0b735204000053039865802BR5925Empresa Mock 20018183 Ltd6009Sao Paulo62070503***6304D97C", "created": "2026-12-18T19:50:20.457191+00:00", "descriptions": [], "discountAmount": 0, "discounts": [], "displayDescription": "", "due": "2026-12-20T19:50:20.073155+00:00", "expiration": 1, "fee": 0, "fine": 0.0, "fineAmount": 0, "id": "4740010601349120", "interest": 0.0, "interestAmount": 0, "link": "https://starkv2.sandbox.starkbank.com/invoicelink/7162a22bb40142a8a2b7f96a889e0b73", "metadata": {}, "name": "Sim", "nominalAmount": 12591, "pdf": "https://sandbox.api.starkbank.com/v2/invoice/7162a22bb40142a8a2b7f96a889e0b73.pdf", "reversalDisplayDescription": "", "rules": [], "splits": [], "status": "created", "tags": [], "taxId": "883.444.530-97", "transactionIds": [], "updated": "2026-12-18T19:50:24.635742+00:00"}, "type": "created"}, "nextAttemptTime": "2026-12-18T19:51:53.538191+00:00", "subscription": "invoice", "workspaceId": "6341320293482496"}}';
        malformed_signature = 'something is definitely wrong';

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

    it('test_parse_positional_and_buffer_content', async () => {
        let content = '{"event": {"subscription": "transfer", "id": "6234355449987072", "created": "2020-04-03T13:20:40.784479+00:00"}}';
        let signature = 'valid-signature';
        let verify = starkcore.parse.verify;
        let verified = [];
        starkcore.parse.verify = async (verifiedContent, verifiedSignature) => {
            verified.push([verifiedContent, verifiedSignature]);
        };
        try {
            let positional = await starkbank.event.parse(content, signature);
            assert(positional.id === '6234355449987072');

            let positionalBuffer = await starkbank.event.parse(Buffer.from(content), signature);
            assert(positionalBuffer.id === '6234355449987072');

            let objectBuffer = await starkbank.event.parse({
                content: Buffer.from(content),
                signature: signature
            });
            assert(objectBuffer.id === '6234355449987072');
        } finally {
            starkcore.parse.verify = verify;
        }
        assert.deepStrictEqual(verified, [
            [content, signature],
            [content, signature],
            [content, signature]
        ]);
    });

    it('test_parse_missing_or_invalid_input_raises_input_error', async () => {
        await assert.rejects(
            starkbank.event.parse('{"event": {"id": "1"}}'),
            (e) => e instanceof starkbank.error.InputError
        );
        await assert.rejects(
            starkbank.event.parse({content: '{"event": {"id": "1"}}'}),
            (e) => e instanceof starkbank.error.InputError
        );
        let verify = starkcore.parse.verify;
        starkcore.parse.verify = async () => {};
        try {
            await assert.rejects(
                starkbank.event.parse('not json', 'signature'),
                (e) => e instanceof starkbank.error.InputError
            );
            await assert.rejects(
                starkbank.event.parse(Buffer.from('{"noEvent": {}}'), 'signature'),
                (e) => e instanceof starkbank.error.InputError
            );
        } finally {
            starkcore.parse.verify = verify;
        }
    });
});

describe('TestEventGetPage', function () {
    this.timeout(10000);
    it('test_success', async () => {
        let ids = [];
        let cursor = null;
        let page = null;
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
