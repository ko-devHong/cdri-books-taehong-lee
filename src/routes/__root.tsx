import { TanStackDevtools } from '@tanstack/react-devtools';
import type { QueryClient } from '@tanstack/react-query';
import {
  createRootRouteWithContext,
  HeadContent,
  Outlet,
  Scripts,
} from '@tanstack/react-router';
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools';
import type { FC, ReactNode } from 'react';
import Header from '#/components/layout/Header';
import TanStackQueryDevtools from '#/integrations/tanstack-query/devtools';
import appCss from '#/styles.css?url';

interface MyRouterContext {
  queryClient: QueryClient;
}

interface RootDocumentProps {
  children: ReactNode;
}

// shellComponent는 동기 컴포넌트만 받는데 React 19의 FC 반환 타입에는 Promise가 포함돼 있어 FC로 선언하지 않는다
const RootDocument = ({ children }: RootDocumentProps) => {
  return (
    <html lang="ko">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <TanStackDevtools
          config={{
            position: 'bottom-right',
          }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
            TanStackQueryDevtools,
          ]}
        />
        <Scripts />
      </body>
    </html>
  );
};

const RootLayout: FC = () => {
  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-240 pt-27 pb-20">
        <Outlet />
      </main>
    </>
  );
};

export const Route = createRootRouteWithContext<MyRouterContext>()({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'CERTICOS BOOKS',
      },
      {
        name: 'description',
        content:
          '카카오 책 검색 API로 책을 검색하고 찜할 수 있는 CERTICOS BOOKS',
      },
    ],
    links: [
      { rel: 'icon', type: 'image/png', href: '/icon_book.png' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@350;500;700&display=swap',
      },
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
  }),
  shellComponent: RootDocument,
  component: RootLayout,
});
