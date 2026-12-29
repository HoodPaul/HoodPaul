// No packages required. Only the profile's own checkout is ever executed.
const fs = require('node:fs');
const curated = require('./projects.json');
const owner = 'HoodPaul';
const start = '<!-- AMIGA-GALLERY:START -->';
const end = '<!-- AMIGA-GALLERY:END -->';
const headers = { Accept: 'application/vnd.github+json' };
if (process.env.GH_TOKEN) headers.Authorization = 'Bearer ' + process.env.GH_TOKEN;

async function api(path, optional = false) {
  const response = await fetch('https://api.github.com' + path, {
    headers, redirect: 'error', signal: AbortSignal.timeout(30000)
  });
  if (optional && [404, 409].includes(response.status)) return null;
  if (!response.ok) throw new Error('GitHub API returned ' + response.status);
  return response.json();
}

// Use the public user listing, never the authenticated user's private inventory.
async function discover(get = api) {
  const repos = new Map();
  for (let page = 1; ; page++) {
    const batch = await get('/users/' + owner + '/repos?type=owner&sort=full_name&direction=asc&per_page=100&page=' + page);
    if (!Array.isArray(batch)) throw new Error('Invalid repository list');
    for (const r of batch) {
      if (!Number.isSafeInteger(r.id) || typeof r.private !== 'boolean' || !r.visibility ||
          !r.owner?.login || !r.name || !r.default_branch || !Array.isArray(r.topics)) {
        throw new Error('Incomplete repository metadata');
      }
      if (r.owner.login !== owner || r.private || r.visibility !== 'public') continue;
      if (repos.has(r.id)) throw new Error('Repository list changed during pagination');
      repos.set(r.id, r);
    }
    if (batch.length < 100) break;
  }
  if (![...repos.values()].some(r => r.name === owner)) throw new Error('Missing public profile repository');
  return [...repos.values()].filter(r => r.name !== owner && (
    /(^|[._-])amiga/i.test(r.name) || r.topics.some(t => /^(?:commodore-)?amiga(?:-|$)/i.test(t)) ||
    curated.some(c => c.id === r.id)
  ));
}

const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
const plain = text => text.replace(/\s+/g, ' ').trim();
const encodePath = path => path.split('/').map(encodeURIComponent).join('/');

