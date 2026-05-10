#!/usr/bin/env node

/**
 * Registers this package as an agent plugin via the Plugins CLI.
 * Use: npx crossmemtic-plugin [--yes …]
 */
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { spawn } from 'node:child_process';

const pkgRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = ['plugins', 'add', pkgRoot, ...process.argv.slice(2)];

const child = spawn('npx', args, {
  stdio: 'inherit',
  env: process.env,
  shell: process.platform === 'win32',
});

child.on('exit', (code) => process.exit(code ?? 1));
