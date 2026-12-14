import { createClient } from '@supabase/supabase-js';

// Vite는 VITE_ 로 시작하는 환경변수만 브라우저 코드에 노출합니다.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// 환경변수가 빠진 채 배포되면 앱 전체가 깨지지 않도록,
// 클라이언트를 만들지 않고 "설정 누락" 상태를 UI에서 알려줍니다.
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseKey)
  : null;
