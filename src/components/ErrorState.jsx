import Button from './Button';
import { getErrorMessage } from '../lib/errorMessage';

/**
 * 에러 상태 공통 UI.
 * - onRetry 를 넘기면 "다시 시도" 버튼 표시
 * - compact: 폼 상단 등 좁은 영역용 작은 스타일
 */
export default function ErrorState({
  error,
  onRetry,
  title = '요청에 실패했습니다. 다시 시도하세요.',
  compact = false,
}) {
  return (
    <div className={`state state-error ${compact ? 'state-compact' : ''}`} role="alert">
      {!compact && <div className="state-icon">⚠️</div>}
      <p className="state-title">{title}</p>
      {error && <p className="state-desc">{getErrorMessage(error)}</p>}
      {onRetry && (
        <Button variant="secondary" size="sm" onClick={onRetry}>
          다시 시도
        </Button>
      )}
    </div>
  );
}
