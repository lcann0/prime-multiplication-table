import test from 'node:test';
import assert from 'node:assert/strict';
import { parseInput } from '../src/input.js';

test('accepts a positive whole number', () => {
  assert.equal(parseInput('10'), 10);
});

test('accepts the minimum value of 1', () => {
  assert.equal(parseInput('1'), 1);
});

test('rejects zero', () => {
  assert.equal(parseInput('0'), null);
});

test('rejects negative numbers', () => {
  assert.equal(parseInput('-5'), null);
});

test('rejects decimal numbers', () => {
  assert.equal(parseInput('2.5'), null);
});

test('rejects non-numeric input', () => {
  assert.equal(parseInput('abc'), null);
  assert.equal(parseInput('3abc'), null);
});

test('rejects missing or empty input', () => {
  assert.equal(parseInput(undefined), null);
  assert.equal(parseInput(''), null);
});

test('rejects numbers outside the safe integer range', () => {
  assert.equal(parseInput('9007199254740992'), null);
});