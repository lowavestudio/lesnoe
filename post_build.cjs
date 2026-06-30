const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(fullPath));
    } else {
      results.push(fullPath);
    }
  });
  return results;
}

const distDir = path.join(__dirname, 'dist');
const htmlFiles = walk(distDir).filter(f => f.endsWith('.html'));

htmlFiles.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  
  // Replace href="/..." or src="/..." but not double slash (//) or external URLs (http)
  // Let's replace href="/something" with href="/lesnoe/something"
  content = content.replace(/(href|src)="\/([^/][^"]*)"/g, (match, attr, path) => {
    // If it already starts with lesnoe/, don't prefix it
    if (path.startsWith('lesnoe/')) {
      return match;
    }
    return `${attr}="/lesnoe/${path}"`;
  });
  
  // Also handle href="/" -> href="/lesnoe/"
  content = content.replace(/href="\/"/g, 'href="/lesnoe/"');
  
  fs.writeFileSync(file, content);
  console.log(`Processed ${path.relative(distDir, file)}`);
});
