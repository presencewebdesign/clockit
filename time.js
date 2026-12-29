// Time calculations shared by the app and the tests
const FALLBACK_TIME_ZONE = 'Europe/London';
const MILLISECONDS_PER_MINUTE = 60000;
const MILLISECONDS_PER_DAY = 86400000;
// Keyed by how many days the place's date is from the visitor's
const DAY_LABELS = { '-2': '2 days behind', '-1': 'Yesterday', 1: 'Tomorrow', 2: '2 days ahead' };

const formattersByTimeZone = new Map();

function getFormatters(timeZone) {
  if (!formattersByTimeZone.has(timeZone)) {
    formattersByTimeZone.set(timeZone, {
      time: new Intl.DateTimeFormat('en-GB', {
        timeZone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hourCycle: 'h23'
      }),
      day: new Intl.DateTimeFormat('en-GB', { timeZone, weekday: 'long' }),
      date: new Intl.DateTimeFormat('en-GB', { timeZone, day: 'numeric', month: 'long', year: 'numeric' })
    });
  }
  return formattersByTimeZone.get(timeZone);
}

function formatMoment(moment, timeZone) {
  const { time, day, date } = getFormatters(timeZone);
  return { time: time.format(moment), day: day.format(moment), date: date.format(moment) };
}

function getOffsetMinutes(date, timeZone) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    hourCycle: 'h23'
  }).formatToParts(date);
  const value = (type) => Number(parts.find((part) => part.type === type).value);
  const wallClock = Date.UTC(value('year'), value('month') - 1, value('day'), value('hour'), value('minute'), value('second'));
  return Math.round((wallClock - date.getTime()) / MILLISECONDS_PER_MINUTE);
}

function getDayNumber(date, offsetMinutes) {
  return Math.floor((date.getTime() + offsetMinutes * MILLISECONDS_PER_MINUTE) / MILLISECONDS_PER_DAY);
}

function plural(count, unit) {
  return `${count} ${unit}${count === 1 ? '' : 's'}`;
}

function describeTimeGap(difference, comparedWith) {
  if (difference === 0) {
    return `Same time as ${comparedWith}`;
  }
  const hours = Math.floor(Math.abs(difference) / 60);
  const minutes = Math.abs(difference) % 60;
  const amount = [
    hours ? plural(hours, 'hour') : '',
    minutes ? plural(minutes, 'minute') : ''
  ].filter(Boolean).join(' ');
  return `${amount} ${difference > 0 ? 'ahead of' : 'behind'} ${comparedWith}`;
}

// A visitor time zone of null means it couldn't be detected
function describeDifference(date, placeTimeZone, visitorTimeZone) {
  const placeOffset = getOffsetMinutes(date, placeTimeZone);
  const visitorOffset = getOffsetMinutes(date, visitorTimeZone || FALLBACK_TIME_ZONE);
  const dayLabel = DAY_LABELS[getDayNumber(date, placeOffset) - getDayNumber(date, visitorOffset)];
  const timeGap = describeTimeGap(placeOffset - visitorOffset, visitorTimeZone ? 'you' : 'the UK');
  return [dayLabel, timeGap].filter(Boolean).join(' · ');
}