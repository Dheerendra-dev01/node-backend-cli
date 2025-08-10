export const gitignore = `node_modules
.env
dist
`;

export const envFile = `PORT=5000
MONGO_URI=
JWT_SECRET=your_jwt_secret
`;

export function getReadme(name: string) {
  return `# ${name}

Generated with create-node-backend CLI.

## Run

\`\`\`bash
npm install
npm run dev
\`\`\`
`;
}

export function getPackageJson(lang: 'JavaScript' | 'TypeScript', name: string) {
  const devScript = lang === 'JavaScript' ? 'nodemon src/server.js' : 'ts-node-dev --respawn --transpile-only src/server.ts';
  const startScript = lang === 'JavaScript' ? 'node src/server.js' : 'node dist/server.js';
  return {
    name,
    version: '1.0.0',
    type: 'module',
    scripts: {
      dev: devScript,
      start: startScript,
      build: lang === 'TypeScript' ? 'tsc' : "echo 'No build step for JS'"
    },
    dependencies: {},
    devDependencies: {}
  };
}