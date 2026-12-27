# 새벽네시 링크 (saebyeok4am.github.io/links)

SNS 프로필에 넣는 링크 모음 페이지.
**라이브: https://saebyeok4am.github.io/links/**

- 순수 정적 파일. 빌드 없음. `index.html` + `assets/` 만 올리면 끝.
- 외부 CDN·폰트·추적 스크립트 없음. 첫 화면 이미지 총량 약 30KB (webp, 없으면 jpg).
- 2026-12-09 첫 배포.

## 링크 바꾸는 법

`assets/js/links.js` 한 파일만 고칩니다.

```js
window.SAEBYEOK_LINKS = {
  kmong: "https://kmong.com/gig/123456",       // 비우면 '준비 중' 카드로 남음
  demandForm: "https://docs.google.com/forms/..." // 수요조사 카드가 열리는 폼
};
```

- 크몽 상품이 열리면 위 값을 채우고 커밋 → '준비 중' 카드가 자동으로 '의뢰하기' 링크와
  열린 상태 설명으로 바뀝니다. (`index.html` 의 `data-open-desc` 문구를 씁니다)
- 나머지 링크(생활비 절감 허브·고요한 성소)는 `index.html` 의 `<a href="...">` 를 직접 고칩니다.
- 새 링크를 추가할 때는 `index.html` 의 `<nav class="links">` 안에 `<a class="card">` 블록을 하나 복사해
  `href`·아이콘·제목·설명·배지를 바꾸면 됩니다.

## 수요조사 폼 (AI 0원 실험)

- 공개 응답 주소: `https://docs.google.com/forms/d/e/1FAIpQLSdu0LCxgn-3Vzlq9BAb5TslLSdmrplVGpc7lejlkPhgNtbogw/viewform`
- 폼 ID `1otPRMeFzKBYAFWQBDULsrJckt-4hBEhZ0ew0Y3wQimk` (2026-12-10 생성 · 응답 받는 중 · 이메일 수집 안 함)
- 문항 3개: ① 자동화하고 싶은 일(필수·장문) ② 원하는 형태(택1) ③ 알림 받을 이메일/닉네임(선택)
- 소유 계정 주소는 이 저장소에 적지 않는다(공개 저장소이므로). 폼은 만든 구글 계정으로 로그인해
  `docs.google.com/forms` 에서 열면 된다.
- 새 폼으로 바꿀 때: `assets/js/links.js` 의 `demandForm` 값만 교체 + `index.html` 의 `#survey-card` 기본 `href` 도 같이 교체.

## 숨긴 카드 되살리기 (네이버 블로그)

2026-12-10 에 네이버 블로그 카드를 페이지에서 내렸습니다.

- 이유 ①: 블로그 주소가 네이버 **메일 아이디를 추측할 수 있게** 해서 개인정보 노출 위험.
- 이유 ②: 공개 글이 **0건**이라 링크로 보낼 이유가 없음.

**되살리는 조건**: 블로그 첫 글을 올린 뒤, 아래 블록의 `href` 를 실제 블로그 주소로 바꿔
`<nav class="links">` 안 「생활비 절감 허브」 카드 다음에 넣습니다.
(주소를 저장소에 미리 적어 두지 않는 것이 목적이므로, 되살릴 때 직접 적습니다.)

```html
<a class="card" href="https://blog.naver.com/여기에-블로그-아이디" target="_blank" rel="noopener">
  <span class="card__icon" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H16l4 4v11.5A1.5 1.5 0 0 1 18.5 21h-13A1.5 1.5 0 0 1 4 19.5Z"/>
      <path d="M15.5 4v4.5H20"/>
      <path d="M8 12.5h7M8 16.5h5"/>
    </svg>
  </span>
  <span class="card__body">
    <span class="card__head">
      <span class="card__title">네이버 블로그</span>
      <span class="badge">기록</span>
    </span>
    <span class="card__desc">새벽에 쓰는 살림 기록. 만든 것과 아낀 것, 해 본 이야기.</span>
  </span>
  <span class="card__arrow" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M9 7h8v8"/></svg>
  </span>
</a>
```

되살릴 때는 `head` 의 `ProfilePage` `sameAs` 배열에도 주소를 다시 넣습니다.

## 배포

GitHub Pages, `main` 브랜치 루트에서 배포합니다. 파일 수정 후:

```
git add -A && git commit -m "링크 수정" && git push
```

1~2분 뒤 라이브에 반영됩니다. (Actions 탭의 `pages build and deployment` 로그에서 확인)

