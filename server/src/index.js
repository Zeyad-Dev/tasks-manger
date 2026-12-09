// This is the file Vercel loads. Vercel detects an Express app here and turns
// the whole app into one serverless function, so every request path reaches
// Express's router unchanged.
// Locally, `npm start` runs src/local.js instead, which listens on a port.
const app = require("./app");

module.exports = app;
