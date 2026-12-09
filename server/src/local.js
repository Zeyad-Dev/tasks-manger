// Local development server: `npm start` (or `npm run dev`).
// On Vercel this file is never used; src/index.js is the entry point there.
require("dotenv").config();

const app = require("./app");

const port = process.env.PORT || 4000;

app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});
