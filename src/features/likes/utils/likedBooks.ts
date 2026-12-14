import type { Book } from '#/api/books/models';
import { getBookId } from '#/features/books/utils/book';

/**
 * @description 찜한 책인지 확인한다
 */
const isLikedBook = (likedBooks: Book[], book: Book) =>
  likedBooks.some((likedBook) => getBookId(likedBook) === getBookId(book));

/**
 * @description 찜한 책이면 빼고, 아니면 지금 책 정보를 맨 앞에 저장한다
 */
const toggleLikedBook = (likedBooks: Book[], book: Book) =>
  isLikedBook(likedBooks, book)
    ? likedBooks.filter((likedBook) => getBookId(likedBook) !== getBookId(book))
    : [book, ...likedBooks];

export { isLikedBook, toggleLikedBook };
