import { validateCardNumber } from '../src/validator.js';
import { expect, test } from 'vitest';

test('validates the Visa number', () => {
  expect(validateCardNumber('4111111111111111')).toBe(true);
});

test('does not validate a random set of numbers', () => {
  expect(validateCardNumber('1234567812345678')).toBe(false);
});

test('ignores spaces and hyphens', () => {
  expect(validateCardNumber('4111-1111-1111-1111')).toBe(true);
  expect(validateCardNumber('4111 1111 1111 1111')).toBe(true);
});

test('rejects a short number', () => {
  expect(validateCardNumber('123')).toBe(false);
});