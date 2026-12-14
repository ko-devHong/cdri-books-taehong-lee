import { describe, expect, it } from 'vitest';
import { toSearchParams } from '#/api/books';

describe('toSearchParams', () => {
  it('값이 있는 파라미터만 쿼리 문자열에 넣는다', () => {
    const searchParams = toSearchParams({
      query: '무라카미 하루키',
      target: undefined,
      page: 1,
      size: 10,
    });

    expect(searchParams.toString()).toBe(
      'query=%EB%AC%B4%EB%9D%BC%EC%B9%B4%EB%AF%B8+%ED%95%98%EB%A3%A8%ED%82%A4&page=1&size=10',
    );
    expect(searchParams.has('target')).toBe(false);
  });

  it('상세 검색 대상을 target으로 넘긴다', () => {
    const searchParams = toSearchParams({
      query: '민음사',
      target: 'publisher',
    });

    expect(searchParams.get('target')).toBe('publisher');
  });
});
