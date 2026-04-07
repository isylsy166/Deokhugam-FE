## 프로젝트 개요
덕후감 프론트엔드 프로젝트입니다. 독서 기록과 리뷰 공유를 중심으로, 도서 탐색부터 상세 조회, 리뷰 작성, 댓글, 알림, 회원 인증 흐름까지 제공하는 React 기반 웹 애플리케이션입니다.
- Vite + React 19 + TypeScript 기반의 SPA입니다.
- `react-router-dom`의 `createHashRouter`를 사용해 라우팅합니다.
- 상태 관리는 Zustand, 폼 관리는 React Hook Form + Zod, 스타일링은 Tailwind CSS로 구성되어 있습니다.


## 주요 기능

### 홈

- 인기 도서 섹션 제공
- 인기 리뷰 섹션 제공
- 사용자 랭킹 표시

### 인증

- 회원가입
- 로그인
- Zustand persist 기반 로그인 상태 유지
- 프로필 조회, 닉네임 수정, 로그아웃, 회원 탈퇴

### 도서

- 도서 목록 조회
- 키워드 검색 및 정렬
- 무한 스크롤 기반 목록 로딩
- 도서 상세 조회
- 도서 등록 및 수정
- ISBN 조회 및 OCR 기반 ISBN 인식 지원

### 리뷰

- 리뷰 목록 조회
- 최신순/평점순 정렬 및 검색
- 리뷰 상세 조회
- 리뷰 작성, 수정, 삭제
- 리뷰 좋아요
- 댓글 작성, 수정, 삭제

### 알림

- 알림 목록 조회
- 개별 읽음 처리
- 전체 읽음 처리

## 기술 스택

- Framework: React 19, Vite 6
- Language: TypeScript
- Routing: React Router 7
- Styling: Tailwind CSS, PostCSS
- State Management: Zustand
- Form & Validation: React Hook Form, Zod
- HTTP Client: Axios
- Animation: Framer Motion
- Date Handling: date-fns, react-datepicker


## 라우트 구조

- `/` : 홈
- `/login` : 로그인
- `/signup` : 회원가입
- `/books` : 도서 목록
- `/books/add` : 도서 등록
- `/books/:id` : 도서 상세
- `/books/:id/edit` : 도서 수정
- `/reviews` : 리뷰 목록
- `/reviews/:id` : 리뷰 상세

라우팅 정의는 [src/routes.tsx](/Users/soyeon/dev/workspace/Deokhugam/FE/src/routes.tsx)에서 확인할 수 있습니다.

## 프로젝트 구조

```text
src
├── api           # 인증, 도서, 리뷰, 댓글, 알림 API 호출
├── app           # 페이지와 도메인별 화면 구성
├── components    # 공통 UI 및 재사용 컴포넌트
├── constants     # 상수 및 이미지 경로 처리
├── hooks         # 인증, 무한 스크롤, 반응형 처리 등 커스텀 훅
├── schemas       # Zod 기반 폼 검증 스키마
├── store         # Zustand 전역 상태
├── styles        # 전역/서드파티 스타일 커스터마이징
├── types         # 공통 타입 정의
└── main.tsx      # 애플리케이션 진입점
```

## 상태 관리와 인증 메모

- 인증 상태는 [src/store/authStore.ts](/Users/soyeon/dev/workspace/Deokhugam/FE/src/store/authStore.ts)에서 관리합니다.
- 로그인 정보는 `auth-storage` 키로 로컬 스토리지에 일부 persist 됩니다.
- API 요청 시 로그인 사용자가 있으면 `Deokhugam-Request-User-ID` 헤더를 자동으로 추가합니다. 관련 구현은 [src/api/client.ts](/Users/soyeon/dev/workspace/Deokhugam/FE/src/api/client.ts)에 있습니다.