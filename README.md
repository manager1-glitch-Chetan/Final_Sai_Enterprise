# SAI Enterprises ERP — React + Tailwind

This project converts the supplied SAI Enterprises ERP archive into a Vite app with a React JSX entry point and Tailwind CSS. The original ERP engine, data model, screens, and styling are retained so its existing workflows and local browser storage keep working; React mounts the application and loads the engine after the mount exists.

## Run locally

```sh
npm install
npm run dev
```

To create a production bundle, run `npm run build`.

## Demo access

The source archive documents `admin / admin123`. Other demo usernames are `mgmt`, `purchase`, `sales`, `production`, `store`, `accounts`, `maint`, and `operator`; their passwords use the username followed by `123`.

ERP records are stored in that browser's local storage. Spreadsheet and PDF export features load their libraries from CDNs and need an internet connection.

## Files

- `src/App.jsx` — React mount for the ERP UI.
- `src/index.css` — Tailwind directives.
- `src/erp.css` — original ERP theme and responsive styles.
- `public/erp-engine.js` — original feature engine, assembled from the ZIP source modules.
- `SOURCE-README.txt` and `SOURCE-index.html` — supplied archive reference files.
