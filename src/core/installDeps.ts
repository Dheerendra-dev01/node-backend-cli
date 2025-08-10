import { execSync } from 'child_process';
import chalk from 'chalk';

export function installDependencies(projectName: string, opts: { language: string; mongodb: boolean; auth: boolean; }) {
  const { language, mongodb, auth } = opts;
  const deps = ['express', 'cors', 'dotenv'];
  if (mongodb) deps.push('mongoose');
  if (auth) deps.push('bcrypt', 'jsonwebtoken');

  const devDeps = language === 'TypeScript'
    ? ['-D', 'ts-node-dev', 'typescript', '@types/node', '@types/express']
    : ['-D', 'nodemon'];

  if (language === 'TypeScript') {
    if (mongodb) devDeps.push('@types/mongoose');
    if (auth) devDeps.push('@types/jsonwebtoken', '@types/bcrypt');
  }

  try {
    console.log(chalk.gray('Running npm init -y'));
    execSync(`cd ${projectName} && npm init -y`, { stdio: 'ignore' });
    console.log(chalk.gray('Installing runtime deps...'));
    execSync(`cd ${projectName} && npm install ${deps.join(' ')}`, { stdio: 'inherit' });
    console.log(chalk.gray('Installing dev deps...'));
    execSync(`cd ${projectName} && npm install ${devDeps.join(' ')}`, { stdio: 'inherit' });
  } catch (e) {
    console.error(chalk.red('\n⚠️  Dependency install failed. Please run `npm install` inside the project folder manually.\n'));
  }
}