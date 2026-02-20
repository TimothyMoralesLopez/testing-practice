import { capitalize } from './capitalize.js'; 
import { reverseString } from './reverseString.js';
import { calculator } from './calculator.js';
import { caesarCipher } from './caesarCipher.js';
import { analyzeArray } from './analyzeArray.js';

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

test('subtracts 3 from 5 to get 2', () => {
  expect(calculator.subtract(5, 3)).toBe(2);
});

test('subtracts 8 from 5 to get -3', () => {
  expect(calculator.subtract(5, 8)).toBe(-3);
});

test('subtracts -2 from -6 to get -4', () => {
  expect(calculator.subtract(-6, -2)).toBe(-4);
});

test('divides 9 by 3 to get 3', () => {
  expect(calculator.divide(9, 3)).toBe(3);
});

test('divides 7 by 2 to get 3.5', () => {
  expect(calculator.divide(7, 2)).toBe(3.5);
});

test('divides -6 by -3 to get 2', () => {
  expect(calculator.divide(-6, -3)).toBe(2);
});

test('multiplies 3 and 4 to get 12', () => {
  expect(calculator.multiply(3, 4)).toBe(12);
});

test('multiplies 7 and -1 to get -7', () => {
  expect(calculator.multiply(7, -1)).toBe(-7);
});

test('multiplies -4 and 0 to get 0', () => {
  expect(calculator.multiply(-4, 0)).toBe(0);
});

test('encrypts abc into bcd', () => {
  expect(caesarCipher('abc', 27)).toBe('bcd');
});

test('encrypts gRiT into jUlW', () => {
  expect(caesarCipher('gRiT', 3)).toBe('jUlW');
});

test('encrypts xyz into abc', () => {
  expect(caesarCipher('xyz', 29)).toBe('abc');
});

test('encrypts zZz into eEe', () => {
  expect(caesarCipher('zZz', 5)).toBe('eEe');
});

test('encrypts ZaNy? zAnY! into JkXi? jKxI!', () => {
  expect(caesarCipher('ZaNy? zAnY!', 10)).toBe('JkXi? jKxI!');
});

test('encrypts xyz into abc', () => {
  expect(caesarCipher('xyz', 3)).toBe('abc');
});

test('encrypts HeLLo into KhOOr', () => {
  expect(caesarCipher('HeLLo', 3)).toBe('KhOOr');
});

test('encrypts Hello, World! into Khoor, Zruog!', () => {
  expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
});

// tests for sortArray function

/*
test('filters non-numbers from [0, 1, 3, g] to return [0, 1, 3]', () => {
  expect(analyzeArray([0, 1, 3, 'g'])).toEqual([0, 1, 3]);
});

test('filters and sorts [-9, g, 1, -3, 5, 0, yes] to return [-9, -3, 0, 1, 5]', () => {
  expect(analyzeArray([-9, 'g', 1, -3, 5, 0, 'yes'])).toEqual([-9, -3, 0, 1, 5]);
});

test('filters and sorts array of strings [-9, g, 1, -3, 5, 0, yes] to return []', () => {
  expect(analyzeArray(['-9', 'g', '1', '-3', '5', '0', 'yes'])).toEqual([]);
});
*/

// tests for getArrayAverage function

/*
test('analyzes average of [-9, g, 1, -3, 5, 0, yes] to return -1.2', () => {
  expect(analyzeArray([-9, 'g', 1, -3, 5, 0, 'yes'])).toBe(-1.2);
});

test('analyzes average of [-9, g, 1, -3, 5, 0, yes] to return -1.2', () => {
  expect(analyzeArray(['-9', 'g', 1, -3, 5, '0', 'yes'])).toBe(1);
});

test('analyzes average of string array [-9, g, 1, -3, 5, 0, yes] to return undefined', () => {
  expect(analyzeArray(['-9', 'g', '1', '-3', '5', '0', 'yes'])).toBe(undefined);
});
*/

test('analyzes array [1, 8, 3, 4, 2, 6] and returns object {average: 4, min: 1, max: 8, length: 6}', () => {
  expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({average: 4, min: 1, max: 8, length: 6});
});