function preview(tree, markdown, repo) {
  const paths = new Set(tree.filter(f => f.type === 'blob' && f.mode !== '120000' &&
    f.size > 0 && f.size <= 8000000 && /\.(png|jpe?g|webp|gif)$/i.test(f.path)).map(f => f.path));
  // A deliberate cover takes priority over the first illustration in the README.
  const cover = [...paths].find(p => /^(?:docs\/)?profile\.(png|jpe?g|webp)$/i.test(p));
  if (cover) return cover;
  const images = /!\[[^\]\n]*\]\(\s*(?:<([^>]+)>|([^)\n]+))\s*\)|<img\b[^>]*?\bsrc\s*=\s*["']([^"']+)["']/gi;
  for (const match of markdown.matchAll(images)) {
    let path = (match[1] || match[2] || match[3]).trim().replace(/\s+["'].*["']$/, '').split(/[?#]/)[0];
    const base = owner + '/' + repo.name + '/';
    for (const prefix of ['https://raw.githubusercontent.com/' + base,
      'https://github.com/' + base + 'blob/', 'https://github.com/' + base + 'raw/']) {
      if (path.startsWith(prefix + repo.default_branch + '/')) {
        path = path.slice(prefix.length + repo.default_branch.length + 1);
      }
    }
    try { path = decodeURIComponent(path).replace(/^(\.\/|\/)/, ''); } catch { continue; }
    if (/badge|shield|logo|icon|avatar|banner/i.test(path)) continue;
    if (paths.has(path)) return path;
  }
  return [...paths].find(p => /(^|\/)(preview|cover|hero|board-preview|appearance-front)\./i.test(p));
}

async function automatic(repo, get) {
  const base = '/repos/' + owner + '/' + repo.name;
  const file = await get(base + '/readme', true);
  const md = file?.encoding === 'base64' ? Buffer.from(file.content, 'base64').toString('utf8') : '';
  const title = plain(md.match(/^#\s+([^\r\n]+)/m)?.[1] || repo.name.replace(/[-_]+/g, ' '))
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '').slice(0, 100);
  const first = md.split(/\r?\n\s*\r?\n/).map(plain).find(s => /^[\p{L}\d]/u.test(s) && s.length > 25 && !/https?:|<|!\[/.test(s));
  const summary = plain(repo.description || first || 'Open the project to browse the files and build notes.');
  const text = summary.length > 300 ? summary.slice(0, 297).replace(/\s+\S*$/, '') + '…' : summary;
  const tree = await get(base + '/git/trees/' + encodeURIComponent(repo.default_branch) + '?recursive=1', true);
  const image = preview(tree?.tree || [], md, repo);
  return {
    title, alt: title + ' preview', description: escape(text),
    image, revision: repo.default_branch, links: {}
  };
}

function builds(repo, card) {
  const root = 'https://github.com/' + owner + '/' + repo.name;
  const site = 'https://' + owner.toLowerCase() + '.github.io/' + repo.name + '/';
  const link = machine => '[' + machine.name + '](' + site + 'builds/' + machine.slug + '.html)';
  const diaries = card.machines.filter(m => m.note);
  const others = card.machines.filter(m => !m.note);
  return [
    '[**' + card.title + '**](' + site + ') · [Hardware projects](' + site + 'projects.html) · ' +
      '[Parts and suppliers](' + site + 'parts.html) · [GitHub files](' + root + '/blob/' + encodePath(repo.default_branch) + '/README.md)',
    '',
    '| Build diary | Inside the machine |',
    '| --- | --- |',
    ...diaries.map(m => '| ' + link(m) + ' | ' + m.note + ' |'),
    '',
    '**Also in the collection** · ' + others.map(link).join(' · ')
  ].join('\n');
}

function row(repo, card) {
  const full = owner + '/' + repo.name;
  const url = 'https://github.com/' + full;
  const pictures = [card, ...(card.additionalImages || [])].map(item => {
    const src = item.image
      ? 'https://raw.githubusercontent.com/' + full + '/' + encodePath(card.revision) + '/' + encodePath(item.image)
      : 'https://opengraph.githubassets.com/1/' + full;
    return '<a href="' + url + '"><img width="' + (card.imageWidth || '100%') + '" src="' + escape(src) + '" alt="' + escape(item.alt) + '"></a>';
  }).join('<br>');
  const links = Object.entries(card.links).map(([label, path]) =>
    '<a href="' + url + '/blob/' + encodePath(repo.default_branch) + '/' + encodePath(path) + '">' + escape(label) + '</a>');
  return [
    '  <tr>',
    '    <td width="36%" align="center" valign="middle">',
    '      ' + pictures,
    '    </td>',
    '    <td valign="middle">',
    '      <strong><a href="' + url + '">' + escape(card.title) + '</a></strong>',
    '      <p>' + card.description + '</p>',
    '      ' + (links.join(' · ') || '<a href="' + url + '">View project</a>'),
    '    </td>',
    '  </tr>'
  ].join('\n');
}

async function refresh(source, get = api) {
  if (source.split(start).length !== 2 || source.split(end).length !== 2 || source.indexOf(start) > source.indexOf(end)) {
    throw new Error('Expected exactly one marked gallery in README.md');
  }
  const repos = await discover(get);
  const sections = new Map();
  function add(section, html) {
    if (!sections.has(section)) sections.set(section, []);
    sections.get(section).push(html);
  }
  const collections = new Map();
  for (const card of curated) {
    const repo = repos.find(r => r.id === card.id);
    if (!repo) continue;
    if (card.machines) collections.set(card.section, builds(repo, card));
    else add(card.section, row(repo, card));
  }
  const additional = repos.filter(r => !curated.some(c => c.id === r.id));
  additional.sort((a, b) => a.name.localeCompare(b.name, 'en'));
  for (const repo of additional) add('More Amiga projects', row(repo, await automatic(repo, get)));

  const nav = [...collections.keys(), ...sections.keys()].map(s => '[' + s + '](#' + s.toLowerCase().replaceAll(' ', '-') + ')');
  if (/^## Building your own\s*$/m.test(source.slice(source.indexOf(end)))) {
    nav.push('[Building your own](#building-your-own)');
  }
  nav.push('[Browse tagged projects](https://github.com/search?q=user%3AHoodPaul+topic%3Aamiga+fork%3Atrue+is%3Apublic&type=repositories)');
  const blocks = [...sections].map(([title, rows]) => '## ' + title + '\n\n<table>\n' + rows.join('\n') + '\n</table>');
  const diaries = [...collections].map(([title, text]) => '## ' + title + '\n\n' + text);
  const content = [nav.join(' · '), ...diaries, ...blocks].join('\n\n');
  return source.slice(0, source.indexOf(start) + start.length) + '\n\n' + content + '\n\n' + source.slice(source.indexOf(end));
}

module.exports = { discover, preview, refresh };
if (require.main === module) {
  const original = fs.readFileSync('README.md', 'utf8');
  refresh(original).then(updated => {
    if (updated !== original) fs.writeFileSync('README.md', updated);
    console.log('Public gallery rows: ' + (updated.match(/<tr>/g) || []).length);
  }).catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
