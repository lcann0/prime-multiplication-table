import test from 'node:test';
import assert from 'node:assert/strict';
import { generatePrimes } from '../src/primes.js';

test('returns 2 as the first prime', () => {
  assert.deepEqual(generatePrimes(1), [2]);
});

test('generates the first three primes', () => {
  assert.deepEqual(generatePrimes(3), [2, 3, 5]);
});

test('generates the first ten primes', () => {
  assert.deepEqual(
    generatePrimes(10),
    [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
  );
});