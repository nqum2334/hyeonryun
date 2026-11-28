[index.html](https://github.com/user-attachments/files/35539590/index.html)

<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>玄輪 · 현륜 설정 아카이브</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@300;400;600;900&family=Song+Myung&family=East+Sea+Dokdo&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/style.css">
</head>
<body>

<!-- ============ INTRO ============ -->
<div id="intro" aria-label="인트로">
  <div class="stars" aria-hidden="true"></div>
  <div class="lines" id="introLines"></div>
  <div class="title" id="introTitle">
    <div class="tbox"><span class="t">玄輪</span></div>
    <div class="sub">현륜 · 設定 記錄所</div>
    <button class="enter" id="introEnter">入</button>
  </div>
  <div class="fan" id="introFan" aria-hidden="true"></div>
  <button class="skip" id="introSkip">SKIP ▸</button>
</div>

<div class="dancheong"></div>
<header class="top">
  <div class="top-in">
    <a class="logo" href="#home" aria-label="홈">
      <span class="hj">玄輪</span>
      <span class="lt"><b>현륜 아카이브</b>設定 記錄所</span>
    </a>
    <nav class="main" id="nav"></nav>
    <div class="search">
      <input id="q" type="search" placeholder="기록 검색" autocomplete="off" aria-label="기록 검색">
      <div class="results" id="res"></div>
    </div>
  </div>
</header>

<main id="app"></main>

<div id="lb" role="dialog" aria-modal="true" aria-label="이미지 확대"><button class="x" id="lbX" aria-label="닫기">✕</button><button class="pv" id="lbP" aria-label="이전">◀</button><button class="nx" id="lbN" aria-label="다음">▶</button><img id="lbImg" alt=""><div class="lbcap" id="lbCap"></div></div>

<footer>
  <div class="in">
    <div><span class="hj">玄輪</span>設定 記錄所 — 제작 중인 자료이며, 일부 기록은 봉인(미작성) 상태입니다.</div>
    <button id="replay">인트로 다시 보기</button>
  </div>
</footer>

<script src="js/app.js"></script>
</body>
</html>
