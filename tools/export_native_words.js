#!/usr/bin/env node
/* Writes android-native/app/src/main/assets/words.json from the running web app, so the native app shows
   the same words, in the same order, as the website (the site reorders and corrects the raw data blocks).
   Usage: node tools/export_native_words.js          (needs playwright; run again after the words change)
          node tools/export_native_words.js --check  (fails when words.json is out of date) */
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'android-native/app/src/main/assets/words.json');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json' };

(async () => {
  const server = http.createServer((q, r) => {
    const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]).slice(1) || 'index.html');
    if (!f.startsWith(ROOT + path.sep) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); }
    r.setHeader('content-type', TYPES[path.extname(f)] || 'application/octet-stream');
    fs.createReadStream(f).pipe(r);
  });
  await new Promise(ok => server.listen(0, '127.0.0.1', ok));
  const browser = await chromium.launch();
  const context = await browser.newContext({ serviceWorkers: 'block' });
  await context.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, r => r.abort());
  const page = await context.newPage();
  await page.goto('http://localhost:' + server.address().port + '/', { timeout: 90000 });
  await page.waitForSelector('#app main', { timeout: 60000 });
  await page.waitForTimeout(8000);
  const books = await page.evaluate(() => window.__IQAPP.FOLDERS.filter(f => (f.words || []).length).map(f => ({
    id: f.id, name: f.name,
    words: f.words.map(w => [w.w, w.p || '', w.t || '', w.d || '', w.b || '',
      (w.x || []).map(x => (x.s || []).map(part => part[1]).join('').trim()).filter(Boolean)])
  })));
  await browser.close();
  server.close();
  if (!books.length) throw new Error('no words found');
  const text = JSON.stringify({ setSize: 25, books });
  const count = books.reduce((n, b) => n + b.words.length, 0);
  if (process.argv.includes('--check')) {
    if (!fs.existsSync(OUT) || fs.readFileSync(OUT, 'utf8') !== text) { console.error('words.json is out of date'); process.exit(1); }
    console.log('words.json matches the web app:', count, 'words');
    return;
  }
  fs.writeFileSync(OUT, text);
  console.log(books.map(b => b.id + ':' + b.words.length).join(' '), '| total', count, '| bytes', Buffer.byteLength(text));
})();
