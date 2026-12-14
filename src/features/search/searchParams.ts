import type { SearchBookTarget } from '#/api/books/models';

/** 상세 검색에서 고를 수 있는 조건 (피그마: 제목, 저자명, 출판사) */
type DetailSearchTarget = Extract<
  SearchBookTarget,
  'title' | 'person' | 'publisher'
>;

interface SearchPageSearch {
  query?: string;
  /** 있으면 상세 검색, 없으면 전체 검색 */
  target?: DetailSearchTarget;
}

const DETAIL_SEARCH_TARGET_LABELS: Record<DetailSearchTarget, string> = {
  title: '제목',
  person: '저자명',
  publisher: '출판사',
};

const isDetailSearchTarget = (value: unknown): value is DetailSearchTarget =>
  typeof value === 'string' && value in DETAIL_SEARCH_TARGET_LABELS;

/**
 * @description URL 검색 파라미터에서 검색어와 상세 검색 조건을 꺼낸다.
 * 라우터가 숫자처럼 생긴 값(예: 1984)을 숫자로 읽을 수 있어서 문자열로 바꾸고, 빈 값은 검색하지 않은 상태로 본다.
 * 알 수 없는 조건은 버려서 전체 검색으로 다룬다
 */
const validateSearchPageSearch = (
  search: Record<string, unknown>,
): SearchPageSearch => {
  const { query, target } = search;
  const validTarget = isDetailSearchTarget(target) ? target : undefined;

  if (typeof query === 'number') {
    return { query: String(query), target: validTarget };
  }

  return {
    query: typeof query === 'string' && query ? query : undefined,
    target: validTarget,
  };
};

export type { DetailSearchTarget, SearchPageSearch };
export {
  DETAIL_SEARCH_TARGET_LABELS,
  isDetailSearchTarget,
  validateSearchPageSearch,
};
