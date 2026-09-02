import { spawn } from 'node:child_process';
import { assert } from 'node:assert/strict';

async function main() {
  const { stdout, exitCode } = spawn('node', ['bin/cli.js', '--help']);
  const helpText = stdout.toString();
  assert.ok(helpText.includes('--help'), 'Help should contain --help');
  assert.ok(exitCode === 0, 'exit code should be 0 for --help');
  console.log('All basic CLI tests passed.');
}
main().catch(err => { console.error(err); process.exit(1); });
