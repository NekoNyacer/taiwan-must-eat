import creditsJson from './photo-credits.json';

export interface PhotoCredit {
  title: string;
  author: string;
  license: string;
  licenseUrl?: string;
  source: string;
}

const files = import.meta.glob<string>('../assets/foods/*.{webp,jpg,jpeg,png}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const urls = new Map(
  Object.entries(files).map(([path, url]) => [path.replace(/^.*\/|\.\w+$/g, ''), url]),
);

/** The photo for a dish, or undefined when there is no file named after its id. */
export const photoUrl = (id: string) => urls.get(id);

export const photoCredits: Record<string, PhotoCredit> = creditsJson;
