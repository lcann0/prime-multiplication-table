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

test('generates 100 primes ending with 541', () => {
  const primes = generatePrimes(100);

  assert.equal(primes.length, 100);
  assert.equal(primes.at(-1), 541);
});

test('generates the first 1000 primes', () => {
  const primes = generatePrimes(1000);

  assert.equal(primes.length, 1000);
  assert.equal(primes.at(-1), 7919);
});

test('does not include perfect squares', () => {
  const primes = generatePrimes(20);

  assert.equal(primes.includes(9), false);
  assert.equal(primes.includes(25), false);
  assert.equal(primes.includes(49), false);
});

test('returns primes in ascending order', () => {
  const primes = generatePrimes(100);

  for (let i = 1; i < primes.length; i++) {
    assert.ok(primes[i] > primes[i - 1]);
  }
});