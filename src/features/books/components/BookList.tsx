import { type FC, ViewTransition } from 'react';
import type { Book } from '#/api/books/models';
import { BOOK_DETAIL_TRANSITION } from '#/constants/viewTransitions';
import { getBookId } from '../utils/book';
import BookListItem from './BookListItem';

interface BookListProps {
  books: Book[];
}

/**
 * @description 도서 검색 결과와 내가 찜한 책 화면이 함께 쓰는 책 목록
 */
const BookList: FC<BookListProps> = ({ books }) => {
  return (
    <ul>
      {books.map((book) => (
        <ViewTransition
          key={getBookId(book)}
          default={{
            [BOOK_DETAIL_TRANSITION.TYPE]: BOOK_DETAIL_TRANSITION.ROW_CLASS,
            default: 'none',
          }}
        >
          <BookListItem book={book} />
        </ViewTransition>
      ))}
    </ul>
  );
};

export default BookList;
