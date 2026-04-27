# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 언어 및 커뮤니케이션 규칙

- **기본 응답 언어**: 한국어로 답변합니다.
- **코드 주석**: 한국어로 작성합니다. (WHY가 필요한 경우에만 작성 — 자명한 설명은 지양)
- **커밋 메시지**: 한국어로 작성합니다.
- **문서화**: 한국어로 작성합니다. (README, ROADMAP, 내부 문서 등)
- **변수명 / 함수명 / 파일명**: 영어를 사용합니다. (표준 코드 컨벤션 준수)
- **UI 텍스트 / 사용자 대면 컨텐츠**: 한국어를 기본으로 하되, 이력서 특성상 영문 버전이 필요할 수 있음.

## 프로젝트 개요

**개발자 웹 이력서 (Developer Web Resume)** — 정적 반응형 웹 이력서.

### 기술 스택

- HTML5 (시맨틱 마크업)
- CSS3
- JavaScript (ES6+)
- TailwindCSS (유틸리티 기반 스타일링)

### 배포 대상

GitHub Pages 또는 Vercel / Netlify (정적 호스팅).

## 현재 저장소 상태

**초기 기획 단계** — 실제 소스 코드와 빌드 설정은 아직 존재하지 않습니다. 저장소에는 `ROADMAP.md`와 이 파일만 있습니다. 구현 단계별 작업 항목, 폴더 구조, 일정은 `ROADMAP.md`를 참조하세요.

향후 프로젝트가 세팅되면 이 섹션을 실제 빌드 / 개발 / 배포 명령어로 교체해야 합니다. (예: `npm run dev`, `npm run build` 등)

## 작업 진행 시 참고 사항

- 새 작업을 시작하기 전에 `ROADMAP.md`의 해당 단계 체크리스트를 확인하고, 완료된 항목은 체크박스를 갱신합니다.
- 폴더 구조는 `ROADMAP.md`의 "1단계: 프로젝트 초기 세팅"에 정의된 구조를 따릅니다.
- TailwindCSS는 CDN이 아닌 **빌드 방식(npm + PostCSS)** 으로 설정합니다. production 빌드 시 `--minify` 옵션을 사용합니다.
- 다크 모드는 `class` 전략(`darkMode: 'class'`)으로 구현합니다.
- 반응형은 **모바일 우선(Mobile First)** 으로 작성합니다.
