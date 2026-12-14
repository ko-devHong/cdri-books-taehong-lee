/** 검색 대상 필드. 지정하지 않으면 모든 필드에서 검색한다 */
type SearchBookTarget = 'title' | 'isbn' | 'publisher' | 'person';

/** accuracy: 정확도순, latest: 발간일순 */
type SearchBookSort = 'accuracy' | 'latest';

interface SearchBookParams {
  query: string;
  target?: SearchBookTarget;
  sort?: SearchBookSort;
  /** 1~50 */
  page?: number;
  /** 1~50 */
  size?: number;
}

interface Book {
  title: string;
  /** 도서 소개 */
  contents: string;
  /** 도서 상세 URL (구매하기 링크로 사용) */
  url: string;
  /** ISBN10과 ISBN13 중 하나 이상. 둘 다 있으면 공백으로 구분된다 */
  isbn: string;
  /** 출판일 (ISO 8601) */
  datetime: string;
  authors: string[];
  publisher: string;
  translators: string[];
  /** 정가 */
  price: number;
  /** 판매가 */
  sale_price: number;
  /** 표지 미리보기 이미지 URL */
  thumbnail: string;
  /** 판매 상태 (정상판매, 품절, 절판 등) */
  status: string;
}

interface SearchBookMeta {
  /** 검색된 문서 수 */
  total_count: number;
  /** 중복을 제외하고 노출 가능한 문서 수 */
  pageable_count: number;
  /** 마지막 페이지 여부 */
  is_end: boolean;
}

interface SearchBookResponse {
  meta: SearchBookMeta;
  documents: Book[];
}

export type {
  Book,
  SearchBookMeta,
  SearchBookParams,
  SearchBookResponse,
  SearchBookSort,
  SearchBookTarget,
};
