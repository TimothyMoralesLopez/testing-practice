import { capitalize } from './capitalize.js'; 
import { reverseString } from './reverseString.js';
import { calculator } from './calculator.js';

test('capitalizes hello into Hello', () => {
  expect(capitalize('hello')).toBe('Hello');
});

test('capitalizes goodbye into Goodbye', () => {
  expect(capitalize('goodbye')).toBe('Goodbye');
});

test('capitalizes Afternoon into Afternoon', () => {
  expect(capitalize('Afternoon')).toBe('Afternoon');
});

test('reverses Whatever into revetahW', () => {
  expect(reverseString('Whatever')).toBe('revetahW');
});

test('reverses AbRaCaDaBrA into ArBaDaCaRbA', () => {
  expect(reverseString('AbRaCaDaBrA')).toBe('ArBaDaCaRbA');
});

test('reverses 987123 into 321789', () => {
  expect(reverseString('987123')).toBe('321789');
});

test('adds 2 and 0 to get 2', () => {
  expect(calculator.add(2, 0)).toBe(2);
});

test('adds -5 and 3 to get -2', () => {
  expect(calculator.add(-5, 3)).toBe(-2);
});

test('adds -1 and -5 to get -6', () => {
  expect(calculator.add(-1, -5)).toBe(-6);
});

