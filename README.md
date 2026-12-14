# 📚 북로그 (Book Log)

읽은 책의 **제목 · 저자 · 별점 · 독서 상태 · 감상평**을 기록하는 React SPA입니다.
Supabase를 원격 DB로 사용하며, 책 기록 1종류에 대한 **등록 / 조회 / 수정 / 삭제(CRUD)** 를 제공합니다.

- 배포 URL: https://book-log-ai-sw1-2.vercel.app
- GitHub: https://github.com/lstldg77-gif/-ai-sw1-2

---

## 🛠 기술 스택

| 구분 | 사용 기술 |
| --- | --- |
| UI 라이브러리 | React 18 (함수 컴포넌트 + Hooks) |
| 빌드 도구 | Vite 5 |
| 라우팅 | React Router v6 |
| 백엔드(BaaS) | Supabase (PostgreSQL + `@supabase/supabase-js`) |
| 스타일링 | 순수 CSS (`src/index.css`) |
| 언어 | JavaScript (JSX) |
| 배포 | Vercel (또는 Netlify) |

---

## 🧭 라우트 (7개)

| 경로 | 페이지 | 설명 |
| --- | --- | --- |
| `/` | HomePage | 서비스 소개 + 최근 기록 3개 |
| `/books` | BookListPage | 목록 + 상태 필터 / 검색 / 정렬 |
| `/books/new` | BookCreatePage | 등록 폼 |
| `/books/:id` | BookDetailPage | 상세 조회 + 삭제 |
| `/books/:id/edit` | BookEditPage | 수정 폼 |
| `/stats` | StatsPage | 독서 통계 |
| `*` | NotFoundPage | 잘못된 주소 (404) |

---

## 📁 폴더 구조

```
book-log/
├─ public/_redirects        # Netlify SPA 새로고침 대응
├─ supabase/schema.sql      # 테이블 + 정책 생성 SQL
├─ src/
│  ├─ main.jsx              # 진입점 (BrowserRouter)
│  ├─ App.jsx               # 라우트 정의
│  ├─ index.css
│  ├─ pages/                # 라우트 단위 화면 (데이터 + 상태 조합)
│  │  ├─ HomePage.jsx  BookListPage.jsx  BookDetailPage.jsx
│  │  ├─ BookCreatePage.jsx  BookEditPage.jsx  StatsPage.jsx  NotFoundPage.jsx
│  ├─ components/           # 재사용 UI 컴포넌트 (props 로 표시/동작 변경)
│  │  ├─ Layout.jsx         # 공통 헤더/네비게이션 + <Outlet/>
│  │  ├─ Button  Card  Input  TextArea  Select  FormField
│  │  ├─ Loading  ErrorState  EmptyState  AsyncView  Toast
│  │  ├─ PageHeader  StarRating  StatusBadge  StatCard  ThemeToggle
│  │  └─ BookCard  BookList  BookForm  FilterBar
│  ├─ contexts/             # 전역 상태 (보너스 과제)
│  │  ├─ ToastContext.jsx   # 전역 알림: useToast().showToast()
│  │  └─ ThemeContext.jsx   # 라이트/다크 테마: useTheme()
│  ├─ hooks/                # 커스텀 훅
│  │  ├─ useBooks.js        # 목록 조회 (loading/error/refetch)
│  │  └─ useBookDetail.js   # id 로 상세 조회
│  └─ lib/                  # React 와 무관한 로직
│     ├─ supabaseClient.js  # Supabase 클라이언트 생성
│     ├─ booksApi.js        # CRUD 함수
│     ├─ validateBook.js    # 폼 유효성 검증
│     ├─ books.js           # 상수, 필터/정렬, 날짜 포맷
│     └─ errorMessage.js    # 에러 → 사용자 메시지 변환
├─ .env.example             # 환경변수 예시 (.env 는 git 에 올리지 않음)
└─ vercel.json              # Vercel SPA 새로고침 대응
```

---

## 🚀 로컬 실행 방법

