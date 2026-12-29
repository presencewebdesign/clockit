window.ClockIt = window.ClockIt || {};

(() => {
  function getCurrentMinute() {
    return Math.floor(Date.now() / MILLISECONDS_PER_MINUTE);
  }

  function formatRowTime(timeZone) {
    return formatMoment(new Date(), timeZone).time.slice(0, 5);
  }

  function createSpan(className, text) {
    const span = document.createElement('span');
    span.className = className;
    span.textContent = text;
    return span;
  }

  ClockIt.createPlacePicker = (store) => {
    const {
      CITY_RESULT_LIMIT,
      listedCountries,
      getCountry,
      simplify,
      hasDifferentTimes,
      describeArea,
      search
    } = ClockIt.places;

    const changeButton = document.getElementById('change-place');
    const closeButton = document.getElementById('close-search');
    const searchView = document.getElementById('search');
    const searchInput = document.getElementById('search-input');
    const searchMessage = document.getElementById('search-message');
    const countryView = document.getElementById('country-view');
    const backButton = document.getElementById('all-countries');
    const countryHeading = document.getElementById('country-heading');
    const countryNote = document.getElementById('country-note');
    const countryTime = document.getElementById('country-time');
    const placeList = document.getElementById('place-list');
    const announcement = document.getElementById('announcement');

    // Must match the breakpoint in styles.css
    const wideScreen = window.matchMedia('(min-width: 48rem)');

    const cityButtons = new Map();
    const rowTimes = [];
    let shownMinute;
    let rowTimeTimer;

    function addListButton(name, detail, timeZone) {
      const item = document.createElement('li');
      const button = document.createElement('button');
      const timeText = createSpan('list-time', formatRowTime(timeZone));
      button.type = 'button';
      button.append(createSpan('list-name', name), ' ', createSpan('list-detail', detail), ' ', timeText);
      rowTimes.push({ element: timeText, timeZone });
      item.append(button);
      placeList.append(item);
      return button;
    }

    function addCountry(country) {
      const [largestCity] = country.cities;
      const button = addListButton(country.name, largestCity.name, largestCity.timeZone);
      button.dataset.code = country.code;
      button.addEventListener('click', () => selectCountry(country));
    }

    function addCity(city) {
      const button = addListButton(city.name, describeArea(city), city.timeZone);
      cityButtons.set(city, button);
      button.addEventListener('click', () => choosePlace(city));
    }

    function markCurrent(place) {
      placeList.querySelector('[aria-current]')?.removeAttribute('aria-current');
      cityButtons.get(place)?.setAttribute('aria-current', 'true');
    }

    function showNoResults() {
      const title = document.createElement('p');
      const titleText = document.createElement('strong');
      const advice = document.createElement('p');
      titleText.textContent = 'No places found';
      title.append(titleText);
      advice.textContent = 'Check the spelling, or try a nearby city or the country name.';
      searchMessage.replaceChildren(title, advice);
    }

    function drawResults(query) {
      const { matches, tooManyCities } = search(query);
      matches.forEach(({ country, city }) => {
        if (country) {
          addCountry(country);
        } else {
          addCity(city);
        }
      });

      if (!matches.length) {
        showNoResults();
      } else if (tooManyCities) {
        searchMessage.textContent = `Showing only ${CITY_RESULT_LIMIT} matching cities. Type more to narrow the list.`;
      } else {
        searchMessage.textContent = '';
      }
    }

    function drawCountryNote({ openCountryCode, place }) {
      if (!openCountryCode) {
        return;
      }
      countryNote.textContent = hasDifferentTimes(getCountry(openCountryCode).cities)
        ? `This country has several time zones. Showing ${place.name}. Choose another city for its time.`
        : `Showing ${place.name}. You can choose another city.`;
    }

    function drawCities(country) {
      countryHeading.textContent = country.name;
      [...country.cities]
        .sort((a, b) => a.name.localeCompare(b.name, 'en-GB'))
        .forEach(addCity);
    }

    function scrollToListTop(searching) {
      searchView.scrollTop = 0;
      if (searching && !wideScreen.matches) {
        window.scrollTo(0, 0);
      }
    }

    function drawList(state) {
      const query = simplify(state.query);
      placeList.replaceChildren();
      cityButtons.clear();
      rowTimes.length = 0;
      shownMinute = getCurrentMinute();
      countryView.hidden = !state.openCountryCode;

      if (query) {
        drawResults(query);
      } else {
        searchMessage.textContent = '';
        if (state.openCountryCode) {
          drawCountryNote(state);
          drawCities(getCountry(state.openCountryCode));
        } else {
          listedCountries.forEach(addCountry);
        }
      }
      markCurrent(state.place);
      scrollToListTop(state.searching);
    }

    // Changes only the text, so focus and scroll position stay where they are
    function drawRowTimes() {
      const minute = getCurrentMinute();
      if (minute !== shownMinute) {
        shownMinute = minute;
        rowTimes.forEach(({ element, timeZone }) => {
          element.textContent = formatRowTime(timeZone);
        });
      }
    }

    function scheduleRowTimeRefresh() {
      clearTimeout(rowTimeTimer);
      if (document.visibilityState !== 'visible') {
        return;
      }
      rowTimeTimer = setTimeout(() => {
        drawRowTimes();
        scheduleRowTimeRefresh();
      }, MILLISECONDS_PER_MINUTE - Date.now() % MILLISECONDS_PER_MINUTE);
    }

    function refreshRowTimes() {
      drawRowTimes();
      scheduleRowTimeRefresh();
    }

    function drawTime() {
      const { place } = store.getState();
      countryTime.textContent = `${formatMoment(new Date(), place.timeZone).time} in ${place.name}`;
    }

    // With no previous state, everything is drawn
    function draw(state, previousState) {
      const placeChanged = state.place !== previousState?.place;
      document.body.classList.toggle('searching', state.searching);
      if (searchInput.value !== state.query) {
        searchInput.value = state.query;
      }
      // Rebuilding only when needed keeps focus on a chosen city and avoids repeat announcements
      if (state.query !== previousState?.query || state.openCountryCode !== previousState?.openCountryCode) {
        drawList(state);
      } else if (placeChanged) {
        markCurrent(state.place);
        drawCountryNote(state);
      }
      if (placeChanged) {
        drawTime();
      }
    }

    function announcePlace(place) {
      announcement.textContent = `Showing ${place.name}, ${describeArea(place)}`;
    }

    function openSearch() {
      store.setState({ query: '', openCountryCode: null, searching: true });
      searchInput.focus();
    }

    function closeSearch() {
      store.setState({ searching: false });
      // Keeps the place name in view when large text pushes the button down the page
      changeButton.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }

    function choosePlace(place) {
      store.setState({ place });
      // The place may not have changed, so the button is marked here too
      markCurrent(place);
      announcePlace(place);
      if (!wideScreen.matches) {
        closeSearch();
      }
    }

    function selectCountry(country) {
      const [largestCity] = country.cities;
      store.setState({ place: largestCity });
      announcePlace(largestCity);
      if (!wideScreen.matches && !hasDifferentTimes(country.cities)) {
        closeSearch();
      } else {
        store.setState({ openCountryCode: country.code, query: '' });
        countryHeading.focus();
      }
    }

    function showAllCountries() {
      const { openCountryCode } = store.getState();
      store.setState({ openCountryCode: null });
      placeList.querySelector(`[data-code="${openCountryCode}"]`).focus();
    }

    changeButton.addEventListener('click', openSearch);
    closeButton.addEventListener('click', closeSearch);
    backButton.addEventListener('click', showAllCountries);
    searchInput.addEventListener('input', () => {
      store.setState({ query: searchInput.value, openCountryCode: null });
    });
    searchInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' && !event.isComposing && simplify(searchInput.value)) {
        // Stops the same key press also activating whatever gets focus next
        event.preventDefault();
        placeList.querySelector('button')?.click();
      }
    });
    searchView.addEventListener('keydown', (event) => {
      // In a filled search box, Escape clears the text first
      const clearingText = event.target === searchInput && searchInput.value;
      if (event.key === 'Escape' && !wideScreen.matches && !clearingText) {
        closeSearch();
      }
    });

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        refreshRowTimes();
      } else {
        clearTimeout(rowTimeTimer);
      }
    });
    window.addEventListener('pageshow', refreshRowTimes);

    draw(store.getState());
    store.subscribe(draw);
    scheduleRowTimeRefresh();

    return { drawTime };
  };
})();