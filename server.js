import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';

const page = await readFile(new URL('./index.html', import.meta.url));
const port = Number(process.env.PORT ?? 3000);

createServer((request, response) => {
  const [path] = request.url.split('?');
  if (path !== '/') {
    response.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
    response.end('Página não encontrada.\n');
    return;
  }
  response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
  response.end(request.method === 'HEAD' ? undefined : page);
}).listen(port, () => console.log(`Listening on ${port}`));
