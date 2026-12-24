import { expect, test } from 'vitest';
import { categories } from './categories';
import { foods } from './foods';
import credits from './photo-credits.json';

test('every dish has its own id', () => {
  const ids = foods.map((food) => food.id);
  expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
});

test('every category has at least one dish', () => {
  const used = new Set(foods.map((food) => food.category));
  expect(categories.filter((c) => !used.has(c.id))).toEqual([]);
});

test('pinyin always carries tone marks', () => {
  expect(foods.filter((f) => !/[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/.test(f.pinyin))).toEqual([]);
});

test('a borrowed photo comes from another dish on the page', () => {
  const ids = new Set(foods.map((food) => food.id));
  expect(foods.filter((f) => f.photoOf && (f.photoOf === f.id || !ids.has(f.photoOf)))).toEqual([]);
});

test('every photo credit belongs to a dish', () => {
  const ids = new Set(foods.map((food) => food.id));
  expect(Object.keys(credits).filter((id) => !ids.has(id))).toEqual([]);
});
