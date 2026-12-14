import { useAtomValue } from 'jotai';
import { type FC, useState } from 'react';
import EmptyState from '#/components/common/EmptyState';
import MESSAGES from '#/constants/messages';
import PAGING from '#/constants/paging';
import BookList from '#/features/books/components/BookList';
import ResultCount from '#/features/books/components/ResultCount';
import useInfiniteScroll from '#/hooks/useInfiniteScroll';
import likedBooksAtom from './store/likedBooksAtom';

/**
 * @description 내가 찜한 책 페이지. 찜한 순서(최근순)로 검색 결과와 같이 10개씩 이어서 보여 준다
 */
const LikesPage: FC = () => {
  const likedBooks = useAtomValue(likedBooksAtom);
  const [visibleCount, setVisibleCount] = useState<number>(PAGING.PAGE_SIZE);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + PAGING.PAGE_SIZE);
  };

  const loadMoreRef = useInfiniteScroll({
    hasMore: visibleCount < likedBooks.length,
    isLoading: false,
    onLoadMore: handleLoadMore,
  });

  return (
    <>
      <h2 className="text-text-title text-title2">내가 찜한 책</h2>
      <div className="mt-6">
        <ResultCount label="찜한 책" count={likedBooks.length} />
      </div>
      {likedBooks.length ? (
        <div className="mt-9">
          <BookList books={likedBooks.slice(0, visibleCount)} />
          <div ref={loadMoreRef} aria-hidden />
        </div>
      ) : (
        <EmptyState message={MESSAGES.EMPTY_LIKED_BOOKS} className="mt-30" />
      )}
    </>
  );
};

export default LikesPage;
