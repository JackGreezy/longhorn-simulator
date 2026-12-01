import { cp, mkdtemp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { normalizeSchedule } from './campus-schedule.mjs';

const root = dirname(fileURLToPath(import.meta.url));
if (!process.argv[2]) throw new Error('Provide a new directory for the Pages upload.');
const output = resolve(process.argv[2]);
const staging = await mkdtemp(join(tmpdir(), 'passing-period-build-'));

try {
  for (const name of ['build.mjs', 'build-directory.mjs', 'index.html', 'loading.js', 'src', 'vendor', 'guide-images', 'brand', 'campus.json', 'mask.webp', 'mask-preview.webp', 'tone.jpg', 'rooms.json', 'weather.json']) {
    await cp(join(root, name), join(staging, name), { recursive: true });
  }
  execFileSync(process.execPath, ['build.mjs'], { cwd: staging });
  const dist = join(staging, 'dist');
  execFileSync(process.execPath, ['--check', join(dist, 'game.check.js')]);
  const courseFile = process.env.PP_COURSE_SCHEDULE_FILE;
  const snapshot = JSON.parse(await readFile(courseFile || join(root, 'rooms.json'), 'utf8'));
  const archive = courseFile ? normalizeSchedule(snapshot) : snapshot;
  const normalizer = (await readFile(join(root, 'campus-schedule.mjs'), 'utf8')).replace('export function', 'function');
  const worker = (await readFile(join(root, 'cloudflare-worker.mjs'), 'utf8')).replace(/^import[^\n]+\n/, '');
  await writeFile(join(staging, 'worker.mjs'), normalizer + '\n' + worker);
  execFileSync(process.execPath, ['--check', join(staging, 'worker.mjs')]);

  const [webBundle] = (await readFile(join(dist, 'index.html'), 'utf8')).match(/game\.[0-9a-f]{16}\.js/) || [];
  if (!webBundle) throw new Error('Missing versioned game bundle.');
  const versionedCampusAssets = (await readdir(dist)).filter(name =>
    /^(campus|mask|mask-preview|tone)\.[0-9a-f]{16}\.(json|webp|jpg)$/.test(name)
  );
  await mkdir(output);
  for (const name of ['index.html', 'game.js', webBundle, 'vendor', 'guide-images', 'brand', 'favicon.ico', 'campus.json', 'mask.webp', 'mask-preview.webp', 'tone.jpg', 'weather.json', 'directory', 'sitemap.xml', 'robots.txt', ...versionedCampusAssets]) {
    await cp(join(dist, name), join(output, name), { recursive: true });
  }
  await writeFile(join(output, 'rooms.json'), JSON.stringify(archive));
  await cp(join(staging, 'worker.mjs'), join(output, '_worker.js'));
  console.log(output);
} finally {
  await rm(staging, { recursive: true, force: true });
}
