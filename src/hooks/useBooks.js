import { useCallback, useEffect, useState } from 'react';
import { fetchBooks } from '../lib/booksApi';

/**
 * 책 목록을 불러오는 커스텀 훅.
 * - 마운트 시 1회 요청, refetch() 호출 시 재요청
 * - { books, loading, error } 세 가지 상태로 비동기 흐름을 표현
 */
export function useBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // reloadKey 가 바뀌면 useEffect 가 다시 실행된다 → "다시 시도" 구현
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    // 컴포넌트가 사라졌거나 새 요청이 시작된 뒤 도착한 "늦은 응답"을 무시하기 위한 플래그
    let ignore = false;

    setLoading(true);
    setError(null);

    fetchBooks()
      .then((data) => {
        if (!ignore) setBooks(data);
      })
      .catch((err) => {
        if (!ignore) setError(err);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    // cleanup: 다음 effect 실행 전 / 언마운트 시 호출
    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  const refetch = useCallback(() => setReloadKey((key) => key + 1), []);

  return { books, loading, error, refetch };
}
