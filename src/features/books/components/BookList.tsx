import type { FC } from 'react';
import type { Book } from '#/api/books/models';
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
        <BookListItem key={getBookId(book)} book={book} />
      ))}
    </ul>
  );
};

export default BookList;
