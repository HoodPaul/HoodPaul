const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { discover, refresh, preview } = require('./gallery.cjs');
const curated = require('./projects.json');
const doc = 'Custom intro\n<!-- AMIGA-GALLERY:START -->\nOld rows\n<!-- AMIGA-GALLERY:END -->\nCustom footer\n';
const make = (id, name, fields = {}) => ({
  id, name, private: false, visibility: 'public', topics: [], owner: { login: 'HoodPaul' },
  default_branch: 'main', ...fields
});
const profile = make(1, 'HoodPaul', { topics: ['amiga'] });
const list = (...repos) => async path => path.startsWith('/users/') ? [profile, ...repos] : null;
const picture = path => ({type: 'blob', path, size: 1000});

test('public listing includes forks, name and topic matches across pages', async () => {
  const page1 = [profile, ...Array.from({length: 99}, (_, i) => make(10+i, 'other-' + i))];
  const page2 = [make(110, 'Amiga-Example', { fork: true, default_branch: 'master' }),
    make(111, 'example', {topics: ['amiga']}), make(112, 'amiga-other', {owner: {login: 'Elsewhere'}})];
  const found = await discover(async path => path.endsWith('page=1') ? page1 : page2);
  assert.deepEqual(found.map(r => r.id), [110,111]);
});

test('visibility changes add and remove a project without disturbing the rest of the profile', async () => {
  const r = make(2, 'amiga-sample');
  const off = list({...r, private: true, visibility: 'private'});
  const before = await refresh(doc, off);
  assert.doesNotMatch(before, /amiga-sample|More Amiga projects/);
  const published = await refresh(before, list(r));
  assert.match(published, /opengraph.githubassets.com\/1\/HoodPaul\/amiga-sample/);
  assert.ok(published.startsWith('Custom intro\n') && published.endsWith('\nCustom footer\n'));
  assert.equal(await refresh(published, list(r)), published);
  assert.equal(await refresh(published, off), before);
  assert.equal(await refresh(published, list()), before);
});

test('a curated project follows its public ID on rename, then disappears when private', async () => {
  const r = make(curated[0].id, 'new-name', {default_branch: 'master'});
  const result = await refresh(doc, list(r));
  assert.ok(result.includes('HoodPaul/new-name/blob/master/'));
  assert.ok(result.includes(curated[0].title));
  assert.equal(await refresh(result, list({...r, private:true})), await refresh(doc, list()));
});

test('escape untrusted text, skip badges, and resolve local images on the actual branch', async () => {
  const repo = make(3, 'amiga-card', {description: '<b>Test</b> & parts', default_branch: 'master'});
  const md = '# A "test" <board>\n\n![CI](https://bad.example/ci.png)\n<img src="img/Front%20view.png">';
  const html = await refresh(doc, async path => {
    if (path.startsWith('/users/')) return [repo, profile];
    if (path.endsWith('/readme')) return {content: Buffer.from(md).toString('base64'), encoding:'base64'};
    return {tree:[picture('img/Front view.png')]};
  });
  assert.match(html, /amiga-card\/master\/img\/Front%20view.png/);
  assert.match(html, /&lt;b&gt;Test&lt;\/b&gt; &amp; parts/);
  assert.doesNotMatch(html, /bad.example|<board>/);
  assert.equal(preview([picture('image.png'),picture('profile.jpg')], '![part](image.png)', repo), 'profile.jpg');
  assert.equal(preview([picture('nested/Front.png')], '![part](nested/Front.png)', repo), 'nested/Front.png');
});

test('fail closed on broken markers or incomplete or unavailable public data', async () => {
  await assert.rejects(refresh('no markers', list()), /marked gallery/);
  await assert.rejects(refresh(doc + doc, list()), /marked gallery/);
  await assert.rejects(refresh(doc, async () => []), /Missing public profile/);
  await assert.rejects(refresh(doc, async () => [profile, {}]), /Incomplete repository/);
  await assert.rejects(refresh(doc, async () => { throw new Error('API unavailable'); }), /API unavailable/);
});

test('navigation respects hand-written headings outside the gallery', async () => {
  const guide = '## Building your own\n\nKeep this section as written.\n';
  const result = await refresh(doc + guide, list());
  assert.ok(result.includes('[Building your own](#building-your-own)'));
  assert.ok(result.endsWith(guide));
  assert.ok(!(await refresh(doc, list())).includes('#building-your-own'));
});

test('the profile retains a single gallery and no duplicate curated IDs', () => {
  const source = fs.readFileSync('README.md', 'utf8');
  assert.equal(source.split('<!-- AMIGA-GALLERY:START -->').length, 2);
  assert.equal(new Set(curated.map(c => c.id)).size, curated.length);
});

test('multiple board views use the same revision in a single project row', async () => {
  const card = curated.find(c => c.additionalImages?.length);
  assert.ok(card);
  const repo = make(card.id, 'amiga-boards');
  const html = await refresh(doc, list(repo));
  const pictures = [card, ...card.additionalImages];
  assert.equal(html.match(/<tr>/g).length, 1);
  assert.equal(html.match(/<img /g).length, pictures.length);
  let previous = -1;
  for (const item of pictures) {
    const offset = html.indexOf('/amiga-boards/' + card.revision + '/' + item.image);
    assert.ok(offset > previous);
    previous = offset;
  }
  assert.equal(await refresh(html, list(repo)), html);
  assert.equal(await refresh(html, list()), await refresh(doc, list()));
});

test('show the six Amigas and the Pi 500+ above the hardware gallery only when public', async () => {
  const card = curated.find(c => c.machines);
  const board = curated.find(c => c.image);
  const repo = make(card.id, 'amiga-builds');
  const hardware = make(board.id, 'amiga-board');
  const html = await refresh(doc, list(hardware, repo));
  assert.equal(card.machines.length, 7);
  assert.ok(html.includes('[Raspberry Pi 500+ (emulation)](https://hoodpaul.github.io/amiga-builds/builds/emulated-amiga.html)'));
  for (const m of card.machines) {
    assert.equal(html.split('/amiga-builds/builds/' + m.slug + '.html').length, 2);
  }
  assert.ok(html.indexOf('## ' + card.section) < html.indexOf('## ' + board.section));
  assert.doesNotMatch(html, /More Amiga projects/);
  assert.equal(await refresh(html, list(hardware, repo)), html);
  const hidden = list(hardware, { ...repo, private: true, visibility: 'private' });
  assert.equal(await refresh(html, hidden), await refresh(doc, list(hardware)));
});
