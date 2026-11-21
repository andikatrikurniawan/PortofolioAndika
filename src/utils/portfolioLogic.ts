import type {
  CertificateCategory,
  CertificateItem,
  ProjectCategory,
  ProjectItem,
  ProjectStatus,
  SkillCategory,
  SkillItem
} from '../data/portfolioData';

export interface ContactFormValues {
  name: string;
  email: string;
  organization?: string;
  topic: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormValues, string>>;
}

export interface ContactSubmissionResponse {
  success: boolean;
  referenceId: string;
  submittedAt: string;
  senderName: string;
  senderEmail: string;
  organization?: string;
  topic: string;
}

export function shouldSkipSplash(search: string): boolean {
  const params = new URLSearchParams(search);
  return params.get('autostart') === '1';
}

export function filterProjects(
  projects: ProjectItem[],
  category: 'Semua' | ProjectCategory,
  status: 'Semua' | ProjectStatus,
  query: string
): ProjectItem[] {
  const normalizedQuery = query.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesCategory = category === 'Semua' || project.category === category;
    const matchesStatus = status === 'Semua' || project.status === status;
    if (!matchesCategory || !matchesStatus) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      project.title,
      project.summary,
      project.category,
      project.status,
      ...project.technologies
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function filterSkills(
  skills: SkillItem[],
  category: 'Semua' | SkillCategory
): SkillItem[] {
  if (category === 'Semua') {
    return skills;
  }
  return skills.filter((skill) => skill.category === category);
}

export function filterCertificates(
  certificates: CertificateItem[],
  category: 'Semua' | CertificateCategory
): CertificateItem[] {
  if (category === 'Semua') {
    return certificates;
  }
  return certificates.filter((cert) => cert.category === category);
}

export function validateContactForm(values: ContactFormValues): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};

  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Nama lengkap minimal 2 karakter.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!trimmedEmail || !emailRegex.test(trimmedEmail)) {
    errors.email = 'Masukkan alamat email yang valid.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Pesan minimal 10 karakter agar konteks keperluan jelas.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
}

export function buildMailtoHref(
  recipientEmail: string,
  values: ContactFormValues
): string {
  const subject = `[Portofolio] ${values.topic} — ${values.name.trim()}`;
  const body = [
    `Halo ${'Andika'},`,
    '',
    `Nama: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Keperluan: ${values.topic}`,
    '',
    'Pesan:',
    values.message.trim()
  ].join('\n');

  return `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function getAdjacentProjects(
  projects: ProjectItem[],
  currentId: string
): { previous: ProjectItem | null; next: ProjectItem | null } {
  const index = projects.findIndex((p) => p.id === currentId);
  if (index === -1) {
    return { previous: null, next: null };
  }
  return {
    previous: index > 0 ? projects[index - 1] : null,
    next: index < projects.length - 1 ? projects[index + 1] : null
  };
}

export function shouldShowScrollToTop(heroBottom: number, headerHeight = 64): boolean {
  return heroBottom <= headerHeight;
}

export function calculateScrollProgress(
  scrollY: number,
  scrollHeight: number,
  innerHeight: number
): number {
  const maxScroll = scrollHeight - innerHeight;
  if (maxScroll <= 0) {
    return 0;
  }
  const ratio = (scrollY / maxScroll) * 100;
  return Math.min(100, Math.max(0, ratio));
}

export function createContactReferenceId(now = new Date()): string {
  const year = now.getFullYear();
  const stamp = String(now.getTime()).slice(-6);
  return `MSG-${year}-${stamp}`;
}

export async function simulateContactSubmission(
  values: ContactFormValues,
  delayMs = 800
): Promise<ContactSubmissionResponse> {
  const validation = validateContactForm(values);
  if (!validation.valid) {
    throw new Error('Data formulir kontak belum valid.');
  }

  if (delayMs > 0) {
    await new Promise<void>((resolve) => {
      setTimeout(resolve, delayMs);
    });
  }

  const now = new Date();
  const trimmedOrg = values.organization?.trim();

  return {
    success: true,
    referenceId: createContactReferenceId(now),
    submittedAt: now.toISOString(),
    senderName: values.name.trim(),
    senderEmail: values.email.trim(),
    organization: trimmedOrg ? trimmedOrg : undefined,
    topic: values.topic
  };
}
