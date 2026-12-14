import AsyncView from '../components/AsyncView';
import BookList from '../components/BookList';
import Button from '../components/Button';
import { useBooks } from '../hooks/useBooks';

/** / : 서비스 소개 + 최근 기록 3개 */
export default function HomePage() {
  const { books, loading, error, refetch } = useBooks();
  const recentBooks = books.slice(0, 3);

  return (
    <>
      <section className="hero">
        <h1 className="hero-title">읽은 책을 기록하고, 다시 꺼내 보세요.</h1>
        <p className="hero-desc">
          북로그는 책 제목, 별점, 감상평을 남기는 나만의 독서 기록장입니다.
        </p>
        <div className="hero-actions">
          <Button to="/books/new">+ 새 책 기록하기</Button>
          <Button to="/books" variant="secondary">
            전체 목록 보기
          </Button>
        </div>
      </section>

      <section>
        <h2 className="section-title">최근 기록</h2>
        <AsyncView
          loading={loading}
          error={error}
          onRetry={refetch}
          isEmpty={books.length === 0}
          emptyTitle="표시할 데이터가 없습니다."
          emptyDescription="첫 번째 책을 기록해보세요."
          emptyAction={<Button to="/books/new">책 기록하기</Button>}
        >
          {() => <BookList books={recentBooks} />}
        </AsyncView>
      </section>
    </>
  );
}
