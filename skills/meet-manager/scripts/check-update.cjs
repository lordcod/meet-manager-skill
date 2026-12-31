// Read-only GitHub request. Keep the throttle outside the installed skill.
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { execFileSync } = require('node:child_process');

const repo = 'lordcod/meet-manager-skill';
const day = 86400000;

function claimCheck() {
  const dir = path.join(os.homedir(), '.cache', 'meet-manager');
  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  const stamp = path.join(dir, 'last-check');
  const previous = fs.statSync(stamp, { throwIfNoEntry: false });
  if (previous) {
    const age = Date.now() - previous.mtimeMs;
    if (age >= 0 && age < day) return false;
    fs.unlinkSync(stamp);
  }
  // Also throttle offline attempts and concurrent invocations.
  fs.writeFileSync(stamp, '', { flag: 'wx', mode: 0o600 });
  return true;
}

function check() {
  const skill = fs.readFileSync(path.join(__dirname, '..', 'SKILL.md'), 'utf8');
  const installed = /^  version: "(\d+\.\d+\.\d+)"\s*$/m.exec(skill)?.[1];
  if (!installed || !claimCheck()) return;
  const release = JSON.parse(execFileSync('gh', [
    'api', '--hostname', 'github.com', 'repos/' + repo + '/releases/latest'
  ], {
    cwd: __dirname, encoding: 'utf8', timeout: 5000,
    stdio: ['ignore', 'pipe', 'ignore'], windowsHide: true,
    env: { ...process.env, GH_PROMPT_DISABLED: '1', GH_NO_UPDATE_NOTIFIER: '1' }
  }));
  const latest = /^v?(\d+\.\d+\.\d+)$/.exec(release.tag_name)?.[1];
  if (!latest || release.draft || release.prerelease) return;
  const current = installed.split('.').map(Number);
  const next = latest.split('.').map(Number);
  const index = next.findIndex((value, i) => value !== current[i]);
  if (index < 0 || next[index] < current[index]) return;
  console.log(JSON.stringify({
    installed, latest,
    url: 'https://github.com/' + repo + '/releases/tag/' + release.tag_name,
    notes: String(release.body || '').slice(0, 1500)
  }));
}

try {
  check();
} catch {
  // A missing CLI, expired credentials or a read-only cache must not block MDB work.
}

