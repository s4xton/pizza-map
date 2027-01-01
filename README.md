🍕 Pizza Map

A map that shows where I've had pizza, including places I'd recommend and pizzerias I think are excellent.

Live map: https://s4xton.com/pizza-map/

Reads a published Google Sheets CSV feed via Papa Parse. Custom Leaflet map panes ensure higher recommendations show above others. Full-viewport responsive interface with interactive popups displaying venue notes, addresses, and website links, plus light/dark mode and collision-aware venue labels.

**Tech Stack**

* [Leaflet](https://leafletjs.com/): Interactive mapping library
* [Esri ArcGIS Canvas Basemaps](https://www.esri.com/): Light and dark gray map tiles
* [Papa Parse](https://www.papaparse.com/): In-browser CSV parsing for live data feeds
* [GitHub Pages](https://pages.github.com/): Static site hosting directly from the source

Visits are logged to Google Sheets using a Google Form. A Google Apps Script (`geocode-address.gs`) geocodes venue addresses into latitude and longitude coordinates. The list of pizzerias visited has a public CSV. When the page loads, Leaflet fetches the latest CSV and plots every pin live.
