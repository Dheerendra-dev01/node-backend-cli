import path from 'path';
import fs from 'fs-extra';


export function writeFile(dest: string, content: string) {
  fs.ensureDirSync(path.dirname(dest));
  fs.writeFileSync(dest, content, { encoding: 'utf8' });
}

export function createDirs(basePath: string, dirs: string[]) {
  dirs.forEach(dir => fs.mkdirpSync(path.join(basePath, dir)));
}