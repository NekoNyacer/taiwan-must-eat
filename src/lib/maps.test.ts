import { expect, test } from 'vitest';
import { mapsSearchUrl } from './maps';

test('puts the Chinese name in a Google Maps search link', () => {
  const url = new URL(mapsSearchUrl('臭豆腐'));
  expect(url.origin + url.pathname).toBe('https://www.google.com/maps/search/');
  expect(url.searchParams.get('api')).toBe('1');
  expect(url.searchParams.get('query')).toBe('臭豆腐');
});

test('escapes characters that would break the link', () => {
  expect(new URL(mapsSearchUrl('A&B #1')).searchParams.get('query')).toBe('A&B #1');
});
