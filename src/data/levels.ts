export type Level = 1 | 2 | 3 | 4 | 5;

export const levels: readonly Level[] = [1, 2, 3, 4, 5];

/** How much courage a dish asks of someone who did not grow up with it. */
export const dareNames: Record<Level, string> = {
  1: 'Easy',
  2: 'Curious',
  3: 'Bold',
  4: 'Brave',
  5: 'Fearless',
};
