# Blog client

React (Vite) + react-bootstrap + react-router-dom.

```bash
npm install
npm run dev
```

The dev server proxies `/api` to `http://localhost:3000` (see `vite.config.js`).

## Where to plug things in

- `src/data/mockData.js`: placeholder data, replace with API calls in the pages
- `src/components/MarkdownView.jsx`: swap in your Markdown renderer
- `src/components/ContentEditor.jsx`: swap in your Markdown editor
- `src/pages/*`: all the `TODO` comments mark where the backend calls go
