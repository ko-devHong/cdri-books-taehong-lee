import type { ClassValue } from 'clsx';
import { clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/**
 * styles.css @theme의 타이포 토큰(text-title1 등)을 글자 크기로 알려 준다.
 * 알려 주지 않으면 tailwind-merge가 색상 클래스로 보고 text-primary-foreground 같은 색을 지워 버린다
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        'title1',
        'title2',
        'title3',
        'body1',
        'body2',
        'body2-bold',
        'caption',
        'small',
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
