# CERTICOS BOOKS

카카오(다음) 책 검색 API로 책을 검색하고, 마음에 드는 책을 찜해 두는 웹 애플리케이션입니다.
CDRI 프론트엔드 사전과제로 만들었습니다.

## 1. 프로젝트 개요

| 화면 | 경로 | 내용 |
| --- | --- | --- |
| 도서 검색 | `/` | 전체 검색, 검색 기록, 상세 검색, 검색 결과 목록 |
| 내가 찜한 책 | `/likes` | 찜한 책 목록 (최근에 찜한 순서) |

- **전체 검색**: 검색어를 입력하고 Enter로 검색합니다. 검색 기록은 최대 8개까지 남고, 브라우저를 다시 열어도 유지됩니다. 기록을 누르면 다시 검색하고, X로 하나씩 지울 수 있습니다.
- **상세 검색**: 제목·저자명·출판사 중 하나를 골라 그 조건으로만 검색합니다.
- **검색 결과**: 총 건수와 함께 10개씩 보여 주고, 스크롤하면 다음 결과를 이어서 불러옵니다. 결과 없음·불러오는 중·에러 상태를 따로 보여 줍니다.
- **책 목록**: 표지·제목·저자·가격과 구매하기(API가 주는 도서 상세 링크를 새 탭으로 열기), 상세보기(책 소개, 원가·할인가 펼침) 버튼이 있습니다.
- **찜하기**: 표지 오른쪽 위 하트로 찜하고 해제합니다. 찜한 책은 브라우저를 다시 열어도 남습니다.

## 2. 실행 방법 및 환경 설정

### 준비

