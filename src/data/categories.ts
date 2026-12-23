/** Section order on the page follows the order here. `tab` is the short label in the bottom bar. */
export const categories = [
  { id: 'night-market', zh: '夜市', en: 'Night market', tab: 'Market' },
  { id: 'rice-noodles', zh: '飯麵', en: 'Rice & noodles', tab: 'Noodles' },
  { id: 'soups-sides', zh: '湯小菜', en: 'Soups & sides', tab: 'Soups' },
  { id: 'breakfast', zh: '早餐', en: 'Breakfast', tab: 'Breakfast' },
  { id: 'sweets', zh: '甜點', en: 'Sweets', tab: 'Sweets' },
  { id: 'drinks', zh: '飲料', en: 'Drinks', tab: 'Drinks' },
] as const;

export type Category = (typeof categories)[number];
export type CategoryId = Category['id'];
