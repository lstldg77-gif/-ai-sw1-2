// 책 데이터와 관련된 상수 · 순수 함수 (React와 무관 → 테스트/재사용 쉬움)

export const STATUS_OPTIONS = [
  { value: 'wish', label: '읽고 싶은 책' },
  { value: 'reading', label: '읽는 중' },
  { value: 'done', label: '다 읽음' },
];

export const SORT_OPTIONS = [
  { value: 'latest', label: '최신순' },
  { value: 'oldest', label: '오래된순' },
  { value: 'rating', label: '별점 높은순' },
  { value: 'title', label: '제목순' },
];

export function getStatusLabel(status) {
  return STATUS_OPTIONS.find((option) => option.value === status)?.label ?? status;
}

/** 필터(상태/검색어) + 정렬을 적용한 새 배열 반환 */
export function filterAndSortBooks(books, { status, query, sort }) {
  const keyword = query.trim().toLowerCase();

  const filtered = books.filter((book) => {
    const matchStatus = status === 'all' || book.status === status;
    const matchQuery =
      !keyword ||
      book.title.toLowerCase().includes(keyword) ||
      book.author.toLowerCase().includes(keyword);
    return matchStatus && matchQuery;
  });

  const sorted = [...filtered];
  switch (sort) {
    case 'oldest':
      sorted.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
      break;
    case 'rating':
      sorted.sort((a, b) => b.rating - a.rating);
      break;
    case 'title':
      sorted.sort((a, b) => a.title.localeCompare(b.title, 'ko'));
      break;
    default:
      sorted.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  }
  return sorted;
}

export function formatDate(value) {
  if (!value) return '';
  return new Date(value).toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
