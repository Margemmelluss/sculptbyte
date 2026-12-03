import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { parseArgs } from 'node:util';

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    host: { type: 'string', default: '127.0.0.1' },
    port: { type: 'string', default: '5173' },
    strictPort: { type: 'boolean' }
  }
});
const root = resolve(positionals[0] || '.');
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.ttf': 'font/ttf', '.webp': 'image/webp', '.woff': 'font/woff', '.xml': 'application/xml', '.txt': 'text/plain'
};

createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    let file = resolve(root, '.' + pathname);
    if ((file !== root && !file.startsWith(root + sep)) || pathname.split('/').some(part => part.startsWith('.'))) {
      throw new Error('Invalid path');
    }
    if ((await stat(file)).isDirectory()) file = resolve(file, 'index.html');
    const type = types[extname(file)];
    if (!type) throw new Error('Unknown file type');
    const content = await readFile(file);
    response.setHeader('Content-Type', type);
    response.end(content);
  } catch {
    response.writeHead(404).end('Not found');
  }
}).listen(Number(values.port), values.host, () => {
  console.log('http://' + values.host + ':' + values.port);
});
