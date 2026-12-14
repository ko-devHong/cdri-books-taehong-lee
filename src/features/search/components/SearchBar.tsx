import { Search } from 'lucide-react';
import type { FC, SubmitEvent } from 'react';

interface SearchBarProps {
  defaultValue?: string;
  onSearch: (keyword: string) => void;
}

/**
 * @description 검색어 입력창. Enter를 누르면 앞뒤 공백을 뺀 검색어로 검색하고, 비어 있으면 검색하지 않는다
 */
const SearchBar: FC<SearchBarProps> = ({ defaultValue, onSearch }) => {
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const keyword = new FormData(event.currentTarget)
      .get('query')
      ?.toString()
      .trim();

    if (!keyword) {
      return;
    }

    onSearch(keyword);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex h-12.5 w-120 items-center gap-2.75 rounded-full bg-light-gray p-2.5"
    >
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
        className="min-w-0 flex-1 bg-transparent text-caption text-text-primary outline-none placeholder:text-text-subtitle"
      />
    </form>
  );
};

export default SearchBar;
