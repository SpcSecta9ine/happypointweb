# Happy Point Web Renewal

해피포인트 웹사이트 리뉴얼을 위한 Sites-compatible front-end prototype입니다.

## Current Direction

- 현재 사이트는 `해피포인트`, `혜택`, `나눔`, `마이페이지` 중심의 정보 포털 구조입니다.
- 1차 리뉴얼은 첫 방문자가 브랜드, 혜택, 앱 사용 이유를 빠르게 이해하도록 홈 화면을 재구성합니다.
- 핵심 흐름은 `문제 정의 -> IA -> 브랜드 혜택 -> 앱 전환`입니다.

## Renewal Decisions

- 첫 화면은 해피포인트 앱과 SPC 주요 브랜드를 한 번에 보여주는 풀스크린 이미지 배경을 사용한다.
- 히어로 카피는 이미지 위에 직접 올리고, `일상의 작은 행복을 / 하나로 연결하다`를 중심 메시지로 둔다.
- 헤더는 Apple OS 계열의 glass 효과를 사용하되, 큰 고정 바보다 미니멀한 pill 형태를 기본으로 한다.
- 스크롤 시 브랜드 구간에서는 해피포인트 코인 오브젝트가 중심 매개체가 되고, PB/BR/DD 오브젝트로 변형되는 흐름을 유지한다.
- 코인/오브젝트는 마우스 이동과 호버에 물리적으로 반응해야 한다.
- 3대 브랜드 소개 구간은 sticky 구조로, 스크롤할 때 장면이 걸리듯 전환되는 감각을 목표로 한다.
- App Experience 구간은 Cash App처럼 밝은 회색 배경, 중앙 모바일폰 마스크, 좌우 기능별 카피/CTA 구조를 따른다.
- App Experience의 좌측 카피는 고정 소개문이 아니라 각 기능 장면에 맞는 타이틀로 전환한다.
- App Experience 우측 pagination indicator는 제거하고, 각 기능을 확인하러 가는 CTA 버튼을 둔다.
- 모바일폰 목업은 두꺼운 검은 외곽 stroke나 뒤쪽 그림자 없이, 긴 세로 rectangle 화면이 마스킹된 형태로 표현한다.
- 앱 다운로드 버튼은 웹사이트의 glass/outline 버튼 톤을 유지하고, Apple/Google 엠블럼은 직접 그리지 않고 공식 배지에서 추출한 에셋을 사용한다.

## IA / Page Flow

- `Hero`: 해피포인트 앱 다운로드와 브랜드 탐색으로 진입시키는 첫 화면
- `Brand Journey`: 파리바게뜨, 배스킨라빈스, 던킨을 스크롤 장면으로 소개
- `Brand Universe`: 더 많은 SPC 브랜드가 하나의 해피포인트 앱으로 이어진다는 확장 메시지
- `App Experience`: Wallet, Coupon, Gift, Mission, Membership의 앱 사용 장면
- `Membership`: 등급별 혜택 구조
- `Download CTA`: 앱 다운로드 전환
- `Footer`: 로그인, 카드 등록, FAQ, 공지, 고객센터, 매장찾기, 법무 링크

## Implemented

- Sites `vinext` starter 기반 프로젝트 골격
- 해피포인트 리뉴얼 홈 프로토타입
- 현재 사이트 기반 IA 재분류
- 공식 해피포인트 메인 배너를 활용한 첫 화면 비주얼
- 한국어 메타데이터와 전역 스타일 정리
- 공식 앱스토어/구글플레이 배지 기반의 다운로드 버튼 엠블럼
- App Experience 5개 장면형 스크롤 섹션
- 한국어 단어 단위 줄바꿈 가이드와 `kr-keep-all` 유틸

## Korean Typography Guideline

- 이 웹사이트 전체의 한글 카피는 글자 단위가 아니라 단어 단위 줄바꿈을 기본 원칙으로 한다.
- 전역 `body`에 `word-break: keep-all`과 `overflow-wrap: break-word`를 적용해 모든 한글 텍스트의 기본 줄바꿈을 보호한다.
- 새 섹션, 버튼, 카드, 푸터, 모바일 바 등 모든 UI 카피 작성 시 한글 단어가 중간에서 쪼개지지 않는지 확인한다.
- 자동 줄바꿈만으로 리듬이 애매한 헤드라인/CTA/주요 설명은 의도한 단어 경계에서 직접 줄바꿈한다.
- 직접 줄바꿈이 필요한 React 문구는 문자열 하나로 길게 두지 말고 배열과 `LineBreakText`처럼 줄 단위 렌더링을 사용한다.
- 예: `내 등급과 다음 혜택이` / `선명하게 보이도록.`
- 예: `FRIEND에서 ROYAL까지, 성장하는` / `멤버십을 쉽게 이해하게 합니다.`

## Commands

```bash
npm install
npm run dev
npm run build
npm run lint
```

Local preview:

```bash
http://localhost:3000/
```

## Notes

- `.openai/hosting.json`의 D1/R2 바인딩은 현재 사용하지 않습니다.
- 실제 배포 전에는 공식 앱 다운로드 URL, QR, 브랜드 로고/이미지 사용 권한, footer 법무 정보를 확정해야 합니다.
