const summary = document.getElementById('summary');
const failureList = document.getElementById('failures');
const comparisonRows = document.getElementById('comparison-rows');

const LONDON = 'Europe/London';
const NEW_YORK = 'America/New_York';
const SYDNEY = 'Australia/Sydney';
const JANUARY = '2026-01-15T12:00:00Z';
const JULY = '2026-07-15T12:00:00Z';

let total = 0;
let failed = 0;

function check(description, getActual, expected) {
  total += 1;
  let actual;
  try {
    actual = JSON.stringify(getActual());
  } catch (error) {
    actual = `Error: ${error.message}`;
  }
  if (actual !== JSON.stringify(expected)) {
    failed += 1;
    const item = document.createElement('li');
    item.textContent = `${description}. Expected ${JSON.stringify(expected)}, got ${actual}`;
    failureList.append(item);
  }
}

function checkClock(timeZone, moment, time, day, date, offset) {
  check(`${timeZone} at ${moment}`, () => {
    const instant = new Date(moment);
    return { ...formatMoment(instant, timeZone), offset: getOffsetMinutes(instant, timeZone) };
  }, { time, day, date, offset });
}

function checkOffset(timeZone, moment, offset) {
  check(`Offset of ${timeZone} at ${moment}`, () => getOffsetMinutes(new Date(moment), timeZone), offset);
}

function checkDifference(placeTimeZone, visitorTimeZone, moment, expected) {
  check(
    `${placeTimeZone} seen from ${visitorTimeZone || 'an unknown zone'} at ${moment}`,
    () => describeDifference(new Date(moment), placeTimeZone, visitorTimeZone),
    expected
  );
}

function testClockChanges() {
  checkClock(LONDON, '2026-03-29T00:59:59Z', '00:59:59', 'Sunday', '29 March 2026', 0);
  checkClock(LONDON, '2026-03-29T01:00:00Z', '02:00:00', 'Sunday', '29 March 2026', 60);
  checkClock(LONDON, '2026-10-25T00:59:59Z', '01:59:59', 'Sunday', '25 October 2026', 60);
  checkClock(LONDON, '2026-10-25T01:00:00Z', '01:00:00', 'Sunday', '25 October 2026', 0);

  checkClock(NEW_YORK, '2026-03-08T06:59:59Z', '01:59:59', 'Sunday', '8 March 2026', -300);
  checkClock(NEW_YORK, '2026-03-08T07:00:00Z', '03:00:00', 'Sunday', '8 March 2026', -240);
  checkClock(NEW_YORK, '2026-11-01T05:59:59Z', '01:59:59', 'Sunday', '1 November 2026', -240);
  checkClock(NEW_YORK, '2026-11-01T06:00:00Z', '01:00:00', 'Sunday', '1 November 2026', -300);

  checkClock(SYDNEY, '2026-04-04T15:59:59Z', '02:59:59', 'Sunday', '5 April 2026', 660);
  checkClock(SYDNEY, '2026-04-04T16:00:00Z', '02:00:00', 'Sunday', '5 April 2026', 600);
  checkClock(SYDNEY, '2026-10-03T15:59:59Z', '01:59:59', 'Sunday', '4 October 2026', 600);
  checkClock(SYDNEY, '2026-10-03T16:00:00Z', '03:00:00', 'Sunday', '4 October 2026', 660);
}

function testDifferences() {
  [
    [JANUARY, '5 hours behind you'],
    ['2026-03-08T06:59:59Z', '5 hours behind you'],
    ['2026-03-08T07:00:00Z', '4 hours behind you'],
    ['2026-03-15T12:00:00Z', '4 hours behind you'],
    ['2026-03-29T00:59:59Z', 'Yesterday · 4 hours behind you'],
    ['2026-03-29T01:00:00Z', 'Yesterday · 5 hours behind you'],
    [JULY, '5 hours behind you'],
    ['2026-10-25T00:59:59Z', 'Yesterday · 5 hours behind you'],
    ['2026-10-25T01:00:00Z', 'Yesterday · 4 hours behind you'],
    ['2026-10-28T12:00:00Z', '4 hours behind you'],
    ['2026-11-01T05:59:59Z', '4 hours behind you'],
    ['2026-11-01T06:00:00Z', '5 hours behind you']
  ].forEach(([moment, expected]) => checkDifference(NEW_YORK, LONDON, moment, expected));

  [
    [JANUARY, '11 hours ahead of you'],
    ['2026-04-01T12:00:00Z', '10 hours ahead of you'],
    [JULY, '9 hours ahead of you'],
    ['2026-10-15T12:00:00Z', '10 hours ahead of you'],
    ['2026-12-15T12:00:00Z', '11 hours ahead of you']
  ].forEach(([moment, expected]) => checkDifference(SYDNEY, LONDON, moment, expected));

  checkDifference(NEW_YORK, null, JANUARY, '5 hours behind the UK');
  checkDifference(LONDON, null, JULY, 'Same time as the UK');
}

