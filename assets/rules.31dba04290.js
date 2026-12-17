(function () {
  function fallback(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.className = 'offscreen';
      document.body.appendChild(ta); ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }
  function show(btn, code, ok) {
    var status = btn.parentNode.querySelector('.copystatus');
    if (!ok) {
      code.closest('details').open = true;
      var r = document.createRange(); r.selectNodeContents(code);
      var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
    }
    status.textContent = ok ? 'Copied' : 'The text is selected below. Press Ctrl+C to copy it.';
    clearTimeout(btn._t);
    btn._t = setTimeout(function () { status.textContent = ''; }, 4000);
  }
  document.querySelectorAll('.copybtn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var code = document.getElementById(btn.getAttribute('data-copy'));
      var text = code.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { show(btn, code, true); },
          function () { show(btn, code, fallback(text)); });
      } else {
        show(btn, code, fallback(text));
      }
    });
  });
})();
