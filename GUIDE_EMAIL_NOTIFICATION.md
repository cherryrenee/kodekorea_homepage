# 이메일 알림 설정 가이드 (Supabase Edge Function)

고객님이 문의를 남기거나 채팅을 보낼 때, `sujin01@kodekorea.kr`과 `seongho.cho@kodekorea.kr`로 이메일 알림을 받기 위한 설정 방법입니다.

이 기능은 **Supabase Edge Function**을 사용합니다. 아래 단계를 따라주세요.

## 1. 준비물
1.  **Resend API Key**: [Resend.com](https://resend.com)에 가입하여 API Key를 하나 생성합니다. (무료입니다)
    *   API Key를 복사해둡니다. (예: `re_12345678...`)

## 2. 로컬 환경 설정 (터미널)
프로젝트 폴더(`kodekorea_homepage`)에서 터미널을 열고 다음 명령어를 실행하여 Supabase에 로그인하고 함수를 배포합니다.

```bash
# 1. Supabase CLI가 없다면 설치 (Windows PowerShell 관리자 권한)
scoop bucket add supabase https://github.com/supabase/scoop-bucket.git
scoop install supabase

# 또는 npm으로 설치
npm install -g supabase
```

```bash
# 2. Supabase 로그인
supabase login
# (브라우저가 뜨면 로그인 후 토큰 생성 확인)

# 3. 프로젝트 연결 (Supabase 대시보드 URL의 Reference ID 필요: https://supabase.com/dashboard/project/[ReferenceID])
supabase link --project-ref [ReferenceID]
# (Database 비밀번호 입력 필요)

# 4. Resend API Key를 비밀 환경변수로 설정
supabase secrets set RESEND_API_KEY=[아까_복사한_키]

# 5. 함수 배포
supabase functions deploy notify-admin
```

## 3. 데이터베이스 트리거 설정 (Supabase 대시보드)
함수가 배포되었다면, "데이터가 들어올 때마다 함수를 실행하라"는 규칙(Webhook)을 만들어야 합니다.

1.  [Supabase 대시보드](https://supabase.com/dashboard) -> 프로젝트 선택.
2.  왼쪽 메뉴 **Database** -> **Webhooks**.
3.  **Create a new webhook** 클릭.
4.  설정 내용:
    *   **Name**: `email-notification`
    *   **Table**: `inquiries` (제휴 문의 테이블)
    *   **Events**: `INSERT` 체크.
    *   **Webhook Type**: `Supabase Edge Functions` 선택.
    *   **Edge Function**: `notify-admin` 선택.
    *   (HTTP Headers 등은 기본값)
5.  **Confirm** 클릭.
6.  **똑같은 과정을 `messages` 테이블에도 반복합니다.**
    *   **Table**: `messages`
    *   **Events**: `INSERT` 체크.
    *   Function: `notify-admin` 선택.

## 4. 테스트
1.  웹사이트에서 "제휴 문의"를 남겨봅니다.
2.  1~2초 뒤에 지정된 이메일로 알림이 오는지 확인합니다.
3.  채팅방에서 메시지를 보내봅니다. 알림이 오는지 확인합니다.

---
**참고**: `notify-admin` 코드는 `supabase/functions/notify-admin/index.ts`에 저장되어 있습니다. 나중에 이메일 양식을 바꾸고 싶다면 이 파일을 수정하고 다시 `supabase functions deploy notify-admin`을 실행하면 됩니다.
