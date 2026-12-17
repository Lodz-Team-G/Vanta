export interface ProductMeta {
  discount: number;
  size: string;
  colours: string[];
}

export function getProductMeta(productName?: string): ProductMeta | null {
  const name = (productName || '').toLowerCase();
  if (name.includes('light')) return { discount: 10, size: '15 x 15 x 45 cm', colours: ['White', 'Black'] };
  if (name.includes('desk')) return { discount: 15, size: '140 x 70 x 75 cm', colours: ['Black with Red', 'Black with Blue'] };
  if (name.includes('headphone')) return { discount: 15, size: '18 x 8 x 20 cm, folds flat', colours: ['Black', 'White', 'Midnight Blue'] };
  if (name.includes('mouse')) return { discount: 10, size: '10 x 6 x 4 cm', colours: ['Black', 'White', 'Grey'] };
  if (name.includes('chair')) return { discount: 10, size: 'Open 55 x 55 x 85 cm, folds to 15 x 15 x 85 cm', colours: ['Forest Green', 'Navy Blue', 'Grey'] };
  if (name.includes('stool')) return { discount: 10, size: '42 x 42 x 92 cm, seat height 65 cm', colours: ['Natural Oak', 'Black', 'White'] };
  if (name.includes('hat')) return { discount: 5, size: 'One size, fits head 54 to 60 cm', colours: ['Charcoal Grey', 'Burgundy', 'Navy Blue', 'Cream'] };
  if (name.includes('cap')) return { discount: 5, size: 'One size, adjustable 54 to 60 cm', colours: ['Black', 'Navy Blue', 'Beige', 'Olive Green'] };
  if (name.includes('cup')) return { discount: 5, size: '350 ml, 9 x 9 x 10 cm', colours: ['Cream', 'Terracotta', 'Sage Green', 'Charcoal'] };
  if (name.includes('ball')) return { discount: 10, size: 'Size 5, diameter 22 cm', colours: ['White and Black', 'White and Blue', 'Orange'] };
  return null;
}

export function calcDiscountedPrice(price: number, discount: number): number {
  return Math.round(price * (1 - discount / 100) * 100) / 100;
}