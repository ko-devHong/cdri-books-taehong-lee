import STORAGE_KEYS from '#/constants/storageKeys';
import { atomWithStorage, createJSONStorage } from 'jotai/utils';

/**
 * @description 검색 기록. 브라우저를 다시 시작해도 남도록 localStorage에 저장한다
 */
const searchHistoryAtom = atomWithStorage<string[]>(
  STORAGE_KEYS.SEARCH_HISTORY,
  [],
  // 기본 저장소가 localStorage이기에 삭제
  createJSONStorage<string[]>(),
  { getOnInit: true },
);

export default searchHistoryAtom;
