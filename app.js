(() => {
  const store = ClockIt.createStore({
    place: ClockIt.savedPlace.load() || ClockIt.places.defaultPlace,
    openCountryCode: null,
    query: '',
    searching: false
  });
  const clockView = ClockIt.createClockView(store);
  const placePicker = ClockIt.createPlacePicker(store);
  const ticker = ClockIt.createTicker(() => {
    clockView.drawTime();
    placePicker.drawTime();
  });

  store.subscribe((state, previousState) => {
    if (state.place !== previousState.place) {
      ClockIt.savedPlace.save(state.place);
    }
  });

  document.getElementById('app').hidden = false;
  ticker.start();
})();