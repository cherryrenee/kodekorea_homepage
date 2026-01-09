-- programs 테이블에 application_url 컬럼 추가
-- 이 쿼리를 Supabase 대시보드 > SQL Editor 에서 실행해주세요.

ALTER TABLE programs 
ADD COLUMN application_url TEXT;

COMMENT ON COLUMN programs.application_url IS '지원하기 클릭 시 이동할 외부 링크 URL';
