import { useEffect, useRef } from 'react';

const ICONS = { success: '✅', error: '⚠️', info: 'ℹ️' };

/**
 * 잠깐 떴다 사라지는 알림 하나.
 * duration(ms) 후 onClose 를 호출 → ToastProvider 의 목록에서 제거되어 사라진다.
 */
export default function Toast({ message, type = 'success', duration = 3000, onClose }) {
  // 부모가 렌더링될 때마다 onClose 가 새 함수가 되어도 타이머가 재시작되지 않도록 ref 에 보관
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!duration) return undefined;
    const timer = setTimeout(() => onCloseRef.current(), duration);
    return () => clearTimeout(timer);
  }, [message, duration]);

  return (
    <div className={`toast toast-${type}`} role={type === 'error' ? 'alert' : 'status'}>
      <span>
        {ICONS[type] ?? ICONS.info} {message}
      </span>
      <button type="button" className="toast-close" onClick={onClose} aria-label="알림 닫기">
        ×
      </button>
    </div>
  );
}
