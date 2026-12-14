import { useNavigate, useParams } from 'react-router-dom';
import AsyncView from '../components/AsyncView';
import BookForm from '../components/BookForm';
import Button from '../components/Button';
import PageHeader from '../components/PageHeader';
import { useToast } from '../contexts/ToastContext';
import { useBookDetail } from '../hooks/useBookDetail';
import { updateBook } from '../lib/booksApi';

/** /books/:id/edit : 기존 데이터를 불러와 폼에 채운 뒤 수정 */
export default function BookEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { book, loading, error, refetch } = useBookDetail(id);

  async function handleUpdate(values) {
    await updateBook(id, values);
    showToast('수정 내용이 저장되었습니다.');
    navigate(`/books/${id}`, { replace: true });
  }

  return (
    <>
      <PageHeader title="기록 수정" description="내용을 고친 뒤 저장하세요." />
      <AsyncView
        loading={loading}
        error={error}
        onRetry={refetch}
        loadingText="기존 기록을 불러오는 중..."
        isEmpty={!book}
        emptyIcon="📕"
        emptyTitle="수정할 책을 찾을 수 없습니다."
        emptyAction={<Button to="/books">목록으로 가기</Button>}
      >
        {() => (
          // key: 다른 책으로 바뀌면 폼 state 를 새로 초기화
          <BookForm
            key={book.id}
            initialValues={book}
            onSubmit={handleUpdate}
            onCancel={() => navigate(`/books/${id}`)}
            submitLabel="수정 완료"
          />
        )}
      </AsyncView>
    </>
  );
}
