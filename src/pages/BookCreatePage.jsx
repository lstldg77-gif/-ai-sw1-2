import { useNavigate } from 'react-router-dom';
import BookForm from '../components/BookForm';
import PageHeader from '../components/PageHeader';
import { createBook } from '../lib/booksApi';

/** /books/new : 등록 */
export default function BookCreatePage() {
  const navigate = useNavigate();

  // BookForm 이 검증을 통과한 값으로 호출한다.
  // 실패하면 throw → BookForm 이 잡아서 에러를 화면에 표시한다.
  async function handleCreate(values) {
    const created = await createBook(values);
    navigate(`/books/${created.id}`, { state: { flash: '새 기록이 저장되었습니다.' } });
  }

  return (
    <>
      <PageHeader title="새 책 기록" description="읽은 책의 정보와 감상을 남겨보세요." />
      <BookForm onSubmit={handleCreate} onCancel={() => navigate('/books')} submitLabel="등록하기" />
    </>
  );
}
