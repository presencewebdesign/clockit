const form = document.getElementById('converter');
const statusMessage = document.getElementById('status');
const downloadLink = document.getElementById('download');
const report = document.getElementById('report');

const LARGE_CITY_POPULATION = 100000;
const LARGEST_PER_COUNTRY = 5;
const UK_CITIES = ['London', 'Edinburgh', 'Cardiff', 'Belfast'];
const UK_TERMS = ['UK', 'U.K.', 'United Kingdom', 'Britain', 'Great Britain', 'England', 'Scotland', 'Wales', 'Northern Ireland'];
// Sections of places, and places that no longer exist
const SKIPPED_FEATURES = ['PPLX', 'PPLH', 'PPLQ', 'PPLW'];

async function readRows(inputId) {
  const text = await document.getElementById(inputId).files[0].text();
  return text
    .split(/\r?\n/)
    .filter((line) => line && !line.startsWith('#'))
    .map((line) => line.split('\t'));
}

function requireRows(rows, fileName) {
  if (!rows.length) {
    throw new Error(`Nothing could be read from ${fileName}. Check you chose the right file.`);
  }
  return rows;
}

function groupBy(items, key) {
  const groups = new Map();
  items.forEach((item) => {
    if (!groups.has(item[key])) {
      groups.set(item[key], []);
    }
    groups.get(item[key]).push(item);
  });
  return groups;
}

function selectCities(countries, places, zones) {
  const placesByCountry = groupBy(places, 'country');
  const zonesByCountry = groupBy(zones, 'country');
  const selected = [];
  const listedCountries = [];
  const missingCountries = [];
  const emptyZones = [];
  const missingUkCities = [];

  countries.forEach((country) => {
    const local = (placesByCountry.get(country.code) || []).sort((a, b) => b.population - a.population);
    const keep = new Set(local.filter((place, index) => (
      index < LARGEST_PER_COUNTRY || place.isCapital || place.population >= LARGE_CITY_POPULATION
    )));

    (zonesByCountry.get(country.code) || []).forEach(({ timeZone }) => {
      const largest = local.find((place) => place.timeZone === timeZone);
      if (largest) {
        keep.add(largest);
      } else {
        const name = timeZone.split('/').pop().replace(/_/g, ' ');
        keep.add({ name, country: country.code, regionCode: '', population: 0, timeZone });
        emptyZones.push(`${timeZone} (${country.name})`);
      }
    });

    if (country.code === 'GB') {
      UK_CITIES.forEach((name) => {
        const city = local.find((place) => place.name === name);
        if (city) {
          keep.add(city);
        } else {
          missingUkCities.push(name);
        }
      });
    }

    if (keep.size) {
      listedCountries.push(country);
      selected.push(...keep);
    } else {
      missingCountries.push(`${country.name} (${country.code})`);
    }
  });

  return { selected, listedCountries, missingCountries, emptyZones, missingUkCities };
}

function addRegions(cities, regionNames) {
  const nameCounts = new Map();
  const key = (city) => `${city.country} ${city.name}`;
  cities.forEach((city) => nameCounts.set(key(city), (nameCounts.get(key(city)) || 0) + 1));

  const unique = new Map();
  cities
    .sort((a, b) => b.population - a.population)
    .forEach((city) => {
      const region = nameCounts.get(key(city)) > 1 ? regionNames.get(`${city.country}.${city.regionCode}`) || '' : '';
      const identity = `${key(city)} ${region} ${city.timeZone}`;
      if (!unique.has(identity)) {
        unique.set(identity, { ...city, region });
      }
    });
  return [...unique.values()];
}

function quote(text) {
  return `'${text.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
}

function makeFile(countries, cities) {
  const countryLines = countries.map(({ code, name }) => {
    const terms = code === 'GB' ? `, terms: [${UK_TERMS.map(quote).join(', ')}]` : '';
    return `  { code: ${quote(code)}, name: ${quote(name)}${terms} }`;
  });
  // One line for each city, with time zones numbered, as writing them out makes the file three times the size
  const timeZones = [...new Set(cities.map((city) => city.timeZone))];
  const cityLines = cities.map(({ name, region, country, timeZone }) => (
    [name, region, country, timeZones.indexOf(timeZone)].join('|').replace(/[\\`$]/g, '\\$&')
  ));
  return [
    '// Made by tools/make-places.html from GeoNames data (CC BY 4.0). Cities are in order of population.',
    'const countries = [',
    countryLines.join(',\n'),
    '];',
    '',
    `const timeZones = [${timeZones.map(quote).join(', ')}];`,
    '',
    '// Name, region (only where a country has two cities with the same name), country and time zone number',
    `const cities = \`${cityLines.join('\n')}\`.split('\\n').map((line) => {`,
    "  const [name, region, country, zone] = line.split('|');",
    '  return { name, region, country, timeZone: timeZones[zone] };',
    '});',
    ''
  ].join('\n');
}

function describeList(title, items) {
  return `${title}: ${items.length ? `\n${items.join('\n')}` : 'none'}`;
}

async function convert() {
  const countries = requireRows(
    (await readRows('countries-file'))
      .filter((row) => row[0].length === 2 && row[4])
      .map((row) => ({ code: row[0], name: row[4] })),
    'countryInfo.txt'
  );
  const places = requireRows(
    (await readRows('cities-file'))
      .filter((row) => row.length >= 19 && row[6] === 'P' && row[17] && !SKIPPED_FEATURES.includes(row[7]))
      .map((row) => ({
        name: row[1],
        isCapital: row[7] === 'PPLC',
        country: row[8],
        regionCode: row[10],
        population: Number(row[14]),
        timeZone: row[17]
      })),
    'cities500.txt'
  );
  const regionNames = new Map(requireRows(
    (await readRows('regions-file')).filter((row) => row[0].includes('.')),
    'admin1CodesASCII.txt'
  ).map((row) => [row[0], row[1]]));
  const zones = requireRows(
    (await readRows('zones-file'))
      .filter((row) => row[0].length === 2 && row[1])
      .map((row) => ({ country: row[0], timeZone: row[1] })),
    'timeZones.txt'
  );

  const result = selectCities(countries, places, zones);
  const cities = addRegions(result.selected, regionNames);

  URL.revokeObjectURL(downloadLink.href);
  downloadLink.href = URL.createObjectURL(new Blob([makeFile(result.listedCountries, cities)], { type: 'text/javascript' }));
  downloadLink.hidden = false;
  statusMessage.textContent = `Ready: ${result.listedCountries.length} countries and ${cities.length} cities.`;
  report.textContent = [
    describeList('Countries without an entry', result.missingCountries),
    describeList('Time zones without a place (listed by zone name)', result.emptyZones),
    describeList('UK cities not found', result.missingUkCities)
  ].join('\n\n');
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  downloadLink.hidden = true;
  report.textContent = '';
  statusMessage.textContent = 'Working...';
  try {
    await convert();
  } catch (error) {
    statusMessage.textContent = error.message;
  }
});
