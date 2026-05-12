import { getDocBySlug, getDocsList } from '@/lib/docs';
import Sidebar from '@/components/Sidebar';
import MarkdownRenderer from '@/components/MarkdownRenderer';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  const docs = getDocsList();
  return docs.map((doc) => ({
    slug: doc.slug,
  }));
}

export default async function DocPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const doc = getDocBySlug(slug);

  if (!doc) {
    notFound();
  }

  return (
    <div className="flex">
      <Sidebar currentSlug={slug} />
      <main className="flex-1 min-w-0 py-12 px-6 md:px-12 lg:px-24">
        <div className="max-w-3xl">
          <div className="mb-4 flex items-center gap-2 text-sm text-gray-500">
            <span>Docs</span>
            <span>/</span>
            <span className="text-gray-900 font-medium">{doc.title}</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-8">{doc.title}</h1>
          <MarkdownRenderer content={doc.content} />
          
          <div className="mt-16 pt-8 border-t border-gray-200 flex justify-between text-sm">
            <span className="text-gray-500">Last updated recently</span>
            <a href="#" className="text-blue-600 hover:underline">Edit this page on GitHub</a>
          </div>
        </div>
      </main>
    </div>
  );
}
