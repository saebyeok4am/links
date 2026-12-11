/* -------------------------------------------------------------
   새벽네시 링크 설정
   주소를 바꾸거나 새 링크를 열 때는 이 파일만 고치면 됩니다.
   (index.html 은 건드리지 않아도 됩니다)
   ------------------------------------------------------------- */

window.SAEBYEOK_LINKS = {

  /* 크몽 상품 주소. 예: "https://kmong.com/gig/123456"
     값을 채우면 '준비 중' 카드가 그대로 '의뢰하기' 링크로 바뀝니다.
     비워 두면 지금처럼 '준비 중' 으로 남습니다.
     2026-12-11 09:51 승인된 크몽 1호 (#906286) — 19,000원 · 2일 이내. */
  kmong: "https://kmong.com/gig/906286",

  /* 수요조사 Google Form (2026-12-10 만든 'AI 0원 실험' 신청 폼).
     응답은 이 저장소에 적지 않은 계정의 Google Forms 에 쌓입니다(계정 주소는 비공개).
     새 폼으로 바꿀 때는 이 주소만 바꾸면 됩니다.
     (index.html 의 #survey-card 링크는 자바스크립트가 꺼졌을 때를 위한 기본값입니다.) */
  demandForm: "https://docs.google.com/forms/d/e/1FAIpQLSdu0LCxgn-3Vzlq9BAb5TslLSdmrplVGpc7lejlkPhgNtbogw/viewform"

};
