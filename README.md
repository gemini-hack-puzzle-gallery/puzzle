# 퍼즐 게임 (Puzzle Game)

Next.js와 TypeScript로 만든 이미지 퍼즐 게임입니다. 이미지를 업로드하면 자동으로 퍼즐 조각으로 나뉘어집니다.

## 기능

- 🖼️ 이미지 업로드 및 퍼즐 생성
- 🧩 드래그 앤 드롭으로 퍼즐 조각 이동
- 💡 힌트 기능 (올바른 위치 근처에 있을 때 초록색 테두리 표시)
- 🎯 자동 해결 기능
- 🔄 다시 시작 기능

## 설치 및 실행

### 1. 의존성 설치

```bash
npm install
```

### 2. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

### 3. 빌드

```bash
npm run build
npm start
```

## 사용 방법

1. **이미지 업로드**: 상단의 "이미지 업로드" 버튼을 클릭하여 퍼즐로 만들 이미지를 선택합니다.
2. **퍼즐 시작**: 이미지가 로드되면 "퍼즐 시작" 버튼을 클릭하여 퍼즐을 시작합니다.
3. **퍼즐 맞추기**: 마우스로 조각을 드래그하여 올바른 위치에 놓습니다.
4. **힌트 사용**: "힌트 켜기" 버튼을 클릭하면 올바른 위치 근처에 있을 때 초록색 테두리가 표시됩니다.
5. **자동 해결**: "자동 해결" 버튼을 클릭하면 모든 조각이 자동으로 올바른 위치로 이동합니다.

## 설정 옵션

`app/page.tsx`에서 다음 옵션을 조정할 수 있습니다:

- `rows`: 퍼즐의 행 수 (기본값: 10)
- `columns`: 퍼즐의 열 수 (기본값: 15)
- `maxImageWidth`: 이미지 최대 너비 비율 (기본값: 50)
- `maxImageHeight`: 이미지 최대 높이 비율 (기본값: 75)
- `hintsEnabled`: 힌트 기본 활성화 여부 (기본값: true)
- `scaleMultiplier`: 캔버스 스케일 배수 (기본값: 1)

## 기술 스택

- **Next.js 14**: React 프레임워크
- **TypeScript**: 타입 안정성
- **HTML5 Canvas**: 퍼즐 렌더링
- **React Hooks**: 상태 관리

## 프로젝트 구조

```
puzzle-demo/
├── app/
│   ├── layout.tsx      # 루트 레이아웃
│   ├── page.tsx        # 메인 페이지
│   └── globals.css     # 전역 스타일
├── components/
│   └── PuzzleGame.tsx  # 퍼즐 게임 컴포넌트
├── lib/
│   └── puzzle.ts       # 퍼즐 로직 (TypeScript)
├── package.json
├── tsconfig.json
└── next.config.js
```

## 라이선스

원본 코드: Nico Thuniot 2022
