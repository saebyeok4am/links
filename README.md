# 새벽네시 링크 (saebyeok4am-links)

SNS 프로필에 넣는 링크 모음 페이지. https://saebyeok4am.github.io/links/

- 순수 정적 파일. 빌드 없음. `index.html` + `assets/` 만 올리면 끝.
- 외부 CDN·폰트·추적 스크립트 없음. 이미지 총량 약 30KB.

## 링크 바꾸는 법

`assets/js/links.js` 한 파일만 고칩니다.

```js
window.SAEBYEOK_LINKS = {
  kmong: "https://kmong.com/gig/123456"   // 비우면 '준비 중' 카드로 남음
};
```

- 크몽 상품이 열리면 위 값을 채우고 커밋 → '준비 중' 카드가 자동으로 '의뢰하기' 링크가 됩니다.
- 나머지 링크(생활비 절감 허브·고요한 성소·블로그)는 `index.html` 의 `<a href="...">` 를 직접 고칩니다.
- 새 링크를 추가할 때는 `index.html` 의 `<nav class="links">` 안에 `<a class="card">` 블록을 하나 복사해
  `href`·아이콘·제목·설명·배지를 바꾸면 됩니다.

## 배포

GitHub Pages (main 브랜치 루트). 파일 수정 후:

```
git add -A && git commit -m "링크 수정" && git push
```

1~2분 뒤 https://saebyeok4am.github.io/links/ 에 반영됩니다.

## 구성

| 파일 | 역할 |
| --- | --- |
| `index.html` | 페이지 본문·메타태그·구조화 데이터 |
| `assets/css/style.css` | 디자인 (네이비·골드, 모바일 우선) |
| `assets/js/links.js` | 링크 설정 (여기만 고치면 되는 파일) |
| `assets/js/main.js` | 시간대 인사·크몽 카드 활성화·주소 복사 |
| `assets/img/` | 프로필(webp/jpg), OG 이미지, 아이콘 |
| `404.html` | 없는 주소 안내 |

## 확인한 것

- 320 / 390 / 430 / 768 / 1280px 렌더링, 콘솔 오류 0건
- 이미지 webp 지원·미지원(jpg 대체) 모두 표시
- prefers-reduced-motion, 키보드 포커스, 스크린리더용 대체 텍스트
