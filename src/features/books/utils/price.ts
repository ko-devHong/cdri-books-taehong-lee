import type { Book } from '#/api/books/models';

/**
 * @description 숫자를 '13,300원' 형식으로 바꾼다
 */
const formatPrice = (price: number) => `${price.toLocaleString()}원`;

/**
 * @description 할인가가 있는지 확인한다. 카카오 API는 할인가가 없으면 sale_price를 -1로 준다
 */
const hasSalePrice = ({ sale_price }: Pick<Book, 'sale_price'>) =>
  sale_price > 0;

/**
 * @description 목록(접힌 상태)에 보여 줄 가격. 할인가가 있으면 할인가, 없으면 정가.
 * 정가도 0 이하로 오면 보여 줄 가격이 없으므로 undefined
 */
const getDisplayPrice = (book: Pick<Book, 'price' | 'sale_price'>) => {
  if (hasSalePrice(book)) {
    return book.sale_price;
  }

  return book.price > 0 ? book.price : undefined;
};

export { formatPrice, getDisplayPrice, hasSalePrice };
