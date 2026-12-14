import { atomWithStorage, createJSONStorage } from 'jotai/utils';
import STORAGE_KEYS from '#/constants/storageKeys';

/**
 * @description 검색 기록. 브라우저를 다시 시작해도 남도록 localStorage에 저장한다
 */
const searchHistoryAtom = atomWithStorage<string[]>(
  STORAGE_KEYS.SEARCH_HISTORY,
  [],
  createJSONStorage<string[]>(() => localStorage),
  { getOnInit: true },
);

export default searchHistoryAtom;
