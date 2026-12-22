import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CATEGORIES, categoryOf } from '../src/assets/categories.ts';
import statusCodes from '../src/assets/codes-list.ts';
import { matchesQuery } from '../src/utils/matchesQuery.ts';

const search = (query: string) => statusCodes.filter((item) => matchesQuery(item, query)).map(({ code }) => code);

test('codes are unique, sorted and in a known category', () => {
    const codes = statusCodes.map(({ code }) => code);
    assert.deepEqual(codes, [...new Set(codes)].sort((a, b) => a - b));
    for (const code of codes) assert.ok(CATEGORIES.some(({ id }) => id === categoryOf(code)), String(code));
});

test('every code has its text filled in', () => {
    for (const { code, title, description, example, whatToDo } of statusCodes) {
        for (const text of [title, description, example, whatToDo]) assert.ok(text.trim(), String(code));
    }
});

test('search matches numbers, classes and words', () => {
    assert.ok(search('404').includes(404));
    assert.ok(search('4xx').length > 0 && search('4xx').every((code) => categoryOf(code) === 4));
    assert.ok(search('  NOT found ').includes(404));
    assert.ok(!search('5xx not found').includes(404));
    assert.equal(search('').length, statusCodes.length);
    assert.deepEqual(search('zzzz'), []);
});
