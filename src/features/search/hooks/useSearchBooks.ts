import { type InfiniteData, useInfiniteQuery } from '@tanstack/react-query';
import { uniqBy } from 'es-toolkit';
import { searchBooks } from '#/api/books';
import type { SearchBookParams, SearchBookResponse } from '#/api/books/models';
import QUERY_KEYS from '#/constants/queryKeys';
import { getBookId } from '#/features/books/utils/book';

const SEARCH_BOOK_PAGING = {
  /** 피그마 주석: 페이지당 10개 아이템 */
  PAGE_SIZE: 10,
} as const;

/**
 * @description 다음에 요청할 페이지 번호. 마지막 페이지(is_end)면 undefined.
 * API 문서에는 page 최댓값이 50으로 적혀 있지만 실제 응답은 is_end까지 이어져서 is_end만 기준으로 삼는다.
 * 이후 제한이 생겨 요청이 실패하면 쿼리 에러 상태로 처리된다.
 */
const getNextPageParam = (
  lastPage: SearchBookResponse,
  lastPageParam: number,
) => (lastPage.meta.is_end ? undefined : lastPageParam + 1);

/**
 * @description 불러온 페이지를 책 목록 하나로 합친다. 페이지가 달라도 같은 책이 다시 올 수 있어서 중복을 뺀다
 */
const selectBooks = (data: InfiniteData<SearchBookResponse>) => ({
  books: uniqBy(
    data.pages.flatMap((page) => page.documents),
    getBookId,
  ),
  totalCount: data.pages[0]?.meta.total_count ?? 0,
});

/**
 * @description 검색어와 검색 대상으로 책을 10개씩 이어서 불러온다. 검색어가 없으면 요청하지 않는다
 */
const useSearchBooks = ({
  query,
  target,
}: Pick<SearchBookParams, 'query' | 'target'>) => {
  return useInfiniteQuery({
    queryKey: [QUERY_KEYS.SEARCH_BOOKS, { query, target }],
    queryFn: ({ pageParam, signal }) =>
      searchBooks(
        {
          query,
          target,
          page: pageParam,
          size: SEARCH_BOOK_PAGING.PAGE_SIZE,
        },
        signal,
      ),
    initialPageParam: 1,
    getNextPageParam: (lastPage, _allPages, lastPageParam) =>
      getNextPageParam(lastPage, lastPageParam),
    select: selectBooks,
    enabled: !!query,
  });
};

export { getNextPageParam, SEARCH_BOOK_PAGING, selectBooks };
export default useSearchBooks;
