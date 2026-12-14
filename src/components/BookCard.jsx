import Card from './Card';
import StarRating from './StarRating';
import StatusBadge from './StatusBadge';
import { formatDate } from '../lib/books';

/**
 * 책 한 권 요약 카드.
 * - to 가 있으면 상세로 이동하는 링크 카드 (목록)
 * - 없으면 표시 전용 (폼 미리보기)
 */
export default function BookCard({ book, to }) {
  return (
    <Card to={to} className="book-card">
      <div className="book-card-top">
        <StatusBadge status={book.status} />
        <StarRating value={Number(book.rating)} readOnly size="sm" />
      </div>
      <h3 className="book-card-title">{book.title || '제목을 입력하세요'}</h3>
      <p className="book-card-author">{book.author || '저자'}</p>
      <p className="book-card-review">{book.review || '감상평이 여기에 표시됩니다.'}</p>
      {book.created_at && <p className="book-card-date">{formatDate(book.created_at)}</p>}
    </Card>
  );
}
