import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  PERSONAL_INFO,
  FLAGSHIP_SYSTEMS,
  SIDE_PROJECTS,
  SKILL_GROUPS,
  CERTIFICATIONS,
} from '../src/lib/portfolioData';

test('1. Profile, Contact & Resume Invariants', () => {
  assert.equal(PERSONAL_INFO.name, 'Garv Vaidya');
  assert.equal(PERSONAL_INFO.handle, '@kleeeoss');
  assert.equal(PERSONAL_INFO.email, 'garvvaidya24@outlook.com');
  assert.equal(PERSONAL_INFO.phone, '+91 7067769237');
  assert.equal(PERSONAL_INFO.githubUrl, 'https://github.com/kleeeoss');
  assert.equal(PERSONAL_INFO.linkedinUrl, 'https://www.linkedin.com/in/garvaidya/');
  assert.equal(PERSONAL_INFO.education.period, '2023 — 2027');
  assert.equal('cgpa' in PERSONAL_INFO.education, false, 'CGPA must remain omitted');

  const resumePath = path.resolve(process.cwd(), 'public/resume.pdf');
  assert.ok(fs.existsSync(resumePath), 'public/resume.pdf must exist');
  assert.ok(fs.statSync(resumePath).size > 30000, 'public/resume.pdf must be non-empty');
});

test('2. Four Upgraded Flagship Systems with Verified V2 Benchmarks', () => {
  assert.equal(FLAGSHIP_SYSTEMS.length, 4);
  assert.deepEqual(
    FLAGSHIP_SYSTEMS.map((s) => s.id),
    ['lucid-ci', 'ares', 'leviathan', 'syncnote']
  );

  const lucid = FLAGSHIP_SYSTEMS.find((s) => s.id === 'lucid-ci')!;
  assert.ok(lucid.benchmarks.some((b) => b.value.includes('0.0%')));
  assert.ok(lucid.benchmarks.some((b) => b.value.includes('0 Escapes')));

  const ares = FLAGSHIP_SYSTEMS.find((s) => s.id === 'ares')!;
  assert.ok(ares.benchmarks.some((b) => b.value.includes('0.7003')));
  assert.ok(ares.benchmarks.some((b) => b.value.includes('0.147 ms')));
  assert.ok(ares.benchmarks.some((b) => b.value.includes('3.96×')));

  const leviathan = FLAGSHIP_SYSTEMS.find((s) => s.id === 'leviathan')!;
  assert.ok(leviathan.benchmarks.some((b) => b.value.includes('2.81 s')));
  assert.ok(leviathan.benchmarks.some((b) => b.value.includes('3.93×')));

  const syncnote = FLAGSHIP_SYSTEMS.find((s) => s.id === 'syncnote')!;
  assert.ok(syncnote.benchmarks.some((b) => b.value.includes('455.9 req/s')));
  assert.ok(syncnote.benchmarks.some((b) => b.value.includes('7.09 ms')));
});

test('3. Side Projects include Kestrel & Job Harvester and exclude legacy xqv9k slug', () => {
  assert.equal(SIDE_PROJECTS.length, 9);
  const kestrel = SIDE_PROJECTS.find((p) => p.id === 'kestrel');
  assert.ok(kestrel, 'Kestrel must be present in Side Projects');
  assert.equal(kestrel.githubUrl, 'https://github.com/kleeeoss/kestrel');
  assert.equal(kestrel.liveUrl, 'https://kestrel-kleos6.vercel.app');

  const harvester = SIDE_PROJECTS.find((p) => p.id === 'job-harvester');
  assert.ok(harvester, 'Job Harvester must be present in Side Projects');

  const serialized = JSON.stringify({
    PERSONAL_INFO,
    FLAGSHIP_SYSTEMS,
    SIDE_PROJECTS,
    SKILL_GROUPS,
    CERTIFICATIONS,
  }).toLowerCase();
  assert.equal(serialized.includes('xqv9k'), false, 'Legacy xqv9k slug must never appear');
  assert.equal(serialized.includes('gridbricks'), false, 'Legacy company brand must never appear');
});

test('4. Skills Ledger & Certifications', () => {
  assert.equal(SKILL_GROUPS.length, 4);
  assert.equal(CERTIFICATIONS.length, 3);
  assert.deepEqual(
    CERTIFICATIONS.map((c) => c.issuer),
    ['Google DeepMind', 'Google Cloud', 'Amazon Web Services']
  );
});
