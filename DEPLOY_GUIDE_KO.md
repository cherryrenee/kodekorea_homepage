# KODE KOREA 웹사이트 배포 가이드 (Vercel)

이 가이드는 KODE KOREA 웹사이트를 Vercel을 통해 배포하는 1차 및 2차 단계를 설명합니다.

## ✅ 배포 전 체크리스트
1. [x] **코드 최적화**: `App.tsx`에 Lazy Loading 적용 완료.
2. [x] **라우팅 설정**: `vercel.json` 생성 완료 (새로고침 404 방지).
3. [x] **깃허브 푸시**: 최신 코드가 GitHub 저장소(`main` 브랜치)에 올라가 있어야 합니다.

---

## 🚀 1차 배포 (기본 도메인)

### 1단계: Vercel 가입 및 프로젝트 가져오기
1. [Vercel](https://vercel.com)에 접속하여 회원가입 (GitHub 계정으로 로그인 추천).
2. 대시보드 오른쪽 상단 **[Add New...]** -> **[Project]** 클릭.
3. **Import Git Repository** 목록에서 `kodekorea_homepage` (또는 해당 리포지토리) 옆 **[Import]** 버튼 클릭.

### 2단계: 프로젝트 설정 (가장 중요! ⭐)
**Configure Project** 화면에서 아래 설정을 확인하세요.
*   **Framework Preset**: `Vite` (보통 자동 감지됨).
*   **Root Directory**: `./` (기본값).
*   **Environment Variables** (환경 변수) 섹션을 펼치세요.
    *   로컬 `.env` 파일에 있는 내용을 하나씩 복사해서 붙여넣어야 합니다.
    *   `VITE_SUPABASE_URL`: (Supabase URL 값)
    *   `VITE_SUPABASE_ANON_KEY`: (Supabase Anon Key 값)
    *   **[Add]** 버튼을 눌러 각각 추가해주세요.

### 3단계: 배포 시작
*   **[Deploy]** 버튼 클릭.
*   약 1~2분 정도 기다리면 축포가 터지며 배포가 완료됩니다! 🎉
*   제공된 URL (예: `kodekorea-homepage.vercel.app`)로 접속하여 테스트해보세요.
*   테스트 항목:
    *   페이지 이동이 잘 되는지? (특히 `/recruit` 등)
    *   새로고침 했을 때 404가 안 뜨는지?
    *   이미지가 잘 나오는지?
    *   DB 데이터(프로그램 목록 등)가 잘 불러와지는지?

---

## 🔒 2차 배포 (HTTPS 및 커스텀 도메인)

1차 배포가 성공적이라면, 나중에 도메인을 구입하여 연결할 수 있습니다.

1. **도메인 구입**: 가비아, 후이즈, AWS Route53 등에서 도메인 구입 (예: `kodekorea.kr`).
2. **Vercel 설정**:
    *   Vercel 대시보드 -> 해당 프로젝트 -> **[Settings]** -> **[Domains]**.
    *   구입한 도메인 입력 후 [Add].
3. **DNS 설정**:
    *   Vercel이 알려주는 **A 레코드** (IP 주소) 또는 **CNAME** 값을 도메인 구입처(가비아 등)의 DNS 설정 페이지에 입력합니다.
    *   이 과정은 반영 되는데 최대 24~48시간 걸릴 수 있습니다. (보통은 1시간 내 됨)
4. **HTTPS**:
    *   도메인이 연결되면 Vercel이 **자동으로 SSL 인증서를 발급**하여 HTTPS를 적용해줍니다. 별도 작업 불필요.

---

## ⚠️ 문제 발생 시 해결법

*   **하얀 화면만 나와요!**
    *   환경 변수(`VITE_SUPABASE_URL` 등)가 제대로 입력되었는지 확인하세요. 입력 후에는 꼭 **[Redeploy]** 해야 반영됩니다.
    *   브라우저 개발자 도구(F12) -> Console 탭에 에러 메시지를 확인하세요.

*   **새로고침하면 404가 떠요!**
    *   `vercel.json` 파일이 프로젝트 루트에 잘 있는지 확인하세요.
