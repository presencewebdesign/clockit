window.ClockIt = window.ClockIt || {};

(() => {
  const FADE_MILLISECONDS = 200;

  function getVisitorTimeZone() {
    if (new URLSearchParams(window.location.search).get('zone') === 'unknown') {
      return null;
    }
    try {
      const { timeZone } = Intl.DateTimeFormat().resolvedOptions();
      return timeZone && timeZone !== 'Etc/Unknown' && ClockIt.places.isKnownTimeZone(timeZone) ? timeZone : null;
    } catch {
      return null;
    }
  }

  function getPeriod(hour) {
    if (hour >= 5 && hour < 8) {
      return { id: 'early-morning', words: 'Early morning' };
    }
    if (hour >= 8 && hour < 18) {
      return { id: 'daytime', words: 'Daytime' };
    }
    if (hour >= 18 && hour < 21) {
      return { id: 'evening', words: 'Evening' };
    }
    return { id: 'night', words: 'Night' };
  }

  ClockIt.createClockView = (store) => {
    const card = document.querySelector('.sky-card');
    const periodWords = document.getElementById('period-words');
    const placeName = document.getElementById('place-name');
    const placeCountry = document.getElementById('place-country');
    const timeDisplay = document.getElementById('time');
    const timeMain = document.getElementById('time-main');
    const timeSeconds = document.getElementById('time-seconds');
    const dayDisplay = document.getElementById('day');
    const dateDisplay = document.getElementById('date');
    const zoneNotice = document.getElementById('zone-notice');
    const differenceDisplay = document.getElementById('difference');
    const visitorTimeZone = getVisitorTimeZone();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function drawTime() {
      const now = new Date();
      const { timeZone } = store.getState().place;
      const { time, day, date } = formatMoment(now, timeZone);
      const period = getPeriod(Number(time.slice(0, 2)));
      card.dataset.period = period.id;
      periodWords.textContent = period.words;
      timeDisplay.dateTime = now.toISOString();
      timeMain.textContent = time.slice(0, 5);
      timeSeconds.textContent = time.slice(5);
      dayDisplay.textContent = day;
      dateDisplay.textContent = date;
      differenceDisplay.textContent = describeDifference(now, timeZone, visitorTimeZone);
    }

    function drawPlace() {
      const { place } = store.getState();
      placeName.textContent = place.name;
      placeCountry.textContent = ClockIt.places.describeArea(place);
      drawTime();
    }

    function fadeIn() {
      if (!reducedMotion.matches) {
        card.animate([{ opacity: 0.4 }, { opacity: 1 }], FADE_MILLISECONDS);
      }
    }

    zoneNotice.hidden = Boolean(visitorTimeZone);
    drawPlace();
    store.subscribe((state, previousState) => {
      if (state.place !== previousState.place) {
        drawPlace();
        fadeIn();
      }
    });

    return { drawTime };
  };
})();