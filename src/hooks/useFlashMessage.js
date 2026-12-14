import { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

/**
 * 페이지 이동 시 navigate(path, { state: { flash: '메시지' } }) 로 전달한
 * 일회성 알림 메시지를 꺼내는 훅. (저장 성공 → 알림 표시)
 * 새로고침 시 다시 뜨지 않도록 history state 는 바로 비운다.
 */
export function useFlashMessage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [message, setMessage] = useState(location.state?.flash ?? null);

  useEffect(() => {
    if (location.state?.flash) {
      navigate(location.pathname + location.search, { replace: true, state: null });
    }
    // 마운트 시 1회만 실행
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const clear = useCallback(() => setMessage(null), []);

  return [message, clear];
}
