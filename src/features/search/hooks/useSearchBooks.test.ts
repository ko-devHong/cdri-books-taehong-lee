import { describe, expect, it } from 'vitest';
import type { SearchBookResponse } from '#/api/books/models';
import { getNextPageParam } from './useSearchBooks';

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
