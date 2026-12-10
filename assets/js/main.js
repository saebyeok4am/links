(function () {
  'use strict';

  var LINKS = window.SAEBYEOK_LINKS || {};

  /* 1. 지금 몇 시인지에 따라 히어로 아래 한 줄이 바뀝니다.
        방문자의 기기 시계만 읽고, 어디로도 보내지 않습니다. */
  var nowEl = document.getElementById('now');

  function pad(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function timeLine() {
    var d = new Date();
    var h = d.getHours();
    var m = d.getMinutes();
    var period = h < 5 ? '새벽' : h < 7 ? '이른 아침' : h < 12 ? '아침' : h < 18 ? '오후' : h < 22 ? '저녁' : '밤';
    var msg;
    if (h < 5) {
      msg = '아직 깨어 있는 사람이 여기 또 있네요.';
    } else if (h < 7) {
      msg = '해 뜨기 전에 하루를 시작하셨네요.';
    } else if (h < 12) {
      msg = '장 볼 게 있으면 단가부터 비교해 보세요.';
    } else if (h < 18) {
      msg = '낮에도 이 문은 조용히 열려 있습니다.';
    } else if (h < 22) {
      msg = '마음이 무거우면 성소에 들러 보세요.';
    } else {
      msg = '잠이 오지 않으면, 여기서 잠깐 앉아 가세요.';
    }
    return '지금 ' + period + ' ' + (h % 12 || 12) + '시 ' + pad(m) + '분 — ' + msg;
  }

  if (nowEl) {
    nowEl.textContent = timeLine();
    setInterval(function () {
      nowEl.textContent = timeLine();
    }, 30000);
  }

  /* 2. 링크 설정에 크몽 주소가 들어오면 '준비 중' 카드를 실제 링크로 바꿉니다. */
  if (LINKS.kmong) {
    var soon = document.getElementById('kmong-card');
    if (soon && soon.parentNode) {
      var a = document.createElement('a');
      a.className = 'card';
      a.id = 'kmong-card';
      a.href = LINKS.kmong;
      a.target = '_blank';
      a.rel = 'noopener';
      a.innerHTML = soon.innerHTML;

      var badge = a.querySelector('#kmong-badge');
      if (badge) {
        badge.className = 'badge';
        badge.textContent = '의뢰하기';
        badge.removeAttribute('id');
      }
      var desc = a.querySelector('#kmong-desc');
      if (desc && desc.dataset.openDesc) {
        desc.textContent = desc.dataset.openDesc;
      }
      var arrow = a.querySelector('.card__arrow--quiet');
      if (arrow) {
        arrow.classList.remove('card__arrow--quiet');
        arrow.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M9 7h8v8"/></svg>';
      }
      soon.parentNode.replaceChild(a, soon);
    }
  }

  /* 3. 수요조사 카드 — links.js 의 demandForm 주소를 씁니다.
        (자바스크립트가 꺼져 있으면 index.html 에 적힌 기본 주소로 열립니다) */
  var survey = document.getElementById('survey-card');
  if (survey && LINKS.demandForm) {
    survey.setAttribute('href', LINKS.demandForm);
  }

  /* 4. 링크 복사 — 인스타그램 프로필에 붙일 때 */
  var shareBtn = document.getElementById('share');
  var shareLabel = document.getElementById('share-label');

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try {
        ok = document.execCommand('copy');
      } catch (err) {
        ok = false;
      }
      document.body.removeChild(ta);
      ok ? resolve() : reject(new Error('copy failed'));
    });
  }

  if (shareBtn && shareLabel) {
    var timer = null;
    shareBtn.addEventListener('click', function () {
      copyText(window.location.href).then(function () {
        shareLabel.textContent = '주소를 복사했어요';
      }, function () {
        shareLabel.textContent = window.location.href;
      }).then(function () {
        clearTimeout(timer);
        timer = setTimeout(function () {
          shareLabel.textContent = '링크 복사';
        }, 2400);
      });
    });
  }
})();
