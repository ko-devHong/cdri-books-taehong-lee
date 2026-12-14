interface UseInfiniteScrollParams {
  hasMore: boolean;
  isLoading: boolean;
  onLoadMore: () => unknown;
}

/** 목록 끝이 화면에 닿기 조금 전에 미리 불러오도록 관찰 영역을 아래로 넓힌다 */
const ROOT_MARGIN = '200px';

/**
 * @description 목록 끝에 둔 요소가 화면에 가까워지면 다음 페이지를 불러온다.
 * 반환한 ref 콜백을 목록 끝 요소에 붙이면 되고, 요소가 사라지면 관찰도 끊는다
 */
const useInfiniteScroll = ({
  hasMore,
  isLoading,
  onLoadMore,
}: UseInfiniteScrollParams) => {
  return (node: HTMLElement | null) => {
    if (!node || !hasMore) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && !isLoading) {
          onLoadMore();
        }
      },
      { rootMargin: ROOT_MARGIN },
    );
    observer.observe(node);

    return () => observer.disconnect();
  };
};

export default useInfiniteScroll;
