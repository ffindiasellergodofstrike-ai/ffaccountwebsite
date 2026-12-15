import { copyFileSync, mkdirSync, readdirSync } from 'node:fs';
import { basename, join } from 'node:path';
import type { Plugin } from 'vite';
import listings from './src/data/idsell.json' with { type: 'json' };

// Only files explicitly assigned to a listing can become public assets.
export function accountVideos(): Plugin {
  const folder = 'Data/Video';
  const names = readdirSync(folder);
  const sources = new Map<string, string>();
  for (const item of listings) {
    if (!item.videoFile) continue;
    const file = names.find(name => name.normalize('NFC') === item.videoFile?.normalize('NFC'));
    if (!file || !/^[a-z0-9]{6}$/.test(item.id) || item.videoUrl !== `/assets/store/account-videos/${item.id}.mp4`) {
      throw new Error('Invalid or missing account video for ' + item.id);
    }
    sources.set(item.videoUrl, file);
  }
  return {
    name: 'account-videos',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const file = sources.get(req.url?.split('?')[0] ?? '');
        // Vite decodes paths with decodeURI, which leaves %2B escaped.
        if (file) req.url = '/' + folder + '/' + encodeURI(file).replaceAll('?', '%3F').replaceAll('#', '%23');
        next();
      });
    },
    writeBundle({ dir }) {
      const output = join(dir ?? 'dist', 'assets/store/account-videos');
      mkdirSync(output, { recursive: true });
      for (const [url, file] of sources) {
        copyFileSync(join(folder, file), join(output, basename(url)));
      }
    },
  };
}
