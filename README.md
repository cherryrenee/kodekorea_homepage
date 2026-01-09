# KODE KOREA 공식 홈페이지 (모바일 IT 교육 플랫폼)

코드코리아(KODE KOREA)의 공식 웹사이트 소스 코드입니다. React와 Vite를 기반으로 구축된 모던한 반응형 웹 애플리케이션으로, 교육 프로그램 소개 및 모집, 사용자와의 소통을 위한 다양한 기능을 제공합니다.

## 🌟 프로젝트 소개
이 프로젝트는 모바일 IT 교육 선도 기업인 **KODE KOREA**의 랜딩 페이지 및 관리 시스템을 포함하고 있습니다. 사용자에게는 직관적인 정보 제공과 간편한 지원 경험을, 관리자에게는 효율적인 운영 도구를 제공하는 것을 목표로 합니다.

## 🚀 주요 기능

### 1. 사용자 페이지 (User Interface)
*   **반응형 디자인 (Responsive Design)**: 데스크탑, 태블릿, 모바일 등 모든 기기에서 최적화된 화면을 제공합니다.
*   **프로그램 모집 (Program Recruitment)**:
    *   진행 중인 교육 과정을 '모집중', '오픈예정', '마감' 상태별로 카드 형태로 보여줍니다.
    *   상세 모달을 통해 커리큘럼 이미지와 상세 내용을 확인할 수 있습니다.
    *   '지원하기' 버튼 클릭 시 지정된 신청 폼(Google Form 등)으로 바로 연결됩니다.
*   **실시간 문의**: 채널톡 스타일의 실시간 채팅 위젯을 통해 방문자가 즉시 문의를 남길 수 있습니다.
*   **제휴 문의 폼**: 기업 및 단체의 교육 제휴 제안을 위한 전용 입력 폼을 제공합니다.

### 2. 관리자 시스템 (Admin Dashboard)
*   **통합 대시보드 (`/admin.kodekorea`)**: 암호(`admin1234`)로 보호된 관리자 전용 페이지입니다.
*   **프로그램 관리**:
    *   새로운 교육 과정을 등록, 수정, 삭제할 수 있습니다.
    *   포스터 이미지(다중 업로드 지원) 및 신청 링크를 관리합니다.
*   **실시간 채팅 상담**: 사용자가 남긴 메시지를 실시간으로 확인하고 답장을 보낼 수 있습니다.
*   **제휴 문의 관리**: 접수된 파트너십 문의 내역을 리스트로 확인하고 관리(삭제 등)할 수 있습니다.

## 🛠 기술 스택 (Tech Stack)
*   **Frontend**: React (v18), TypeScript, Vite
*   **Styling**: Vanilla CSS (커스텀 디자인), icons (Lucide React)
*   **Backend & Database**: Supabase (PostgreSQL, Realtime, Storage)
*   **Deployment**: Vercel

## 🏃‍♂️ 시작하기 (Getting Started)

### 1. 프로젝트 설치
```bash
npm install
```

### 2. 환경 변수 설정 (.env)
프로젝트 루트 경로에 `.env` 파일을 생성하고 Supabase 키를 입력하세요.
```env
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

### 3. 개발 서버 실행
```bash
npm run dev
```

## 🚢 배포 방법 (Deployment)
이 프로젝트는 **Vercel** 배포에 최적화되어 있습니다.
상세한 배포 방법은 [📖 배포 가이드 (DEPLOY_GUIDE_KO.md)](./DEPLOY_GUIDE_KO.md) 문서를 참고해주세요.

1. GitHub Repository에 코드 푸시
2. Vercel에서 'New Project' -> Repository 선택
3. 환경 변수(`VITE_SUPABASE_URL` 등) 입력 후 Deploy 클릭

## 🔐 관리자 페이지 접속
*   **접속 주소**: `/admin.kodekorea` (예: `https://your-domain.com/admin.kodekorea`)
*   **기본 비밀번호**: `admin1234`
    *   *주의: 실제 배포 시에는 소스 코드 내 비밀번호 로직을 강화하거나 인증 시스템을 고도화하는 것을 권장합니다.*

---
© 2024 KODE KOREA. All rights reserved.