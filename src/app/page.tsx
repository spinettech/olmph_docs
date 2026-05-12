import Link from 'next/link';
import Sidebar from '@/components/Sidebar';
import { Book, Code, Zap, Shield } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 min-w-0 py-12 px-6 md:px-12 lg:px-24">
        <div className="max-w-3xl">
          <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 mb-6">
            OLMPH Documentation
          </h1>
          <p className="text-xl text-gray-600 mb-12 leading-relaxed">
            Everything you need to build, manage, and understand the Our Lady Mother of Perpetual Help digital platform.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            <Link href="/docs/olmph_admin_codebase_doc" className="group p-6 border border-gray-200 rounded-2xl hover:border-black transition-all">
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 mb-4 group-hover:bg-black group-hover:text-white transition-colors">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold mb-2">Admin Panel</h3>
              <p className="text-gray-500 text-sm">Deep dive into the administration dashboard architecture and features.</p>
            </Link>
            <Link href="/docs/api-reference" className="group p-6 border border-gray-200 rounded-2xl hover:border-black transition-all">
              <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center text-purple-600 mb-4 group-hover:bg-black group-hover:text-white transition-colors">
                <Code className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold mb-2">API Reference</h3>
              <p className="text-gray-500 text-sm">Comprehensive guide to all backend endpoints and data structures.</p>
            </Link>
            <Link href="/docs/theparishhub_backend_codebase_doc" className="group p-6 border border-gray-200 rounded-2xl hover:border-black transition-all">
              <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center text-green-600 mb-4 group-hover:bg-black group-hover:text-white transition-colors">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold mb-2">Backend Services</h3>
              <p className="text-gray-500 text-sm">Explore the Node.js/Express backend powering the entire hub.</p>
            </Link>
            <Link href="/docs/blueprint" className="group p-6 border border-gray-200 rounded-2xl hover:border-black transition-all">
              <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center text-orange-600 mb-4 group-hover:bg-black group-hover:text-white transition-colors">
                <Book className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold mb-2">Architectural Blueprint</h3>
              <p className="text-gray-500 text-sm">The high-level vision and technical roadmap of the project.</p>
            </Link>
          </div>

          <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100">
            <h2 className="text-2xl font-bold mb-4 mt-0 border-none">Getting Started</h2>
            <p className="mb-6">Select a module from the sidebar or click one of the cards above to start exploring the technical details.</p>
            <div className="flex gap-4">
              <Link href="/docs/API_REFERENCE" className="bg-black text-white px-6 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors">
                Read API Docs
              </Link>
              <Link href="/docs/olmph_admin_codebase_doc" className="bg-white text-black border border-gray-200 px-6 py-3 rounded-full font-medium hover:border-black transition-colors">
                Admin Guide
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
