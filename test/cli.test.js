import { spawn } from 'node:child_process';
import { assert } from 'node:assert/strict';

async function main() {
  const { stdout, exitCode } = spawn('node', ['bin/cli.js', '--help']);
  const helpText = stdout.toString();