- [Bun](https://bun.sh) (`bun.lock` 기준으로 설치합니다)
- 카카오 디벨로퍼스 앱의 REST API 키

### 환경 변수

`.env.example`을 복사해 `.env`를 만들고 REST API 키를 넣습니다.

```bash
cp .env.example .env
```

```dotenv
VITE_KAKAO_REST_API_KEY=발급받은_REST_API_키
```

`.env`는 `.gitignore`에 들어 있어 저장소에 올라가지 않습니다.

### 실행

```bash
git clone https://github.com/ko-devHong/cdri-books-taehong-lee.git
cd cdri-books-taehong-lee
bun install
bun run dev
```

http://localhost:3000 에서 확인할 수 있습니다.

### 검사와 빌드

| 명령 | 내용 |
| --- | --- |
| `bun run test` | Vitest 단위 테스트 |
| `bunx tsc --noEmit` | 타입 검사 |
| `bun run check` | Biome 린트·포맷 검사 |
| `bun run build` | 프로덕션 빌드 (`dist/client`) |

## 3. 폴더 구조 및 주요 코드

```text
src
├── api/books/              카카오 책 검색 API 호출(searchBooks)과 요청·응답 타입
├── components
│   ├── common/             EmptyState · ErrorState · LoadingIndicator
│   ├── layout/             Header (로고, 도서 검색 · 내가 찜한 책 탭)
│   └── ui/                 shadcn/ui 컴포넌트(Button · Popover · Select)를 디자인에 맞게 수정
├── constants/              쿼리 키 · 저장소 키 · 페이지 크기 · 화면 문구 · View Transition 상수
├── features
│   ├── books/              두 화면이 함께 쓰는 책 목록(BookList · BookListItem · BookCover · ResultCount)과 가격 · ID 유틸
│   ├── search/             도서 검색 화면, 검색창과 검색 기록, 상세 검색 팝업, 검색 쿼리 훅, URL 검색 파라미터 검증
│   └── likes/              내가 찜한 책 화면, 찜 버튼, 찜 목록 atom과 유틸
├── hooks/                  useInfiniteScroll
├── integrations/tanstack-query/   QueryClient 기본 설정
├── lib/utils.ts            cn (디자인 타이포 토큰을 아는 tailwind-merge)
├── routes/                 파일 기반 라우트 (__root, index, likes)
└── styles.css              Tailwind v4 디자인 토큰(@theme), View Transition 스타일
```

- 라우트 파일은 화면 컴포넌트를 연결만 하고, 화면 로직은 `features/` 아래에 기능별로 둡니다.
- 두 기능이 함께 쓰는 것은 `features/books`, 기능과 무관한 것은 `components`·`hooks`·`lib`에 둡니다.

### 주요 코드

| 파일 | 설명 |
| --- | --- |
| `features/search/hooks/useSearchBooks.ts` | `useInfiniteQuery`로 검색 결과를 페이지 단위로 불러옵니다. 응답의 `meta.is_end`로 다음 페이지가 있는지 판단하고, `select`에서 페이지를 합치면서 ISBN(없으면 URL)이 같은 책을 한 번만 남깁니다. 검색어가 없으면 요청하지 않습니다. |
| `features/search/searchParams.ts` | URL의 `query`·`target`을 검증합니다. 숫자로 읽힌 검색어(예: 1984)는 문자열로 바꾸고, 빈 값과 알 수 없는 조건은 버립니다. |
| `features/search/components/SearchBar.tsx` | 검색창과 검색 기록 목록입니다. 포커스하면 기록이 열리고, 포커스가 빠지거나 Esc를 누르면 닫힙니다. |
| `features/search/components/DetailSearchPopover.tsx` | Radix Popover와 Select로 만든 상세 검색 팝업입니다. 열 때마다 현재 검색 조건으로 초기화하고, 이미 고른 조건은 목록에서 뺍니다. |
| `features/books/components/BookListItem.tsx` | 책 한 줄입니다. 접힌 줄과 펼친 줄의 레이아웃이 달라서 React `ViewTransition`으로 두 상태를 이어 줍니다. |
| `features/*/store/*Atom.ts` | 검색 기록과 찜 목록을 `atomWithStorage`로 localStorage에 저장합니다. |
| `hooks/useInfiniteScroll.ts` | 목록 끝 요소를 IntersectionObserver로 지켜보다가 200px 앞에서 다음 페이지를 불러옵니다. ref 콜백이라 요소가 사라지면 관찰도 끊습니다. |

## 4. 상태 설계

| 상태 | 위치 | 이유 |
| --- | --- | --- |
| 검색 결과 (서버 상태) | TanStack Query `useInfiniteQuery` | 캐시, 페이지 누적, 로딩·에러 상태를 맡깁니다. |
| 검색어, 상세 검색 조건 | URL 검색 파라미터 `?query=&target=` | 새로고침·뒤로가기·링크 공유에도 같은 결과를 보여 줍니다. |
| 검색 기록, 찜 목록 | Jotai `atomWithStorage` (localStorage) | 여러 컴포넌트가 함께 쓰고, 브라우저를 다시 열어도 남아야 합니다. |
| 팝업 열림, 상세보기 펼침, 찜 목록 표시 개수 | 컴포넌트 `useState` | 그 컴포넌트에서만 씁니다. |

QueryClient 기본값은 다음과 같습니다.

- `staleTime` 5분: 뒤로가기로 같은 검색어에 돌아와도 다시 요청하지 않습니다.
- `refetchOnWindowFocus: false`: 무한 스크롤 쿼리는 창으로 돌아올 때마다 불러온 모든 페이지를 다시 요청하므로 끕니다.
- `retry: 1`: 실패하면 한 번만 다시 시도하고 바로 에러 화면을 보여 줍니다.

## 5. 라이브러리 선택 이유

| 라이브러리 | 이유 |
| --- | --- |
| React 19, TypeScript | 과제 필수 기술입니다. React Compiler를 켜서 `useMemo`·`useCallback` 없이 리렌더링을 줄이고, React 19.3의 `ViewTransition`으로 펼침 애니메이션을 만들었습니다. |
| TanStack Query 5 | 과제 필수 기술입니다. `useInfiniteQuery`로 페이지 누적과 다음 페이지 판단을 맡깁니다. |
| TanStack Start · Router | 파일 기반 라우팅과 타입이 붙는 검색 파라미터(`validateSearch`)를 씁니다. SPA 모드로 설정했습니다. |
| Jotai | 검색 기록·찜처럼 작은 전역 상태를 atom 하나로 관리하고, `atomWithStorage`로 저장소 동기화를 따로 구현하지 않습니다. |
| Tailwind CSS v4 | 피그마의 색상·타이포를 `@theme` 토큰으로 정의해 클래스로 바로 씁니다. |
| shadcn/ui (Radix UI) | 팝업·셀렉트의 포커스 관리, 키보드 조작, aria 속성을 Radix가 맡고, 컴포넌트 코드가 프로젝트 안에 있어 디자인대로 고칠 수 있습니다. |
| es-toolkit | 페이지를 합칠 때 중복 제거(`uniqBy`)에 씁니다. |
| Biome | 린트와 포맷을 한 도구로 처리합니다. |
| Vitest | Vite 설정과 경로 별칭을 그대로 쓰며 순수 로직을 테스트합니다. |

## 6. 강조하고 싶은 기능

1. **URL로 관리하는 검색 상태**: 검색어와 상세 검색 조건이 URL에 있어 새로고침·뒤로가기·링크 공유에도 같은 결과가 나옵니다.
2. **무한 스크롤**
   - 목록 끝 200px 앞에서 다음 10개를 미리 불러옵니다.
   - 페이지 사이에 겹치는 책은 한 번만 보여 줍니다.
   - 다음 페이지만 실패하면 불러온 목록은 그대로 두고, 목록 아래에서 다시 시도할 수 있습니다.
3. **상세보기 애니메이션**: 줄이 펼쳐지는 동안 아래 줄이 함께 밀려나고, 화살표가 돌아갑니다.
4. **접근성**
   - 상세보기에는 `aria-expanded`, 찜 버튼에는 `aria-pressed`를 붙였습니다.
   - 로딩은 `<output>`, 에러는 `role="alert"`로 화면 낭독기에 알립니다.
   - 상세보기를 펼치고 접어도 키보드 포커스가 그대로 남습니다.
5. **불필요한 요청 줄이기**
   - 검색어가 없으면 요청하지 않습니다.
   - 같은 검색어로 돌아오면 캐시를 씁니다.

## 7. 결정 사항과 이유

| 결정 | 이유 |
| --- | --- |
| SSR 없이 SPA 모드 | 검색 기록·찜을 브라우저 저장소에서 읽기 때문에, 서버에서 그린 화면과 브라우저 화면이 달라집니다. |
| sessionStorage 대신 localStorage | 브라우저를 다시 열어도 검색 기록과 찜이 남아야 합니다. |
| 페이지 번호 대신 무한 스크롤 | 검색 결과를 끊기지 않고 이어서 보는 흐름을 택했습니다. |
| 50페이지 제한 대신 `is_end`만 따름 | API 문서에는 page 최대 50으로 적혀 있지만, 실제로는 50페이지가 넘어도 `is_end`가 true가 될 때까지 응답합니다. |
| 상세 검색은 검색 기록에 남기지 않음 | 검색 기록은 전체 검색창에 붙어 있는 기능이라서입니다. 같은 검색어는 중복 없이 맨 앞으로 옮깁니다. |
| 전체 검색과 상세 검색은 함께 쓰지 않음 | 한쪽으로 검색하면 다른 쪽 입력은 비워서, 지금 어떤 조건으로 검색했는지 분명하게 합니다. |

## 8. 테스트 범위

**Vitest 단위 테스트 (7개 파일, 28건)**

| 파일 | 확인 내용 |
| --- | --- |
| `api/books/index.test.ts` | 값이 있는 파라미터만 쿼리 문자열에 넣고, 상세 검색 대상은 `target`으로 넘깁니다. |
| `features/books/utils/price.test.ts` | 가격 표기(천 단위 쉼표, 원), 할인 여부, 접힌 줄에 보여 줄 가격 |
| `features/likes/utils/likedBooks.test.ts` | 찜 추가(맨 앞)와 해제, 찜한 시점의 정보 저장, 같은 책 판별 |
| `features/search/hooks/useSearchBooks.test.ts` | `is_end`에 따른 다음 페이지 판단(50페이지를 넘는 경우 포함), 페이지 합치기와 중복 제거 |
| `features/search/searchParams.test.ts` | URL 검색 파라미터 검증(숫자 검색어, 빈 값, 알 수 없는 조건) |
| `features/search/utils/searchHistory.test.ts` | 검색 기록 추가·중복·최대 8개·삭제 |
| `lib/utils.test.ts` | 타이포 토큰과 색상 클래스가 서로 지워지지 않는지 |
