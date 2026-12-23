/**
 * Google's cross-platform search link. It opens the Google Maps app when the
 * phone has it and the website when it does not, and no API key is needed.
 * https://developers.google.com/maps/documentation/urls/get-started#search-action
 */
export function mapsSearchUrl(query: string): string {
  return `https://www.google.com/maps/search/?${new URLSearchParams({ api: '1', query })}`;
}
