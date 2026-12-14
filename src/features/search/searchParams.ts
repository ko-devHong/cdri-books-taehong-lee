interface SearchPageSearch {
  query?: string;
}

/**
 * @description URL 검색 파라미터에서 검색어를 꺼낸다.
 * 라우터가 숫자처럼 생긴 값(예: 1984)을 숫자로 읽을 수 있어서 문자열로 바꾸고, 빈 값은 검색하지 않은 상태로 본다
 */
const validateSearchPageSearch = (
  search: Record<string, unknown>,
): SearchPageSearch => {
  const { query } = search;

  if (typeof query === 'number') {
    return { query: String(query) };
  }

  return { query: typeof query === 'string' && query ? query : undefined };
};

export type { SearchPageSearch };
export { validateSearchPageSearch };
