import { createFileRoute } from '@tanstack/react-router';
import SearchPage from '#/features/search/SearchPage';
import { validateSearchPageSearch } from '#/features/search/searchParams';

export const Route = createFileRoute('/')({
  validateSearch: validateSearchPageSearch,
  component: SearchPage,
});
