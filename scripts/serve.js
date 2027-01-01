// Serves this folder at http://localhost:4321, only to this computer.

import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const PORT = Number(process.env.PORT ?? 4321);

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.yaml': 'text/plain; charset=utf-8',
};

async function findFile(path) {
  const file = normalize(join(ROOT, path.endsWith('/') ? `${path}index.html` : path));
  const isPublic = file.startsWith(ROOT) && extname(file) in TYPES && !file.slice(ROOT.length).split(sep).some((part) => part.startsWith('.'));
  if (!isPublic) return undefined;
  return readFile(file).catch(() => undefined).then((body) => body && { body, type: TYPES[extname(file)] });
}

const server = createServer(async (request, response) => {
  const { pathname } = new URL(request.url, 'http://localhost');
  const isFolder = !pathname.endsWith('/') && !extname(pathname);
  let path;
  try {
    path = decodeURIComponent(pathname);
  } catch {
    response.writeHead(400).end();
    return;
  }
  if (isFolder && (await findFile(`${path}/`))) {
    response.writeHead(301, { location: `.${pathname.slice(pathname.lastIndexOf('/'))}/` }).end();
    return;
  }
  const found = await findFile(path);
  const { body, type } = found ?? (await findFile('/404.html'));
  response.writeHead(found ? 200 : 404, { 'content-type': type, 'cache-control': 'no-store' }).end(body);
});

server.on('error', (error) => {
  console.error(error.code === 'EADDRINUSE' ? `Port ${PORT} is taken. Try another one: PORT=4322 npm start` : error.message);
  process.exitCode = 1;
});
server.listen(PORT, '127.0.0.1', () => {
  console.log(`Leafy Inn is open: http://localhost:${PORT}\nClose it with Ctrl+C.`);
});
