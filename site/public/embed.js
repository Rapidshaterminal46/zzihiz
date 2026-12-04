// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
(function () {
  try {
    if (new URLSearchParams(window.location.search).get('embed') === '1') document.documentElement.classList.add('embed');
  } catch (e) { /* no URLSearchParams: show the full page */ }
})();
