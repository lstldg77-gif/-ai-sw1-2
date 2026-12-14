import { supabase, isSupabaseConfigured } from './supabaseClient';

// 원격 데이터(Supabase) 접근은 이 파일에만 모아 둡니다.
// 컴포넌트/훅은 "어떻게 저장되는지"를 몰라도 되고, 함수만 호출합니다.

const TABLE = 'books';

function getClient() {
  if (!isSupabaseConfigured) {
    throw new Error(
      'Supabase 환경변수(VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY)가 설정되지 않았습니다.'
    );
  }
  return supabase;
}

// 폼 값 → DB 행(row) 형태로 정리
function toRow(values) {
  return {
    title: values.title.trim(),
    author: values.author.trim(),
    rating: Number(values.rating),
    status: values.status,
    review: values.review.trim(),
  };
}

/** 목록 조회 (최신순) */
export async function fetchBooks() {
  const { data, error } = await getClient()
    .from(TABLE)
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

/** 상세 조회 - 없으면 null 반환 */
export async function fetchBook(id) {
  const { data, error } = await getClient()
    .from(TABLE)
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) throw error;
  return data;
}

/** 등록 - 생성된 행을 반환 (상세 페이지로 이동할 때 id 필요) */
export async function createBook(values) {
  const { data, error } = await getClient()
    .from(TABLE)
    .insert(toRow(values))
    .select()
    .single();

  if (error) throw error;
  return data;
}

/** 수정 */
export async function updateBook(id, values) {
  const { data, error } = await getClient()
    .from(TABLE)
    .update({ ...toRow(values), updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

/** 삭제 - 실제로 지워진 행이 없으면(권한 문제 등) 에러로 처리 */
export async function deleteBook(id) {
  const { data, error } = await getClient()
    .from(TABLE)
    .delete()
    .eq('id', id)
    .select();

  if (error) throw error;
  if (!data || data.length === 0) {
    throw new Error('삭제할 데이터를 찾지 못했거나 삭제 권한이 없습니다.');
  }
}
