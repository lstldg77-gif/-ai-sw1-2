import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AsyncView from '../components/AsyncView';
import Button from '../components/Button';
import ErrorState from '../components/ErrorState';
import StarRating from '../components/StarRating';
import StatusBadge from '../components/StatusBadge';
import Toast from '../components/Toast';
import { useBookDetail } from '../hooks/useBookDetail';
import { useFlashMessage } from '../hooks/useFlashMessage';
import { deleteBook } from '../lib/booksApi';
import { formatDate } from '../lib/books';

/** /books/:id : 상세 조회 + 삭제 */
export default function BookDetailPage() {
  const { id } = useParams(); // 라우트 파라미터
  const navigate = useNavigate();
  const { book, loading, error, refetch } = useBookDetail(id);
  const [flash, clearFlash] = useFlashMessage(); // 등록/수정 성공 알림

  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState(null);

  async function handleDelete() {
    if (!window.confirm(`'${book.title}' 기록을 삭제할까요?`)) return;

    setDeleting(true);
    setDeleteError(null);
    try {
      await deleteBook(book.id);
      // 삭제 성공 → 목록으로 이동 (목록은 새로 마운트되며 최신 데이터를 다시 불러온다)
      navigate('/books', { replace: true, state: { flash: '기록이 삭제되었습니다.' } });
    } catch (err) {
      setDeleteError(err);
      setDeleting(false);
    }
  }

  return (
    <>
      {flash && <Toast message={flash} onClose={clearFlash} />}

      <div className="back-link">
        <Button to="/books" variant="ghost" size="sm">
          ← 목록으로
        </Button>
      </div>

      <AsyncView
        loading={loading}
        error={error}
        onRetry={refetch}
        loadingText="기록을 불러오는 중..."
        isEmpty={!book}
        emptyIcon="📕"
        emptyTitle="책을 찾을 수 없습니다."
        emptyDescription="삭제되었거나 존재하지 않는 기록입니다."
        emptyAction={<Button to="/books">목록으로 가기</Button>}
      >
        {() => (
          <article className="card detail">
            <div className="detail-meta">
              <StatusBadge status={book.status} />
              <StarRating value={book.rating} readOnly />
            </div>
            <h1 className="detail-title">{book.title}</h1>
            <p className="detail-author">{book.author}</p>

            <div className="detail-review">{book.review}</div>

            <p className="detail-date">
              작성 {formatDate(book.created_at)}
              {book.updated_at && book.updated_at !== book.created_at && (
                <> · 수정 {formatDate(book.updated_at)}</>
              )}
            </p>

            {deleteError && (
              <ErrorState compact title="삭제에 실패했습니다." error={deleteError} />
            )}

            <div className="detail-actions">
              <Button to={`/books/${book.id}/edit`} variant="secondary">
                수정
              </Button>
              <Button variant="danger" loading={deleting} onClick={handleDelete}>
                {deleting ? '삭제 중...' : '삭제'}
              </Button>
            </div>
          </article>
        )}
      </AsyncView>
    </>
  );
}
