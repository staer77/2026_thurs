# React 프로젝트 생성 위한 가이드 메모

## 소제목

### 소소제목

_굵은 글씨_
**더 굵은 글씨**

1. 1번째
2. 2번째

- 리스트됨

```

code

```

## 프로젝트 사전 설치

1. NodeJS 설치
2. 비쥬얼코드 설치
3. 챗지피티 코덱스 설치

## React + 타입스크립트 + vite

1. Menu --New Terminal 창 열기 (ctrl+shift+`)
2. 현재 경로에서 프로젝트 생성 멸령어 입력하기

```
npm create vite .
npm create vite . -- --template react-ts
```

3. 설치가 완료되면, 실행(코드가 어떻게 보여지는지)
   - 로컬 서버 및 실행 `npm run dev`

## 페이지 전환을 위한 Router 기능 적용

1. router 라이브러리 설치
   `npm install react-router-dom`
2. router 객체 만들기
   `const router = createBrowerRouter([])`
3. Layout 개념 활용해서 공통 적용사항 페이지 만들기
   `Layout.tsx 참조 `

프롬포터
규칙/기준/사용법/설명/방향
CLAUDE.MD -> claude
AGENT.MD -> CHATgpt
하네스
Struct -> 데이터를 가진 형태 ex: JSON파일

## 리액트 기본

1. 전처리 - 코드 파일 기준으로 import하는 것
2. 화면에 보여지는 걸 코드로 처리
3. 스타일
4. 왼쪽 및 위쪽이 우선 -> flex-start, 오른쪽 및 아래 -> flex-end
5. var(상위개념) -> 모든 변수 처리 / let -> 재할당가능 / const -> 재할당불가

- {} -> 속성을 넣는 객체

## 리액트 단축키

ctrl + space

## Superbase - Codex 연동방법

1. codex - Plugin supabase 연결 및 회원가입 / 로그인
   ㄴ Orgainzation(조직) 생성 > 프로젝트 생성
2. supabase 대시보드 페이지 중앙 상단에 `connect` 버튼 클릭
3. `framework / use a cliant Library` 선택
4. `framework - React / Variant - vite ` 선택
5. 하단에 step 에서 `copy prompt` 버튼 클릭해서 복붙
6. codex에 복붙

- `.env.loca` -> supabase에 키 노출되지 않도록
- `utils/supabase.ts` -> 접근 키를 사용해 supabase DB에 접속하도록 (사용유지 생성)

7. CRWD를 DB에서 사용할 수 있도록 SQL문 작성해서 DB 구조를 짬
   > codex에게 시킬 것
   > prompt 입력 : `현재 Web 구조에 맞춰서 supabase 테이블/버킷(Storage)/RLS 보안 정책에 맞는 SQL작성 `

### DB

| small       | large           |
| :---------- | :-------------- |
| name, id... | Storage(Bucket) |

| post              |
| :---------------- |
| id user_id        |
| :----------       |
| post_image        |
| :----------       |
| id post_id photos |

8. `supabase.sql` 생성된 sql문은 supabase의 대시보드 페이지의 SQL Editor에서 붙붙 후, _Run_ 버튼 실행하고, Success 결과 확인
   > 프로젝트 구조에 맞는 Table,Bucket,Policies 생성
9. 좌측 메뉴에서 Authentication(인증 설정) 메뉴로 이동
10. `Sign in/Provider` 메뉴로 진입
11. Confirm Email 메뉴 **비활성화**
    > 이메일 인증 절차 하지 않음(빠른 테스트를 위해)

# 디자인규칙 (필수참조)

- UI 들을 고치기 전에는 항상 DESIGN.mc 파일을 참조한다
- 색/간격/테두리/글자 tokens.ts 값들을 사용한다
- 화면 코드에 임의의 숫자나 hex 색상코드를 직접 입력하지 않는다
- 새 값이 필요하면 DESIGN.md > tokens.ts 순서로 먼저 추가하고 이유를 보고한다