> GitHub 연결(Pickle) 권한으로는 **저장소 생성·Pages 설정 변경 API 가 403** 입니다.
> 새 저장소를 만들거나 Pages 소스를 바꿀 때는 github.com 웹 화면에서 하면 됩니다.
> 파일 푸시는 그대로 됩니다.

## 구성

| 파일 | 역할 |
| --- | --- |
| `index.html` | 페이지 본문·메타태그(OG/Twitter)·구조화 데이터(ProfilePage) |
| `assets/css/style.css` | 디자인 (네이비·골드, 모바일 우선, 320~1280px 대응) |
| `assets/js/links.js` | 링크 설정 (여기만 고치면 되는 파일) |
| `assets/js/main.js` | 시간대 인사·크몽 카드 활성화·주소 복사 |
| `assets/img/` | 프로필(webp/jpg), OG 이미지(1200×630), 파비콘 |
| `404.html` | 없는 주소 안내 |
| `robots.txt` · `sitemap.xml` · `site.webmanifest` | 검색·홈 화면 추가용 |

## 확인한 것 (2026-12-09)

- 라이브 https 에서 390px(iPhone 기준) 렌더링·가로 넘침 없음, 콘솔 오류 0건
- css·js·webp·jpg·og·파비콘 모두 200, 링크 클릭 시 실제 페이지로 이동 확인
  (생활비 절감 허브 / 고요한 성소)
- 320px 좁은 화면, 1280px 데스크톱 레이아웃 확인
- JavaScript 없이도 내용·링크 모두 보임 (시계 문구만 고정 문장으로 대체)
- 키보드 Tab 포커스, prefers-reduced-motion, 이미지 대체 텍스트 적용

## 2026-12-10 업데이트

- 「AI 0원 실험 시리즈」 하이라이트 블록 + 「나도 이런 AI/자동화 만들어 주세요」 수요조사 카드(구글 폼 연결) 추가
- 네이버 블로그 카드 내림(주소로 메일 아이디 추측 가능 · 글 0건). `sameAs` 에서도 제거
- 페이지에서 실명·전화·주소·이메일·순대 관련 정보 0건 재확인

## 2026-12-10 GEO 업데이트 (커밋 ac167b5)

- 구조화 데이터를 `ProfilePage` 하나에서 **`@graph`(ProfilePage · WebPage · WebSite · FAQPage)** 로 확장.
- 본문 끝에 **「자주 묻는 것」 정적 Q&A 5문항**(`<details>`) 추가 — JavaScript 없이도 읽히므로 검색·AI가 인용할 수 있다.
  - 새벽네시가 무엇인지 / 생활비 절감 허브가 무엇인지(화장지 10m당 114.8원~226.0원 예시 포함) / 고요한 성소가 어떤 게임인지(주소·무료·채팅 없음) / AI 0원 실험 시리즈 / 돈·개인정보
- 검증: JSON-LD 파싱 성공, h1 1개, 중복 id 0, 닫히지 않은 태그 0, 실명·전화·주소·이메일 0건, 라이브 HTTP 200.
- 스키마가 늘어날 때는 `index.html`의 `<script type="application/ld+json">` 안 `@graph` 배열에만 추가하면 된다.

## 2026-12-11 크몽 1호 카드 활성화

- 크몽 1호가 2026-12-11 09:51 승인됨(`#906286`, 「AI 업무 자동화 진단서 + 프롬프트 12종 + 시트」, 19,000원 · 2일 이내).
- `assets/js/links.js` 의 `kmong` 값을 `https://kmong.com/gig/906286` 으로 채우고,
  `index.html` 의 `#kmong-card` 도 자바스크립트 없이 열리도록 `<a class="card" href=...>` 로 바꿨다(배지 `의뢰하기`).
- 외부 접근 확인: `https://kmong.com/gig/906286` HTTP 200 · `<title>AI 업무 자동화 진단서 + 프롬프트 12종 + 시트 - 크몽</title>` · `og:description` "19,000원부터 · 2일 이내 완료".


## 2026-12-11 링크·문구 보완

- 「AI 0원 실험」 결과 칩에 **문화누리카드 12월 사용 가이드** 추가(허브 신규 페이지 연결).
- 허브 소개 문구의 **품목별 가이드 5편 → 6편** 정정(JSON-LD FAQ 답변·본문 FAQ 두 곳).
- 허브 카드 설명에 문화누리카드 가이드 안내 추가.
- 검증: JSON-LD 파싱 성공 · 중복 id 0 · 닫히지 않은 태그 0 · 모든 링크 HTTP 200.

## 2026-12-21 판매 동선 보완 (문 열림 감사)

