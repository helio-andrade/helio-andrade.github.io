(function () {
  var raiz = document.documentElement, bt = document.getElementById('tema');
  function rotulo() { bt.title = raiz.dataset.tema === 'claro' ? 'Tema escuro' : 'Tema claro'; bt.setAttribute('aria-label', bt.title); }
  bt.addEventListener('click', function () {
    var claro = raiz.dataset.tema !== 'claro';
    if (claro) raiz.dataset.tema = 'claro'; else delete raiz.dataset.tema;
    try { localStorage.setItem('tema', claro ? 'claro' : 'escuro'); } catch (e) {}
    rotulo();
  });
  rotulo();

  // botão de copiar nos blocos de código
  document.querySelectorAll('.cdx-cod').forEach(function (f) {
    var barra = f.querySelector('figcaption'), b = document.createElement('button');
    if (!barra) { barra = document.createElement('div'); barra.className = 'cdx-cod-barra'; barra.append(document.createElement('span')); f.prepend(barra); }
    b.type = 'button'; b.textContent = 'Copiar'; barra.append(b);
    b.addEventListener('click', function () {
      navigator.clipboard.writeText(f.querySelector('code').textContent).then(
        function () { b.textContent = 'Copiado'; }, function () { b.textContent = 'Não copiou'; });
      setTimeout(function () { b.textContent = 'Copiar'; }, 1800);
    });
  });

  // glossário: o clique mostra a definição; o link leva ao verbete no cod3x
  var cx = null, dono = null;
  function fecha() { if (cx) cx.remove(); cx = dono = null; }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('.cdx-termo[data-def]');
    if (!a) { if (cx && !cx.contains(e.target)) fecha(); return; }
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    var repete = dono === a; fecha(); if (repete) return;
    dono = a; cx = document.createElement('div'); cx.id = 'definicao'; cx.setAttribute('role', 'status');
    var v = document.createElement('a'); v.href = a.href; v.textContent = 'Ver no glossário do cod3x';
    cx.append(a.dataset.def, v); a.after(cx);
    var p = cx.offsetParent || document.body, r = a.getBoundingClientRect(), q = p.getBoundingClientRect();
    var x = Math.max(16, Math.min(r.left, raiz.clientWidth - cx.offsetWidth - 16));
    cx.style.left = x - q.left + 'px'; cx.style.top = r.bottom - q.top + 6 + 'px';
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && cx) { var d = dono; fecha(); d.focus(); } });
})();
