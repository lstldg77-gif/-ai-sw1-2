import Input from './Input';
import Select from './Select';
import { SORT_OPTIONS, STATUS_OPTIONS } from '../lib/books';

const TABS = [{ value: 'all', label: '전체' }, ...STATUS_OPTIONS];

/**
 * 목록 필터 UI.
 * 필터 값 자체는 부모(BookListPage)가 state 로 가지고,
 * 이 컴포넌트는 값을 props 로 받아 보여주고 변경 이벤트만 위로 올린다. (상태 끌어올리기)
 */
export default function FilterBar({ status, onStatusChange, query, onQueryChange, sort, onSortChange, counts }) {
  return (
    <div className="filter-bar">
      <div className="tabs" role="tablist" aria-label="독서 상태 필터">
        {TABS.map((tab) => (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={status === tab.value}
            className={`tab ${status === tab.value ? 'tab-active' : ''}`}
            onClick={() => onStatusChange(tab.value)}
          >
            {tab.label}
            {counts && <span className="tab-count">{counts[tab.value] ?? 0}</span>}
          </button>
        ))}
      </div>
      <div className="filter-controls">
        <Input
          name="query"
          type="search"
          placeholder="제목 또는 저자 검색"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          aria-label="검색어"
        />
        <Select
          name="sort"
          options={SORT_OPTIONS}
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          aria-label="정렬"
        />
      </div>
    </div>
  );
}
