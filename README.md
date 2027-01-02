# Clock It

A simple app that tells you the current time and date anywhere in the world.

## Open the app

Open `index.html` in a browser. There is nothing to install or build.

## How the code is organised

React and Vue aren't used because the app has no build step and loads nothing from other websites. Instead, the code is split into separate parts that share one global object, `window.ClockIt`.

- `index.html` holds the page structure and loads the stylesheet and scripts in order.
- `styles.css` sets how the app, tests and tools pages look on small and large screens.
- `places.js` holds the list of countries and cities.
- `time.js` formats times and dates and works out the difference between time zones.
- `js/store.js` keeps the app's state and tells the other parts when it changes.
- `js/places-model.js` prepares the countries and cities and searches them.
- `js/country-catalog.js` holds the directory of ISO countries and territories, with approximate points for the globe only.
- `js/clock-view.js` draws the clock, the difference line and the unknown time zone notice.
- `js/place-picker.js` draws the search box, country view and list of places, and responds to choices.
- `js/ticker.js` updates the time every second and straight away when the page is shown again.
- `app.js` creates the store, starts the parts and shows the app.
- `tests/index.html` is the page that shows the test results and a table of times to compare.
- `tests/tests.js` checks the calculations in `time.js` and the directory in `js/country-catalog.js`.
- `tools/make-places.html` is the page for choosing the GeoNames files and downloading a new `places.js`.
- `tools/make-places.js` turns the GeoNames files into the list of places.
- `tools/make-icons.html` is the page for downloading the icons and link preview image.
- `tools/make-icons.js` draws those images.

## Test the times

Open `tests/index.html` in a browser. It shows how many tests passed, the expected and actual values for any that failed, and a live table of places to compare with a trusted time website. Run it in each browser you care about.

The app and the tests share the time code in `time.js`. Accuracy depends on the device's clock and on the time zone data in its browser, so keep both up to date. If a country changes its rules, an older browser may show the wrong time.

## Refresh the list of places

`places.js` holds the countries and cities. The copy that starts with "Sample places only" is not the full list.

1. From [GeoNames](https://download.geonames.org/export/dump/), download `cities500.zip`, `countryInfo.txt`, `admin1CodesASCII.txt` and `timeZones.txt`, and unzip the first. Keep these files outside the project folder, so they aren't published.
2. Open `tools/make-places.html` in a browser and select the four files.
3. Download the new `places.js` and replace the one in the top folder.
4. Read the report on the page for any country, time zone or UK city that wasn't found.

Don't edit `places.js` by hand, as the next refresh replaces it.

## Make the icons and link preview image

The browser tab icon is `icons/favicon.svg`. The PNG files are drawn by a page in the project.

1. Open `tools/make-icons.html` in a browser.
2. Download all five images: `favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` and `link-preview.png`.
3. Save them in the `icons/` folder with those names, and commit them.

If you change the design, change both `icons/favicon.svg` and `tools/make-icons.js`.

The `og:image` tag in `index.html` needs the full public web address before many services will show the preview.

## Credits

Place data adapted from [GeoNames](https://www.geonames.org/), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Review the screens

- Unknown time zone: add `?zone=unknown` to the address, as in `index.html?zone=unknown`.
- No results: type `zzzz` in the search box.

## Hosting

Cloudflare Pages (free plan), connected to a private GitHub repository.

- Framework: none
- Build command: none
- Output folder: the top folder

Every file in the top folder is published, including this one, so don't add anything private.

## Publish a change

Commit the change and push it to the `preview` branch:

    git push origin preview

Cloudflare Pages then updates the `preview` branch link.

## Keep the preview private

- In the Cloudflare Pages project, turn on Cloudflare Access for preview deployments and allow only the email addresses of people who should see it.
- Share the `preview` branch link, not the main `pages.dev` address. The preview setting does not protect the main address, which shows whatever is on `main`.
- The `noindex` tag in `index.html` only asks search engines not to list the page. It does not make it private.# clockit
