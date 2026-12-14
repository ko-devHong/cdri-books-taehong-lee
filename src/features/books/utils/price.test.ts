import { describe, expect, it } from 'vitest';
import { formatPrice, getDisplayPrice, hasSalePrice } from './price';

describe('formatPrice', () => {
  it('천 단위 쉼표와 원을 붙인다', () => {
    expect(formatPrice(13300)).toBe('13,300원');
    expect(formatPrice(1250000)).toBe('1,250,000원');
  });
});

describe('hasSalePrice', () => {
  it('sale_price가 -1이면 할인가가 없다', () => {
    expect(hasSalePrice({ sale_price: -1 })).toBe(false);
  });

  it('sale_price가 0보다 크면 할인가가 있다', () => {
    expect(hasSalePrice({ sale_price: 13500 })).toBe(true);
  });
});

describe('getDisplayPrice', () => {
  it('할인가가 있으면 할인가를 보여 준다', () => {
    expect(getDisplayPrice({ price: 16000, sale_price: 13500 })).toBe(13500);
  });

  it('할인가가 없으면 정가를 보여 준다', () => {
    expect(getDisplayPrice({ price: 16000, sale_price: -1 })).toBe(16000);
  });

  it('정가도 0 이하면 보여 줄 가격이 없다', () => {
    expect(getDisplayPrice({ price: 0, sale_price: -1 })).toBeUndefined();
  });
});
