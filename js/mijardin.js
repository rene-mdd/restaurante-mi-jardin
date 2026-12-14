// Formularios -> mensaje de WhatsApp (el sitio es estático, sin servidor)
(function () {
  var WA = 'https://wa.me/18095898484?text=';
  document.querySelectorAll('form.js-wa').forEach(function (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (!form.checkValidity()) { form.classList.add('was-validated'); return; }
      var lines = [form.getAttribute('data-intro')];
      form.querySelectorAll('[data-label]').forEach(function (f) {
        var v = (f.value || '').trim();
        if (!v) return;
        if (f.type === 'date') { var p = v.split('-'); v = p[2] + '/' + p[1] + '/' + p[0]; }
        lines.push(f.getAttribute('data-label') + ': ' + v);
      });
      window.open(WA + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
    });
  });
  // videos: se cargan y reproducen solo cuando están en pantalla
  var vids = document.querySelectorAll('.video-card video');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { var p = en.target.play(); if (p) p.catch(function () {}); }
        else en.target.pause();
      });
    }, { threshold: 0.4 });
    vids.forEach(function (v) { io.observe(v); });
  }
  // fecha mínima = hoy
  var t = new Date(), iso = new Date(t.getTime() - t.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  document.querySelectorAll('input[type=date]').forEach(function (i) { i.min = iso; });
  // abrir la pestaña del menú indicada en la URL (menu.html#pizzas)
  if (location.hash) {
    var b = document.querySelector('[data-bs-target="#tab-' + location.hash.slice(1) + '"]');
    if (b && window.bootstrap) bootstrap.Tab.getOrCreateInstance(b).show();
  }
})();
