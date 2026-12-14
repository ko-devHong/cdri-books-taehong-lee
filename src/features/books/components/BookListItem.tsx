import { ChevronDown } from 'lucide-react';
import {
  addTransitionType,
  type FC,
  startTransition,
  useState,
  ViewTransition,
} from 'react';
import type { Book } from '#/api/books/models';
import { Button } from '#/components/ui/button';
import { BOOK_DETAIL_TRANSITION } from '#/constants/viewTransitions';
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
    // 접힌 줄과 펼친 줄은 레이아웃이 달라서, View Transition으로 두 상태 사이를 이어 준다
    startTransition(() => {
      addTransitionType(BOOK_DETAIL_TRANSITION.TYPE);
      setIsOpen((prev) => !prev);
    });
  };

  const authors = book.authors.join(', ');
  const displayPrice = getDisplayPrice(book);
  const isOnSale = hasSalePrice(book);

  return (
    <li
      className={cn(
        'relative flex border-divider border-b pr-4',
        isOpen ? 'pt-6 pb-10 pl-13.5' : 'h-25 items-center pl-12',
      )}
    >
      {isOpen ? (
        <>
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
              <p className="shrink-0 text-body2 text-text-secondary">
                {authors}
              </p>
            </div>
            <h4 className="mt-4 text-body2-bold text-text-primary leading-6.5">
              책 소개
            </h4>
            <p className="mt-3 whitespace-pre-line text-small text-text-primary leading-4">
              {book.contents}
            </p>
          </div>
          <div className="ml-auto flex flex-col items-end justify-end">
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
        </>
      ) : (
        <>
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
          {/* 오른쪽 여백은 위에 겹쳐 놓는 상세보기 버튼(115px)과 간격(8px) 자리 */}
          <Button asChild size="lg" className="mr-30.75 ml-14 w-28.75">
            <a href={book.url} target="_blank" rel="noopener noreferrer">
              구매하기
            </a>
          </Button>
        </>
      )}
      {/* 상세보기 버튼은 두 상태에서 위치가 같아 한 요소로 두고, 펼치고 접을 때 화살표만 회전시킨다 */}
      <ViewTransition
        default={{
          [BOOK_DETAIL_TRANSITION.TYPE]: BOOK_DETAIL_TRANSITION.BUTTON_CLASS,
          default: 'none',
        }}
      >
        <Button
          variant="secondary"
          size="lg"
          className="absolute top-6.5 right-4 w-28.75 justify-start gap-0"
          aria-expanded={isOpen}
          onClick={handleToggleDetail}
        >
          상세보기
          <ChevronDown
            className={cn(
              'size-6 text-ui-gray transition-transform duration-300 ease-out motion-reduce:transition-none',
              isOpen && 'rotate-180',
            )}
            aria-hidden
          />
        </Button>
      </ViewTransition>
    </li>
  );
};

export default BookListItem;
