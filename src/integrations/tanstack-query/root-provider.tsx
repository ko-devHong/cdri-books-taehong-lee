import { QueryClient } from '@tanstack/react-query';

/** 같은 검색어로 다시 돌아와도(뒤로가기 등) 5분 동안은 다시 요청하지 않는다 */
const STALE_TIME = 5 * 60 * 1000;

export function getContext() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: STALE_TIME,
        // 책 검색 결과는 자주 바뀌지 않는데, 무한 스크롤 쿼리는 창으로 돌아올 때마다 불러온 모든 페이지를 다시 요청하므로 끈다
        refetchOnWindowFocus: false,
        // 실패하면 기본값(3번)만큼 기다리지 않고 한 번만 다시 시도한 뒤 에러 화면을 보여 준다
        retry: 1,
      },
    },
  });

  return {
    queryClient,
  };
}
export default function TanstackQueryProvider() {}
