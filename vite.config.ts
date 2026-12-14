import { defineConfig } from 'vite';

export default defineConfig({
  server: { port: 4200, strictPort: true, host: '127.0.0.1' },
  plugins: [{
    name: 'fake-bank',
    configureServer(server) {
      server.middlewares.use('/api/transfers', async (req, res) => {
        res.setHeader('Content-Type', 'application/json');
        if (req.method !== 'POST') {
          res.writeHead(405).end('{}');
          return;
        }
        try {
          let body = '';
          for await (const chunk of req) body += chunk;
          const data = JSON.parse(body);
          if (!['checking','savings'].includes(data.sourceAccount) ||
              typeof data.recipientAccountNumber !== 'string' ||
              !/^[0-9]{10}$/.test(data.recipientAccountNumber) ||
              typeof data.amount !== 'number' || !(data.amount > 0 && data.amount <= 10000) ||
              Number(data.amount.toFixed(2)) !== data.amount ||
              !data.description.trim() || data.description.length > 120) throw Error();
          setTimeout(() => res.writeHead(201).end(JSON.stringify({
            reference: 'TR-' + Date.now()
          })), 400);
        } catch {
          res.writeHead(400).end('{}');
        }
      });
    }
  }]
});
