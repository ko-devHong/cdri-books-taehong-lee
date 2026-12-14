import type { FC } from 'react';
import { Button } from '#/components/ui/button';
import MESSAGES from '#/constants/messages';
import { cn } from '#/lib/utils';

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
  className?: string;
}

/**
 * @description 요청이 실패했을 때 안내 문구와 다시 시도 버튼을 보여 준다
 */
const ErrorState: FC<ErrorStateProps> = ({ message, onRetry, className }) => {
  return (
    <div
      role="alert"
      className={cn('flex flex-col items-center gap-4', className)}
    >
      <p className="text-caption text-text-secondary">{message}</p>
      <Button variant="secondary" size="lg" onClick={onRetry}>
        {MESSAGES.RETRY}
      </Button>
    </div>
  );
};

export default ErrorState;
