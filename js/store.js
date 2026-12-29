window.ClockIt = window.ClockIt || {};

(() => {
  const PLACE_KEY = 'clockit.place';
  const PLACE_FIELDS = ['name', 'region', 'country', 'timeZone'];

  ClockIt.createStore = (initialState) => {
    let state = { ...initialState };
    const listeners = [];

    return {
      getState: () => state,
      // Listeners run straight away, so elements are already visible when focus moves to them
      setState(changes) {
        const previousState = state;
        state = { ...state, ...changes };
        listeners.forEach((listener) => listener(state, previousState));
      },
      subscribe(listener) {
        listeners.push(listener);
      }
    };
  };

  ClockIt.savedPlace = {
    save({ name, region, country, timeZone }) {
      try {
        window.localStorage.setItem(PLACE_KEY, JSON.stringify({ name, region, country, timeZone }));
      } catch {
        // Storage may be refused, and the app works without it
      }
    },
    // Returns the matching listed city, or null
    load() {
      try {
        const saved = JSON.parse(window.localStorage.getItem(PLACE_KEY));
        return ClockIt.places.listedCountries
          .flatMap((country) => country.cities)
          .find((city) => PLACE_FIELDS.every((field) => city[field] === saved?.[field])) || null;
      } catch {
        return null;
      }
    }
  };
})();