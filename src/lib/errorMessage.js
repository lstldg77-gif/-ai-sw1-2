/** 다양한 에러 객체를 사용자가 이해할 수 있는 문장으로 바꿉니다. */
export function getErrorMessage(error) {
  if (!error) return '';
  const message = error.message || String(error);

  if (/Failed to fetch|NetworkError|Load failed/i.test(message)) {
    return '네트워크 연결을 확인해주세요.';
  }
  if (error.code === '42501' || /permission denied|row-level security/i.test(message)) {
    return '권한이 없어 요청이 거부되었습니다. (Supabase RLS 정책을 확인하세요)';
  }
  if (error.code === 'PGRST116') {
    return '대상 데이터를 찾을 수 없거나 수정 권한이 없습니다.';
  }
  if (error.code === '42P01' || error.code === 'PGRST205' || /does not exist|Could not find the table/i.test(message)) {
    return 'books 테이블이 없습니다. supabase/schema.sql 을 실행했는지 확인하세요.';
  }
  return message;
}