function testZonesWithoutClockChanges() {
  [
    ['Asia/Tokyo', 540],
    ['Asia/Dubai', 240],
    ['Asia/Kolkata', 330],
    ['Australia/Perth', 480],
    ['America/Phoenix', -420]
  ].forEach(([timeZone, offset]) => {
    checkOffset(timeZone, JANUARY, offset);
    checkOffset(timeZone, JULY, offset);
  });
}

function testPartHourZones() {
  [
    ['Asia/Kolkata', 330, 330],
    ['Asia/Kathmandu', 345, 345],
    ['Australia/Adelaide', 630, 570],
    ['Pacific/Chatham', 825, 765],
    ['Pacific/Marquesas', -570, -570],
    ['Australia/Lord_Howe', 660, 630]
  ].forEach(([timeZone, january, july]) => {
    checkOffset(timeZone, JANUARY, january);
    checkOffset(timeZone, JULY, july);
  });

  checkDifference('Asia/Kolkata', LONDON, JANUARY, '5 hours 30 minutes ahead of you');
  checkDifference('Asia/Kolkata', LONDON, JULY, '4 hours 30 minutes ahead of you');
  checkDifference('Asia/Kathmandu', LONDON, JANUARY, '5 hours 45 minutes ahead of you');

  checkClock('Australia/Lord_Howe', '2026-04-04T14:59:59Z', '01:59:59', 'Sunday', '5 April 2026', 660);
  checkClock('Australia/Lord_Howe', '2026-04-04T15:00:00Z', '01:30:00', 'Sunday', '5 April 2026', 630);
  checkClock('Australia/Lord_Howe', '2026-10-03T15:29:59Z', '01:59:59', 'Sunday', '4 October 2026', 630);
  checkClock('Australia/Lord_Howe', '2026-10-03T15:30:00Z', '02:30:00', 'Sunday', '4 October 2026', 660);
}

function testDateLine() {
  checkOffset('Pacific/Kiritimati', JANUARY, 840);
  checkOffset('Pacific/Pago_Pago', JANUARY, -660);
  checkOffset('Pacific/Apia', JANUARY, 780);
  checkOffset('Pacific/Apia', JULY, 780);
  checkOffset('Pacific/Auckland', JANUARY, 780);
  checkOffset('Pacific/Auckland', JULY, 720);

  checkDifference('Pacific/Auckland', LONDON, JULY, 'Tomorrow · 11 hours ahead of you');
  checkDifference(LONDON, 'Pacific/Auckland', JULY, 'Yesterday · 11 hours behind you');
  checkDifference('Pacific/Pago_Pago', LONDON, '2026-01-15T05:00:00Z', 'Yesterday · 11 hours behind you');
  checkDifference('Pacific/Apia', 'Pacific/Pago_Pago', JANUARY, 'Tomorrow · 24 hours ahead of you');
  checkDifference('Pacific/Kiritimati', 'Pacific/Pago_Pago', '2026-01-15T10:30:00Z', '2 days ahead · 25 hours ahead of you');
  checkDifference('Pacific/Pago_Pago', 'Pacific/Kiritimati', '2026-01-15T10:30:00Z', '2 days behind · 25 hours behind you');

  // Month boundary
  checkClock('Pacific/Auckland', '2026-01-31T12:00:00Z', '01:00:00', 'Sunday', '1 February 2026', 780);
  checkDifference('Pacific/Auckland', LONDON, '2026-01-31T12:00:00Z', 'Tomorrow · 13 hours ahead of you');

  // Year boundaries
  checkClock('Pacific/Auckland', '2025-12-31T11:00:00Z', '00:00:00', 'Thursday', '1 January 2026', 780);
  checkClock('Pacific/Kiritimati', '2025-12-31T10:00:00Z', '00:00:00', 'Thursday', '1 January 2026', 840);
  checkDifference('Pacific/Kiritimati', LONDON, '2025-12-31T10:00:00Z', 'Tomorrow · 14 hours ahead of you');
  checkClock('Pacific/Pago_Pago', '2026-01-01T10:59:59Z', '23:59:59', 'Wednesday', '31 December 2025', -660);
  checkDifference('Pacific/Pago_Pago', LONDON, '2026-01-01T10:59:59Z', 'Yesterday · 11 hours behind you');
}

