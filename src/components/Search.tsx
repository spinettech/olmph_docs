'use client';

import { useState, useEffect, useRef } from 'react';
import { Search as SearchIcon, Command, X, FileText, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Fuse from 'fuse.js';

type SearchResult = {
  slug: string;
  label: string;
};

export default function Search() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [docs, setDocs] = useState<SearchResult[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch('/api/docs')
      .then((res) => res.json())
      .then((data) => setDocs(data));

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(true);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }

    const fuse = new Fuse(docs, {
      keys: ['label', 'slug'],
      threshold: 0.3,
    });

    const searchResults = fuse.search(query).map((r) => r.item);
    setResults(searchResults.slice(0, 8));
    setSelectedIndex(0);
  }, [query, docs]);

  const handleSelect = (slug: string) => {
    router.push(`/docs/${slug}`);
    setIsOpen(false);
    setQuery('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (e.key === 'Enter' && results[selectedIndex]) {
      e.preventDefault();
      handleSelect(results[selectedIndex].slug);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="hidden lg:flex items-center gap-2 bg-gray-100 hover:bg-gray-200 rounded-full px-4 py-2 text-sm text-gray-400 cursor-pointer transition-colors w-52"
      >
        <SearchIcon className="w-3.5 h-3.5 shrink-0" />
        <span>Search docs...</span>
        <kbd className="ml-auto text-xs bg-white border border-gray-200 px-1.5 py-0.5 rounded shadow-sm font-mono">⌘K</kbd>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-start justify-center pt-24 px-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100 animate-in zoom-in-95 duration-200">
            <div className="relative flex items-center px-4 py-4 border-b border-gray-100">
              <SearchIcon className="w-5 h-5 text-gray-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search for components, APIs, guides..."
                className="w-full px-3 py-1 text-lg outline-none placeholder:text-gray-400 text-gray-900"
              />
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-gray-100 rounded-md text-gray-400 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-[400px] overflow-y-auto">
              {results.length > 0 ? (
                <div className="py-2">
                  {results.map((result, index) => (
                    <button
                      key={result.slug}
                      onClick={() => handleSelect(result.slug)}
                      onMouseEnter={() => setSelectedIndex(index)}
                      className={`w-full flex items-center justify-between px-4 py-3 text-left transition-colors ${
                        index === selectedIndex ? 'bg-black text-white' : 'hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <FileText className={`w-4 h-4 ${index === selectedIndex ? 'text-gray-300' : 'text-gray-400'}`} />
                        <span className="font-medium">{result.label}</span>
                      </div>
                      <ArrowRight className={`w-4 h-4 ${index === selectedIndex ? 'opacity-100' : 'opacity-0'}`} />
                    </button>
                  ))}
                </div>
              ) : query ? (
                <div className="py-12 text-center">
                  <div className="text-gray-400 mb-2">No results for "{query}"</div>
                  <div className="text-sm text-gray-500">Try searching for something else</div>
                </div>
              ) : (
                <div className="py-12 text-center text-gray-400">
                  Type to search the documentation...
                </div>
              )}
            </div>

            <div className="px-4 py-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400">
              <div className="flex gap-4">
                <span className="flex items-center gap-1"><kbd className="bg-white px-1 rounded border border-gray-200">↵</kbd> to select</span>
                <span className="flex items-center gap-1"><kbd className="bg-white px-1 rounded border border-gray-200">↑↓</kbd> to navigate</span>
                <span className="flex items-center gap-1"><kbd className="bg-white px-1 rounded border border-gray-200">esc</kbd> to close</span>
              </div>
              <div className="flex items-center gap-1">
                Powered by <span className="font-bold text-gray-600">Fuse.js</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
