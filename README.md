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
  kmong: "https://kmong.com/gig/123456"   // 비우면 '준비 중' 카드로 남음
};
```

- 크몽 상품이 열리면 위 값을 채우고 커밋 → '준비 중' 카드가 자동으로 '의뢰하기' 링크와
  열린 상태 설명으로 바뀝니다. (`index.html` 의 `data-open-desc` 문구를 씁니다)
- 나머지 링크(생활비 절감 허브·고요한 성소·블로그)는 `index.html` 의 `<a href="...">` 를 직접 고칩니다.
- 새 링크를 추가할 때는 `index.html` 의 `<nav class="links">` 안에 `<a class="card">` 블록을 하나 복사해
  `href`·아이콘·제목·설명·배지를 바꾸면 됩니다.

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
- css·js·webp·jpg·og·파비콘 모두 200, 세 링크 클릭 시 실제 페이지로 이동 확인
  (생활비 절감 허브 / 고요한 성소 / 네이버 블로그 — 블로그는 모바일 주소로 자동 전환)
- 320px 좁은 화면, 1280px 데스크톱 레이아웃 확인
- JavaScript 없이도 내용·링크 모두 보임 (시계 문구만 고정 문장으로 대체)
- 키보드 Tab 포커스, prefers-reduced-motion, 이미지 대체 텍스트 적용
