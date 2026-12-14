import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

/**
 * 전역 테마(라이트/다크) 상태.
 * - 헤더의 토글 버튼이 바꾸고, 앱 전체 색상이 함께 바뀐다.
 * - localStorage 에 저장해서 새로고침해도 유지된다.
 */
const ThemeContext = createContext(null);
const STORAGE_KEY = 'book-log-theme';

function getInitialTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // localStorage 를 쓸 수 없는 환경이면 무시
  }
  // 저장된 값이 없으면 운영체제 설정을 따른다
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function ThemeProvider({ children }) {
  // 함수를 넘기면 첫 렌더링 때 한 번만 실행된다 (lazy initial state)
  const [theme, setTheme] = useState(getInitialTheme);

  // theme state 가 바뀔 때마다 <html data-theme="..."> 와 localStorage 를 동기화
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // 저장 실패는 무시
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  }, []);

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

/** 사용법: const { theme, toggleTheme } = useTheme(); */
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme 는 <ThemeProvider> 안에서만 사용할 수 있습니다.');
  return context;
}
