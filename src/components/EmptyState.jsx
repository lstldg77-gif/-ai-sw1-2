/** 빈 상태 공통 UI. action 에 버튼 등을 넘길 수 있다. */
export default function EmptyState({
  icon = '📭',
  title = '표시할 데이터가 없습니다.',
  description,
  action,
}) {
  return (
    <div className="state state-empty">
      <div className="state-icon">{icon}</div>
      <p className="state-title">{title}</p>
      {description && <p className="state-desc">{description}</p>}
      {action && <div className="state-action">{action}</div>}
    </div>
  );
}
