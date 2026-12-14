import type { Book } from '#/api/books/models';

/**
 * @description 책을 구분하는 값. ISBN이 비어 있는 책도 있어서 그때는 상세 URL을 쓴다
 */
const getBookId = ({ isbn, url }: Pick<Book, 'isbn' | 'url'>) => isbn || url;

export { getBookId };
