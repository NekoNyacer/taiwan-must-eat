/** Section order on the page follows the order here. `tab` and `tabZh` are the short labels in the bottom bar. */
export const categories = [
  { id: 'night-market', zh: '夜市', en: 'Night market', tab: 'Market' },
  { id: 'rice-noodles', zh: '飯麵', en: 'Rice & noodles', tab: 'Noodles' },
  { id: 'soups-sides', zh: '湯小菜', en: 'Soups & sides', tab: 'Soups', tabZh: '湯' },
  { id: 'breakfast', zh: '早餐', en: 'Breakfast', tab: 'Breakfast' },
  { id: 'sweets', zh: '甜點', en: 'Sweets', tab: 'Sweets' },
  { id: 'drinks', zh: '飲料', en: 'Drinks', tab: 'Drinks' },
  { id: 'restaurants', zh: '餐廳', en: 'Dining out', tab: 'Dining' },
] as const;

export type Category = (typeof categories)[number];
export type CategoryId = Category['id'];
