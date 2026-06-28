'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Search as SearchIcon, Menu, X, Command } from 'lucide-react';
import Search from './Search';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/90 backdrop-blur-md">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-6 shrink-0">
          <Link href="/" className="flex items-center gap-2.5 font-bold text-lg tracking-tight group">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white transition-transform group-hover:scale-95">
              <Command className="w-4 h-4" />
            </div>
            <span className="text-gray-900">OLMPH</span>
            <span className="text-gray-300 font-normal hidden sm:inline">/ docs</span>
          </Link>

          {/* Desktop nav links */}
          <nav className="hidden md:flex items-center gap-1">
            <Link href="/" className="text-sm text-gray-500 hover:text-black px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors">
              Overview
            </Link>
            <Link href="/docs/API_REFERENCE" className="text-sm text-gray-500 hover:text-black px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors">
              API
            </Link>
            <Link href="/docs/olmph_admin_codebase_doc" className="text-sm text-gray-500 hover:text-black px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors">
              Admin
            </Link>
            <Link href="/docs/theparishhub_backend_codebase_doc" className="text-sm text-gray-500 hover:text-black px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors">
              Backend
            </Link>
          </nav>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <Search />

          <a
            href="https://github.com/spinettech/ollmph_website"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 text-sm font-medium text-gray-700 border border-gray-200 hover:border-gray-400 px-4 py-2 rounded-full transition-colors"
          >
            GitHub
          </a>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden p-2 text-gray-500 hover:text-black"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-1">
          <Link href="/" className="block px-3 py-2 text-sm rounded-lg hover:bg-gray-50 text-gray-700" onClick={() => setMobileOpen(false)}>Overview</Link>
          <Link href="/docs/API_REFERENCE" className="block px-3 py-2 text-sm rounded-lg hover:bg-gray-50 text-gray-700" onClick={() => setMobileOpen(false)}>API Reference</Link>
          <Link href="/docs/olmph_admin_codebase_doc" className="block px-3 py-2 text-sm rounded-lg hover:bg-gray-50 text-gray-700" onClick={() => setMobileOpen(false)}>Admin Panel</Link>
          <Link href="/docs/theparishhub_backend_codebase_doc" className="block px-3 py-2 text-sm rounded-lg hover:bg-gray-50 text-gray-700" onClick={() => setMobileOpen(false)}>Backend</Link>
        </div>
      )}
    </header>
  );
}
