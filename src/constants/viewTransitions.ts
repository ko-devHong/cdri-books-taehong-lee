/**
 * @description 상세보기를 펼치고 접을 때만 View Transition을 켜기 위한 전환 타입과 view-transition-class.
 * 라우터 이동도 startTransition으로 처리되기 때문에, 이 타입이 붙은 전환에서만 애니메이션한다.
 * ROW_CLASS·BUTTON_CLASS는 styles.css의 ::view-transition-*() 선택자와 같아야 한다
 */
export const BOOK_DETAIL_TRANSITION = {
  TYPE: 'book-detail-toggle',
  ROW_CLASS: 'book-detail',
  BUTTON_CLASS: 'book-detail-button',
} as const;
