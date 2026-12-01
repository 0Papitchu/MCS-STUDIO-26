// node render.js <proj> <h|v> <out.mp4|--stills> [speed] [width] [crf]
const { chromium } = require('../pw/node_modules/playwright-core');
const { spawn } = require('child_process'); const path = require('path'); const fs = require('fs');
const [,, proj, ori, out, speed = '1', width = '0', crf = '26'] = process.argv;
const V = ori === 'v', W = V ? 1080 : 1920, H = V ? 1920 : 1080, FPS = 30, sp = Number(speed);
(async () => {
  const b = await chromium.launch({ channel: 'chrome', args: ['--allow-file-access-from-files', '--force-color-profile=srgb', '--hide-scrollbars'] });
  const pg = await b.newPage({ viewport: { width: W, height: H } });
  await pg.goto('file://' + path.resolve('clip.html') + `?p=${proj}&v=${ori}`, { waitUntil: 'load' });
  await pg.evaluate(() => Promise.race([window.__ready, new Promise(r => setTimeout(r, 8000))])); await pg.waitForTimeout(500);
  const dur = await pg.evaluate(() => window.__duration) / sp;
  if (out === '--stills') {
    fs.mkdirSync('stills', { recursive: true });
    for (const t of [0.8, 1.6, 3.2, 4.5, 6.0, 7.5, 9.2, 10.6, 12.6, 14.2]) { await pg.evaluate(t => __seek(t), t); await pg.screenshot({ path: `stills/${proj}-${ori}-${String(t).padStart(4,'0')}.png` }); }
  } else {
    const vf = Number(width) ? ['-vf', `scale=${width}:-2:flags=lanczos`] : [];
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', ...vf,
      '-c:v', 'libx264', '-preset', 'slow', '-crf', crf, '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    const n = Math.round(dur * FPS);
    for (let f = 0; f < n; f++) { await pg.evaluate(t => __seek(t), f / FPS * sp); const buf = await pg.screenshot({ type: 'jpeg', quality: 92 });
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
    console.log(out, dur.toFixed(1) + 's', (fs.statSync(out).size / 1e6).toFixed(2) + 'MB');
  }
  await b.close();
})();
