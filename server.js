const express = require('express');
const path = require('node:path');
const fs = require('node:fs');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const distDir = path.join(__dirname, 'dist');

if (!fs.existsSync(path.join(distDir, 'index.html'))) {
  require('./scripts/build.js');
}

app.get('/home', (_req, res) => {
  res.redirect(301, '/');
});

app.use(express.static(distDir, { extensions: ['html'] }));

app.use((_req, res) => {
  const notFoundPage = path.join(distDir, '404.html');
  if (fs.existsSync(notFoundPage)) {
    return res.status(404).sendFile(notFoundPage);
  }
  return res.status(404).send('Not Found');
});

app.listen(PORT, HOST, () => {
  console.log(`ZXAION NEWS server running at http://${HOST}:${PORT}`);
});
