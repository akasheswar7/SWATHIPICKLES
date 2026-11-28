const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const app = fs.readFileSync('js/app.js', 'utf8');

const idRegex = /document\.getElementById\(['"]([^'"]+)['"]\)/g;
let m;
const missing = [];
while ((m = idRegex.exec(app)) !== null) {
  if (!html.includes('id="' + m[1] + '"') && !html.includes("id='" + m[1] + "'")) {
    missing.push(m[1]);
  }
}
console.log('Missing IDs:', [...new Set(missing)]);

const qsRegex = /document\.querySelector\(['"]#([^'".\s\],]+)['"]\)/g;
while ((m = qsRegex.exec(app)) !== null) {
  if (!html.includes('id="' + m[1] + '"') && !html.includes("id='" + m[1] + "'")) {
    missing.push(m[1]);
  }
}
console.log('Missing QuerySelector IDs:', [...new Set(missing)]);
