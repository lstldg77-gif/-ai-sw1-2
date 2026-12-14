# 학습 정리 노트 — "스스로 설명할 수 있어야 하는 것" 5가지

과제 목표 5개 항목에 대해, 이 프로젝트 코드를 근거로 답을 정리했습니다.
발표나 코드 리뷰 때 이 순서대로 설명하면 됩니다.

---

## 1. 컴포넌트는 왜 필요하고, 어떤 기준으로 쪼갰나?

**왜 필요한가:** 같은 UI를 여러 곳에서 다시 쓰고(재사용), 한 파일이 한 가지 책임만 갖게 해서(관심사 분리) 수정할 때 영향 범위를 줄이기 위해서입니다.

**쪼갠 기준 3가지**

| 기준 | 예시 |
| --- | --- |
| ① **라우트 단위인가?** → `pages/` | `BookListPage`, `BookDetailPage` … 데이터를 불러오고 상태를 조합하는 "조립자" |
| ② **두 번 이상 반복되는 UI인가?** → `components/` | `Button`, `Input`, `Card`, `StarRating`, `StatusBadge` |
| ③ **같은 패턴을 통일해야 하는가?** → 공통 컴포넌트 | 로딩/에러/빈 상태 → `Loading`, `ErrorState`, `EmptyState`, 그리고 이 셋을 고르는 `AsyncView` |

- `BookForm` 은 등록과 수정이 **같은 폼**을 쓰므로 하나로 만들고, "무엇을 저장할지"만 `onSubmit` prop 으로 다르게 받습니다.
- `Input`/`TextArea`/`Select` 는 라벨·에러 표시가 똑같으므로 `FormField` 로 공통 부분을 한 번 더 뽑았습니다.

---

## 2. props 와 state 의 차이, 상태는 어디에 두었나?

| | props | state |
| --- | --- | --- |
| 누가 소유? | 부모 | 컴포넌트 자신 |
| 변경 | 읽기 전용 | `setState` 로 변경 → 리렌더링 |
| 비유 | 함수의 매개변수 | 함수 안의 기억(메모리) |

**상태 위치 결정 원칙: "그 상태를 필요로 하는 컴포넌트들의 가장 가까운 공통 부모"**

- **필터 상태(`status`, `query`, `sort`)** → `BookListPage`
  `FilterBar` 는 값을 *보여주고* 변경 이벤트를 *위로 올리기만* 합니다(상태 끌어올리기). 왜냐하면 필터 값은 `FilterBar` 뿐 아니라 `BookList` 에 보여줄 목록 계산에도 필요하기 때문입니다.
  - 하향: `BookListPage --(status, query)--> FilterBar`
  - 상향: `FilterBar --onStatusChange(value)--> BookListPage`
- **폼 입력/에러/제출 중 상태** → `BookForm` (폼 안에서만 쓰임)
- **별점 hover 상태** → `StarRating` 내부 (그 컴포넌트만 알면 됨)
- **서버 데이터(`books`, `loading`, `error`)** → 커스텀 훅 `useBooks` (페이지가 호출)
- **계산 가능한 값은 state 로 만들지 않음** → `visibleBooks`, 통계 값은 `useMemo` 로 파생

---

## 3. useEffect 는 언제 실행되고, 데이터 요청과 어떤 관계인가?

`src/hooks/useBookDetail.js`

```js
useEffect(() => {
  let ignore = false;
  setLoading(true);
  fetchBook(id).then(data => { if (!ignore) setBook(data); }) ...
  return () => { ignore = true; };   // cleanup
}, [id, reloadKey]);
```

- **실행 시점:** 컴포넌트가 화면에 그려진 *후* (렌더링 → DOM 반영 → effect 실행)
- **의존성 `[id, reloadKey]`:**
  - 처음 마운트될 때 1회 실행
  - `/books/1 → /books/2` 처럼 **id 가 바뀌면** 다시 실행 → 새 데이터 요청
  - "다시 시도" 버튼 → `reloadKey + 1` → 다시 실행
