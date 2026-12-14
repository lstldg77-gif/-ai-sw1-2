import { useNavigate } from 'react-router-dom';
import BookForm from '../components/BookForm';
import PageHeader from '../components/PageHeader';
import { useToast } from '../contexts/ToastContext';
import { createBook } from '../lib/booksApi';

/** /books/new : 등록 */
export default function BookCreatePage() {
  const navigate = useNavigate();
  const { showToast } = useToast(); // 전역 알림

  // BookForm 이 검증을 통과한 값으로 호출한다.
  // 실패하면 throw → BookForm 이 잡아서 에러를 화면에 표시한다.
  async function handleCreate(values) {
    const created = await createBook(values);
    showToast('새 기록이 저장되었습니다.'); // 페이지가 바뀌어도 알림은 유지된다
    navigate(`/books/${created.id}`);
  }

  return (
    <>
      <PageHeader title="새 책 기록" description="읽은 책의 정보와 감상을 남겨보세요." />
      <BookForm onSubmit={handleCreate} onCancel={() => navigate('/books')} submitLabel="등록하기" />
    </>
  );
}
