const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const BASE_DIR = __dirname;

const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.js': 'application/javascript; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.xml': 'application/xml; charset=UTF-8',
  '.txt': 'text/plain; charset=UTF-8',
  '.webmanifest': 'application/manifest+json; charset=UTF-8'
};

const server = http.createServer((req, res) => {
  // CORS & caching headers for development
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 'no-cache');

  let reqPath = decodeURI(req.url.split('?')[0]);
  if (reqPath === '/' || reqPath === '') {
    reqPath = '/index.html';
  }

  const safeSuffix = path.normalize(reqPath).replace(/^(\.\.[\/\\])+/, '');
  let filePath = path.join(BASE_DIR, safeSuffix);

  const serveFile = (targetPath, statusCode = 200) => {
    const ext = path.extname(targetPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(statusCode, { 'Content-Type': contentType });
    fs.createReadStream(targetPath).pipe(res);
  };

  fs.stat(filePath, (err, stats) => {
    if (!err && stats.isFile()) {
      serveFile(filePath, 200);
      return;
    }

    // Support extensionless clean URLs (matching GitHub Pages)
    if (!path.extname(filePath)) {
      const htmlCandidate = filePath + '.html';
      fs.stat(htmlCandidate, (err2, stats2) => {
        if (!err2 && stats2.isFile()) {
          serveFile(htmlCandidate, 200);
          return;
        }
        const notFoundPage = path.join(BASE_DIR, '404.html');
        fs.stat(notFoundPage, (err3, stats3) => {
          if (!err3 && stats3.isFile()) {
            serveFile(notFoundPage, 404);
          } else {
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=UTF-8' });
            res.end('404 Not Found: ' + reqPath);
          }
        });
      });
      return;
    }

    const notFoundPage = path.join(BASE_DIR, '404.html');
    fs.stat(notFoundPage, (err3, stats3) => {
      if (!err3 && stats3.isFile()) {
        serveFile(notFoundPage, 404);
      } else {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=UTF-8' });
        res.end('404 Not Found: ' + reqPath);
      }
    });
  });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`THEE SWATHI PICKLES server running at http://localhost:${PORT}/`);
});
