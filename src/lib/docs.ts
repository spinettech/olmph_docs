import fs from 'fs';
import path from 'path';

const docsDirectory = path.join(process.cwd(), '../docs');

export function getDocsList() {
  const fileNames = fs.readdirSync(docsDirectory);
  return fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '');
      const fullPath = path.join(docsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      
      // Basic title extraction from the first line if it starts with #
      const match = fileContents.match(/^#\s+(.*)/);
      const title = match ? match[1] : slug.replace(/_/g, ' ');

      return {
        slug,
        title,
      };
    });
}

export function getDocBySlug(slug: string) {
  const fullPath = path.join(docsDirectory, `${slug}.md`);
  if (!fs.existsSync(fullPath)) {
    return null;
  }
  const content = fs.readFileSync(fullPath, 'utf8');
  
  const match = content.match(/^#\s+(.*)/);
  const title = match ? match[1] : slug.replace(/_/g, ' ');

  return {
    slug,
    title,
    content,
  };
}
