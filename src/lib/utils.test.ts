import { describe, expect, it } from 'vitest';
import { cn } from '#/lib/utils';

describe('cn', () => {
  it('타이포 토큰과 색상 클래스를 함께 남긴다', () => {
    expect(cn('text-primary-foreground', 'text-caption')).toBe(
      'text-primary-foreground text-caption',
    );
  });

  it('타이포 토큰끼리는 나중 값으로 덮어쓴다', () => {
    expect(cn('text-sm', 'text-caption')).toBe('text-caption');
  });
});
