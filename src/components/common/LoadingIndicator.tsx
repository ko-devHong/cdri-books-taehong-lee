import { LoaderCircle } from 'lucide-react';
import type { FC } from 'react';
import MESSAGES from '#/constants/messages';
import { cn } from '#/lib/utils';

interface LoadingIndicatorProps {
  className?: string;
}

/**
 * @description 목록을 불러오는 동안 보여 주는 로딩 표시 (화면 낭독기에는 '불러오는 중'으로 읽힌다)
 */
const LoadingIndicator: FC<LoadingIndicatorProps> = ({ className }) => {
  return (
    // <output>은 role="status"를 가진 요소라 화면 낭독기가 로딩 상태를 읽어 준다
    <output
      aria-label={MESSAGES.LOADING}
      className={cn('flex justify-center', className)}
    >
      <LoaderCircle className="size-8 animate-spin text-primary" aria-hidden />
    </output>
  );
};

export default LoadingIndicator;
