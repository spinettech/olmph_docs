'use client';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { Components } from 'react-markdown';

const components: Components = {
  h1: ({ children }) => (
    <h1 className="text-4xl font-bold tracking-tight text-gray-900 mt-0 mb-6 first:mt-0">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-2xl font-semibold tracking-tight text-gray-900 mt-12 mb-4 pb-2 border-b border-gray-100">{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-3">{children}</h3>
  ),
  h4: ({ children }) => (
    <h4 className="text-base font-semibold text-gray-900 mt-6 mb-2">{children}</h4>
  ),
  p: ({ children }) => (
    <p className="text-gray-600 leading-7 mb-4">{children}</p>
  ),
  a: ({ href, children }) => (
    <a href={href} className="text-blue-600 underline underline-offset-2 hover:text-blue-800 transition-colors">{children}</a>
  ),
  ul: ({ children }) => (
    <ul className="list-disc list-outside ml-6 mb-4 space-y-1.5 text-gray-600">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal list-outside ml-6 mb-4 space-y-1.5 text-gray-600">{children}</ol>
  ),
  li: ({ children }) => (
    <li className="leading-7">{children}</li>
  ),
  code: ({ className, children, ...props }) => {
    const isBlock = className?.includes('language-');
    if (isBlock) {
      return (
        <code className="block font-mono text-sm text-gray-200 leading-relaxed" {...props}>{children}</code>
      );
    }
    return (
      <code className="font-mono text-sm text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-100" {...props}>{children}</code>
    );
  },
  pre: ({ children }) => (
    <pre className="bg-gray-900 border border-gray-800 rounded-xl p-5 overflow-x-auto my-6 text-sm leading-relaxed">
      {children}
    </pre>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-blue-200 pl-4 my-6 italic text-gray-500 bg-blue-50/40 py-2 pr-3 rounded-r-lg">
      {children}
    </blockquote>
  ),
  table: ({ children }) => (
    <div className="overflow-x-auto my-8 rounded-xl border border-gray-200">
      <table className="w-full text-sm">{children}</table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-gray-50 border-b border-gray-200">{children}</thead>
  ),
  th: ({ children }) => (
    <th className="text-left py-3 px-4 font-semibold text-gray-900">{children}</th>
  ),
  td: ({ children }) => (
    <td className="py-3 px-4 border-b border-gray-100 text-gray-600 last:border-0">{children}</td>
  ),
  hr: () => <hr className="my-8 border-gray-100" />,
  strong: ({ children }) => <strong className="font-semibold text-gray-900">{children}</strong>,
};

export default function MarkdownRenderer({ content }: { content: string }) {
  return (
    <div className="min-w-0">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {content}
      </ReactMarkdown>
    </div>
  );
}