function testCountryCatalog() {
  const getCountries = () => ClockIt.countryCatalog.countries;
  const isWithin = (value, limit) => Number.isFinite(value) && Math.abs(value) <= limit;

  check('Number of countries and territories', () => getCountries().length, 249);
  check('Number of distinct country codes', () => new Set(getCountries().map(({ code }) => code)).size, 249);
  check(
    'Country codes that are not two capital letters',
    () => getCountries().filter(({ code }) => !/^[A-Z]{2}$/.test(code)).map(({ code }) => code),
    []
  );
  check(
    'Countries without a name',
    () => getCountries().filter(({ name }) => !name?.trim()).map(({ code }) => code),
    []
  );
  check(
    'Countries with a latitude out of range',
    () => getCountries().filter(({ latitude }) => !isWithin(latitude, 90)).map(({ code }) => code),
    []
  );
  check(
    'Countries with a longitude out of range',
    () => getCountries().filter(({ longitude }) => !isWithin(longitude, 180)).map(({ code }) => code),
    []
  );
  check(
    'Countries out of alphabetical order',
    () => getCountries()
      .filter(({ name }, index, all) => index > 0 && all[index - 1].name.localeCompare(name, 'en-GB') > 0)
      .map(({ code }) => code),
    []
  );
  // places.js has cities for GB but not for BV or HM
  check(
    'Countries with and without cities that are missing',
    () => ['BV', 'HM', 'GB'].filter((code) => !getCountries().some((country) => country.code === code)),
    []
  );
}

function runTests() {
  testClockChanges();
  testDifferences();
  testZonesWithoutClockChanges();
  testPartHourZones();
  testDateLine();
  testCountryCatalog();
  summary.textContent = `${total - failed} of ${total} tests passed, ${failed} failed.`;
}

function addComparisonRow([name, timeZone]) {
  const row = document.createElement('tr');
  const heading = document.createElement('th');
  const timeCell = document.createElement('td');
  const dateCell = document.createElement('td');
  heading.scope = 'row';
  heading.textContent = name;
  row.append(heading, timeCell, dateCell);
  comparisonRows.append(row);
  return { timeZone, timeCell, dateCell };
}

const comparisons = [
  ['London', LONDON],
  ['Cairo', 'Africa/Cairo'],
  ['Johannesburg', 'Africa/Johannesburg'],
  ['Tokyo', 'Asia/Tokyo'],
  ['Kathmandu', 'Asia/Kathmandu'],
  ['Dubai', 'Asia/Dubai'],
  ['New York', NEW_YORK],
  ['Los Angeles', 'America/Los_Angeles'],
  ['São Paulo', 'America/Sao_Paulo'],
  ['Buenos Aires', 'America/Argentina/Buenos_Aires'],
  ['Sydney', SYDNEY],
  ['Auckland', 'Pacific/Auckland']
].map(addComparisonRow);

function showComparisons() {
  const now = new Date();
  comparisons.forEach(({ timeZone, timeCell, dateCell }) => {
    try {
      const { time, day, date } = formatMoment(now, timeZone);
      timeCell.textContent = time;
      dateCell.textContent = `${day} ${date}`;
    } catch {
      timeCell.textContent = 'Not supported';
    }
  });
  setTimeout(showComparisons, 1000 - Date.now() % 1000);
}

runTests();
showComparisons();