- **크몽 1호 카드를 「AI 0원 실험 시리즈」 바로 아래(첫 카드)로 올렸습니다.** 예전에는 무료 카드 3개 뒤(5번째)에 있어 첫 화면에서 보이지 않았습니다. 현재 순서: 실험 시리즈 → **크몽 의뢰** → 수요조사 → 생활비 절감 허브 → 고요한 성소.
- 「돈이 드나요?」 FAQ(JSON-LD·본문 두 곳)에 "크몽 의뢰(19,000원)는 별도 유료 서비스"를 명시.
- `sameAs` 에 새벽네시 SNS 5곳(유튜브·인스타·스레드·X·틱톡) 추가.
- `dateModified`·푸터 날짜 2026-12-21 로 갱신.
- 검증: JSON-LD 파싱 OK · 중복 id 0 · 태그 균형 · 링크 7개 HTTP 200 · 라이브 반영 확인.

## 2026-12-23 크몽 2·3호 카드 추가 (로컬 초안 · 푸시 전)

- 크몽 2호 `#911923` 「배달 수수료/원가 장부 시트+손님 문구 40종」 · 2026-12-21 11:48 승인 · 첫 5명 10,000원(정가 24,000원)
  → `#kmong-card-2` 정적 카드 추가(`https://kmong.com/gig/911923`).
- 크몽 3호 `#924010` 「스마트플레이스 추천 소식 20편 + 쿠폰 조건 설계표」 · 2026-12-23 11:34 승인 · 12,000원(정가 24,000원)
  → `#kmong-card-3` 정적 카드 추가(`https://kmong.com/gig/924010`).
- 「돈이 드나요?」 FAQ(JSON-LD·본문)에 유료 서비스 3종으로 갱신 · `dateModified`·푸터 2026-12-23.
- 2026-12-23 라이브 확인: 906286·911923·924010 모두 HTTP 200 · 가격 표기 각각 19,000원부터 / 10,000원부터 / 12,000원부터 · 10분 내 응답.
- 카드 순서: 실험 시리즈 → 크몽 1호 → 크몽 2호 → 크몽 3호 → 수요조사 → 생활비 절감 허브 → 고요한 성소.

## 2026-12-27 링크허브 v2.1 (다각도 재검수 4건 반영)

- **최상단 1·2·3 순서**: ① 연말 무료 혜택·쿠폰 점검표(지금 바로 눌리는 무료, 12/31 마감) → ② 크몽(`https://kmong.com/@새벽네시AI`, 판매 중 3종 + 부모님 AI 영상편지·반려동물 릴스 문의) → ③ OGQ 검냥이 이모티콘 24종(심사 통과 · 곧 판매, 판매 링크 전까지 카드만).
- **가짜 화살표 제거**: 누를 수 없는 준비 중 카드(`.card--soon`)에는 `↗` 화살표를 넣지 않는다. CSS 로도 `.card--soon .card__arrow { display: none; }` 막아 둠.
- **내부 용어 정리**: 카드 제목·설명·FAQ 에서 내부 번호와 작업 문구를 고객이 바로 읽는 문구로 바꿨다.
- **옛 계정 아이디 제거**: JSON-LD `sameAs` 에서 옛 인스타·스레드 주소 2건을 뺐다(저장소 전체에서 옛 아이디 0건).
- **첫 화면 여백**: 히어로 위·아래 여백을 조금 줄여 390×844 첫 화면에 최상단 3장이 모두 들어온다.
- `dateModified`·푸터·sitemap `lastmod` 2026-12-27.

## 2026-12-28 크몽 3종 5,000원 오픈가 반영 (전수 QA)

- 2026-12-27 크몽 1~3호 리메이크(첫 5명 5,000원 오픈가)에 맞춰 링크허브의 옛 가격 표기를 전부 고쳤습니다.
  - 1호 `#906286` 「AI 업무 자동화 진단서 + 프롬프트 12종 + 시트」 — 첫 5명 5,000원(정가 19,000원) · 2일 이내 (기존 19,000원 표기 제거)
  - 2호 `#911923` 「배달 수수료/원가/마진 자동계산 엑셀+손님 문구 40종」 — 첫 5명 5,000원(정가 19,000원) (기존 첫 5명 10,000원·정가 24,000원 표기 제거)
  - 3호 `#924010` 「스마트플레이스 추천 소식 20편 + 쿠폰 조건 설계표」 — 첫 5명 5,000원(정가 24,000원) (기존 12,000원 표기 제거)
- 최상단 크몽 카드 설명(첫 5명 5,000원) · 「돈이 드나요?」 FAQ(JSON-LD·본문) 갱신.
- 「생활비 절감 허브」 FAQ 가이드 편수 6편 → 14편(현재 허브 가이드 수) 정정.
- `dateModified`·푸터·sitemap `lastmod` 2026-12-28.
