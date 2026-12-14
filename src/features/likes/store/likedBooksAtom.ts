import type { Book } from '#/api/books/models';
import STORAGE_KEYS from '#/constants/storageKeys';
import { atomWithStorage, createJSONStorage } from 'jotai/utils';

/**
 * @description 찜한 책 목록(최근에 찜한 순서). 찜한 시점의 책 정보를 그대로 저장하므로 지금 API 결과와 다를 수 있다.
 * 브라우저를 다시 시작해도 남도록 localStorage에 저장한다
 */
const likedBooksAtom = atomWithStorage<Book[]>(
  STORAGE_KEYS.LIKED_BOOKS,
  [],
  // 기본 저장소가 localStorage이기에 삭제
  createJSONStorage<Book[]>(),
  { getOnInit: true },
);

export default likedBooksAtom;
