/* Mobile menu for pages whose nav links hide on small screens. */
(function () {
  var inner = document.querySelector('.nav .nav-inner');
  if (!inner || document.querySelector('.nav-hamburger, #hamburger')) return;
  var links = inner.querySelectorAll('.nav-links a'); if (!links.length) return;
  var cta = inner.querySelector('.nav-cta a');

  var css = document.createElement('style');
  css.textContent =
    '.nav-burger{display:none;width:44px;height:44px;margin-left:12px;border:0;border-radius:50%;background:rgba(255,246,240,.96);box-shadow:0 2px 10px rgba(0,0,0,.18);cursor:pointer;align-items:center;justify-content:center;flex-direction:column;gap:5px;padding:0}' +
    '.nav-burger span{display:block;width:20px;height:2px;background:#000;border-radius:2px;transition:transform .25s,opacity .2s}' +
    '.nav-burger.open span:nth-child(1){transform:translateY(7px) rotate(45deg)}' +
    '.nav-burger.open span:nth-child(2){opacity:0}' +
    '.nav-burger.open span:nth-child(3){transform:translateY(-7px) rotate(-45deg)}' +
    '.nav-mobile{display:none;position:absolute;top:100%;left:0;right:0;background:#fff;box-shadow:0 18px 40px rgba(63,33,30,.22);padding:8px 24px 22px;list-style:none;margin:0}' +
    '.nav-mobile.open{display:block}' +
    '.nav-mobile a{display:block;padding:15px 4px;border-bottom:1px solid rgba(63,33,30,.1);color:#000;font-size:1.05rem;font-weight:500;text-decoration:none;text-transform:none;letter-spacing:0}' +
    '.nav-mobile a.current{color:#F47B5A;font-weight:700}' +
    '.nav-mobile li:last-child a{border-bottom:0}' +
    '.nav-mobile .m-cta{margin-top:14px;text-align:center;background:#F47B5A;color:#fff;border-radius:999px;font-weight:700;padding:14px}' +
    '@media(max-width:860px){.nav-burger{display:flex}.nav .nav-cta{display:none}}';
  document.head.appendChild(css);

  var page = location.pathname.split('/').pop() || 'index.html';
  var ul = document.createElement('ul'); ul.className = 'nav-mobile'; ul.id = 'nav-mobile';
  links.forEach(function (a) {
    var li = document.createElement('li'), l = document.createElement('a');
    l.href = a.getAttribute('href'); l.textContent = a.textContent.trim();
    if (l.getAttribute('href') === page || (page === '' && l.getAttribute('href') === 'index.html')) l.className = 'current';
    li.appendChild(l); ul.appendChild(li);
  });
  if (cta) {
    var li = document.createElement('li'), c = document.createElement('a');
    c.href = cta.getAttribute('href'); c.textContent = cta.textContent.trim(); c.className = 'm-cta';
    if (cta.target) { c.target = cta.target; c.rel = 'noopener'; }
    li.appendChild(c); ul.appendChild(li);
  }

  var b = document.createElement('button');
  b.className = 'nav-burger'; b.type = 'button'; b.setAttribute('aria-label', 'Open menu');
  b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'nav-mobile');
  b.innerHTML = '<span></span><span></span><span></span>';
  (inner.querySelector('.nav-right') || inner).appendChild(b);
  inner.parentNode.appendChild(ul);

  function set(o) { ul.classList.toggle('open', o); b.classList.toggle('open', o); b.setAttribute('aria-expanded', o); b.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); }
  b.addEventListener('click', function () { set(!ul.classList.contains('open')); });
  ul.addEventListener('click', function (e) { if (e.target.tagName === 'A') set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  window.addEventListener('resize', function () { if (innerWidth > 860) set(false); });
})();
