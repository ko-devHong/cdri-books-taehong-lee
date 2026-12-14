import { describe, expect, it } from 'vitest';
import { validateSearchPageSearch } from './searchParams';

describe('validateSearchPageSearch', () => {
  it('문자열 검색어를 그대로 쓴다', () => {
    expect(validateSearchPageSearch({ query: '무라카미 하루키' })).toEqual({
      query: '무라카미 하루키',
    });
  });

  it('숫자로 읽힌 검색어는 문자열로 바꾼다', () => {
    expect(validateSearchPageSearch({ query: 1984 })).toEqual({
      query: '1984',
    });
  });

  it('검색어가 없거나 비어 있으면 검색하지 않은 상태다', () => {
    expect(validateSearchPageSearch({})).toEqual({ query: undefined });
    expect(validateSearchPageSearch({ query: '' })).toEqual({
      query: undefined,
    });
  });
});
