import { execFileSync } from 'node:child_process';
import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';

execFileSync(process.execPath, ['build.mjs'], {
  env: { ...process.env, LONGHORN_GITHUB_PAGES: '1' },
  stdio: 'inherit',
});
execFileSync(process.execPath, ['--check', 'dist/game.js']);

const output = 'pages-dist';
const [webBundle] = (await readFile('dist/index.html', 'utf8')).match(/game\.[0-9a-f]{16}\.js/) || [];
if (!webBundle) throw new Error('Missing versioned game bundle.');
await mkdir(output, { recursive: true });
for (const name of ['index.html', 'game.js', webBundle, 'vendor', 'guide-images', 'brand', 'favicon.ico', 'campus.json', 'mask.webp', 'mask-preview.webp', 'tone.jpg', 'rooms.json', 'weather.json', 'directory', 'sitemap.xml', 'robots.txt']) {
  await cp('dist/' + name, output + '/' + name, { recursive: true });
}
await writeFile(output + '/.nojekyll', '');

await mkdir(output + '/campus-sync', { recursive: true });
const validators = {
  clubs: data => typeof data?.ics === 'string' && /^BEGIN:VCALENDAR\r?\n/.test(data.ics) && Number.isFinite(data.at),
  rooms: data => Boolean(data?.b && data.termCode),
};

await Promise.all(Object.entries(validators).map(async ([type, valid]) => {
  try {
    const response = await fetch('https://longhornsimulator.com/api/campus-sync/' + type, { signal: AbortSignal.timeout(10_000) });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const data = await response.json();
    if (!valid(data)) throw new Error('unexpected response');
    await writeFile(`${output}/campus-sync/${type}.json`, JSON.stringify(data));
  } catch (error) {
    console.warn(`Could not package the ${type} snapshot: ${error.message}`);
    await writeFile(`${output}/campus-sync/${type}.json`, '{}');
  }
}));
