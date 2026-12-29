window.ClockIt = window.ClockIt || {};

(() => {
  const CITY_RESULT_LIMIT = 50;
  const NO_MATCH = 3;

  const timeZoneSupport = new Map();

  function isKnownTimeZone(timeZone) {
    if (!timeZoneSupport.has(timeZone)) {
      try {
        new Intl.DateTimeFormat('en-GB', { timeZone });
        timeZoneSupport.set(timeZone, true);
      } catch {
        timeZoneSupport.set(timeZone, false);
      }
    }
    return timeZoneSupport.get(timeZone);
  }

  // Lower case without accents or full stops, for matching
  function simplify(text) {
    const plainLetters = { ø: 'o', ł: 'l', đ: 'd', ß: 'ss', æ: 'ae', œ: 'oe', ı: 'i' };
    return text
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f.]/g, '')
      .replace(/[øłđßæœı]/g, (letter) => plainLetters[letter]);
  }

  const countriesByCode = new Map(countries.map((country) => [country.code, {
    ...country,
    cities: [],
    searchNames: [country.name, ...(country.terms || [])].map(simplify)
  }]));
  // Keeps the order of places.js, which puts larger cities first
  const listedCities = cities
    .filter((city) => countriesByCode.has(city.country) && isKnownTimeZone(city.timeZone))
    .map((city) => ({ ...city, searchName: simplify(city.name) }));
  listedCities.forEach((city) => countriesByCode.get(city.country).cities.push(city));
  const listedCountries = [...countriesByCode.values()]
    .filter((country) => country.cities.length)
    .sort((a, b) => (b.code === 'GB') - (a.code === 'GB') || a.name.localeCompare(b.name, 'en-GB'));

  // Checks January and July too, as some zones only differ for part of the year
  function hasDifferentTimes(places) {
    const now = new Date();
    const year = now.getUTCFullYear();
    const dates = [now, new Date(Date.UTC(year, 0, 1)), new Date(Date.UTC(year, 6, 1))];
    const timeZones = [...new Set(places.map((place) => place.timeZone))];
    const offsets = timeZones.map((timeZone) => dates.map((date) => getOffsetMinutes(date, timeZone)).join());
    return new Set(offsets).size > 1;
  }

  function rank(names, query) {
    return Math.min(...names.map((name) => {
      if (name === query) {
        return 0;
      }
      if (name.startsWith(query)) {
        return 1;
      }
      return name.includes(query) ? 2 : NO_MATCH;
    }));
  }

  function describeArea(place) {
    return [place.region, countriesByCode.get(place.country).name].filter(Boolean).join(', ');
  }

  // Expects a query that has been through simplify
  function search(query) {
    const countryMatches = listedCountries.map((country) => ({ country, rank: rank(country.searchNames, query) }));
    const cityMatches = listedCities
      .map((city) => ({ city, rank: rank([city.searchName], query) }))
      .filter((match) => match.rank < NO_MATCH)
      .sort((a, b) => a.rank - b.rank);
    // Sorting is stable, so countries come before cities of the same rank
    const matches = [...countryMatches, ...cityMatches.slice(0, CITY_RESULT_LIMIT)]
      .filter((match) => match.rank < NO_MATCH)
      .sort((a, b) => a.rank - b.rank);
    return { matches, tooManyCities: cityMatches.length > CITY_RESULT_LIMIT };
  }

  ClockIt.places = {
    CITY_RESULT_LIMIT,
    listedCountries,
    defaultPlace: listedCities.find((city) => city.country === 'GB' && city.name === 'London') || listedCities[0],
    getCountry: (code) => countriesByCode.get(code),
    isKnownTimeZone,
    simplify,
    hasDifferentTimes,
    describeArea,
    search
  };
})();