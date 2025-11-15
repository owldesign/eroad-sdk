import { readdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const generatedDir = path.join(rootDir, 'src', 'generated');

const replacements = [
  { pattern: /=\s*"true"/g, replacement: '= true' },
  { pattern: /=\s*"false"/g, replacement: '= false' },
];

const collectFiles = async dir => {
  const entries = await readdir(dir);
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry);
    const entryStat = await stat(fullPath);
    if (entryStat.isDirectory()) {
      files.push(...(await collectFiles(fullPath)));
    } else if (entry.endsWith('.ts')) {
      files.push(fullPath);
    }
  }
  return files;
};

const main = async () => {
  try {
    const files = await collectFiles(generatedDir);
    await Promise.all(
      files.map(async file => {
        let source = await readFile(file, 'utf8');
        let next = source;
        for (const { pattern, replacement } of replacements) {
          next = next.replace(pattern, replacement);
        }
        if (next !== source) {
          await writeFile(file, next, 'utf8');
        }
      }),
    );
  } catch (error) {
    console.error('Failed to apply post-generation patches:', error);
    process.exitCode = 1;
  }
};

await main();
