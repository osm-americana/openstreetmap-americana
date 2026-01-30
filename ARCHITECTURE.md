# Architecture

## Technology stack

The technology stack for this style can be summarized below:

<img src="doc-img/architecture.drawio.svg" alt="Americana technology stack" />

Route shields are rendered on demand at runtime using the [Americana Shield Generator](https://github.com/osm-americana/maplibre-gl-shields/) plugin, which is [available on NPM](https://www.npmjs.com/package/@americana/maplibre-shield-generator).

Automatic label localization is powered by the [Diplomat](https://github.com/osm-americana/diplomat/) plugin, which is also [available on NPM](https://www.npmjs.com/package/@americana/diplomat).

The [maplibre-gl-dates](https://github.com/OpenHistoricalMap/maplibre-gl-dates/) plugin filters features by date. The user can control the date using [Timescope](https://xenodrive.github.io/timescope/).

## Structure

The repository is organized as follows:

- **src/** - The map style.
- **dev/** - Development tools used for style development. See [Style Developer Tools](dev/README.md).
- **test/** - Automated unit tests.

The style is located within **src/** and is organized as follows:

- **layer/** - Individual style layers, organized by subject area. The ordering of layers is specified in `index.js`.
- **constants/** - Style elements that are frequently re-used
- **icons/** - SVG icons, which get converted into PNG stylesheets
- **js/** - Dynamic javascript code for highway shields and stylesheet building
- **config.js** - Loads the configuration settings (MapTiler API key, OpenMapTiles tile server URL, etc) from `local.config.js` in the project root if it exists, otherwise from `configs/config.osmus.js`. See [INSTALL.md](INSTALL.md#configuration-file).
- **configs/** - Configuration templates that can be copied to `local.config.js`
- **americana.js** - MapLibre loader and configuration for the demo map
- **index.html** - Demonstration map HTML page
