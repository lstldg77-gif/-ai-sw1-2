/** 로딩 상태 공통 UI */
export default function Loading({ text = '불러오는 중...' }) {
  return (
    <div className="state state-loading" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      <p className="state-desc">{text}</p>
    </div>
  );
}
