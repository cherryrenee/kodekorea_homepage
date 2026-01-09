-- inquiries 테이블의 삭제 정책 추가
-- 기존 정책이 있다면 삭제하고 새로 만듭니다.

-- (만약 admin 인증을 RLS로 구현했다면 using 절에 auth.uid() 체크가 필요하지만, 
--  현재는 클라이언트 사이드 비밀번호 인증을 쓰고 있으므로, 
--  누구나(public) 삭제 가능하도록 오픈하거나, 익명 사용자도 삭제 가능하게 허용해야 동작합니다.)

-- 1. 기존 정책 삭제 (충돌 방지)
DROP POLICY IF EXISTS "Allow delete for everyone" ON inquiries;
DROP POLICY IF EXISTS "Enable delete for authenticated users only" ON inquiries;

-- 2. 삭제 허용 정책 추가 (모든 사용자(public)에게 삭제 허용 - 어드민 페이지가 암호로 보호되므로 MVP 단계에서는 이렇게 처리)
CREATE POLICY "Allow delete for everyone" ON inquiries FOR DELETE USING (true);
