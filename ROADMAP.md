# 개발자 웹 이력서 ROADMAP

## 프로젝트 개요

HTML, CSS, JavaScript, TailwindCSS를 활용하여 반응형 웹 이력서를 제작합니다. 정적 페이지 기반으로 GitHub Pages 또는 Vercel에 배포 가능한 형태를 목표로 합니다.

## 기술 스택

- **HTML5** — 시맨틱 마크업
- **CSS3** — 커스텀 스타일 및 애니메이션
- **JavaScript (ES6+)** — 인터랙션 및 동적 동작
- **TailwindCSS** — 유틸리티 기반 스타일링

---

## 1단계: 프로젝트 초기 세팅

- [x] 프로젝트 폴더 구조 설계
  ```
  /
  ├── index.html
  ├── /src
  │   ├── /css
  │   │   └── input.css
  │   └── /js
  │       └── main.js
  ├── /assets
  │   ├── /images
  │   └── /icons
  ├── tailwind.config.js
  ├── package.json
  └── README.md
  ```
- [x] Node.js / npm 환경 설정
- [x] TailwindCSS 설치 및 설정 (`npm install -D tailwindcss`)
- [x] `tailwind.config.js` 초기화
- [x] CSS 빌드 스크립트 작성 (`npm run dev`, `npm run build`)
- [x] `.gitignore` 파일 생성 (node_modules, dist 등)

---

## 2단계: 레이아웃 및 HTML 구조 설계

- [x] 전체 페이지 와이어프레임 작성
- [x] 시맨틱 태그 기반 HTML 구조 작성
  - `<header>` — 이름, 직함, 연락처
  - `<nav>` — 섹션 네비게이션
  - `<main>` — 주요 컨텐츠
  - `<section>` — About, Skills, Experience, Projects, Education
  - `<footer>` — SNS 링크, 저작권
- [x] 반응형 브레이크포인트 정의 (sm, md, lg, xl)

---

## 3단계: 이력서 섹션별 컨텐츠 구성

### 3.1 Hero / About Me
- [x] 프로필 사진 영역
- [x] 이름, 직함 (예: Frontend Developer)
- [x] 한 줄 소개 및 자기소개 문단
- [x] 이메일, GitHub, LinkedIn 링크

### 3.2 Skills
- [x] 기술 스택 카드 형식으로 나열
  - Frontend: HTML, CSS, JavaScript, TailwindCSS, React
  - Tools: Git, VSCode, Figma
- [x] 숙련도 표시 (뱃지 또는 프로그레스 바)

### 3.3 Experience
- [x] 타임라인 형태로 경력 기술
- [x] 회사명, 기간, 직무, 주요 업무 정리

### 3.4 Projects
- [x] 프로젝트 카드 그리드 레이아웃
- [x] 썸네일, 제목, 설명, 사용 기술, 링크 (GitHub / Demo)

### 3.5 Education
- [x] 학력 정보 (학교, 전공, 기간)

### 3.6 Contact
- [x] 연락 가능한 이메일 및 SNS
- [x] (선택) 간단한 문의 폼

---

## 4단계: TailwindCSS 스타일링

- [x] 컬러 팔레트 및 폰트 테마 정의 (`tailwind.config.js` 확장)
- [x] 다크 모드 지원 (`darkMode: 'class'`)
- [x] 반응형 디자인 적용 (모바일 우선)
- [x] 공통 컴포넌트 스타일링 (버튼, 카드, 뱃지)
- [x] 타이포그래피 계층 설정

---

## 5단계: JavaScript 인터랙션

- [x] 네비게이션 스무스 스크롤
- [x] 스크롤 시 섹션 활성화 효과 (IntersectionObserver)
- [x] 다크 모드 토글 버튼 구현
- [x] 모바일 햄버거 메뉴
- [x] 스크롤 애니메이션 (Fade-in, Slide-up)
- [ ] (선택) 타이핑 효과

---

## 6단계: 최적화 및 접근성

- [ ] 이미지 최적화 (WebP, lazy loading) — 실제 이미지 교체 시 적용
- [ ] Lighthouse 성능 점수 90+ 목표 — 배포 후 측정 필요
- [x] 시맨틱 태그 및 ARIA 속성 적용
- [x] 키보드 네비게이션 지원
- [x] `alt` 속성, `meta` 태그, Open Graph 설정
- [x] 폰트 최적화 (preload, subset)

---

## 7단계: 배포

- [x] TailwindCSS production 빌드 (`--minify`)
- [ ] GitHub 저장소 생성 및 푸시 — 사용자 작업 필요
- [ ] GitHub Pages 또는 Vercel / Netlify 배포 — 사용자 작업 필요
- [ ] 커스텀 도메인 연결 (선택)
- [x] README.md 작성 (프로젝트 소개, 배포 링크)

---

## 8단계: 유지보수 및 개선

- [ ] 이력서 컨텐츠 주기적 업데이트
- [ ] 방문자 분석 도구 연동 (예: Google Analytics)
- [ ] 새로운 프로젝트 추가
- [ ] 다국어 지원 (한국어 / 영어)

---

## 예상 일정

| 단계 | 소요 시간 |
|-----|----------|
| 1단계 — 세팅 | 0.5일 |
| 2단계 — 레이아웃 | 1일 |
| 3단계 — 컨텐츠 | 1~2일 |
| 4단계 — 스타일링 | 2일 |
| 5단계 — 인터랙션 | 1~2일 |
| 6단계 — 최적화 | 1일 |
| 7단계 — 배포 | 0.5일 |

**총 예상 기간: 약 7~9일**

---

## 참고 자료

- [TailwindCSS 공식 문서](https://tailwindcss.com/docs)
- [MDN Web Docs](https://developer.mozilla.org/)
- [Google Fonts](https://fonts.google.com/)
- [Heroicons](https://heroicons.com/)
