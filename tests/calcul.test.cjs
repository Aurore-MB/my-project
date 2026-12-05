const test = require('node:test');
const assert = require('node:assert/strict');
const { addition } = require('../dist/calcul.js');

test('additionne deux nombres positifs', () => {
  assert.equal(addition(3, 5), 8);
});
test('additionne deux nombres négatifs', () => {
  assert.equal(addition(-3, -5), -8);
});
test('additionne un nombre avec zéro', () => {
  assert.equal(addition(7, 0), 7);
});
test('additionne des nombres de signes différents', () => {
  assert.equal(addition(10, -4), 6);
});
