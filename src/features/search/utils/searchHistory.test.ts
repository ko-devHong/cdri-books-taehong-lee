import { describe, expect, it } from 'vitest';
import { addSearchHistory, removeSearchHistory } from './searchHistory';

describe('addSearchHistory', () => {
  it('새 검색어를 맨 앞에 추가한다', () => {
    expect(addSearchHistory(['하루키'], '노르웨이 숲')).toEqual([
      '노르웨이 숲',
      '하루키',
    ]);
  });

  it('이미 있는 검색어는 중복 없이 맨 앞으로 옮긴다', () => {
    expect(addSearchHistory(['a', 'b', 'c'], 'c')).toEqual(['c', 'a', 'b']);
  });

  it('8개를 넘으면 가장 오래된 검색어를 지운다', () => {
    const history = ['8', '7', '6', '5', '4', '3', '2', '1'];

    expect(addSearchHistory(history, '9')).toEqual([
      '9',
      '8',
      '7',
      '6',
      '5',
      '4',
      '3',
      '2',
    ]);
  });
});

describe('removeSearchHistory', () => {
  it('선택한 검색어만 지운다', () => {
    expect(removeSearchHistory(['a', 'b', 'c'], 'b')).toEqual(['a', 'c']);
  });
});
