import { useCallback, useEffect, useState } from 'react';
import { fetchBook } from '../lib/booksApi';

/**
 * 라우트 파라미터 id 로 책 한 권을 불러오는 커스텀 훅.
 * 의존성 배열에 id 가 있으므로 /books/1 → /books/2 로 이동하면 자동으로 다시 요청한다.
 */
export function useBookDetail(id) {
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;

    // /books/abc 처럼 숫자가 아닌 id 는 요청하지 않고 "없음" 처리
    if (!/^\d+$/.test(String(id))) {
      setBook(null);
      setError(null);
      setLoading(false);
      return undefined;
    }

    setLoading(true);
    setError(null);

    fetchBook(id)
      .then((data) => {
        if (!ignore) setBook(data);
      })
      .catch((err) => {
        if (!ignore) setError(err);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id, reloadKey]);

  const refetch = useCallback(() => setReloadKey((key) => key + 1), []);

  return { book, loading, error, refetch };
}
