import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import Toast from '../components/Toast';

/**
 * 전역 알림(Toast) 상태.
 *
 * 왜 전역인가?
 * - 알림은 "등록 페이지에서 띄우고 → 상세 페이지에서 보여야" 하는 등 페이지를 넘나든다.
 * - Provider 가 라우트(<Routes>) 바깥에 있으므로 페이지가 바뀌어도 알림 state 가 유지된다.
 * - 어느 컴포넌트든 props 전달(prop drilling) 없이 useToast() 로 바로 알림을 띄울 수 있다.
 */
const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]); // [{ id, message, type }]
  const nextId = useRef(0);

  const removeToast = useCallback((id) => {
    setToasts((list) => list.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback((message, type = 'success') => {
    nextId.current += 1;
    const id = nextId.current;
    setToasts((list) => [...list, { id, message, type }]);
  }, []);

  // value 객체를 memo 해서, toasts 가 바뀌어도 useToast() 를 쓰는 컴포넌트들이
  // 불필요하게 리렌더링되지 않게 한다. (showToast 는 항상 같은 함수)
  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="toast-container" aria-live="polite">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

/** 사용법: const { showToast } = useToast(); showToast('저장되었습니다.'); */
export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast 는 <ToastProvider> 안에서만 사용할 수 있습니다.');
  return context;
}
