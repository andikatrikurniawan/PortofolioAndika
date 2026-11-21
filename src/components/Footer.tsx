import { PROFILE_DATA } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface FooterProps {
  onOpenResume: () => void;
}

export function Footer({ onOpenResume }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0B1120]">
      <Reveal y={10} className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-medium text-slate-700 dark:text-slate-300">
            © 2026 {PROFILE_DATA.name}
          </p>
          <p className="mt-1">
            {PROFILE_DATA.program} · {PROFILE_DATA.institution}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a href="#home" className="hover:text-sky-600 dark:hover:text-sky-400">
            Home
          </a>
          <a href="#about" className="hover:text-sky-600 dark:hover:text-sky-400">
            About
          </a>
          <a href="#projects" className="hover:text-sky-600 dark:hover:text-sky-400">
            Projects
          </a>
          <a href="#skills" className="hover:text-sky-600 dark:hover:text-sky-400">
            Skills
          </a>
          <a href="#contact" className="hover:text-sky-600 dark:hover:text-sky-400">
            Contact
          </a>
          <button
            type="button"
            onClick={onOpenResume}
            className="font-medium text-sky-600 hover:underline dark:text-sky-400"
          >
            CV PDF
          </button>
        </div>
      </Reveal>
    </footer>
  );
}
