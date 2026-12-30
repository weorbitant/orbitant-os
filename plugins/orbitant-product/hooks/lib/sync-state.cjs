'use strict';
const fs = require('fs');
const path = require('path');

function syncFile(home, slug) {
  return path.join(home, '.discovery', slug, 'sync.json');
}

function readState(file) {
  try {
    const parsed = JSON.parse(fs.readFileSync(file, 'utf8'));
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch (e) {
    return {};
  }
}

function artifactsOf(state) {
  const artifacts = state.artifacts;
  return artifacts && typeof artifacts === 'object' && !Array.isArray(artifacts) ? artifacts : {};
}

function markPending({ home, slug, workdir, item, filePath }) {
  const file = syncFile(home, slug);
  const previous = readState(file);
  const artifacts = artifactsOf(previous);
  const prior = artifacts[item] || {};
  const sameRecord = prior.path === filePath;

  artifacts[item] = {
    path: filePath,
    status: 'pending',
    ref: sameRecord ? prior.ref || '' : '',
    store: sameRecord ? prior.store || '' : '',
    synced_at: sameRecord ? prior.synced_at || '' : '',
  };

  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify({ ...previous, feature: slug, workdir, artifacts }, null, 2) + '\n');
}

function pendingDeliverables(home) {
  const base = path.join(home, '.discovery');
  if (!fs.existsSync(base)) return [];
  const pending = [];
  for (const slug of fs.readdirSync(base)) {
    const file = syncFile(home, slug);
    if (!fs.existsSync(file)) continue;
    const state = readState(file);
    if (typeof state.workdir === 'string' && state.workdir && !fs.existsSync(state.workdir)) continue;
    const artifacts = artifactsOf(state);
    const items = Object.keys(artifacts).filter((key) => artifacts[key] && artifacts[key].status === 'pending');
    if (items.length) pending.push({ slug, items });
  }
  return pending;
}

module.exports = { markPending, pendingDeliverables };
