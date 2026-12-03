'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { PLUGIN, VALID } = require('./fixtures.cjs');

const { CHECKS, checkDeliverable } = require(path.join(PLUGIN, 'lib', 'deliverable-checks.cjs'));

const ids = (type, content) => checkDeliverable(type, content).map((f) => f.id);

test('every valid fixture passes every check', () => {
  for (const [type, content] of Object.entries(VALID)) {
    assert.deepEqual(checkDeliverable(type, content), [], type);
  }
});

test('frontmatter-generated-at: no frontmatter block', () => {
  const content = VALID.brief.replace(/^---\ngenerated_at: 2026-11-25\n---\n/, '');
  assert.deepEqual(ids('brief', content), ['frontmatter-generated-at']);
});

test('frontmatter-generated-at: a generated_at that is not a date', () => {
  for (const value of ['today', '2026-13-01', '2026-02-31', '2026-04-31', '2025-02-29', '25/11/2026', '']) {
    const content = VALID.stress_test.replace('generated_at: 2026-11-25', `generated_at: ${value}`);
    assert.deepEqual(ids('stress_test', content), ['frontmatter-generated-at'], value);
  }
});

test('frontmatter-generated-at: a leap day passes', () => {
  assert.deepEqual(ids('brief', VALID.brief.replace('2026-11-25', '2028-02-29')), []);
});

test('frontmatter-generated-at: a quoted date passes, Windows line endings too', () => {
  assert.deepEqual(ids('retro', VALID.retro.replace('2026-11-25\n---', '"2026-11-25"\n---')), []);
  assert.deepEqual(ids('brief', VALID.brief.replace(/\n/g, '\r\n')), []);
});

test('brief-title: missing heading or empty title', () => {
  assert.deepEqual(ids('brief', VALID.brief.replace('# Problem brief — Exportar facturas a Excel', '# Exportar facturas')), ['brief-title']);
  assert.deepEqual(ids('brief', VALID.brief.replace('# Problem brief — Exportar facturas a Excel', '# Problem brief — ')), ['brief-title']);
});

const withLastLine = (tail) => VALID.stress_test.replace(/VERDICT: READY\n$/, tail);

test('stress-test-verdict: the verdict must be the exact last line', () => {
  const failing = [
    withLastLine('VERDICT: READY.\n'),
    withLastLine('verdict: ready\n'),
    withLastLine('VERDICT: READY\n\nOne more thought.\n'),
    withLastLine(''),
  ];
  for (const content of failing) assert.deepEqual(ids('stress_test', content), ['stress-test-verdict']);
  for (const verdict of ['NOT_READY', 'BLOCKED']) {
    assert.deepEqual(ids('stress_test', withLastLine(`VERDICT: ${verdict}\n`)), []);
  }
});

test('stress-test-combined: an audit\'s own verdict is not the combined one', () => {
  const auditsOnly = VALID.stress_test.replace(/\n## Combined\n- none blocking\n\nVERDICT: READY\n$/, '\n');
  assert.match(auditsOnly, /VERDICT: READY\n+$/);
  assert.deepEqual(ids('stress_test', auditsOnly), ['stress-test-combined']);
  const combinedFirst = VALID.stress_test.replace('## Combined\n', '').replace('## Audit 1\n', '## Combined\n\n## Audit 1\n');
  assert.deepEqual(ids('stress_test', combinedFirst), ['stress-test-combined']);
  assert.deepEqual(ids('stress_test', VALID.stress_test.replace('## Combined', '## Combined verdict')), ['stress-test-combined']);
});

test('retro-title: missing heading', () => {
  assert.deepEqual(ids('retro', VALID.retro.replace('# Discovery retro — exportar-facturas — 2026-11-25', '# Retro')), ['retro-title']);
});

test('retro-tags: an untagged finding, or no findings section', () => {
  const untagged = VALID.retro.replace('- [SKILL] the cut came late', '- [BUG] the cut came late');
  assert.deepEqual(ids('retro', untagged), ['retro-tags']);
  assert.match(checkDeliverable('retro', untagged)[0].reason, /\[BUG\]/);
  assert.deepEqual(ids('retro', VALID.retro.replace('## Findings (routed)', '## Findings')), ['retro-tags']);
});

test('retro-tags: numbered findings are checked too', () => {
  const numbered = VALID.retro
    .replace('- [SKILL] the cut came late', '1. [SKILL] the cut came late')
    .replace('- [DOMAIN] an invoice', '2. [DOMAIN] an invoice');
  assert.deepEqual(ids('retro', numbered), []);
  assert.deepEqual(ids('retro', numbered.replace('1. [SKILL]', '1.')), ['retro-tags']);
});

test('retro-tags: a retro with no findings says so in a plain line', () => {
  const findings = /## Findings \(routed\)\n[\s\S]*?\n\n/;
  assert.deepEqual(ids('retro', VALID.retro.replace(findings, '## Findings (routed)\nSin hallazgos en esta sesión.\n\n')), []);
  assert.deepEqual(ids('retro', VALID.retro.replace(findings, '## Findings (routed)\n- Sin hallazgos en esta sesión.\n\n')), ['retro-tags']);
});

test('retro-tags: items in other sections are not findings', () => {
  assert.deepEqual(ids('retro', VALID.retro.replace('- invoice: a closed document', '- untagged on purpose')), []);
});

test('scorecard-score: the frontmatter must carry a score', () => {
  assert.deepEqual(ids('scorecard', VALID.scorecard.replace('score: 82\n', '')), ['scorecard-score']);
});

test('checks only run for the deliverables they apply to', () => {
  assert.deepEqual(ids('brief', VALID.brief + '\nVERDICT: nonsense\n'), []);
  assert.deepEqual(ids('unknown', ''), []);
});

test('every check declares the deliverables it applies to', () => {
  const types = new Set(['brief', 'stress_test', 'retro', 'scorecard']);
  for (const [id, check] of Object.entries(CHECKS)) {
    assert.ok(check.appliesTo.length > 0, id);
    for (const type of check.appliesTo) assert.ok(types.has(type), `${id}: ${type}`);
  }
});
