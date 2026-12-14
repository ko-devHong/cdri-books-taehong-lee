import { getRouteApi } from '@tanstack/react-router';
import type { FC } from 'react';
import EmptyState from '#/components/common/EmptyState';
import BookList from '#/features/books/components/BookList';
import ResultCount from '#/features/books/components/ResultCount';
import useInfiniteScroll from '#/hooks/useInfiniteScroll';
import SearchBar from './components/SearchBar';
import useSearchBooks from './hooks/useSearchBooks';

const routeApi = getRouteApi('/');

/**
 * @description 도서 검색 페이지. 검색어는 URL(?query=)에 두어 새로고침·뒤로가기에도 유지한다
 */
const SearchPage: FC = () => {
  const { query } = routeApi.useSearch();
  const navigate = routeApi.useNavigate();
  const { data, isSuccess, hasNextPage, isFetchingNextPage, fetchNextPage } =
    useSearchBooks({ query: query ?? '' });
  const loadMoreRef = useInfiniteScroll({
    hasMore: hasNextPage,
    isLoading: isFetchingNextPage,
    onLoadMore: fetchNextPage,
  });

  const handleSearch = (keyword: string) => {
    navigate({ search: { query: keyword } });
  };

  const books = data?.books ?? [];
  const isEmpty = !query || (isSuccess && !books.length);

  return (
    <>
      <h2 className="mb-7 text-text-title text-title2">도서 검색</h2>
      {/* 검색어가 바뀌면(뒤로가기 등) 입력창도 그 값으로 다시 그린다 */}
      <SearchBar key={query} defaultValue={query} onSearch={handleSearch} />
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
