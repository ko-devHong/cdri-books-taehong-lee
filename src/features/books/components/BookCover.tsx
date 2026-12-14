import type { FC, ReactNode } from 'react';
import { cn } from '#/lib/utils';

interface BookCoverProps {
  thumbnail: string;
  title: string;
  /** 크기 지정 (예: 'h-17 w-12') */
  className?: string;
  /** 표지 위에 겹쳐 둘 요소 (찜하기 버튼 등) */
  children?: ReactNode;
}

/**
 * @description 책 표지. 썸네일이 없으면 회색 영역만 보여 준다
 */
const BookCover: FC<BookCoverProps> = ({
  thumbnail,
  title,
  className,
  children,
}) => {
  return (
    <div className={cn('relative shrink-0 bg-light-gray', className)}>
      {!!thumbnail && (
        <img
          src={thumbnail}
          alt={`${title} 표지`}
          loading="lazy"
          decoding="async"
          className="size-full object-cover"
        />
      )}
      {children}
    </div>
  );
};

export default BookCover;
