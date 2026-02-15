#!/usr/bin/env node
import localtunnel from 'localtunnel';
import fs from 'fs';
import path from 'path';

(async () => {
  try {
    const tunnel = await localtunnel({ port: 5173 });
    const out = 'LOCALTUNNEL_URL=' + tunnel.url;
    console.log(out);
    try {
      fs.writeFileSync(path.resolve('./scripts/tunnel.url'), tunnel.url, 'utf8');
    } catch (err) {
      console.error('WRITE_ERROR', err && err.message ? err.message : err);
    }
    tunnel.on('close', () => process.exit(0));
    // keep running
  } catch (err) {
    console.error('TUNNEL_ERROR', err && err.message ? err.message : err);
    process.exit(1);
  }
})();