### 0) 준비물
- [Node.js](https://nodejs.org) 18 이상 (LTS 권장) → 설치 후 `node -v` 로 확인
- [Supabase](https://supabase.com) 계정

### 1) Supabase 프로젝트 & 테이블 만들기
1. Supabase 대시보드에서 **New project** 생성
2. 왼쪽 메뉴 **SQL Editor** → `supabase/schema.sql` 내용 전체를 붙여넣고 **Run**
3. **Table Editor** 에서 `books` 테이블과 샘플 데이터 3개가 보이면 성공
4. **Project Settings → API** (또는 상단 **Connect**) 에서 아래 두 값을 복사
   - Project URL
   - `anon` public key (또는 publishable key)

### 2) 환경변수 설정
```bash
cp .env.example .env      # Windows PowerShell: copy .env.example .env
```
`.env` 파일을 열어 실제 값으로 교체합니다.
```
VITE_SUPABASE_URL=https://xxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
```
> `.env` 는 `.gitignore` 에 포함되어 있어 GitHub 에 올라가지 않습니다.

### 3) 설치 & 실행
```bash
npm install
npm run dev        # http://localhost:5173
```

### 4) 프로덕션 빌드 확인 (선택)
```bash
npm run build
npm run preview
```

---

## ☁️ 배포 (Vercel)

1. GitHub 에 레포지토리를 만들고 push (`.env` 가 올라가지 않았는지 꼭 확인)
2. [vercel.com](https://vercel.com) → **Add New → Project** → 레포 선택
3. Framework Preset: **Vite** (자동 인식), Build Command `npm run build`, Output `dist`
4. **Environment Variables** 에 두 개 등록 ⚠️ 빠지면 배포 사이트에서 데이터가 안 뜸
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. **Deploy** → 발급된 URL 에서 목록/상세/등록/수정/삭제 동작 확인
6. 환경변수를 나중에 추가·변경했다면 **Redeploy** 해야 반영됩니다. (Vite 는 빌드 시점에 값을 주입)

> `vercel.json` 의 rewrite 설정 덕분에 `/books/3` 같은 주소에서 새로고침해도 404 가 나지 않습니다.
> Netlify 를 쓸 경우 `public/_redirects` 가 같은 역할을 합니다.

---

## ✅ 요구사항 체크리스트

| 요구사항 | 구현 위치 |
| --- | --- |
| 라우트 5개 이상 + 목록/상세 + 404 | `App.jsx` (7개) |
| 공통 레이아웃(헤더/네비) | `components/Layout.jsx` |
| 재사용 컴포넌트 8개 이상 | `components/` (21개) |
| 로딩/에러/빈 상태 통일 | `AsyncView` → `Loading` / `ErrorState` / `EmptyState` |
| 커스텀 훅 분리 | `useBooks`, `useBookDetail(id)`, `useToast`, `useTheme` |
| Supabase 원격 CRUD | `lib/booksApi.js` |
| 폼 검증 + 에러 표시 + 제출 중 상태 + 실패 표시 | `components/BookForm.jsx`, `lib/validateBook.js` |
| 상태 변경 → 렌더링 변화 (3곳 이상) | ① 필터/검색/정렬 → 목록 변경 ② 폼 입력 → 미리보기 카드 변경 ③ 저장·삭제 성공 → 토스트 알림 ④ 별점 hover/클릭 → 별 표시 변경 |
| `.env` 비공개 | `.gitignore` |
| ⭐ 보너스: 전역 상태 (알림) | `contexts/ToastContext.jsx` — 어느 컴포넌트에서든 `showToast()`, 페이지 이동 후에도 알림 유지 |
| ⭐ 보너스: 전역 상태 (테마) | `contexts/ThemeContext.jsx` — 헤더 🌙/☀️ 버튼으로 다크 모드, `localStorage` 저장 |

## 🧪 동작 시나리오

- `/books` 진입 → 스피너 → 카드 목록 / 데이터 0개면 "표시할 데이터가 없습니다."
- 네트워크 차단 등 실패 시 → "요청에 실패했습니다. 다시 시도하세요." + **다시 시도** 버튼
- 카드 클릭 → `/books/3` 상세
- `/books/new` 에서 빈 값으로 제출 → 필드별 에러 메시지, 제출 불가
- 정상 제출 → 버튼이 "저장 중..." 으로 비활성화 → 상세 페이지로 이동 + "새 기록이 저장되었습니다." 알림
- 상세에서 삭제 → 확인창 → 목록으로 이동 + "기록이 삭제되었습니다." 알림
- `/asdf` → 404 페이지
