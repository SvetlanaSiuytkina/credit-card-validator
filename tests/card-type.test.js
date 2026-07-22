import { getCartType } from '../src/card-type.js';
import { expect, test } from 'vitest';

test('identifies Visa by the 4 prefix', () => {
  expect(getCartType('4111111111111111')).toBe('Visa');
});

test('defines the "МИР" by the prefix 220', () => {
  expect(getCartType('2200000000000001')).toBe('МИР');
});

test('returns null if the type is not defined', () => {
  expect(getCartType('9999000099990000')).toBe(null);
});