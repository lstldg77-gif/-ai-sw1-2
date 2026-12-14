import Loading from './Loading';
import ErrorState from './ErrorState';
import EmptyState from './EmptyState';

/**
 * 비동기 화면의 4가지 상태(로딩 / 실패 / 빈 데이터 / 성공)를
 * 모든 페이지에서 같은 우선순위 · 같은 UI로 처리하기 위한 컴포넌트.
 *
 * children 은 함수로 넘긴다: 성공했을 때만 호출되므로
 * 데이터가 null 인 상태에서 book.title 같은 접근으로 에러가 나지 않는다.
 */
export default function AsyncView({
  loading,
  error,
  isEmpty = false,
  onRetry,
  loadingText,
  emptyIcon,
  emptyTitle,
  emptyDescription,
  emptyAction,
  children,
}) {
  if (loading) return <Loading text={loadingText} />;
  if (error) return <ErrorState error={error} onRetry={onRetry} />;
  if (isEmpty) {
    return (
      <EmptyState
        icon={emptyIcon}
        title={emptyTitle}
        description={emptyDescription}
        action={emptyAction}
      />
    );
  }
  return typeof children === 'function' ? children() : children;
}