- **왜 useEffect 에서 요청하나?** 렌더링 함수 본문은 "화면 계산"만 해야 하고, 네트워크 요청 같은 부수효과(side effect)는 렌더링 밖에서 해야 하기 때문입니다.
- **cleanup(`ignore = true`)의 역할:** 빠르게 id 가 바뀌거나 페이지를 떠났을 때, 이전 요청의 늦은 응답이 최신 상태를 덮어쓰는 것(race condition)을 막습니다.
- 개발 모드의 `React.StrictMode` 에서는 effect 가 2번 실행되는 것이 정상이며, cleanup 덕분에 문제가 없습니다.

---

## 4. 로딩 / 성공 / 실패 / 빈 상태를 UI 로 어떻게 표현했나?

모든 데이터 화면이 `AsyncView` 하나로 **같은 우선순위**를 따릅니다.

```
loading ──true──▶ <Loading />            (스피너)
   │false
error ───있음──▶ <ErrorState onRetry/>  ("요청에 실패했습니다. 다시 시도하세요." + 다시 시도)
   │없음
isEmpty ─true──▶ <EmptyState />          ("표시할 데이터가 없습니다.")
   │false
children() ────▶ 실제 데이터 화면        (성공)
```

- 페이지마다 `if (loading) ...` 을 따로 쓰지 않아서 **모든 화면의 모양과 문구가 일관**됩니다.
- `children` 을 **함수**로 받아서, 성공 상태일 때만 `book.title` 같은 코드가 실행되도록 했습니다.
- **쓰기 작업(등록/수정/삭제)** 의 상태도 표현합니다.
  - 진행 중: `Button loading` → 스피너 + 비활성화 + "저장 중..."
  - 실패: 폼 상단 `ErrorState compact` 로 이유 표시 (`lib/errorMessage.js` 가 네트워크/권한/테이블 없음을 한국어로 변환)
  - 성공: 페이지 이동 + `Toast` 알림

---

## 5. "하나의 기능"이 라우팅 → 컴포넌트 → 상태 → 이벤트 → 렌더링으로 연결되는 흐름

**예: 새 책 등록하기**

1. **라우팅** — 헤더의 "새 기록" `NavLink` 클릭 → URL `/books/new` → `App.jsx` 의 `<Route>` 가 `BookCreatePage` 렌더링
2. **컴포넌트** — `BookCreatePage` 가 `BookForm` 에 `onSubmit={handleCreate}` 를 props 로 전달
3. **상태** — `BookForm` 의 `values` state 가 각 `Input` 의 `value` 로 내려감 (controlled input)
4. **이벤트** — 키 입력 `onChange` → `setValues` → 리렌더링 → 입력창 + **미리보기 카드**가 동시에 바뀜
5. **이벤트** — 제출 `onSubmit` → `validateBook` 실패 시 `errors` state 갱신 → 필드 아래 에러 메시지 렌더링
6. **비동기** — 검증 통과 → `submitting=true`(버튼 비활성화) → `createBook()` 이 Supabase 에 insert
7. **라우팅** — 성공 → `navigate('/books/42', { state: { flash } })` → `BookDetailPage` 마운트
8. **useEffect** — `useBookDetail('42')` 가 데이터 요청 → 로딩 → 상세 화면 렌더링 + 토스트 "새 기록이 저장되었습니다."
9. 실패했다면 → `catch` 에서 `submitError` state 설정 → 폼 상단에 실패 메시지 렌더링

---

## 상태 변경 → 렌더링 변화 지점 (요구사항: 3곳 이상)

| # | 이벤트 | 바뀌는 state | 렌더링 변화 | 파일 |
| --- | --- | --- | --- | --- |
| 1 | 상태 탭 클릭 / 검색어 입력 / 정렬 변경 | `status`, `query`, `sort` | 카드 목록과 "N권 표시" 개수 | `BookListPage.jsx` |
| 2 | 폼 입력 | `values` | 오른쪽 미리보기 카드, 글자 수 | `BookForm.jsx` |
| 3 | 저장/삭제 성공 | 전역 `toasts` | 토스트 알림이 떴다가 3초 후 사라짐 | `ToastContext.jsx`, `Toast.jsx` |
| 4 | 별에 마우스 올림 / 클릭 | `hovered`, `rating` | 별 색칠 | `StarRating.jsx` |
| 5 | 제출 클릭 | `submitting` | 버튼 스피너 + 비활성화 | `BookForm.jsx` |
| 6 | 🌙/☀️ 버튼 클릭 | 전역 `theme` | 앱 전체 색상이 다크/라이트로 변경 | `ThemeContext.jsx`, `ThemeToggle.jsx` |

