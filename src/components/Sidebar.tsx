import Link from 'next/link';
import { getDocsList } from '@/lib/docs';
import { BookOpen } from 'lucide-react';

export default function Sidebar({ currentSlug }: { currentSlug?: string }) {
  const docs = getDocsList();

  return (
    <aside className="w-64 border-r border-gray-200 h-[calc(100vh-64px)] sticky top-16 overflow-y-auto hidden md:block bg-white">
      <div className="py-8 px-6">
        <div className="flex items-center gap-2 mb-6 text-sm font-semibold text-gray-900 uppercase tracking-wider">
          <BookOpen className="w-4 h-4" />
          <span>Documentation</span>
        </div>
        <nav className="space-y-1">
          {docs.map((doc) => (
            <Link
              key={doc.slug}
              href={`/docs/${doc.slug}`}
              className={`block px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                currentSlug === doc.slug
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              {doc.title}
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  );
}
