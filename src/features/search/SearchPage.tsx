import { getRouteApi } from '@tanstack/react-router';
import type { FC } from 'react';
import EmptyState from '#/components/common/EmptyState';
import BookList from '#/features/books/components/BookList';
import ResultCount from '#/features/books/components/ResultCount';
import useInfiniteScroll from '#/hooks/useInfiniteScroll';
import DetailSearchPopover, {
  type DetailSearchParams,
} from './components/DetailSearchPopover';
import SearchBar from './components/SearchBar';
import useSearchBooks from './hooks/useSearchBooks';

const routeApi = getRouteApi('/');

/**
 * @description 도서 검색 페이지. 검색어와 상세 검색 조건은 URL(?query=&target=)에 두어 새로고침·뒤로가기에도 유지한다.
 * 전체 검색과 상세 검색은 동시에 쓸 수 없어서, 한쪽으로 검색하면 다른 쪽 입력은 비운다
 */
const SearchPage: FC = () => {
  const { query, target } = routeApi.useSearch();
  const navigate = routeApi.useNavigate();
  const { data, isSuccess, hasNextPage, isFetchingNextPage, fetchNextPage } =
    useSearchBooks({ query: query ?? '', target });
  const loadMoreRef = useInfiniteScroll({
    hasMore: hasNextPage,
    isLoading: isFetchingNextPage,
    onLoadMore: fetchNextPage,
  });

  /** 전체 검색: 상세 검색 조건(target)을 빼서 초기화한다 */
  const handleSearch = (keyword: string) => {
    navigate({ search: { query: keyword } });
  };

  /** 상세 검색: 전체 검색창은 target이 있으면 비워서 보여 준다 */
  const handleDetailSearch = ({
    target: detailTarget,
    keyword,
  }: DetailSearchParams) => {
    navigate({ search: { query: keyword, target: detailTarget } });
  };

  const books = data?.books ?? [];
  const isEmpty = !query || (isSuccess && !books.length);

  return (
    <>
      <h2 className="mb-7 text-text-title text-title2">도서 검색</h2>
      <div className="flex items-center gap-4">
        {/* 검색 조건이 바뀌면(뒤로가기, 상세 검색 등) 입력창을 그 값으로 다시 그린다 */}
        <SearchBar
          key={`${target ?? 'all'}:${query ?? ''}`}
          defaultValue={target ? undefined : query}
          onSearch={handleSearch}
        />
        <DetailSearchPopover
          defaultTarget={target}
          defaultKeyword={target ? query : undefined}
          onSearch={handleDetailSearch}
        />
      </div>
      <div className="mt-6">
        <ResultCount label="도서 검색 결과" count={data?.totalCount ?? 0} />
      </div>
      {isEmpty && (
        <EmptyState message="검색된 결과가 없습니다." className="mt-30" />
      )}
      {!!books.length && (
        <div className="mt-9">
          <BookList books={books} />
          <div ref={loadMoreRef} aria-hidden />
        </div>
      )}
    </>
  );
};

export default SearchPage;
