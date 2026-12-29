window.ClockIt = window.ClockIt || {};

(() => {
  ClockIt.createTicker = (onTick) => {
    let timer;

    // Waits until the next whole second each time, so the clock doesn't drift
    function tick() {
      onTick();
      timer = setTimeout(tick, 1000 - Date.now() % 1000);
    }

    function start() {
      clearTimeout(timer);
      tick();
    }

    // Timers pause while the page is hidden or the phone is locked
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        start();
      }
    });
    window.addEventListener('pageshow', start);

    return { start };
  };
})();