import { useAtom } from 'jotai';
import { Heart } from 'lucide-react';
import type { FC } from 'react';
import type { Book } from '#/api/books/models';
import { cn } from '#/lib/utils';
import likedBooksAtom from '../store/likedBooksAtom';
import { isLikedBook, toggleLikedBook } from '../utils/likedBooks';

interface LikeButtonProps {
  book: Book;
  /** 크기·위치 지정 (예: 'absolute top-0 right-0 size-4') */
  className?: string;
}

/**
 * @description 책 표지 위의 찜하기 하트. 찜하면 빨간 하트(like/fill), 아니면 회색 테두리 하트(like/line)
 */
const LikeButton: FC<LikeButtonProps> = ({ book, className }) => {
  const [likedBooks, setLikedBooks] = useAtom(likedBooksAtom);

  const isLiked = isLikedBook(likedBooks, book);

  const handleClick = () => {
    setLikedBooks((prev) => toggleLikedBook(prev, book));
  };

  return (
    <button
      type="button"
      aria-label={`${book.title} 찜하기`}
      aria-pressed={isLiked}
      onClick={handleClick}
      className={className}
    >
      <Heart
        className={cn(
          'size-full',
          isLiked ? 'fill-red text-red' : 'fill-none text-gray',
        )}
        aria-hidden
      />
    </button>
  );
};

export default LikeButton;
