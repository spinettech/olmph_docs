import Link from 'next/link';
import { Command } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white">
              <Command className="w-5 h-5" />
            </div>
            <span>OLMPH Docs</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">
              Overview
            </Link>
            <Link href="/docs/api-reference" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">
              API
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative hidden sm:block">
            <input
              type="text"
              placeholder="Search documentation..."
              className="w-64 bg-gray-100 border-none rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-black transition-all outline-none"
            />
          </div>
          <button className="bg-black text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">
            Contact Support
          </button>
        </div>
      </div>
    </header>
  );
}
