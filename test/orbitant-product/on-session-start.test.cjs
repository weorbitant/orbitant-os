'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { PLUGIN } = require('./fixtures.cjs');

const SCRIPT = path.join(PLUGIN, 'hooks', 'on-session-start.cjs');

function tmpDir(prefix) {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

function runHook(home, cwd, processCwd) {
  const result = spawnSync(process.execPath, [SCRIPT], {
    input: JSON.stringify(cwd ? { cwd } : {}),
    encoding: 'utf8',
    cwd: processCwd,
    env: { ...process.env, HOME: home, USERPROFILE: home },
  });
  return { code: result.status, stdout: result.stdout };
}

function seed(home, slug, file, content) {
  const dir = path.join(home, '.discovery', slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, file), typeof content === 'string' ? content : JSON.stringify(content));
}

function context(stdout) {
  const out = JSON.parse(stdout);
  assert.equal(out.hookSpecificOutput.hookEventName, 'SessionStart');
  return out.hookSpecificOutput.additionalContext;
}

const item = (status, work = '/w') => ({ path: path.join(work, 'discovery', 'x', 'F.md'), status, ref: '', synced_at: '' });

test('no discovery folder: silent', () => {
  const { code, stdout } = runHook(tmpDir('home-'), tmpDir('work-'));
  assert.equal(code, 0);
  assert.equal(stdout, '');
});

test('a ready loop with a pending retro is reminded in its own folder, with the folder and without the transcript', () => {
  const home = tmpDir('home-');
  const work = tmpDir('work-');
  seed(home, 'a-feature', 'state.json', { phase: 'ready', retro: 'pending', workdir: work });

  const text = context(runHook(home, work).stdout);

  assert.match(text, /pending retro: a-feature \(working folder /);
  assert.ok(text.includes(work));
  assert.match(text, /orbitant-discovery-retro/);
  assert.match(text, /transcript is not in this session/);
  assert.match(text, /"retro":"done"/);
});

test('a blocked loop with a pending retro gets the same reminder, also from a subfolder', () => {
  const home = tmpDir('home-');
  const work = tmpDir('work-');
  const sub = path.join(work, 'src');
  fs.mkdirSync(sub);
  seed(home, 'a-feature', 'state.json', { phase: 'blocked', retro: 'pending', workdir: work });

  assert.match(context(runHook(home, sub).stdout), /pending retro: a-feature/);
});

test('a pending retro of another folder, or of a ledger with no folder, is not reminded here', () => {
  const home = tmpDir('home-');
  const other = tmpDir('work-');
  const here = tmpDir('work-');
  seed(home, 'elsewhere', 'state.json', { phase: 'ready', retro: 'pending', workdir: other });
  seed(home, 'nowhere', 'state.json', { phase: 'ready', retro: 'pending' });
  seed(home, 'prefix', 'state.json', { phase: 'ready', retro: 'pending', workdir: `${here}-sibling` });

  assert.equal(runHook(home, here).stdout, '');
});

test('without a cwd on stdin the process folder is used', () => {
  const home = tmpDir('home-');
  const work = tmpDir('work-');
  seed(home, 'a-feature', 'state.json', { phase: 'ready', retro: 'pending', workdir: work });

  assert.match(context(runHook(home, undefined, work).stdout), /pending retro: a-feature/);
  assert.equal(runHook(home, undefined, tmpDir('elsewhere-')).stdout, '');
});

test('pending deliverables are listed per feature and handed to the deliverable-sync agent', () => {
  const home = tmpDir('home-');
  const work = tmpDir('work-');
  seed(home, 'exportar-facturas', 'sync.json', {
    feature: 'exportar-facturas', workdir: work,
    artifacts: { brief: item('pending', work), stress_test: item('pending', work), 'retro:2026-11-25': item('synced', work) },
  });

  const text = context(runHook(home, tmpDir('elsewhere-')).stdout);

  assert.match(text, /exportar-facturas \(brief, stress_test\)/);
  assert.match(text, /deliverable-sync agent/);
  assert.match(text, /one at a time per slug/);
  assert.ok(text.includes(path.join(PLUGIN, 'skills', 'sync-deliverable', 'SKILL.md')));
  assert.doesNotMatch(text, /retro/);
});

test('each pending retro is listed by its date', () => {
  const home = tmpDir('home-');
  const work = tmpDir('work-');
  seed(home, 'x', 'sync.json', {
    feature: 'x', workdir: work,
    artifacts: { 'retro:2026-11-25': item('pending', work), 'retro:2026-11-26': item('pending', work) },
  });

  assert.match(context(runHook(home, work).stdout), /x \(retro:2026-11-25, retro:2026-11-26\)/);
});

test('fully synced, missing, and deleted-folder deliverables are silent', () => {
  const home = tmpDir('home-');
  const work = tmpDir('work-');
  seed(home, 'x', 'sync.json', { feature: 'x', workdir: work, artifacts: { brief: item('synced', work) } });
  seed(home, 'y', 'sync.json', { feature: 'y', workdir: work, artifacts: { brief: item('missing', work) } });
  seed(home, 'z', 'sync.json', { feature: 'z', workdir: path.join(work, 'deleted'), artifacts: { brief: item('pending') } });

  assert.equal(runHook(home, work).stdout, '');
});

test('pending retro and pending sync come in one combined message', () => {
  const home = tmpDir('home-');
  const work = tmpDir('work-');
  seed(home, 'a-feature', 'state.json', { phase: 'ready', retro: 'pending', workdir: work });
  seed(home, 'b-feature', 'sync.json', { feature: 'b-feature', workdir: work, artifacts: { brief: item('pending', work) } });

  const { stdout } = runHook(home, work);
  const text = context(stdout);

  assert.ok(text.startsWith('Unfinished discovery detected'));
  assert.match(text, /b-feature \(brief\)/);
  assert.equal(stdout.trim().split('\n').length, 1);
});

test('a malformed sync.json does not hide other features', () => {
  const home = tmpDir('home-');
  const work = tmpDir('work-');
  seed(home, 'broken', 'sync.json', '{not json');
  seed(home, 'fine', 'sync.json', { feature: 'fine', workdir: work, artifacts: { 'retro:2026-11-25': item('pending', work) } });

  const text = context(runHook(home, work).stdout);

  assert.match(text, /fine \(retro:2026-11-25\)/);
  assert.doesNotMatch(text, /broken/);
});
