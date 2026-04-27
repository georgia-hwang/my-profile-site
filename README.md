# Developer Web Resume

HTML5, TailwindCSS, 바닐라 JavaScript로 구현한 정적 반응형 웹 이력서.

## 주요 기능

- 모바일 우선 반응형 레이아웃 (`sm` / `md` / `lg` / `xl` 브레이크포인트)
- 다크 모드 토글 (시스템 설정 자동 감지 + `localStorage` 저장)
- 스크롤 스파이 기반 섹션 네비게이션 강조 (`IntersectionObserver`)
- 스크롤 진입 시 페이드인 애니메이션
- 모바일 햄버거 메뉴
- 키보드 접근성 (skip link, `focus-visible`, ARIA 속성)
- `prefers-reduced-motion` 대응

## 기술 스택

- HTML5 (시맨틱 마크업)
- TailwindCSS 3 (유틸리티 기반 스타일링, `class` 다크 모드 전략)
- JavaScript (ES6+, 바닐라)
- PostCSS + Autoprefixer
- Pretendard 폰트 (CDN)

## 폴더 구조

```
/
├── index.html            # 진입점
├── src/
│   ├── css/input.css     # Tailwind 지시문 + @layer 커스텀
│   └── js/main.js        # 모든 인터랙션 스크립트
├── assets/
│   ├── images/           # 프로필, OG 이미지 등
│   └── icons/            # favicon 등
├── dist/                 # 빌드 산출물 (Git 추적 제외)
├── tailwind.config.js    # 테마 확장 및 content 경로
├── postcss.config.js
└── package.json
```

## 개발 & 빌드

```bash
# 의존성 설치
npm install

# 개발 모드 — CSS watch 빌드
npm run dev

# 프로덕션 빌드 — CSS minify
npm run build
```

개발 중에는 `index.html`을 브라우저로 직접 열거나, 간단한 정적 서버를 실행합니다:

```bash
npx serve .
# 또는
python3 -m http.server 8000
```

## 배포

### GitHub Pages

1. `npm run build`로 `dist/css/output.css` 생성
2. 저장소에 커밋 후 푸시
3. Settings → Pages → Branch를 `main` (루트) 로 지정

### Vercel / Netlify

1. GitHub 저장소 연결
2. Build Command: `npm run build`
3. Output Directory: `.` (루트 배포)

## 커스터마이징

- 콘텐츠: `index.html`의 각 `<section>` 내부 텍스트를 직접 수정
- 색상 테마: `tailwind.config.js`의 `colors.brand` 팔레트 조정
- 연락처: `#contact` 섹션의 메일 / GitHub / LinkedIn 링크 교체

## 라이선스

MIT