---

## ⭐ 보너스: 전역 상태(Context)는 언제, 왜 쓰나?

### 지역 상태 vs 전역 상태
| | 지역 상태 (`useState`) | 전역 상태 (`Context`) |
| --- | --- | --- |
| 범위 | 그 컴포넌트와 props 로 받은 자식 | Provider 아래의 **모든** 컴포넌트 |
| 예시 | 폼 입력값, 필터, 별점 hover | 알림, 테마, 로그인 사용자 |
| 판단 기준 | 한 화면에서만 쓰임 | **여러 페이지/멀리 떨어진 컴포넌트**가 함께 씀 |

> 모든 상태를 전역으로 올리지 않았습니다. 필터·폼처럼 한 페이지에서만 쓰는 상태는 그대로 지역 상태로 두고,
> "페이지를 넘나드는 것(알림)"과 "앱 전체에 영향을 주는 것(테마)"만 전역으로 올렸습니다.

### 1) 알림 — `src/contexts/ToastContext.jsx`
**도입 전 문제:** 등록 페이지에서 "저장되었습니다"를 띄우고 싶은데, 저장 직후 상세 페이지로 이동하면 등록 페이지가 사라지면서 그 페이지의 state 도 사라집니다.
그래서 이전에는 `navigate(path, { state: { flash } })` 로 메시지를 URL 이동 정보에 실어 보내고, 받는 페이지마다 꺼내서 `<Toast>` 를 직접 그려야 했습니다.

**도입 후:**
```jsx
// main.jsx — Provider 가 <BrowserRouter>(라우트) 바깥에 있음
<ToastProvider>
  <BrowserRouter><App /></BrowserRouter>
</ToastProvider>

// 어느 페이지에서든
const { showToast } = useToast();
showToast('새 기록이 저장되었습니다.');
navigate(`/books/${id}`);   // 페이지가 바뀌어도 알림은 그대로 보인다
```
- 알림 목록 state(`toasts`)는 **ToastProvider 가 소유** → 페이지가 언마운트돼도 살아 있음
- 받는 쪽 페이지는 알림에 대해 아무것도 몰라도 됨 (결합도 감소)
- 여러 알림이 동시에 뜨면 쌓여서 표시되고, 각자 3초 뒤 사라짐
- `value` 를 `useMemo` 로 감싸고 `showToast` 를 `useCallback` 으로 고정 → 알림이 추가돼도 `useToast()` 를 쓰는 페이지들은 불필요하게 리렌더링되지 않음

### 2) 테마 — `src/contexts/ThemeContext.jsx`
흐름: **클릭 → 전역 state 변경 → effect → DOM/저장소 동기화 → CSS 변수 전환**
1. 헤더의 `ThemeToggle` 클릭 → `toggleTheme()` → `theme` state 가 `'dark'` 로 변경
2. `useEffect([theme])` 실행 → `<html data-theme="dark">` 설정 + `localStorage` 저장
3. CSS 의 `:root[data-theme='dark']` 가 색상 변수(`--color-bg` 등)를 바꿔 **앱 전체 색이 한 번에** 바뀜
4. 새로고침 시 `useState(getInitialTheme)` 가 `localStorage` 값을 읽어 복원
   (`index.html` 의 작은 스크립트가 React 보다 먼저 적용해 흰 화면 깜빡임 방지)

`ThemeToggle` 은 props 를 하나도 받지 않습니다. `Layout → ThemeToggle` 으로 테마 값을 내려줄 필요 없이 `useTheme()` 으로 직접 꺼내 씁니다 — 이것이 **prop drilling 해결**입니다.
