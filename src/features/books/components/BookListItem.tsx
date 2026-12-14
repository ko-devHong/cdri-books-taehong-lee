import { ChevronDown } from 'lucide-react';
import { type FC, useState } from 'react';
import type { Book } from '#/api/books/models';
import { Button } from '#/components/ui/button';
import LikeButton from '#/features/likes/components/LikeButton';
import { cn } from '#/lib/utils';
import { formatPrice, getDisplayPrice, hasSalePrice } from '../utils/price';
import BookCover from './BookCover';

interface BookListItemProps {
  book: Book;
}

/**
 * @description 책 목록 한 줄. 상세보기를 누르면 같은 자리에서 큰 표지·책 소개·원가/할인가가 펼쳐진다
 */
const BookListItem: FC<BookListItemProps> = ({ book }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggleDetail = () => {
    setIsOpen((prev) => !prev);
  };

  const authors = book.authors.join(', ');
  const displayPrice = getDisplayPrice(book);
  const isOnSale = hasSalePrice(book);

  if (!isOpen) {
    return (
      <li className="flex h-25 items-center border-divider border-b pr-4 pl-12">
        <BookCover
          thumbnail={book.thumbnail}
          title={book.title}
          className="h-17 w-12"
        >
          <LikeButton book={book} className="absolute top-0 right-0 size-4" />
        </BookCover>
        <div className="ml-12 flex min-w-0 flex-1 items-center gap-4">
          <h3 className="truncate text-text-primary text-title3">
            {book.title}
          </h3>
          <p className="max-w-40 shrink-0 truncate text-body2 text-text-secondary">
            {authors}
          </p>
        </div>
        <p className="ml-5.5 shrink-0 text-right text-text-primary text-title3">
          {!!displayPrice && formatPrice(displayPrice)}
        </p>
        <div className="ml-14 flex shrink-0 gap-2">
          <Button asChild size="lg" className="w-28.75">
            <a href={book.url} target="_blank" rel="noopener noreferrer">
              구매하기
            </a>
          </Button>
          <Button
            variant="secondary"
            size="lg"
            className="w-28.75 justify-start gap-0"
            aria-expanded={false}
            onClick={handleToggleDetail}
          >
            상세보기
            <ChevronDown className="size-6 text-ui-gray" aria-hidden />
          </Button>
        </div>
      </li>
    );
  }

  return (
    <li className="flex border-divider border-b pt-6 pr-4 pb-10 pl-13.5">
      <BookCover
        thumbnail={book.thumbnail}
        title={book.title}
        className="h-70 w-52.5"
      >
        <LikeButton book={book} className="absolute top-2 right-2 size-6" />
      </BookCover>
      <div className="ml-8 w-90 pt-5">
        <div className="flex items-center gap-4">
          <h3 className="text-text-primary text-title3 leading-6.5">
            {book.title}
          </h3>
          <p className="shrink-0 text-body2 text-text-secondary">{authors}</p>
        </div>
        <h4 className="mt-4 text-body2-bold text-text-primary leading-6.5">
          책 소개
        </h4>
        <p className="mt-3 whitespace-pre-line text-small text-text-primary leading-4">
          {book.contents}
        </p>
      </div>
      <div className="ml-auto flex flex-col items-end justify-between pt-0.5">
        <Button
          variant="secondary"
          size="lg"
          className="w-28.75 justify-start gap-0"
          aria-expanded
          onClick={handleToggleDetail}
        >
          상세보기
          <ChevronDown className="size-6 rotate-180 text-ui-gray" aria-hidden />
        </Button>
        <div className="flex flex-col items-end">
          {book.price > 0 && (
            <p className="flex items-center gap-2 pr-1">
              <span className="text-small text-text-subtitle leading-5.5">
                원가
              </span>
              <span
                className={cn(
                  'text-text-primary text-title3 leading-6.5',
                  isOnSale ? 'font-[350] line-through' : 'font-bold',
                )}
              >
                {formatPrice(book.price)}
              </span>
            </p>
          )}
          {isOnSale && (
            <p className="mt-2 flex items-center gap-2 pr-1">
              <span className="text-small text-text-subtitle leading-5.5">
                할인가
              </span>
              <span className="text-text-primary text-title3 leading-6.5">
                {formatPrice(book.sale_price)}
              </span>
            </p>
          )}
          <Button asChild size="lg" className="mt-7 w-60">
            <a href={book.url} target="_blank" rel="noopener noreferrer">
              구매하기
            </a>
          </Button>
        </div>
      </div>
    </li>
  );
};

export default BookListItem;
