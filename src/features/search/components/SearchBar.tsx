import { useAtom } from 'jotai';
import { Search, X } from 'lucide-react';
import {
  type FC,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
  type SubmitEvent,
  useState,
} from 'react';
import { cn } from '#/lib/utils';
import searchHistoryAtom from '../store/searchHistoryAtom';
import { addSearchHistory, removeSearchHistory } from '../utils/searchHistory';

interface SearchBarProps {
  defaultValue?: string;
  onSearch: (keyword: string) => void;
}

/**
 * @description 검색어 입력창. Enter를 누르면 앞뒤 공백을 뺀 검색어로 검색하고, 비어 있으면 검색하지 않는다.
 * 입력창에 포커스가 있으면 아래로 검색 기록이 펼쳐지고, 기록을 누르면 그 검색어로 바로 검색한다
 */
const SearchBar: FC<SearchBarProps> = ({ defaultValue, onSearch }) => {
  const [history, setHistory] = useAtom(searchHistoryAtom);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  const isHistoryVisible = isHistoryOpen && !!history.length;

  const search = (keyword: string) => {
    setHistory((prev) => addSearchHistory(prev, keyword));
    setIsHistoryOpen(false);
    onSearch(keyword);
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const keyword = new FormData(event.currentTarget)
      .get('query')
      ?.toString()
      .trim();

    if (!keyword) {
      return;
    }

    search(keyword);
  };

  const handleOpenHistory = () => {
    setIsHistoryOpen(true);
  };

  /** 포커스가 검색창 밖(기록 버튼 제외)으로 나가면 기록을 닫는다 */
  const handleBlur = (event: FocusEvent<HTMLFormElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsHistoryOpen(false);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      setIsHistoryOpen(false);
    }
  };

  /** 기록을 누를 때 입력창 포커스가 빠지면 목록이 먼저 닫혀 클릭이 사라지므로 포커스를 유지한다 */
  const handleHistoryMouseDown = (event: MouseEvent<HTMLUListElement>) => {
    event.preventDefault();
  };

  const handleHistoryRemove = (keyword: string) => {
    setHistory((prev) => removeSearchHistory(prev, keyword));
  };

  return (
    <div className="relative h-12.5 w-120">
      <form
        onSubmit={handleSubmit}
        onBlur={handleBlur}
        className={cn(
          'absolute inset-x-0 top-0 z-10 bg-light-gray',
          isHistoryVisible ? 'rounded-3xl pb-4' : 'rounded-full',
        )}
      >
        <div className="flex h-12.5 items-center gap-2.75 px-2.5">
          <Search
            className="size-7.5 shrink-0 p-0.5 text-text-primary"
            aria-hidden
          />
          <input
            name="query"
            defaultValue={defaultValue}
            placeholder="검색어를 입력하세요"
            aria-label="검색어"
            autoComplete="off"
            enterKeyHint="search"
            onFocus={handleOpenHistory}
            onClick={handleOpenHistory}
            onKeyDown={handleKeyDown}
            className="min-w-0 flex-1 bg-transparent text-caption text-text-primary outline-none placeholder:text-text-subtitle"
          />
        </div>
        {isHistoryVisible && (
          <ul
            aria-label="최근 검색어"
            className="pt-1.75"
            onMouseDown={handleHistoryMouseDown}
          >
            {history.map((keyword) => (
              <li
                key={keyword}
                className="flex h-10 items-center gap-4 pr-6.25 pl-12.75"
              >
                <button
                  type="button"
                  className="min-w-0 flex-1 truncate text-left text-caption text-text-subtitle"
                  onClick={() => search(keyword)}
                >
                  {keyword}
                </button>
                <button
                  type="button"
                  aria-label={`${keyword} 검색 기록 삭제`}
                  onClick={() => handleHistoryRemove(keyword)}
                >
                  <X className="size-6 text-text-primary" aria-hidden />
                </button>
              </li>
            ))}
          </ul>
        )}
      </form>
    </div>
  );
};

export default SearchBar;
