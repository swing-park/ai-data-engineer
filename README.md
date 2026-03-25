# InnoPick — AI 데이터 엔지니어링 플랫폼

파일 올리고 AI한테 분석 맡기는 서비스. 통계, 텍스트, 이미지, 음성, 영상까지 데이터 타입별로 맞는 AI 모델을 자동으로 붙여주고 결과물을 바로 다운받을 수 있습니다.

---

## 어떻게 쓰는가

총 4단계로 구성되어 있습니다.

1. **데이터 소스 선택** — 텍스트 붙혀넣기, AI 직접 생성, 파일/URL 가져오기 중 선택
2. **업로드 방식 선택** — 로컬 파일, Google Drive, URL 세 가지
3. **처리 타입 & 출력 포맷 지정** — 7가지 데이터 타입 중 고르고 원하는 포맷 지정
4. **결과 확인** — AI 인사이트, 시각화 차트, 다운로드

---

## 테스트 플로우

현재 로컬에서 끝까지 실행 가능한 경로는 하나다. 화면에서도 이 경로만 하이라이트 표시되고 나머지 옵션은 비활성화되어 있다.

1. 첫 화면 → **파일 또는 URL 가져오기** 클릭
2. 업로드 방식 → **파일 업로드** 클릭
3. 파일 선택 팝업 → **PDF 파일** 선택 (`.pdf` 형식만 동작)
4. 데이터 가공 형태 → **문자** 카드 클릭 → 지원 형식에서 **JSON** 선택
5. **가공하기** 버튼 클릭 → 로딩 후 결과 화면으로 이동

---

## 지원하는 데이터 타입

| 타입   | AI 모델                 | 출력 포맷       |
| ------ | ----------------------- | --------------- |
| 통계   | Statistical Analysis AI | XLS, CSV, JSON  |
| 문자   | NLP AI                  | TXT, CSV, JSON  |
| 텍스트 | Language Model AI       | TXT, JSON, XML  |
| 음성   | Speech Recognition AI   | MP3, JSON, TXT  |
| 이미지 | Computer Vision AI      | JPG, JSON, CSV  |
| 동영상 | Video Analysis AI       | MP4, JSON, CSV  |
| 기타   | General-Purpose AI      | 기타, JSON, CSV |

---

## 로컬 실행

### 요구사항

- Node.js 18 이상 (v24 기준으로 테스트됨)
- npm 9 이상

### 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 시작 (Turbopack 사용)
npm run dev
```

브라우저 [http://localhost:3000](http://localhost:3000) 에서 확인가능

---

## 기술 스택

- **Next.js 16** (App Router, Turbopack)
- **React 19**
- **TypeScript 5**
- **Tailwind CSS v4**
- **shadcn/ui** — Button, Card, Badge, Progress 컴포넌트
- **Radix UI** — 접근성 기반 UI 프리미티브
- **Lucide React** — 아이콘
- **next-themes** — 다크/라이트 모드

---

## 프로젝트 구조

```
ai-data-engineer/
├── app/
│   ├── layout.tsx       # 루트 레이아웃 (폰트, 테마 래퍼)
│   ├── page.tsx         # 메인 앱 (4단계 워크플로우 전체)
│   ├── loading.tsx      # 로딩 상태
│   └── globals.css      # 전역 스타일 및 CSS 변수
├── components/
│   ├── theme-provider.tsx
│   └── ui/              # shadcn 기반 UI 컴포넌트
├── lib/
│   └── utils.ts         # cn() 유틸리티
└── hooks/               # 커스텀 훅 (확장 예정)
```

---

## 현재 상태

v0로 생성한 프로토타입 기반. 데이터 처리는 실제 AI 연동 없이 목업 데이터로 시뮬레이션 됩니다.
파일 업로드 → 로딩 → 결과 화면까지의 UX 플로우가 구현되어 있고, 백엔드 AI 모델 연동은 추후 작업 예정.
