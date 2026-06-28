import { getDocBySlug, getDocsList, getGroupedDocs } from '@/lib/docs';
import Sidebar from '@/components/Sidebar';
import MarkdownRenderer from '@/components/MarkdownRenderer';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export async function generateStaticParams() {
  return getDocsList().map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const doc = getDocBySlug(slug);
  if (!doc) return {};
  return { title: doc.label };
}

export default async function DocPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = getDocBySlug(slug);
  if (!doc) notFound();

  const all = getDocsList();
  const idx = all.findIndex((d) => d.slug === slug);
  const prev = idx > 0 ? all[idx - 1] : null;
  const next = idx < all.length - 1 ? all[idx + 1] : null;

  return (
    <div className="flex">
      <Sidebar groups={getGroupedDocs()} currentSlug={slug} />
      <main className="flex-1 min-w-0">
        {/* Top breadcrumb bar */}
        <div className="sticky top-16 z-10 bg-white/80 backdrop-blur border-b border-gray-100 px-8 md:px-12 py-3 flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-gray-900 transition-colors">Docs</Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-300" />
          <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{doc!.section}</span>
          <ChevronRight className="w-3.5 h-3.5 text-gray-300" />
          <span className="text-gray-800 font-medium">{doc!.label}</span>
        </div>

        <div className="px-8 md:px-12 lg:px-20 py-12 max-w-4xl">
          <MarkdownRenderer content={doc!.content} />

          {/* Prev / Next navigation */}
          <div className="mt-16 pt-8 border-t border-gray-100 flex justify-between gap-4">
            {prev ? (
              <Link
                href={`/docs/${prev.slug}`}
                className="flex items-center gap-3 group p-4 border border-gray-200 rounded-xl hover:border-gray-400 transition-all max-w-xs"
              >
                <ChevronLeft className="w-4 h-4 text-gray-400 group-hover:text-gray-700 shrink-0 transition-colors" />
                <div>
                  <div className="text-xs text-gray-400 mb-0.5">Previous</div>
                  <div className="text-sm font-semibold text-gray-800">{prev.label}</div>
                </div>
              </Link>
            ) : <div />}

            {next ? (
              <Link
                href={`/docs/${next.slug}`}
                className="flex items-center gap-3 group p-4 border border-gray-200 rounded-xl hover:border-gray-400 transition-all text-right max-w-xs ml-auto"
              >
                <div>
                  <div className="text-xs text-gray-400 mb-0.5">Next</div>
                  <div className="text-sm font-semibold text-gray-800">{next.label}</div>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-gray-700 shrink-0 transition-colors" />
              </Link>
            ) : <div />}
          </div>
        </div>
      </main>
    </div>
  );
}
