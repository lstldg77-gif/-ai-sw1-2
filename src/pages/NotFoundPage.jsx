import { useLocation } from 'react-router-dom';
import Button from '../components/Button';
import EmptyState from '../components/EmptyState';

/** * : 정의되지 않은 모든 주소 */
export default function NotFoundPage() {
  const { pathname } = useLocation();
  return (
    <EmptyState
      icon="🧭"
      title="페이지를 찾을 수 없습니다. (404)"
      description={`'${pathname}' 은(는) 존재하지 않는 주소입니다.`}
      action={
        <>
          <Button to="/">홈으로</Button>{' '}
          <Button to="/books" variant="secondary">
            책 목록
          </Button>
        </>
      }
    />
  );
}
