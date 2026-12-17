// 재직 기간을 오늘 날짜 기준으로 계산 (만 기준: 입사 달부터 지난 달 수)
document.querySelectorAll('.tenure[data-since]').forEach(function (el) {
  var p = el.dataset.since.split('-'), now = new Date();
  var m = (now.getFullYear() - +p[0]) * 12 + (now.getMonth() + 1 - +p[1]);
  var y = Math.floor(m / 12), r = m % 12;
  el.textContent = (y ? y + '년' : '') + (y && r ? ' ' : '') + (r ? r + '개월' : '');
});
// 화면 이미지가 보이기 시작하면 떠오르게
(function () {
  var stages = document.querySelectorAll('.stage, .time');
  if (!('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('js');
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  stages.forEach(function (s) { io.observe(s); });
})();
// 지금 보고 있는 프로젝트를 왼쪽 목록에 표시
(function () {
  var links = [].slice.call(document.querySelectorAll('aside nav a'));
  var targets = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  function mark() {
    var k = 0;
    targets.forEach(function (t, i) { if (t.getBoundingClientRect().top < innerHeight * 0.45) k = i; });
    links.forEach(function (a, i) {
      if (i === k) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  addEventListener('scroll', mark, { passive: true });
  addEventListener('resize', mark);
  mark();
})();
