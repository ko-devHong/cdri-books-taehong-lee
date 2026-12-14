import { X } from 'lucide-react';
import { type FC, type SubmitEvent, useState } from 'react';
import { Button } from '#/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '#/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '#/components/ui/select';
import {
  DETAIL_SEARCH_TARGET_LABELS,
  type DetailSearchTarget,
  isDetailSearchTarget,
} from '../searchParams';

interface DetailSearchParams {
  target: DetailSearchTarget;
  keyword: string;
}

interface DetailSearchPopoverProps {
  /** 지금 적용된 상세 검색 조건. 팝업을 열 때 이 값으로 채운다 */
  defaultTarget?: DetailSearchTarget;
  defaultKeyword?: string;
  onSearch: (params: DetailSearchParams) => void;
}

const DETAIL_SEARCH_TARGETS = Object.keys(
  DETAIL_SEARCH_TARGET_LABELS,
) as DetailSearchTarget[];

/**
 * @description 상세검색 버튼과 버튼 아래에 열리는 팝업.
 * 조건(제목·저자명·출판사)과 검색어를 고르고 검색하기를 누르면 팝업을 닫고 그 조건으로 검색한다
 */
const DetailSearchPopover: FC<DetailSearchPopoverProps> = ({
  defaultTarget,
  defaultKeyword,
  onSearch,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [target, setTarget] = useState<DetailSearchTarget>('title');

  /** 열 때마다 지금 적용된 조건으로 다시 채운다. 전체 검색을 하면 조건이 없으므로 제목으로 초기화된다 */
  const handleOpenChange = (open: boolean) => {
    if (open) {
      setTarget(defaultTarget ?? 'title');
    }
    setIsOpen(open);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleTargetChange = (value: string) => {
    if (isDetailSearchTarget(value)) {
      setTarget(value);
    }
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const keyword = new FormData(event.currentTarget)
      .get('keyword')
      ?.toString()
      .trim();

    if (!keyword) {
      return;
    }

    setIsOpen(false);
    onSearch({ target, keyword });
  };

  return (
    <Popover open={isOpen} onOpenChange={handleOpenChange}>
      <PopoverTrigger className="rounded-lg border border-text-subtitle p-2.5 text-body2 text-text-subtitle">
        상세검색
      </PopoverTrigger>
      {/* 피그마 프로토타입: 열 때 위에서 들어오고 닫을 때 위로 나간다 (Ease out, 300ms) */}
      <PopoverContent
        sideOffset={15}
        className="relative w-90 rounded-lg border-0 px-6 pt-9 pb-9 shadow-[0_4px_14px_6px_rgba(151,151,151,0.15)] duration-300 ease-out"
      >
        <button
          type="button"
          aria-label="상세 검색 닫기"
          className="absolute top-2 right-2"
          onClick={handleClose}
        >
          <X className="size-5 text-ui-gray" aria-hidden />
        </button>
        <form onSubmit={handleSubmit}>
          <div className="flex gap-1">
            <Select value={target} onValueChange={handleTargetChange}>
              <SelectTrigger
                aria-label="검색 조건"
                className="w-25 rounded-none border-0 border-divider border-b px-2 text-body2-bold text-text-primary shadow-none focus-visible:ring-0 [&_svg]:size-5 [&_svg]:opacity-100 [&_svg:not([class*='text-'])]:text-ui-gray"
              >
                {/* 펼친 목록에서는 고른 조건을 빼고 보여 주므로, 선택값 글자는 직접 넣는다 */}
                <SelectValue>{DETAIL_SEARCH_TARGET_LABELS[target]}</SelectValue>
              </SelectTrigger>
              <SelectContent
                position="popper"
                className="min-w-25 rounded-none border-0 shadow-[0_0_4px_0_rgba(0,0,0,0.25)]"
              >
                {DETAIL_SEARCH_TARGETS.filter((value) => value !== target).map(
                  (value) => (
                    <SelectItem
                      key={value}
                      value={value}
                      className="rounded-none py-0.75 text-body2 text-text-subtitle leading-5.5"
                    >
                      {DETAIL_SEARCH_TARGET_LABELS[value]}
                    </SelectItem>
                  ),
                )}
              </SelectContent>
            </Select>
            <input
              name="keyword"
              defaultValue={defaultKeyword}
              placeholder="검색어 입력"
              aria-label="상세 검색어"
              autoComplete="off"
              className="h-9 min-w-0 flex-1 border-primary border-b px-2.5 text-body2 text-text-primary leading-5.5 outline-none placeholder:text-text-subtitle"
            />
          </div>
          <Button
            type="submit"
            className="mt-4 h-9 w-full rounded-lg text-body2 leading-5.5"
          >
            검색하기
          </Button>
        </form>
      </PopoverContent>
    </Popover>
  );
};

export type { DetailSearchParams };
export default DetailSearchPopover;
