'use strict';

const runtimes = {
  python: {
    label: 'Python',
    latest: 'latest',
    versions: ['latest', '3.13', '3.12', '3.11', '3.10', '3.9'],
    image: 'python',
    executable: 'python',
    command: 'python main.py'
  },
  nodejs: {
    label: 'Node.js',
    latest: 'latest',
    versions: ['latest', '23', '22', '20', '18', '16'],
    image: 'node',
    executable: 'node',
    command: 'node index.js'
  },
  csharp: {
    label: 'C#',
    latest: 'latest',
    versions: ['latest', '9', '8'],
    image: 'mcr.microsoft.com/dotnet/sdk',
    executable: 'dotnet',
    command: 'dotnet run'
  },
  bun: {
    label: 'Bun',
    latest: 'latest',
    versions: ['latest', '1'],
    image: 'oven/bun',
    executable: 'bun',
    command: 'bun run index.ts'
  },
  dart: {
    label: 'Dart',
    latest: 'latest',
    versions: ['latest', '3', '2'],
    image: 'dart',
    executable: 'dart',
    command: 'dart run'
  },
  rust: {
    label: 'Rust',
    latest: 'latest',
    versions: ['latest', 'stable', 'beta'],
    image: 'rust',
    executable: 'cargo',
    command: 'cargo run'
  }
};

function normalize(value) {
  const key = String(value || '').toLowerCase().replace(/[^a-z]/g, '');
  return ({ node: 'nodejs', nodejs: 'nodejs', python: 'python', csharp: 'csharp', cs: 'csharp', dotnet: 'csharp', bun: 'bun', dart: 'dart', rust: 'rust' })[key] || null;
}

function catalog() {
  return Object.fromEntries(Object.entries(runtimes).map(([key, runtime]) => [key, {
    label: runtime.label,
    latest: runtime.latest,
    versions: runtime.versions,
    defaultCommand: runtime.command
  }]));
}

module.exports = { runtimes, normalize, catalog };
