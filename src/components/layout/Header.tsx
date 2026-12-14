import { Link } from '@tanstack/react-router';
import type { FC } from 'react';

const NAV_ITEMS = [
  { to: '/', label: '도서 검색' },
  { to: '/likes', label: '내가 찜한 책' },
] as const;

/**
 * @description 로고와 페이지 이동 메뉴(도서 검색, 내가 찜한 책)를 보여 주는 상단 헤더.
 * 현재 페이지 메뉴에만 Primary 색 밑줄을 표시한다.
 */
const Header: FC = () => {
  return (
    <header className="h-20">
      <div className="flex h-full whitespace-nowrap px-40">
        <h1 className="pt-6 text-text-primary text-title1">
          <Link to="/">CERTICOS BOOKS</Link>
        </h1>
        <nav className="ml-[400px] flex items-start gap-14 pt-[27px]">
          {NAV_ITEMS.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              activeOptions={{ exact: true }}
              className="border-b pb-2 text-body1 text-text-primary"
              activeProps={{ className: 'border-primary' }}
              inactiveProps={{ className: 'border-transparent' }}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
