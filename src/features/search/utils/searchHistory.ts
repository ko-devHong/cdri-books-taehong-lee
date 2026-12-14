const SEARCH_HISTORY = {
  /** 피그마 주석: 최대 8개, 넘으면 오래된 순서로 지운다 */
  MAX_COUNT: 8,
} as const;

/**
 * @description 검색어를 맨 앞에 추가한다. 이미 있던 검색어는 앞으로 옮기고, 8개를 넘으면 가장 오래된 것부터 지운다
 */
const addSearchHistory = (history: string[], keyword: string) =>
  [keyword, ...history.filter((item) => item !== keyword)].slice(
    0,
    SEARCH_HISTORY.MAX_COUNT,
  );

/**
 * @description 검색 기록 하나를 지운다
 */
const removeSearchHistory = (history: string[], keyword: string) =>
  history.filter((item) => item !== keyword);

export { addSearchHistory, removeSearchHistory, SEARCH_HISTORY };
