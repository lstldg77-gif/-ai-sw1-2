import BookCard from './BookCard';

/** 책 배열을 카드 그리드로 렌더링 */
export default function BookList({ books }) {
  return (
    <ul className="book-grid">
      {books.map((book) => (
        <li key={book.id}>
          <BookCard book={book} to={`/books/${book.id}`} />
        </li>
      ))}
    </ul>
  );
}
