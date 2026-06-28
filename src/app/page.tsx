import Link from 'next/link';
import { getGroupedDocs } from '@/lib/docs';
import Sidebar from '@/components/Sidebar';
import { ArrowRight, BookOpen, Code2, Zap } from 'lucide-react';

export default function Home() {
  const groups = getGroupedDocs();
  const totalDocs = Object.values(groups).reduce((sum, arr) => sum + arr.length, 0);

  return (
    <div className="flex">
  <Sidebar groups={groups} />
      <main className="flex-1 min-w-0">
        {/* Hero */}
        <div className="px-8 md:px-16 lg:px-24 pt-16 pb-12 border-b border-gray-100 bg-gradient-to-b from-gray-50/60 to-white">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-black text-white text-xs font-medium px-3 py-1.5 rounded-full mb-6">
              <Zap className="w-3 h-3" />
              {totalDocs} documents available
            </div>
            <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 leading-tight mb-5">
              OLMPH Platform<br />
              <span className="text-gray-400">Documentation</span>
            </h1>
            <p className="text-lg text-gray-500 leading-relaxed mb-8">
              The complete technical reference for the <strong className="text-gray-700">Our Lady Mother of Perpetual Help</strong> digital platform — covering architecture, APIs, admin systems, and backend services.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/docs/API_REFERENCE"
                className="flex items-center gap-2 bg-black text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-gray-800 transition-colors"
              >
                Browse API Reference <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/docs/olmph_admin_codebase_doc"
                className="flex items-center gap-2 bg-white text-gray-800 border border-gray-200 px-5 py-2.5 rounded-full text-sm font-semibold hover:border-gray-400 transition-colors"
              >
                Admin Panel Guide
              </Link>
            </div>
          </div>
        </div>

        {/* Sections grid */}
        <div className="px-8 md:px-16 lg:px-24 py-12">
          {Object.entries(groups).map(([section, docs]) => (
            <div key={section} className="mb-14">
              <div className="flex items-center gap-2 mb-6">
                {section === 'API' ? (
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Code2 className="w-4 h-4 text-purple-600" />
                  </div>
                ) : (
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <BookOpen className="w-4 h-4 text-blue-600" />
                  </div>
                )}
                <h2 className="text-xl font-bold text-gray-900 m-0 border-none">{section}</h2>
                <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full font-medium">
                  {docs.length} docs
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {docs.map((doc) => (
                  <Link
                    key={doc.slug}
                    href={`/docs/${doc.slug}`}
                    className="group flex flex-col p-5 border border-gray-200 rounded-2xl hover:border-gray-400 hover:shadow-sm transition-all duration-200 bg-white"
                  >
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <h3 className="text-sm font-semibold text-gray-900 leading-snug m-0 border-none mt-0">
                        {doc.label}
                      </h3>
                      <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-gray-600 shrink-0 mt-0.5 transition-colors" />
                    </div>
                    <p className="text-xs text-gray-500 mt-auto">
                      {section === 'API' ? 'Endpoint reference & request/response specs' : 'Architecture overview & file-by-file breakdown'}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
