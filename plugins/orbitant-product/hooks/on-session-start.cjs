#!/usr/bin/env node
// SessionStart hook — backstop. Cross-platform (Node, no external deps). Scans
// <home>/.discovery for (1) runs whose loop ended READY or BLOCKED but whose retro is still
// pending, reminding only the runs whose working folder holds this session, and (2) deliverables
// recorded as pending by the sync layer (lib/sync-state.cjs). Store-blind. Never throws.
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { pendingDeliverables } = require('./lib/sync-state.cjs');

function sessionCwd() {
  try {
    const input = JSON.parse(fs.readFileSync(0, 'utf8'));
    if (input && typeof input.cwd === 'string' && input.cwd) return input.cwd;
  } catch (e) {
    return process.cwd();
  }
  return process.cwd();
}

function realPath(p) {
  try {
    return fs.realpathSync(p);
  } catch (e) {
    return path.resolve(p);
  }
}

function isInside(folder, cwd) {
  const rel = path.relative(realPath(folder), realPath(cwd));
  return rel === '' || (!rel.startsWith('..') && !path.isAbsolute(rel));
}

function pendingRetros(home) {
  const base = path.join(home, '.discovery');
  if (!fs.existsSync(base)) return [];
  const retros = [];
  for (const slug of fs.readdirSync(base)) {
    try {
      const ledger = path.join(base, slug, 'state.json');
      if (!fs.existsSync(ledger)) continue;
      const led = JSON.parse(fs.readFileSync(ledger, 'utf8'));
      if ((led.phase === 'ready' || led.phase === 'blocked') && led.retro === 'pending') {
        retros.push({ slug, workdir: typeof led.workdir === 'string' ? led.workdir : '' });
      }
    } catch (e) { /* skip malformed ledger */ }
  }
  return retros;
}

try {
  const home = os.homedir();
  const cwd = sessionCwd();
  const retros = pendingRetros(home).filter((r) => r.workdir && isInside(r.workdir, cwd));
  const pending = pendingDeliverables(home);

  const messages = [];
  if (retros.length) {
    messages.push(
      `Unfinished discovery detected — loop(s) ended READY or BLOCKED with a pending retro: ` +
      `${retros.map((r) => `${r.slug} (working folder ${r.workdir})`).join(', ')}. ` +
      `Before other work, run the orbitant-discovery-retro skill for each, on the deliverables in ` +
      `<working folder>/discovery/<slug>/: the run's transcript is not in this session, so the retro ` +
      `works from those files and the PM's answer. It sets "retro":"done" in ` +
      `<home>/.discovery/<slug>/state.json.`
    );
  }
  if (pending.length) {
    messages.push(
      `Discovery deliverables not yet kept in their store: ${pending.map((p) => `${p.slug} (${p.items.join(', ')})`).join('; ')}. ` +
      `Dispatch the deliverable-sync agent for each listed item (slug and item as shown), one at a time per slug, ` +
      `with the sync skill at \`${path.join(__dirname, '..', 'skills', 'sync-deliverable', 'SKILL.md')}\`; ` +
      `in a runtime without sub-agents, run the orbitant-sync-deliverable skill instead.`
    );
  }

  if (messages.length) {
    process.stdout.write(JSON.stringify({
      hookSpecificOutput: {
        hookEventName: 'SessionStart',
        additionalContext: messages.join('\n\n'),
      },
    }));
  }
} catch (e) {
  // Silent by design.
}
process.exit(0);
