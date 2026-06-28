'use client';

import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import type { DocMeta } from '@/lib/docs';

type SidebarProps = {
  groups: Record<string, DocMeta[]>;
  currentSlug?: string;
};

const repos = [
  { label: 'TheParishHub Backend', url: 'https://github.com/spinet-tech/theparishhub_backend' },
  { label: 'ParishHub Admin', url: 'https://github.com/spinet-tech/parishhub_admin' },
  { label: 'Ollmph Website', url: 'https://github.com/spinettech/ollmph_website' },
];

const sectionIcons: Record<string, React.ReactNode> = {
  Codebase: (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  API: (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  ),
  'Website Source': (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <line x1="3" y1="9" x2="21" y2="9" />
      <line x1="9" y1="21" x2="9" y2="9" />
    </svg>
  ),
  Other: (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  ),
};

export default function Sidebar({ groups, currentSlug }: SidebarProps) {
  const safeGroups = groups || {};

  return (
    <aside className="w-72 shrink-0 border-r border-gray-100 h-[calc(100vh-64px)] sticky top-16 overflow-y-auto hidden md:flex flex-col bg-white">
      <div className="py-6 px-4 flex-1">
        {Object.entries(safeGroups).map(([section, docs]) => (
          <div key={section} className="mb-6">
            <div className="flex items-center gap-1.5 px-3 mb-2 text-xs font-semibold text-gray-400 uppercase tracking-widest">
              {sectionIcons[section] ?? sectionIcons.Other}
              {section}
            </div>
            <nav className="space-y-0.5">
              {docs.map((doc) => (
                <Link
                  key={doc.slug}
                  href={`/docs/${doc.slug}`}
                  className={`flex items-center justify-between px-3 py-2 text-sm rounded-lg transition-all duration-150 group ${
                    currentSlug === doc.slug
                      ? 'bg-black text-white font-medium'
                      : 'text-gray-600 hover:text-black hover:bg-gray-50'
                  }`}
                >
                  <span>{doc.label}</span>
                  <ChevronRight
                    className={`w-3.5 h-3.5 shrink-0 transition-opacity ${
                      currentSlug === doc.slug ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'
                    }`}
                  />
                </Link>
              ))}
            </nav>
          </div>
        ))}

        {/* Repositories section */}
        <div className="mt-8 pt-6 border-t border-gray-100">
          <div className="flex items-center gap-1.5 px-3 mb-2 text-xs font-semibold text-gray-400 uppercase tracking-widest">
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-3.16 19.48c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.1-1.45-1.1-1.45-.9-.62.07-.6.07-.6 1 .07 1.53 1.02 1.53 1.02 .89 1.52 2.34 1.08 2.91 .83 .09-.65 .35-1.08 .63-1.33-2.22-.25-4.56-1.11-4.56-4.95 0-1.09 .39-1.98 1.03-2.68-.1-.25-.45-1.27 .1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 015 0c1.9-1.29 2.74-1.02 2.74-1.02 .55 1.38 .2 2.4 .1 2.65 .64 .7 1.03 1.59 1.03 2.68 0 3.85-2.34 4.7-4.57 4.95 .36 .31 .68 .92 .68 1.86v2.76c0 .27 .18 .58 .69 .48A10 10 0 0012 2z"/></svg>
            Repositories
          </div>
          <nav className="space-y-1">
            {repos.map((repo) => (
              <a
                key={repo.url}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-3 py-2 text-sm text-gray-600 hover:text-black hover:bg-gray-50 rounded-lg transition-all"
              >
                <span>{repo.label}</span>
                <svg className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </a>
            ))}
          </nav>
        </div>
      </div>
    </aside>
  );
}
