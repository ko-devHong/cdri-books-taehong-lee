import type { SearchBookParams, SearchBookResponse } from './models';

const SEARCH_BOOK_URL = 'https://dapi.kakao.com/v3/search/book';

/**
 * @description 값이 있는 파라미터만 쿼리 문자열로 만든다
 */
const toSearchParams = (params: SearchBookParams) => {
  const searchParams = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) {
      searchParams.set(key, String(value));
    }
  }

  return searchParams;
};

/**
 * @description 카카오(다음) 책 검색 API를 호출한다
 * @returns 응답 meta와 documents를 그대로 반환한다
 */
const searchBooks = async (
  params: SearchBookParams,
  signal?: AbortSignal,
): Promise<SearchBookResponse> => {
  const response = await fetch(`${SEARCH_BOOK_URL}?${toSearchParams(params)}`, {
    headers: {
      Authorization: `KakaoAK ${import.meta.env.VITE_KAKAO_REST_API_KEY}`,
    },
    signal,
  });

  if (!response.ok) {
    throw new Error(`책 검색 요청 실패 (${response.status})`);
  }

  return response.json();
};

export { searchBooks, toSearchParams };
