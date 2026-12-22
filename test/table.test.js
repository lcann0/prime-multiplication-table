import test from 'node:test';
import assert from 'node:assert/strict';
import { buildTable } from '../src/table.js';

test('builds a table for a single number', () => {
  assert.deepEqual(buildTable([2]), [
    ['', 2],
    [2, 4]
  ]);
});

test('builds a multiplication table for the first three primes', () => {
  assert.deepEqual(buildTable([2, 3, 5]), [
    ['', 2, 3, 5],
    [2, 4, 6, 10],
    [3, 6, 9, 15],
    [5, 10, 15, 25]
  ]);
});

test('builds a multiplication table for non-prime numbers', () => {
  assert.deepEqual(buildTable([4, 6]), [
    ['', 4, 6],
    [4, 16, 24],
    [6, 24, 36]
  ]);
});