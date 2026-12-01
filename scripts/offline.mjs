import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../out/', import.meta.url));
if (!existsSync(resolve(root, 'index.html'))) {
  console.error('A versão compilada está ausente. Gere a pasta out com npm run build.');
  process.exit(1);
}

const types = {
  '.html': 'text/html; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
};

const server = createServer((request, response) => {
  let filename;
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    filename = resolve(root, '.' + (pathname.endsWith('/') ? pathname + 'index.html' : pathname));
  } catch {
    response.writeHead(400).end();
    return;
  }
  if (filename.startsWith(resolve(root) + sep) && !extname(filename) && (!existsSync(filename) || statSync(filename).isDirectory())) filename += '.html';
  if (!filename.startsWith(resolve(root) + sep) || !existsSync(filename) || !statSync(filename).isFile()) {
    response.writeHead(404).end('Arquivo indisponível');
    return;
  }
  response.setHeader('Content-Type', types[extname(filename)] || 'application/octet-stream');
  const stream = createReadStream(filename);
  stream.on('error', () => response.destroy());
  stream.pipe(response);
});

server.listen(4173, '127.0.0.1', () => console.log('Laboratório SPDA em http://127.0.0.1:4173'));
