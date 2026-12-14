import { useMemo } from 'react';
import AsyncView from '../components/AsyncView';
import Button from '../components/Button';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import { useBooks } from '../hooks/useBooks';
import { STATUS_OPTIONS } from '../lib/books';

/** /stats : 같은 useBooks 훅을 재사용해 통계를 계산 */
export default function StatsPage() {
  const { books, loading, error, refetch } = useBooks();

  // 서버에서 받은 books 로부터 "계산 가능한 값"은 state 로 따로 두지 않고 파생시킨다
  const stats = useMemo(() => {
    const total = books.length;
    const average = total ? books.reduce((sum, b) => sum + b.rating, 0) / total : 0;
    const byStatus = STATUS_OPTIONS.map((option) => ({
      ...option,
      count: books.filter((b) => b.status === option.value).length,
    }));
    const byRating = [5, 4, 3, 2, 1].map((score) => ({
      score,
      count: books.filter((b) => b.rating === score).length,
    }));
    return { total, average, byStatus, byRating };
  }, [books]);

  return (
    <>
      <PageHeader title="독서 통계" description="기록을 숫자로 돌아봅니다." />
      <AsyncView
        loading={loading}
        error={error}
        onRetry={refetch}
        loadingText="통계를 계산하는 중..."
        isEmpty={books.length === 0}
        emptyIcon="📊"
        emptyTitle="표시할 데이터가 없습니다."
        emptyDescription="책을 기록하면 통계가 표시됩니다."
        emptyAction={<Button to="/books/new">책 기록하기</Button>}
      >
        {() => (
          <>
            <div className="stat-grid">
              <StatCard label="전체 기록" value={stats.total} unit="권" accent />
              <StatCard label="평균 별점" value={stats.average.toFixed(1)} unit="점" />
              {stats.byStatus.map((s) => (
                <StatCard key={s.value} label={s.label} value={s.count} unit="권" />
              ))}
            </div>

            <div className="card">
              <h2 className="section-title">별점 분포</h2>
              <ul className="bar-chart">
                {stats.byRating.map(({ score, count }) => (
                  <li key={score} className="bar-row">
                    <span className="bar-label">{'★'.repeat(score)}</span>
                    <span className="bar-track">
                      <span
                        className="bar-fill"
                        style={{ width: `${stats.total ? (count / stats.total) * 100 : 0}%` }}
                      />
                    </span>
                    <span className="bar-count">{count}권</span>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
      </AsyncView>
    </>
  );
}
