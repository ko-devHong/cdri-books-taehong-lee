import { describe, expect, it } from 'vitest';
import type { Book, SearchBookResponse } from '#/api/books/models';
import { getNextPageParam, selectBooks } from './useSearchBooks';

const createPage = (isEnd: boolean): SearchBookResponse => ({
  meta: { total_count: 600, pageable_count: 600, is_end: isEnd },
  documents: [],
});

describe('getNextPageParam', () => {
  it('마지막 페이지가 아니면 다음 페이지 번호를 돌려준다', () => {
    expect(getNextPageParam(createPage(false), 1)).toBe(2);
  });

  it('is_end가 true면 더 요청하지 않는다', () => {
    expect(getNextPageParam(createPage(true), 3)).toBeUndefined();
  });

  it('is_end가 false면 50페이지를 넘어도 이어서 요청한다', () => {
    expect(getNextPageParam(createPage(false), 50)).toBe(51);
  });
});

const createBook = (isbn: string, url = `https://book/${isbn}`): Book => ({
  title: isbn,
  contents: '',
  url,
  isbn,
  datetime: '',
  authors: [],
  publisher: '',
  translators: [],
  price: 10000,
  sale_price: -1,
  thumbnail: '',
  status: '',
});

describe('selectBooks', () => {
  it('페이지를 합치고 같은 ISBN의 책은 한 번만 남긴다', () => {
    const page1 = {
      ...createPage(false),
      documents: [createBook('1'), createBook('2')],
    };
    const page2 = {
      ...createPage(true),
      documents: [createBook('2'), createBook('3')],
    };

    const { books, totalCount } = selectBooks({
      pages: [page1, page2],
      pageParams: [1, 2],
    });

    expect(books.map((book) => book.isbn)).toEqual(['1', '2', '3']);
    expect(totalCount).toBe(600);
  });

  it('ISBN이 비어 있는 책끼리는 URL로 구분한다', () => {
    const page = {
      ...createPage(true),
      documents: [
        createBook('', 'https://book/a'),
        createBook('', 'https://book/b'),
      ],
    };

    expect(selectBooks({ pages: [page], pageParams: [1] }).books).toHaveLength(
      2,
    );
  });
});
