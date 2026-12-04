import { copyFile } from 'node:fs/promises';

await copyFile(
  new URL('../code.html', import.meta.url),
  new URL('../public/code.html', import.meta.url)
);
