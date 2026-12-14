import type { FC } from 'react';
import { cn } from '#/lib/utils';

interface EmptyStateProps {
  message: string;
  className?: string;
}

/**
 * @description 책 아이콘과 안내 문구를 보여 주는 빈 상태 (검색 결과 없음, 찜한 책 없음)
 */
const EmptyState: FC<EmptyStateProps> = ({ message, className }) => {
  return (
    <div className={cn('flex flex-col items-center gap-6', className)}>
      <img src="/icon_book.png" alt="" width={80} height={80} />
      <p className="text-caption text-text-secondary">{message}</p>
    </div>
  );
};

export default EmptyState;
