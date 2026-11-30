(() => {
  const screen = document.getElementById('loading-screen');
  const stage = document.getElementById('stage');
  const bar = document.getElementById('loading-progress');
  const status = document.getElementById('loading-status');
  const retry = document.getElementById('loading-retry');
  let ready = false;
  let failed = false;
  let lastPaint = performance.now();
  const paint = async () => {
    if (document.hidden) {
      await new Promise(resolve => setTimeout(resolve, 0));
    } else {
      await new Promise(resolve => requestAnimationFrame(() => setTimeout(resolve, 0)));
    }
    lastPaint = performance.now();
  };
  const timeout = setTimeout(() => fail('Campus is taking longer than expected.'), 45000);

  function fail(message) {
    if (ready || failed) return;
    failed = true;
    clearTimeout(timeout);
    status.textContent = message;
    bar.hidden = true;
    retry.hidden = false;
  }

  retry.addEventListener('click', () => location.reload());
  window.campusLoading = {
    step(value, message) {
      if (ready || failed) return;
      bar.value = Math.max(bar.value, value);
      status.textContent = message;
    },
    async phase(value, message) {
      this.step(value, message);
      await paint();
    },
    frameDue() {
      return performance.now() - lastPaint > 45;
    },
    ready() {
      if (ready) return;
      ready = true;
      clearTimeout(timeout);
      bar.value = bar.max;
      performance.mark('campus-ready');
      stage.removeAttribute('inert');
      screen.hidden = true;
    },
    fail,
  };
  window.addEventListener('error', event => {
    if (event.target?.matches?.('script[data-campus-startup]')) {
      fail('A game file did not load.');
    }
  }, true);
})();
