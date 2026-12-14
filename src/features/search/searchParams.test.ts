import { describe, expect, it } from 'vitest';
import { validateSearchPageSearch } from './searchParams';

describe('validateSearchPageSearch', () => {
  it('문자열 검색어를 그대로 쓴다', () => {
    expect(validateSearchPageSearch({ query: '무라카미 하루키' })).toEqual({
      query: '무라카미 하루키',
      target: undefined,
    });
  });

  it('숫자로 읽힌 검색어는 문자열로 바꾼다', () => {
    expect(validateSearchPageSearch({ query: 1984 })).toEqual({
      query: '1984',
      target: undefined,
    });
  });

  it('검색어가 없거나 비어 있으면 검색하지 않은 상태다', () => {
    expect(validateSearchPageSearch({}).query).toBeUndefined();
    expect(validateSearchPageSearch({ query: '' }).query).toBeUndefined();
  });

  it('상세 검색 조건(제목·저자명·출판사)을 함께 꺼낸다', () => {
    expect(
      validateSearchPageSearch({ query: '민음사', target: 'publisher' }),
    ).toEqual({ query: '민음사', target: 'publisher' });
  });

  it('알 수 없는 조건은 버리고 전체 검색으로 다룬다', () => {
    expect(
      validateSearchPageSearch({ query: '9788937460449', target: 'isbn' })
        .target,
    ).toBeUndefined();
  });
});
