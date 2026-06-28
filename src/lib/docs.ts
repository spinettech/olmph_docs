import fs from 'fs';
import path from 'path';

const docsDirectory = path.join(process.cwd(), 'content');

// Maps slug -> nav label and section grouping
const docsMeta: Record<string, { label: string; section: string }> = {
  // Codebase - Website & Admin
  platform_codebase_guide: { label: 'Platform Architecture (Web/Admin)', section: 'Codebase' },
  olmph_admin_codebase_doc: { label: 'Admin Panel Details', section: 'Codebase' },
  ollmph_website_readme: { label: 'Website Overview', section: 'Codebase' },
  
  // Codebase - Backend
  theparishhub_backend_codebase_doc: { label: 'Backend Core', section: 'Codebase' },
  theparishhub_architectural_deep_dive: { label: 'Architectural Deep Dive', section: 'Codebase' },
  
  // Codebase - Project
  blueprint: { label: 'Project Blueprint', section: 'Codebase' },

  // API Reference
  API_REFERENCE: { label: 'Global API Reference', section: 'API' },
  theparishhub_comprehensive_api_guide: { label: 'Comprehensive Guide', section: 'API' },
  MASS_INTENTION_API: { label: 'Mass Intention', section: 'API' },
  REGISTRATION_API: { label: 'Registration', section: 'API' },
  USER_REGISTRATION_API: { label: 'User Registration', section: 'API' },
  SICK_CALL_API: { label: 'Sick Call', section: 'API' },
  harvest_api_guide: { label: 'Harvest API', section: 'API' },
};

export type DocMeta = {
  slug: string;
  title: string;
  label: string;
  section: string;
};

export function getDocsList(): DocMeta[] {
  if (!fs.existsSync(docsDirectory)) return [];
  const fileNames = fs.readdirSync(docsDirectory);
  return fileNames
    .filter((f) => f.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '');
      const fullPath = path.join(docsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const match = fileContents.match(/^#\s+(.*)/m);
      const title = match ? match[1] : slug.replace(/_/g, ' ');
      const meta = docsMeta[slug] ?? { label: title, section: 'Other' };
      return { slug, title, label: meta.label, section: meta.section };
    })
    .sort((a, b) => a.section.localeCompare(b.section) || a.label.localeCompare(b.label));
}

export function getDocBySlug(slug: string) {
  const fullPath = path.join(docsDirectory, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;
  const content = fs.readFileSync(fullPath, 'utf8');
  const match = content.match(/^#\s+(.*)/m);
  const title = match ? match[1] : slug.replace(/_/g, ' ');
  const meta = docsMeta[slug] ?? { label: title, section: 'Other' };
  return { slug, title, label: meta.label, section: meta.section, content };
}

export function getGroupedDocs(): Record<string, DocMeta[]> {
  const docs = getDocsList();
  return docs.reduce((groups, doc) => {
    if (!groups[doc.section]) groups[doc.section] = [];
    groups[doc.section].push(doc);
    return groups;
  }, {} as Record<string, DocMeta[]>);
}
