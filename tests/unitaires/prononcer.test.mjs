// Texte lu par la voix des animations : noms de points et variables écrits comme ils se disent.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { prononcer } from '../../scripts/voix/prononcer.mjs';

test('points et variables deviennent des mots', () => {
  assert.equal(prononcer('La droite OM coupe le cercle en T.'), 'La droite o ème coupe le cercle en té.');
  assert.equal(prononcer('Le cosinus de x égale 1 sur OT.'), 'Le cosinus de ixe égale un sur o té.');
  assert.equal(prononcer('la droite y égale x'), 'la droite i grec égale ixe');
});

test('nombres en lettres', () => {
  assert.equal(prononcer('4 fois 1,5, égale 6'), 'quatre fois un virgule cinq, égale six');
  assert.equal(prononcer('90, 71, 80, 81 et 120 degrés'), 'quatre-vingt-dix, soixante et onze, quatre-vingts, quatre-vingt-un et cent vingt degrés');
});

test('les mots ordinaires ne changent pas', () => {
  const phrase = 'À droite, on y trace l’arc, et il a un nom : Pythagore.';
  assert.equal(prononcer(phrase), phrase);
});
