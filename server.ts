import http from 'node:http';
import next from 'next';
import { initSocketServer } from './src/lib/socket-server';

const isProdFlag = process.argv.includes('--prod');
const dev = !isProdFlag && process.env.NODE_ENV !== 'production';
const hostname = process.env.HOSTNAME || 'localhost';
const port = Number(process.env.PORT || 3000);

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const httpServer = http.createServer((req, res) => {
    if (req.url?.startsWith('/socket.io')) {
      return;
    }
    handle(req, res);
  });

  initSocketServer(httpServer);

  httpServer.listen(port, hostname, () => {
    console.log(`> Ready on http://${hostname}:${port}`);
  });
});
