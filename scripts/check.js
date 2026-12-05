const fs = require('node:fs');
const path = require('node:path');
const required = ['index.html', 'faq.html', 'white-paper.html', '404.html', 'robots.txt', 'sitemap.xml', 'assets/css/main.css', 'assets/js/app.js'];
const errors = [];
for (const file of required) {
  if (!fs.existsSync(path.join(process.cwd(), file))) errors.push('Missing required file: ' + file);
}
const faq = fs.readFileSync(path.join(process.cwd(), 'faq.html'), 'utf8');
if (!faq.includes('"@type":"FAQPage"')) errors.push('FAQPage JSON-LD missing');
if (!faq.includes('<h2>')) errors.push('FAQ page has no visible questions');
const home = fs.readFileSync(path.join(process.cwd(), 'index.html'), 'utf8');
if (!home.includes('name="description"')) errors.push('Homepage meta description missing');
if (!home.includes('rel="canonical"')) errors.push('Homepage canonical URL missing');
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log('Source checks passed (' + required.length + ' required files).');
