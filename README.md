# 🌸🌊🍂❄️ Mood Seasons — 사계절 감정 힐링 서비스

> AI 기반 사계절 감정 추천 · 마음 상담 · 감정 다이어리 · 타임캡슐 · 힐링 사운드

**Mood Seasons**는 사용자의 감정과 에너지 상태를 기반으로 계절별 맞춤 활동, 장소, 음악을 추천하고, AI 상담 챗봇과 감정 기록 시스템을 통해 일상 속 마음 케어를 제공하는 풀스택 웹 서비스입니다.

---

## 📋 목차

- [주요 기능](#-주요-기능)
- [기술 스택](#-기술-스택)
- [프로젝트 구조](#-프로젝트-구조)
- [시작하기](#-시작하기)
  - [사전 요구사항](#사전-요구사항)
  - [로컬 개발 환경 설정](#로컬-개발-환경-설정)
  - [Docker로 실행](#docker로-실행)
- [환경 변수](#-환경-변수)
- [API 문서](#-api-문서)
- [데이터베이스](#-데이터베이스)
- [인증 시스템](#-인증-시스템)
- [4계절 테마 엔진](#-4계절-테마-엔진)
- [기능 상세](#-기능-상세)
- [스크린샷](#-스크린샷)

---

## ✨ 주요 기능

### 🎯 AI 감정 기반 추천
- 현재 감정, 에너지 수준, 사회적 선호도, 원하는 분위기를 입력하면 GPT-4o-mini가 맞춤 활동·장소·음악을 추천
- 계절별로 다른 추천 키워드 풀과 프롬프트 적용

### 💬 AI 상담 챗봇 (계절별 캐릭터)
- **봄이** 🌸 — 따뜻하고 부드러운 상담 톤
- **여름이** 🌊 — 활기차고 시원한 위로
- **가을이** 🍂 — 차분하고 성숙한 조언
- **겨울이** ❄️ — 포근하고 감싸는 격려
- 심리학 기반 대화 + 위기 감지 시 전문기관 안내

### 📝 감정 다이어리 + 마음 날씨
- 매일 감정과 에너지를 기록하고 날씨 메타포(☀️🌤️⛅🌧️⛈️🌫️❄️)로 시각화
- 주간 마음 날씨 예보 UI + AI 한마디
- 연속 기록 스트릭 추적
- **전국 마음 날씨**: 전체 사용자 감정을 익명 집계하여 "오늘 대한민국 마음 날씨" 표시

### 💌 감정 타임캡슐
- 미래의 나에게 감정을 담은 편지 작성 (7일~1년 후 개봉)
- 봉인 시 AI가 응원 메시지 생성
- 개봉 시 AI가 과거와 현재를 비교하는 성찰 메시지 생성

### 🎵 사운드스케이프 + 호흡 가이드
- 4-4-4-4 박스 호흡법 / 4-7-8 호흡법 가이드 애니메이션
- 1분/3분/5분 명상 타이머
- 감정 상태에 따른 배경 사운드 프리셋

### 🏆 업적 시스템 + 이스터에그
- 7가지 이상의 달성 업적 (첫 기록, 7일 연속, 무지개 감정 등)
- 코나미 코드 (↑↑↓↓←→←→) 이스터에그
- 프로필 뱃지 디스플레이

### 🎨 4계절 테마 엔진
- 접속 시 현재 날짜 기반 계절 자동 감지
- 사용자가 직접 계절 테마 전환 가능
- 계절별 색상 팔레트, 배경 파티클 애니메이션 (벚꽃/물방울/낙엽/눈)
- `prefers-reduced-motion` 미디어 쿼리 존중

### 🔐 관리자 대시보드
- 숨겨진 진입 (Footer 5회 클릭) + 시크릿 코드 인증
- 전체 사용자 통계, 개별 사용자 추천/상담 이력 조회

---

## 🛠 기술 스택

### Backend

| 기술 | 버전 | 용도 |
|------|------|------|
| **Python** | 3.11+ | 런타임 |
| **FastAPI** | 0.115+ | 웹 프레임워크 |
| **SQLAlchemy** | 2.0+ (async) | ORM |
| **PostgreSQL** | 16 | 데이터베이스 |
| **asyncpg** | 0.30+ | PostgreSQL 비동기 드라이버 |
| **Alembic** | 1.14+ | DB 마이그레이션 |
| **Pydantic** | v2 | 데이터 검증 & 스키마 |
| **OpenAI SDK** | 1.57+ | GPT-4o-mini API 연동 |
| **python-jose** | 3.3+ | JWT 토큰 |
| **passlib + bcrypt** | - | 비밀번호 해싱 |
| **google-auth** | 2.0+ | Google OAuth 토큰 검증 |
| **Uvicorn** | 0.32+ | ASGI 서버 |

### Frontend

| 기술 | 버전 | 용도 |
|------|------|------|
| **Next.js** | 16.2.1 | React 프레임워크 (App Router) |
| **React** | 19.2.4 | UI 라이브러리 |
| **TypeScript** | 5+ | 타입 안정성 |
| **Tailwind CSS** | v4 | 유틸리티 CSS |
| **shadcn/ui** | 4.1+ | UI 컴포넌트 (base-ui 기반) |
| **Framer Motion** | 12+ | 애니메이션 |
| **TanStack Query** | 5+ | 서버 상태 관리 |
| **React Hook Form + Zod** | - | 폼 관리 & 검증 |
| **Lucide React** | - | 아이콘 |

### Infrastructure

| 기술 | 용도 |
|------|------|
| **Docker Compose** | 컨테이너 오케스트레이션 |
| **PostgreSQL 16 Alpine** | 데이터베이스 컨테이너 |
| **PWA** | 모바일 홈 화면 설치 |

---

## 📁 프로젝트 구조

```
mood-seasons/
├── docker-compose.yml
├── README.md
│
├── backend/
│   ├── pyproject.toml
│   ├── alembic/                    # DB 마이그레이션
│   │   ├── env.py
│   │   └── versions/
│   └── app/
│       ├── main.py                 # FastAPI 앱 진입점
│       ├── api/
│       │   ├── deps.py             # 의존성 주입 (인증, 세션)
│       │   └── v1/
│       │       ├── router.py       # API 라우터 통합
│       │       └── endpoints/      # 엔드포인트 모듈
│       │           ├── auth.py         # 회원가입/로그인/Google OAuth
│       │           ├── chatbot.py      # AI 상담 챗봇
│       │           ├── mood.py         # 감정 다이어리/날씨
│       │           ├── recommendations.py  # AI 추천
│       │           ├── capsule.py      # 타임캡슐
│       │           ├── achievements.py # 업적 시스템
│       │           ├── admin.py        # 관리자 API
│       │           ├── sessions.py     # 세션 관리
│       │           └── health.py       # 헬스체크
│       ├── core/
│       │   ├── config.py           # 환경 설정
│       │   └── logging.py          # 로깅 설정
│       ├── db/
│       │   ├── base.py             # SQLAlchemy Base
│       │   ├── session.py          # DB 세션 팩토리
│       │   └── models/             # 데이터베이스 모델
│       │       ├── user.py             # 인증 사용자
│       │       ├── user_session.py     # 세션
│       │       ├── mood_entry.py       # 감정 기록
│       │       ├── chat_message.py     # 채팅 메시지
│       │       ├── time_capsule.py     # 타임캡슐
│       │       ├── achievement.py      # 업적
│       │       └── recommendation.py   # 추천 요청/결과
│       ├── schemas/                # Pydantic 스키마
│       ├── services/               # 비즈니스 로직
│       │   ├── auth_service.py         # 인증/JWT/Google OAuth
│       │   ├── chatbot_service.py      # 챗봇 대화 처리
│       │   ├── chatbot_prompt_service.py # 계절별 프롬프트
│       │   ├── mood_service.py         # 감정 기록/분석
│       │   ├── recommendation_service.py # AI 추천 생성
│       │   ├── capsule_service.py      # 타임캡슐 관리
│       │   ├── achievement_service.py  # 업적 체크/해금
│       │   ├── openai_service.py       # OpenAI API 클라이언트
│       │   └── admin_service.py        # 관리자 기능
│       ├── repositories/           # 데이터 접근 계층
│       └── utils/                  # 유틸리티
│
├── frontend/
│   ├── package.json
│   ├── tsconfig.json
│   ├── next.config.ts
│   ├── components.json             # shadcn 설정
│   ├── public/
│   │   └── manifest.json           # PWA 매니페스트
│   ├── app/                        # Next.js App Router 페이지
│   │   ├── layout.tsx                  # 루트 레이아웃
│   │   ├── globals.css                 # 4계절 CSS 테마
│   │   ├── page.tsx                    # 홈 대시보드
│   │   ├── login/page.tsx              # 로그인
│   │   ├── register/page.tsx           # 회원가입
│   │   ├── recommend/page.tsx          # AI 추천
│   │   ├── chatbot/page.tsx            # AI 상담
│   │   ├── diary/page.tsx              # 감정 다이어리
│   │   ├── capsule/page.tsx            # 타임캡슐
│   │   ├── sound/page.tsx              # 힐링 사운드
│   │   ├── admin/page.tsx              # 관리자 대시보드
│   │   └── admin/users/[sessionId]/    # 사용자 상세
│   ├── components/
│   │   ├── ui/                     # 기본 UI (button, card 등)
│   │   ├── common/                 # 공통 (Header, Footer, Auth/Season Provider 등)
│   │   ├── auth/                   # Google 로그인 버튼
│   │   ├── form/                   # 추천 폼 (감정, 에너지, 지역 등)
│   │   ├── mood/                   # 감정 다이어리 (날씨 선택, 주간예보 등)
│   │   ├── chatbot/                # 채팅 UI (버블, 입력, 타이핑 등)
│   │   ├── recommendation/         # 추천 결과 카드
│   │   ├── capsule/                # 타임캡슐 작성/목록
│   │   ├── sound/                  # 호흡 가이드, 명상 타이머
│   │   ├── achievement/            # 업적 뱃지, 토스트
│   │   └── admin/                  # 관리자 UI
│   ├── hooks/                      # 커스텀 React 훅
│   │   ├── useAuth.ts                  # 인증 상태 관리
│   │   ├── useSeason.ts                # 계절 테마 관리
│   │   ├── useChatbot.ts               # 챗봇 상태
│   │   ├── useRecommendation.ts        # 추천 상태
│   │   └── useAdmin.ts                 # 관리자 기능
│   ├── lib/                        # API 클라이언트 & 유틸리티
│   │   ├── api.ts                      # 베이스 HTTP 클라이언트
│   │   ├── auth-api.ts                 # 인증 API
│   │   ├── mood-api.ts                 # 감정 API
│   │   ├── chatbot-api.ts              # 챗봇 API
│   │   ├── capsule-api.ts              # 캡슐 API
│   │   ├── achievement-api.ts          # 업적 API
│   │   └── admin-api.ts                # 관리자 API
│   └── types/                      # TypeScript 타입 정의
```

---

## 🚀 시작하기

### 사전 요구사항

- **Node.js** 18+ & **npm**
- **Python** 3.11+
- **PostgreSQL** 16+ (또는 Docker)
- **OpenAI API Key** (GPT-4o-mini)
- (선택) **Google Cloud Console** 프로젝트 — Google OAuth용

### 로컬 개발 환경 설정

#### 1. 저장소 클론

```bash
git clone https://github.com/LeeDDeung/SPRING.git
cd SPRING
```

#### 2. PostgreSQL 데이터베이스 준비

Docker로 PostgreSQL을 실행하거나 로컬 PostgreSQL을 사용합니다.

```bash
# Docker로 PostgreSQL 실행 (예시)
docker run -d \
  --name mood-seasons-db \
  -e POSTGRES_USER=blossom \
  -e POSTGRES_PASSWORD=blossom_secret_2026 \
  -e POSTGRES_DB=cherry_blossom \
  -p 5433:5432 \
  postgres:16-alpine
```

#### 3. 백엔드 설정

```bash
cd backend

# 가상환경 생성 & 활성화
python3 -m venv .venv
source .venv/bin/activate  # macOS/Linux
# .venv\Scripts\activate   # Windows

# 의존성 설치
pip install -e ".[dev]"
pip install "bcrypt==4.1.3"  # passlib 호환성을 위해 4.x 필요

# 환경변수 파일 생성
cat > .env << 'EOF'
APP_ENV=development
APP_HOST=0.0.0.0
APP_PORT=8000
DATABASE_URL=postgresql+asyncpg://blossom:blossom_secret_2026@localhost:5433/cherry_blossom
OPENAI_API_KEY=sk-your-openai-api-key
OPENAI_MODEL=gpt-4o-mini
CORS_ORIGINS=http://localhost:3000
ADMIN_SECRET_CODE=your_admin_secret
GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
EOF

# 데이터베이스 마이그레이션
PYTHONPATH=. .venv/bin/alembic upgrade head

# 서버 실행 (포트 8001)
.venv/bin/uvicorn app.main:app --host 0.0.0.0 --port 8001 --reload
```

#### 4. 프론트엔드 설정

```bash
cd frontend

# 의존성 설치
npm install

# 환경변수 파일 생성
cat > .env.local << 'EOF'
NEXT_PUBLIC_API_BASE_URL=http://localhost:8001/api/v1
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
EOF

# 개발 서버 실행 (포트 3000)
npm run dev
```

#### 5. 접속

- **프론트엔드**: http://localhost:3000
- **백엔드 API**: http://localhost:8001
- **API 문서 (Swagger)**: http://localhost:8001/docs

### Docker로 실행

```bash
# 프로젝트 루트에서
docker compose up -d
```

| 서비스 | 포트 |
|--------|------|
| PostgreSQL | 5432 |
| Backend (FastAPI) | 8000 |
| Frontend (Next.js) | 3000 |

---

## 🔑 환경 변수

### Backend (`backend/.env`)

| 변수 | 설명 | 기본값 |
|------|------|--------|
| `APP_ENV` | 실행 환경 | `development` |
| `APP_HOST` | 서버 호스트 | `0.0.0.0` |
| `APP_PORT` | 서버 포트 | `8000` |
| `DATABASE_URL` | PostgreSQL 연결 문자열 (asyncpg) | - |
| `OPENAI_API_KEY` | OpenAI API 키 | - |
| `OPENAI_MODEL` | 사용할 GPT 모델 | `gpt-4o-mini` |
| `CORS_ORIGINS` | 허용할 CORS 오리진 (쉼표 구분) | `http://localhost:3000` |
| `ADMIN_SECRET_CODE` | 관리자 인증 코드 | - |
| `GOOGLE_CLIENT_ID` | Google OAuth 클라이언트 ID | - |

### Frontend (`frontend/.env.local`)

| 변수 | 설명 | 기본값 |
|------|------|--------|
| `NEXT_PUBLIC_API_BASE_URL` | 백엔드 API 베이스 URL | `http://localhost:8001/api/v1` |
| `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | Google OAuth 클라이언트 ID | - |

> **보안 주의**: `.env` 파일은 `.gitignore`에 포함되어 있으며 절대 커밋하지 마세요.

---

## 📡 API 문서

서버 실행 후 **Swagger UI**에서 전체 API를 확인할 수 있습니다: `http://localhost:8001/docs`

### 주요 엔드포인트

| 메서드 | 경로 | 설명 | 인증 |
|--------|------|------|------|
| `POST` | `/api/v1/auth/register` | 회원가입 | - |
| `POST` | `/api/v1/auth/login` | 로그인 | - |
| `POST` | `/api/v1/auth/google` | Google 로그인 | - |
| `GET` | `/api/v1/auth/me` | 내 정보 조회 | Bearer |
| `PUT` | `/api/v1/auth/me` | 프로필 수정 | Bearer |
| `POST` | `/api/v1/recommendations` | AI 추천 생성 | Bearer / Session |
| `POST` | `/api/v1/chatbot/messages` | 채팅 메시지 전송 | Bearer / Session |
| `GET` | `/api/v1/chatbot/messages` | 채팅 이력 조회 | Bearer / Session |
| `POST` | `/api/v1/mood` | 감정 기록 | Bearer / Session |
| `GET` | `/api/v1/mood` | 감정 이력 조회 | Bearer / Session |
| `GET` | `/api/v1/mood/report` | 주간 리포트 | Bearer / Session |
| `GET` | `/api/v1/mood/streak` | 연속 기록 일수 | Bearer / Session |
| `GET` | `/api/v1/mood/national-weather` | 전국 마음 날씨 | - |
| `GET` | `/api/v1/mood/weekly-forecast` | 주간 날씨 예보 | Bearer / Session |
| `POST` | `/api/v1/capsule` | 타임캡슐 생성 | Bearer / Session |
| `GET` | `/api/v1/capsule` | 캡슐 목록 | Bearer / Session |
| `POST` | `/api/v1/capsule/{id}/open` | 캡슐 개봉 | Bearer / Session |
| `GET` | `/api/v1/achievements` | 업적 목록 | Bearer / Session |
| `POST` | `/api/v1/achievements/check` | 업적 달성 체크 | Bearer / Session |
| `POST` | `/api/v1/admin/verify` | 관리자 인증 | - |
| `GET` | `/api/v1/admin/stats` | 전체 통계 | Admin |
| `GET` | `/api/v1/admin/users` | 사용자 목록 | Admin |
| `GET` | `/api/v1/health` | 헬스체크 | - |

---

## 🗄 데이터베이스

### ERD (Entity Relationship)

```
users_auth (인증 사용자)
├── id (PK, BigInt)
├── email (unique)
├── hashed_password
├── nickname
├── session_id (FK → user_sessions.id, unique)
├── is_admin
├── created_at
└── last_login_at

user_sessions (세션)
├── id (PK, UUID)
├── nickname
├── created_at
└── last_active_at

mood_entries (감정 기록)
├── id (PK, BigInt)
├── session_id (FK → user_sessions.id)
├── mood
├── mood_score (1~5)
├── energy_level (1~5)
├── note
├── weather_icon (☀️🌤️⛅🌧️⛈️🌫️❄️)
└── created_at

chat_messages (채팅)
├── id (PK, BigInt)
├── session_id (FK → user_sessions.id)
├── role ("user" | "assistant")
├── content
└── created_at

time_capsules (타임캡슐)
├── id (PK, BigInt)
├── session_id (FK → user_sessions.id)
├── current_mood
├── letter_content
├── ai_encouragement
├── open_date
├── is_opened
├── ai_reflection (개봉 시 생성)
├── created_at
└── opened_at

achievements (업적)
├── id (PK, BigInt)
├── session_id (FK → user_sessions.id)
├── achievement_key
└── unlocked_at

recommendation_requests (추천 요청)
├── id (PK, BigInt)
├── session_id (FK)
├── current_emotion
├── energy_level
├── social_preference
├── desired_vibe
├── free_text
└── created_at

recommendation_results (추천 결과)
├── id (PK, BigInt)
├── request_id (FK → recommendation_requests.id)
├── recommendation_title
├── recommended_activity
├── place_style
├── music_mood
├── comfort_message
├── action_tip
├── raw_response_json
├── model_name
└── created_at
```

### 마이그레이션

```bash
cd backend

# 최신 마이그레이션 적용
PYTHONPATH=. .venv/bin/alembic upgrade head

# 마이그레이션 이력 확인
PYTHONPATH=. .venv/bin/alembic history
```

| 순서 | 마이그레이션 | 내용 |
|------|------------|------|
| 1 | `5c234d07591b` | 초기 테이블 생성 (sessions, recommendations, chat_messages) |
| 2 | `79c0b15335c8` | mood_entries 테이블 추가 |
| 3 | `871817b2ac62` | mood_entries에 weather_icon 컬럼 추가 |
| 4 | `9cf358efac2e` | achievements 테이블 추가 |
| 5 | `00255d91c6a2` | time_capsules 테이블 추가 |
| 6 | `a1b2c3d4e5f6` | users_auth 테이블 추가 |

---

## 🔐 인증 시스템

### 이중 인증 지원

기존 세션 기반 시스템과의 하위 호환을 위해 두 가지 인증 방식을 동시 지원합니다:

1. **JWT Bearer Token** (권장)
   - 회원가입/로그인 시 `access_token` 발급
   - `Authorization: Bearer <token>` 헤더로 전송
   - 토큰 만료: 7일

2. **Legacy Session ID**
   - `X-Session-ID: <uuid>` 헤더로 전송
   - JWT 미사용 시 폴백으로 동작

### Google OAuth

1. [Google Cloud Console](https://console.cloud.google.com/)에서 OAuth 2.0 클라이언트 ID 생성
2. 승인된 JavaScript 원본에 `http://localhost:3000` 추가
3. 승인된 리디렉션 URI에 `http://localhost:3000` 추가
4. 환경변수에 클라이언트 ID 설정
5. **테스트 모드**: OAuth 동의 화면에서 테스트 사용자 이메일을 추가해야 합니다

### 비밀번호 보안

- bcrypt 해싱 (passlib)
- 최소 6자 이상 요구

---

## 🎨 4계절 테마 엔진

### 계절별 컬러 팔레트

서비스 전체가 계절에 따라 색상, 캐릭터, 파티클이 변경됩니다.

| 계절 | Primary | Secondary | Accent | 배경 | 파티클 |
|------|---------|-----------|--------|------|--------|
| 🌸 봄 | 벚꽃 핑크 | 새싹 연두 | 크림 옐로우 | 아이보리 | 떨어지는 벚꽃잎 |
| 🌊 여름 | 바다 블루 | 라임 그린 | 선셋 오렌지 | 라이트블루 | 반짝이는 물방울 |
| 🍂 가을 | 단풍 오렌지 | 브라운 | 딥레드 | 웜 베이지 | 떨어지는 낙엽 |
| ❄️ 겨울 | 아이스 블루 | 실버 | 화이트 | 쿨 그레이 | 내리는 눈 |

### 테마 적용 방식

- CSS 커스텀 프로퍼티 (oklch 색공간) 기반
- `.season-spring`, `.season-summer`, `.season-autumn`, `.season-winter` 클래스
- `SeasonProvider` Context + `useSeason()` 훅으로 전역 상태 관리
- `localStorage`에 저장되어 다음 접속 시 유지

---

## 📖 기능 상세

### 홈 대시보드

```
┌─────────────────────────────────────┐
│ {닉네임}님, 안녕하세요               │
│ 오늘의 {계절}은 어떤 모습인가요?     │
│ 🔥 N일 연속 기록 중!                │
├─────────────────────────────────────┤
│ 🌤️ 오늘 대한민국 마음 날씨: 맑음     │
│    참여 N명                          │
├─────────┬───────────────────────────┤
│ 추천받기 │ 마음 상담하기              │
├─────────┼───────────────────────────┤
│ 감정     │ 사운드 & 힐링              │
│ 다이어리 │                           │
├─────────┴───────────────────────────┤
│ 타임캡슐 💌                          │
└─────────────────────────────────────┘
```

### AI 추천 플로우

```
감정 선택 → 에너지 수준 → 사회적 선호 → 원하는 분위기 → (자유 텍스트)
    ↓
GPT-4o-mini가 계절별 프롬프트로 맞춤 추천 생성
    ↓
추천 활동 · 추천 장소 · 추천 음악 · 위로 메시지 · 실천 팁
```

### 챗봇 대화 구조

```
사용자 메시지 입력
    ↓
대화 이력 + 계절별 시스템 프롬프트 구성
    ↓
GPT-4o-mini 스트리밍 응답
    ↓
위기 키워드 감지 시 전문기관 안내 자동 삽입
```

### 업적 목록

| 업적 | 조건 | 보상 |
|------|------|------|
| 🌱 첫 새싹 | 첫 다이어리 기록 | 새싹 뱃지 |
| 🔥 일주일의 기적 | 7일 연속 기록 | 불꽃 뱃지 + 특별 격려 |
| 🌈 무지개 감정 | 5가지 이상 다른 감정 기록 | 무지개 뱃지 |
| 🦉 올빼미의 고백 | 새벽 2~5시 챗봇 이용 | 특별 위로 메시지 |
| 💌 타임트래블러 | 첫 타임캡슐 개봉 | 시간여행자 뱃지 |
| 🌸🌊🍂❄️ 사계절 마스터 | 4개 계절 모두 이용 | 풀 계절 뱃지 |
| 🎵 심야 라디오 | 밤 10시 이후 3회 추천 | DJ 모드 해금 |

---

## 🧪 테스트

### 백엔드

```bash
cd backend
source .venv/bin/activate
pytest
```

### 프론트엔드

```bash
cd frontend
npm run build    # 빌드 검증
npm run lint     # ESLint 검사
```

---

## 📦 빌드 & 배포

### 프론트엔드 프로덕션 빌드

```bash
cd frontend
npm run build
npm start        # 프로덕션 서버 (포트 3000)
```

### 백엔드 프로덕션 실행

```bash
cd backend
source .venv/bin/activate
uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 4
```

---

## 📄 라이선스

이 프로젝트는 개인 학습 및 포트폴리오 목적으로 제작되었습니다.

---

<div align="center">

**Mood Seasons** — 당신의 감정에 어울리는 계절을 찾아드려요 🌸🌊🍂❄️

</div>
