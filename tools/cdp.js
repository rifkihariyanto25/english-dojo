/* Pengendali Chrome headless lewat Chrome DevTools Protocol, tanpa paket npm (Node 22+). */
'use strict';
const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const CHROME = process.env.CHROME || '/usr/bin/google-chrome';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function launch(port = 9333) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dojo-chrome-'));
  const proc = spawn(CHROME, [
    '--headless=new', '--no-sandbox', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
    '--allow-file-access-from-files', '--disable-background-networking', '--disable-component-update', '--disable-sync', '--no-pings', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream',
    `--remote-debugging-port=${port}`, `--user-data-dir=${dir}`, 'about:blank'
  ], { stdio: 'ignore' });
  let info;
  for (let i = 0; i < 50; i++) {
    try { info = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); break; } catch (e) { await sleep(200); }
  }
  if (!info) throw new Error('Chrome tidak bisa dijalankan');
  const pageInfo = info.find((t) => t.type === 'page');
  const page = await connect(pageInfo.webSocketDebuggerUrl);
  return {
    page,
    close: async () => { try { page.ws.close(); } catch (e) {} proc.kill('SIGKILL'); try { fs.rmSync(dir, { recursive: true, force: true, maxRetries: 8, retryDelay: 150 }); } catch (e) { /* abaikan sisa berkas sementara */ } }
  };
}

function connect(url) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(url);
    let id = 0;
    const pending = new Map();
    const listeners = [];
    const page = {
      ws, errors: [], logs: [],
      send(method, params = {}) {
        return new Promise((res, rej) => {
          const mid = ++id;
          pending.set(mid, { res, rej });
          ws.send(JSON.stringify({ id: mid, method, params }));
        });
      },
      on(fn) { listeners.push(fn); },
      async eval(expr) {
        const r = await page.send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
        if (r.exceptionDetails) throw new Error('eval: ' + (r.exceptionDetails.exception && r.exceptionDetails.exception.description || r.exceptionDetails.text));
        return r.result.value;
      },
      async goto(u) {
        await page.send('Page.navigate', { url: u });
        await sleep(600);
        await page.waitFor('document.readyState === "complete"');
      },
      async reload() {
        await page.send('Page.reload', { ignoreCache: true });
        await sleep(500);
        await page.waitFor('document.readyState === "complete" && !!window.Dojo');
      },
      async waitFor(expr, timeout = 5000) {
        const end = Date.now() + timeout;
        while (Date.now() < end) {
          try { if (await page.eval(expr)) return true; } catch (e) {}
          await sleep(100);
        }
        throw new Error('waitFor timeout: ' + expr);
      },
      async click(sel) {
        const ok = await page.eval(`(function(){var e=document.querySelector(${JSON.stringify(sel)}); if(!e) return false; e.click(); return true;})()`);
        if (!ok) throw new Error('click: tidak ada ' + sel);
        await sleep(80);
      },
      /* Klik elemen yang teksnya memuat string tertentu. */
      async clickText(text, sel = 'button, a, summary') {
        const ok = await page.eval(`(function(){var l=[].slice.call(document.querySelectorAll(${JSON.stringify(sel)})).filter(function(e){return e.textContent.indexOf(${JSON.stringify(text)})>=0 && !e.disabled;}); if(!l.length) return false; l[0].click(); return true;})()`);
        if (!ok) throw new Error('clickText: tidak ada "' + text + '"');
        await sleep(80);
      },
      async type(sel, value) {
        await page.eval(`(function(){var e=document.querySelector(${JSON.stringify(sel)}); e.focus(); e.value=${JSON.stringify(value)}; e.dispatchEvent(new Event('input',{bubbles:true}));})()`);
      },
      async viewport(width, height = 800, mobile = false) {
        await page.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
      },
      async screenshot(file) {
        const r = await page.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
        fs.writeFileSync(file, Buffer.from(r.data, 'base64'));
      },
      text() { return page.eval('document.getElementById("main").innerText'); }
    };
    ws.onopen = async () => {
      await page.send('Runtime.enable');
      await page.send('Page.enable');
      await page.send('Log.enable');
      resolve(page);
    };
    ws.onerror = (e) => reject(e);
    ws.onmessage = (m) => {
      const msg = JSON.parse(m.data);
      if (msg.id && pending.has(msg.id)) {
        const p = pending.get(msg.id); pending.delete(msg.id);
        if (msg.error) p.rej(new Error(msg.error.message)); else p.res(msg.result);
        return;
      }
      if (msg.method === 'Runtime.exceptionThrown') page.errors.push(msg.params.exceptionDetails.exception ? msg.params.exceptionDetails.exception.description : msg.params.exceptionDetails.text);
      if (msg.method === 'Runtime.consoleAPICalled') {
        const text = msg.params.args.map((a) => a.value !== undefined ? a.value : a.description).join(' ');
        page.logs.push(msg.params.type + ': ' + text);
        if (msg.params.type === 'error') page.errors.push('console.error: ' + text);
      }
      if (msg.method === 'Log.entryAdded' && msg.params.entry.level === 'error') page.errors.push('log: ' + msg.params.entry.text + ' ' + (msg.params.entry.url || ''));
      listeners.forEach((fn) => fn(msg));
    };
  });
}

module.exports = { launch, sleep };
