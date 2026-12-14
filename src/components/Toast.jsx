import { useEffect } from 'react';

/**
 * 잠깐 떴다 사라지는 알림.
 * duration(ms) 후 onClose 를 호출 → 부모의 message state 가 null 이 되어 사라진다.
 */
export default function Toast({ message, type = 'success', duration = 3000, onClose }) {
  useEffect(() => {
    if (!duration) return undefined;
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [message, duration, onClose]);

  return (
    <div className={`toast toast-${type}`} role="status">
      <span>{type === 'success' ? '✅' : 'ℹ️'} {message}</span>
      <button type="button" className="toast-close" onClick={onClose} aria-label="알림 닫기">
        ×
      </button>
    </div>
  );
}
