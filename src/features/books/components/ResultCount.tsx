import type { FC } from 'react';

interface ResultCountProps {
  /** 예: '도서 검색 결과', '찜한 책' */
  label: string;
  count: number;
}

/**
 * @description '도서 검색 결과 총 N건'처럼 목록 위에 건수를 보여 준다
 */
const ResultCount: FC<ResultCountProps> = ({ label, count }) => {
  return (
    <p className="flex gap-4 text-caption text-text-primary leading-6">
      <span>{label}</span>
      <span>
        총 <span className="text-primary">{count.toLocaleString()}</span>건
      </span>
    </p>
  );
};

export default ResultCount;
