import { describe, expect, it } from 'vitest';
import type { Book } from '#/api/books/models';
import { isLikedBook, toggleLikedBook } from './likedBooks';

const createBook = (isbn: string, price = 10000): Book => ({
  title: isbn,
  contents: '',
  url: `https://book/${isbn}`,
  isbn,
  datetime: '',
  authors: [],
  publisher: '',
  translators: [],
  price,
  sale_price: -1,
  thumbnail: '',
  status: '',
});

describe('toggleLikedBook', () => {
  it('찜하지 않은 책은 맨 앞에 추가한다', () => {
    const result = toggleLikedBook([createBook('1')], createBook('2'));

    expect(result.map((book) => book.isbn)).toEqual(['2', '1']);
  });

  it('이미 찜한 책은 뺀다', () => {
    const result = toggleLikedBook(
      [createBook('1'), createBook('2')],
      createBook('1'),
    );

    expect(result.map((book) => book.isbn)).toEqual(['2']);
  });

  it('찜한 시점의 책 정보를 그대로 저장한다', () => {
    const [saved] = toggleLikedBook([], createBook('1', 15000));

    expect(saved?.price).toBe(15000);
  });
});

describe('isLikedBook', () => {
  it('가격 등 정보가 바뀌어도 같은 책이면 찜한 책으로 본다', () => {
    expect(isLikedBook([createBook('1', 15000)], createBook('1', 9000))).toBe(
      true,
    );
  });
});
