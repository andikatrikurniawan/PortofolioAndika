import test from 'node:test';
import assert from 'node:assert/strict';
import { CERTIFICATE_LIST, PROJECTS_LIST, SKILLS_LIST } from '../data/portfolioData';
import {
  buildMailtoHref,
  calculateScrollProgress,
  createContactReferenceId,
  filterCertificates,
  filterProjects,
  filterSkills,
  getAdjacentProjects,
  shouldShowScrollToTop,
  shouldSkipSplash,
  simulateContactSubmission,
  validateContactForm
} from './portfolioLogic';

test('shouldSkipSplash detects ?autostart=1', () => {
  assert.equal(shouldSkipSplash('?autostart=1'), true);
  assert.equal(shouldSkipSplash('?foo=bar&autostart=1'), true);
  assert.equal(shouldSkipSplash(''), false);
  assert.equal(shouldSkipSplash('?autostart=0'), false);
});

test('filterProjects filters by category, status, and search query', () => {
  const all = filterProjects(PROJECTS_LIST, 'Semua', 'Semua', '');
  assert.equal(all.length, 5);

  const mobileOnly = filterProjects(PROJECTS_LIST, 'Mobile', 'Semua', '');
  assert.equal(mobileOnly.length, 3);
  assert.ok(mobileOnly.every((p) => p.category === 'Mobile'));

  const webOnly = filterProjects(PROJECTS_LIST, 'Web', 'Semua', '');
  assert.equal(webOnly.length, 2);
  assert.ok(webOnly.every((p) => p.category === 'Web'));

  const sqliteSearch = filterProjects(PROJECTS_LIST, 'Semua', 'Semua', 'sqlite');
  assert.equal(sqliteSearch.length, 1);
  assert.equal(sqliteSearch[0].title, 'Flutter To-Do List');

  const emptySearch = filterProjects(PROJECTS_LIST, 'Semua', 'Semua', 'nonexistent-tech-xyz');
  assert.equal(emptySearch.length, 0);
});

test('filterSkills filters by category cleanly', () => {
  assert.equal(filterSkills(SKILLS_LIST, 'Semua').length, SKILLS_LIST.length);
  const mobileSkills = filterSkills(SKILLS_LIST, 'Mobile');
  assert.deepEqual(
    mobileSkills.map((s) => s.name),
    ['Flutter', 'Dart']
  );
});

test('filterCertificates filters 14 real certificates by category accurately', () => {
  assert.equal(filterCertificates(CERTIFICATE_LIST, 'Semua').length, 14);
  assert.equal(filterCertificates(CERTIFICATE_LIST, 'Flutter & Dart').length, 7);
  assert.equal(filterCertificates(CERTIFICATE_LIST, 'React Native').length, 2);
  assert.equal(filterCertificates(CERTIFICATE_LIST, 'Git & GitHub').length, 2);
  assert.equal(filterCertificates(CERTIFICATE_LIST, 'Webinar & Lainnya').length, 3);
  for (const cert of CERTIFICATE_LIST) {
    assert.ok(cert.pdfUrl.startsWith('/assets/aistudio/'));
    assert.ok(cert.pdfUrl.endsWith('.pdf'));
    assert.ok(cert.thumbnailUrl.startsWith('/assets/certificates/'));
  }
});

test('validateContactForm rejects invalid input and accepts valid input', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'not-an-email',
    topic: 'Rekrutmen',
    message: 'Pendek'
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Budi Santoso',
    email: 'budi@perusahaan.co.id',
    topic: 'Rekrutmen / HRD',
    message: 'Halo Andika, kami tertarik berdiskusi mengenai posisi Flutter Developer.'
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildMailtoHref encodes recipient, subject, and message body', () => {
  const href = buildMailtoHref('andikatrikurniawan199@gmail.com', {
    name: 'Siti Aminah',
    email: 'siti@tech.id',
    topic: 'Kolaborasi Proyek',
    message: 'Mari berkolaborasi pada pengembangan aplikasi mobile.'
  });
  assert.ok(href.startsWith('mailto:andikatrikurniawan199@gmail.com?subject='));
  assert.ok(href.includes(encodeURIComponent('Kolaborasi Proyek')));
  assert.ok(href.includes(encodeURIComponent('Siti Aminah')));
});

test('getAdjacentProjects returns previous and next project correctly', () => {
  const middle = getAdjacentProjects(PROJECTS_LIST, PROJECTS_LIST[1].id);
  assert.equal(middle.previous?.id, PROJECTS_LIST[0].id);
  assert.equal(middle.next?.id, PROJECTS_LIST[2].id);

  const first = getAdjacentProjects(PROJECTS_LIST, PROJECTS_LIST[0].id);
  assert.equal(first.previous, null);
  assert.equal(first.next?.id, PROJECTS_LIST[1].id);
});

test('shouldShowScrollToTop returns true only when scrolled past hero section', () => {
  assert.equal(shouldShowScrollToTop(600, 64), false);
  assert.equal(shouldShowScrollToTop(65, 64), false);
  assert.equal(shouldShowScrollToTop(64, 64), true);
  assert.equal(shouldShowScrollToTop(-120, 64), true);
});

test('calculateScrollProgress computes clamped 0-100 percentage', () => {
  assert.equal(calculateScrollProgress(0, 2000, 900), 0);
  assert.equal(calculateScrollProgress(550, 2000, 900), 50);
  assert.equal(calculateScrollProgress(1100, 2000, 900), 100);
  assert.equal(calculateScrollProgress(1500, 2000, 900), 100);
  assert.equal(calculateScrollProgress(-20, 2000, 900), 0);
  assert.equal(calculateScrollProgress(100, 800, 900), 0);
});

test('createContactReferenceId formats ticket identifier predictably', () => {
  const refId = createContactReferenceId(new Date('2026-11-20T10:00:00.000Z'));
  assert.match(refId, /^MSG-2026-\d{6}$/);
});

test('simulateContactSubmission validates and returns structured confirmation', async () => {
  await assert.rejects(
    () =>
      simulateContactSubmission(
        { name: 'A', email: 'bad', topic: 'Rekrutmen / HRD', message: 'short' },
        0
      ),
    /belum valid/i
  );

  const response = await simulateContactSubmission(
    {
      name: '  Siti Rahmawati  ',
      email: 'siti@company.id',
      organization: 'PT Teknologi Nusantara',
      topic: 'Kolaborasi Proyek',
      message: 'Halo Andika, kami ingin berdiskusi mengenai kolaborasi pengembangan aplikasi.'
    },
    0
  );

  assert.equal(response.success, true);
  assert.equal(response.senderName, 'Siti Rahmawati');
  assert.equal(response.senderEmail, 'siti@company.id');
  assert.equal(response.organization, 'PT Teknologi Nusantara');
  assert.equal(response.topic, 'Kolaborasi Proyek');
  assert.match(response.referenceId, /^MSG-\d{4}-\d{6}$/);
});

