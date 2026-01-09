@echo off
chcp 65001
echo ========================================================
echo KODE KOREA 알림 시스템 배포 도구
echo ========================================================
echo.
echo 1. Supabase에 로그인합니다. (브라우저가 열리면 승인해주세요)
echo    이미 로그인되어 있다면 자동으로 넘어갑니다.
echo.
call npx supabase login
if %errorlevel% neq 0 (
    echo [오류] 로그인에 실패했습니다. Node.js가 설치되어 있는지 확인해주세요.
    pause
    exit /b
)

echo.
echo 2. 프로젝트(dcohqdotbecgvzawrjvk)와 연결합니다.
echo    * 잠시 후 데이터베이스 비밀번호를 물어볼 수 있습니다.
echo    * 비밀번호를 입력해주세요.
echo.
call npx supabase link --project-ref dcohqdotbecgvzawrjvk
if %errorlevel% neq 0 (
    echo [오류] 프로젝트 연결에 실패했습니다. 비밀번호를 확인해주세요.
    pause
    exit /b
)

echo.
echo 3. Resend API Key를 서버에 안전하게 저장합니다.
call npx supabase secrets set RESEND_API_KEY=re_PMWMBZn3_D5tso5mZQMCCPhs35Z2xMH8K
if %errorlevel% neq 0 (
    echo [경고] 비밀키 설정 중 문제가 발생했지만 계속 진행합니다.
)

echo.
echo 4. 클라우드 서버(Edge Function)에 코드를 업로드합니다.
call npx supabase functions deploy notify-admin --no-verify-jwt
if %errorlevel% neq 0 (
    echo [오류] 배포에 실패했습니다.
    pause
    exit /b
)

echo.
echo ========================================================
echo [성공] 모든 배포 과정이 완료되었습니다!
echo ========================================================
echo.
echo 이제 마지막 단계입니다:
echo 1. Supabase 대시보드(https://supabase.com/dashboard/project/dcohqdotbecgvzawrjvk) 로 이동하세요.
echo 2. Database -> Webhooks 메뉴에서 'inquiries'와 'messages' 테이블에 트리거를 추가하세요.
echo    (자세한 내용은 GUIDE_EMAIL_NOTIFICATION.md 파일을 참고하세요)
echo.
pause
