import assert from 'node:assert/strict';
import { test } from 'node:test';
import statusCodes from '../src/assets/codes-list.ts';
import { findCodes } from '../src/utils/findCodes.ts';

const find = (text: string) => findCodes(text, statusCodes).map(({ code }) => code);

test('finds codes in pasted responses and errors', () => {
    assert.deepEqual(find('HTTP/1.1 429 Too Many Requests\nContent-Length: 200'), [429]);
    assert.deepEqual(find('{"statusCode": 404}'), [404]);
    assert.deepEqual(find('{"type":"error","error":{"type":"overloaded_error"}}'), [529]);
    assert.deepEqual(find('upstream said Bad Gateway'), [502]);
    assert.deepEqual(find('GET /users 503 12ms'), [503]);
    assert.deepEqual(find('took 200ms at 10.0.0.201:443'), []);
});
