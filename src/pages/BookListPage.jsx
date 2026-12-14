import { useMemo, useState } from 'react';
import AsyncView from '../components/AsyncView';
import BookList from '../components/BookList';
import Button from '../components/Button';
import EmptyState from '../components/EmptyState';
import FilterBar from '../components/FilterBar';
import PageHeader from '../components/PageHeader';
import Toast from '../components/Toast';
import { useBooks } from '../hooks/useBooks';
import { useFlashMessage } from '../hooks/useFlashMessage';
import { filterAndSortBooks } from '../lib/books';

/** /books : 목록 + 필터/검색/정렬 */
export default function BookListPage() {
  // 서버 데이터 상태 (커스텀 훅)
  const { books, loading, error, refetch } = useBooks();
  // 삭제 후 이동해 왔을 때의 알림 메시지
  const [flash, clearFlash] = useFlashMessage();

  // UI 상태 (이 페이지에서만 쓰므로 페이지에 둔다)
  const [status, setStatus] = useState('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('latest');

  // 필터 변경 → visibleBooks 재계산 → 목록 렌더링 변경
  const visibleBooks = useMemo(
    () => filterAndSortBooks(books, { status, query, sort }),
    [books, status, query, sort]
  );

  // 탭에 표시할 상태별 개수
  const counts = useMemo(() => {
    const result = { all: books.length, wish: 0, reading: 0, done: 0 };
    books.forEach((book) => {
      result[book.status] = (result[book.status] ?? 0) + 1;
    });
    return result;
  }, [books]);

  function resetFilters() {
    setStatus('all');
    setQuery('');
    setSort('latest');
  }

  return (
    <>
      {flash && <Toast message={flash} onClose={clearFlash} />}

      <PageHeader
        title="책 목록"
        description="지금까지 기록한 책을 모아 봅니다."
        actions={<Button to="/books/new">+ 새 기록</Button>}
      />

      <AsyncView
        loading={loading}
        error={error}
        onRetry={refetch}
        loadingText="책 목록을 불러오는 중..."
        isEmpty={books.length === 0}
        emptyTitle="표시할 데이터가 없습니다."
        emptyDescription="아직 기록한 책이 없어요. 첫 번째 책을 기록해보세요."
        emptyAction={<Button to="/books/new">책 기록하기</Button>}
      >
        {() => (
          <>
            <FilterBar
              status={status}
              onStatusChange={setStatus}
              query={query}
              onQueryChange={setQuery}
              sort={sort}
              onSortChange={setSort}
              counts={counts}
            />
            <p className="result-count">
              전체 {books.length}권 중 <strong>{visibleBooks.length}권</strong> 표시
            </p>
            {visibleBooks.length === 0 ? (
              <EmptyState
                icon="🔍"
                title="조건에 맞는 책이 없습니다."
                description="검색어나 필터를 바꿔보세요."
                action={
                  <Button variant="secondary" onClick={resetFilters}>
                    필터 초기화
                  </Button>
                }
              />
            ) : (
              <BookList books={visibleBooks} />
            )}
          </>
        )}
      </AsyncView>
    </>
  );
}
