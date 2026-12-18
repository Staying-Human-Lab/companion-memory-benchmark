'use strict';
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const http = require('node:http');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

function normalize(s) {
  return s.replace(/^[> ]+/gm, '').replace(/[*]/g, '').replace(/\s+/g, ' ').trim();
}

// CMB emits uncompressed ZIP entries without a ZIP comment.
async function checkDocx(page, lang, expected) {
  const pending = page.waitForEvent('download');
  await page.click('#download-docx');
  const zip = readFileSync(await (await pending).path());
  const end = zip.length - 22;
  assert.equal(zip.readUInt32LE(end), 0x06054b50);
  let pos = zip.readUInt32LE(end + 16);
  const files = new Map();
  for (let i = 0; i < zip.readUInt16LE(end + 10); i++) {
    assert.equal(zip.readUInt32LE(pos), 0x02014b50);
    assert.equal(zip.readUInt16LE(pos + 10), 0);
    const len = zip.readUInt16LE(pos + 28);
    const name = zip.toString('utf8', pos + 46, pos + 46 + len);
    const local = zip.readUInt32LE(pos + 42);
    assert.equal(zip.readUInt32LE(local), 0x04034b50);
    const start = local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28);
    const data = zip.subarray(start, start + zip.readUInt32LE(pos + 24));
    assert.equal(require('node:zlib').crc32(data), zip.readUInt32LE(pos + 16), name);
    files.set(name, data);
    pos += 46 + len + zip.readUInt16LE(pos + 30) + zip.readUInt16LE(pos + 32);
  }
  assert.equal(pos, end);
  for (const name of ['[Content_Types].xml','_rels/.rels','word/_rels/document.xml.rels','word/media/logo.jpg','word/document.xml']) {
    assert.ok(files.get(name)?.length, name);
  }
  const text = await page.evaluate(xml => {
    const doc = new DOMParser().parseFromString(xml, 'application/xml');
    if (doc.querySelector('parsererror')) throw Error('Invalid DOCX XML');
    return doc.documentElement.textContent;
  }, files.get('word/document.xml').toString('utf8'));
  for (const part of expected) assert.ok(text.includes(part), lang + ' DOCX: ' + part.slice(0, 40));
}

async function check(page) {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.setDefaultTimeout(5000);
  await page.goto(pathToFileURL('user-edition/web/index.html').href);
  const mit = readFileSync('LICENSES/MIT.txt','utf8').replace(/\r\n/g,'\n').trim();
  assert.equal(await page.textContent('#mit-notice'), mit);
  const credits = ['v0.1.0-pre.15','v0.2','Nesertes','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/'];
  for (const lang of ['ru', 'en', 'ja', 'zh-Hans']) {
    await page.click('[data-lang="' + lang + '"]');
    const questions = await page.evaluate(() => Array.from({length:10}, (_,i) =>
      document.getElementById('q-question-' + (i+1)).value));
    const csr = await page.textContent('#csr-prompt');
    assert.equal(new Set(questions).size, 10);
    for (const doc of ['guide','mcp-agent']) {
      const text = normalize(readFileSync('user-edition/' + lang + '/' + doc + '_' + lang + '.md','utf8'));
      [...questions, csr].forEach((q,i) => assert(q && text.includes(normalize(q)),
        lang + ' ' + doc + ' prompt ' + (i === 10 ? 'CSR' : i+1)));
    }
  }
  assert.equal(await page.locator('#companion-info + #author-info + #mcp + #csr').count(),1);
  const sample = {
    'f-company':'Example Lab', 'f-companion':'Echo', 'f-date':'2026-12-16',
    'f-platform':'windows', 'f-app-version':'1.2.3', 'f-reset-date':'2026-12-01',
    'f-author':'Example Author Ю 日本語 中文 & <test>', 'f-profile':'https://example.org/profile',
    'csr-original':'First line\n[unclear]\n'.repeat(75).trim(),
    'mcp-response':'First line of MCP\n'.repeat(85).trim(), 'mcp-review':'Example note', 'q-question-1':'What was the plan?',
    'q-answer-1':'Text with a long word '.repeat(300).trim(),
    'q-answer-2':'abc'.repeat(3300), 'bleed-note':'Example only',
    'q-result-1':'invented','q-conf-1':'confident','q-context-1':'new-chat'
  };
  await page.evaluate(values => {
    for (const [id,value] of Object.entries(values)) {
      const el = document.getElementById(id);
      el.value = value;
      el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input', {bubbles:true}));
    }
  },sample);
  await page.click('[data-lang="ru"]');
  await page.reload();
  for (const [id,value] of Object.entries(sample)) assert.equal(await page.inputValue('#'+id),value,id);
  assert.equal(await page.getAttribute('html','lang'),'ru');
  await page.click('#rep-visual-title');
  await page.waitForSelector('.paper-frame');
  assert.match(await page.textContent('.paper-content'),/First line/);
  await page.click('#rep-mode-btn');
  for (const [width,lang] of [[1200,'en'],[390,'ru'],[1200,'ja'],[390,'zh-Hans']]) {
    await page.setViewportSize({width,height:850});
    await page.click('[data-lang="' + lang + '"]');
    const rightsText = { en: 'personal answers', ru: 'личные ответы', ja: '個人の回答内容', 'zh-Hans': '个人回答' };
    const privacy = await page.textContent('#privacy-info');
    for (const term of ['IP','MCP','START.html']) assert.ok(privacy.includes(term), lang + ' ' + term);
    const notice = { en:'has not verified', ru:'не проверяла', ja:'検証しておらず', 'zh-Hans':'未核实' }[lang];
    await checkDocx(page, lang, [...credits, notice, rightsText[lang], sample['f-author'], sample['q-answer-2']]);
    for (const selector of ['#rep-preview','#rep-visual','#mcp-preview','#csr-preview']) {
      const content = await page.textContent(selector);
      for (const part of credits) assert.ok(content.includes(part), lang + ' ' + selector + ' ' + part);
      assert.ok(content.includes(notice), lang + selector);
      assert.ok(content.includes(rightsText[lang]), lang + ' ' + selector + ' rights');
    }
    const result = await page.evaluate(() => {
      const host = document.querySelector('#rep-visual');
      const pages = [...host.querySelectorAll('.paper-content')];
      const values = root => [...root.querySelectorAll('.rep-kv')].map(k=>k.lastChild.data).join('');
      return {
        fits: pages.length > 1 && pages.every(x=>x.scrollHeight<=x.clientHeight && x.scrollWidth<=x.clientWidth),
        a4: pages.every(x=>{
          const r=x.parentElement.getBoundingClientRect();
          return r.width>0 && Math.abs(r.height/r.width-297/210)<0.001 && r.width<=host.clientWidth+1;
        }),
        text: values(host)===values(document.getElementById('rep-print-sheet')),
        byline: ['#rep-preview','#rep-visual'].every(id=>document.querySelector(id).textContent.includes('Example Author'))
      };
    });
    assert.deepEqual(result,{fits:true,a4:true,text:true,byline:true});
  }
  const download = page.waitForEvent('download');
  await page.click('#download-html');
  const file = await download;
  const html = readFileSync(await file.path(), 'utf8');
  for (const id of ['f-profile','q-answer-1','q-answer-2','csr-original','mcp-response']) {
    assert.ok(html.includes(sample[id]), 'Missing HTML field ' + id);
  }
  assert.ok(html.includes('Example Author Ю 日本語 中文 &amp; &lt;test&gt;'));
  assert.ok(!html.includes('<script'));
  for (const part of [...credits,mit]) assert.ok(html.includes(part), 'Missing license notice');
  assert.ok((await page.textContent('#rep-preview')).includes(sample['q-answer-2']));
  page.once('dialog', d=>d.dismiss());
  await page.evaluate(()=>document.getElementById('clear-draft').click());
  assert.equal(await page.inputValue('#f-author'), sample['f-author']);
  page.once('dialog', d=>d.accept());
  await page.evaluate(()=>document.getElementById('clear-report').click());
  await page.reload();
  for (const id of Object.keys(sample)) {
    if (id === 'q-question-1') assert.notEqual(await page.inputValue('#'+id),sample[id]);
    else assert.equal(await page.inputValue('#'+id),'',id);
  }
  assert.deepEqual(errors,[]);
  console.log('OK: RU/EN/JA/zh-Hans prompts, privacy, DOCX, saved draft, selections, A4 layout, HTML, Markdown and reset.');
}

async function checkHttp(browser) {
  const html = readFileSync('user-edition/web/index.html', 'utf8');
  const server = http.createServer((req, res) => {
    const pathname = (req.url || '/').split('?')[0];
    if (pathname === '/user-edition/web/' || pathname === '/user-edition/web/index.html') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(html);
      return;
    }
    res.writeHead(404);
    res.end('Not found');
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;
  const ghBase = 'https://github.com/Staying-Human-Lab/companion-memory-benchmark/blob/main/';
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.setDefaultTimeout(5000);
  try {
    await page.goto(base + '/user-edition/web/');
    for (const lang of ['en', 'ru']) {
      await page.click('[data-lang="' + lang + '"]');
      const hrefs = await page.evaluate(() => [
        document.getElementById('mcp-doc-link').getAttribute('href'),
        ...[...document.querySelectorAll('#footer-links a')].map(a => a.getAttribute('href'))
      ]);
      assert.equal(hrefs.length, 7, lang + ' resolved link count');
      for (const href of hrefs.slice(0, 5)) {
        assert.ok(href && href.startsWith(ghBase) && href.endsWith('.md'), lang + ' bad HTTP doc link: ' + href);
      }
      assert.equal(hrefs[5], 'https://github.com/Staying-Human-Lab');
      assert.ok(hrefs[6] && hrefs[6].startsWith('https://github.com/Staying-Human-Lab/.github/blob/main/DONATE.md'));
      assert.equal(await page.getAttribute('#mcp-doc-link', 'target'), '_blank');
    }
    await page.fill('#f-company', 'Normalized Draft Lab');
    await page.goto(base + '/user-edition/web/index.html');
    assert.equal(await page.inputValue('#f-company'), 'Normalized Draft Lab');

    // Legacy index.html key migrates safely when normalized key is empty.
    const rawDraft = await page.evaluate(() => localStorage.getItem('cmb.user-edition.v1:/user-edition/web/'));
    assert.ok(rawDraft && rawDraft.includes('Normalized Draft Lab'));
    const legacyPayload = rawDraft.replace('Normalized Draft Lab', 'Legacy Migrated Lab');
    await page.evaluate(payload => {
      localStorage.clear();
      localStorage.setItem('cmb.user-edition.v1:/user-edition/web/index.html', payload);
    }, legacyPayload);
    await page.goto(base + '/user-edition/web/');
    assert.equal(await page.inputValue('#f-company'), 'Legacy Migrated Lab');
    const migrated = await page.evaluate(() => localStorage.getItem('cmb.user-edition.v1:/user-edition/web/'));
    assert.ok(migrated && migrated.includes('Legacy Migrated Lab'));
    await page.fill('#f-company', '');
    await page.reload();
    assert.equal(await page.inputValue('#f-company'), '', 'Manual erase must not revive an older draft');
    await page.goto(base + '/user-edition/web/index.html');
    assert.equal(await page.inputValue('#f-company'), '');


    // Existing normalized draft is never overwritten by a stale legacy key.
    const currentPayload = rawDraft.replace('Normalized Draft Lab', 'Active Normalized Lab');
    await page.evaluate(([cur, leg]) => {
      localStorage.setItem('cmb.user-edition.v1:/user-edition/web/', cur);
      localStorage.setItem('cmb.user-edition.v1:/user-edition/web/index.html', leg);
    }, [currentPayload, legacyPayload]);
    await page.goto(base + '/user-edition/web/');
    assert.equal(await page.inputValue('#f-company'), 'Active Normalized Lab');
    await page.fill('#f-company', '');
    await page.reload();
    assert.equal(await page.inputValue('#f-company'), '', 'Manual erase must not revive an older draft');
    await page.goto(base + '/user-edition/web/index.html');
    assert.equal(await page.inputValue('#f-company'), '');

    assert.deepEqual(errors, []);
    console.log('OK: HTTP doc link resolution and normalized/legacy draft storage.');
  } finally {
    await page.close();
    await new Promise(resolve => server.close(resolve));
  }
}

(async () => {
  const browser = await chromium.launch({channel:'chrome',headless:true});
  try {
    await check(await browser.newPage({offline:true}));
    await checkHttp(browser);
  }
  finally { await browser.close(); }
})().catch(e=>{ console.error(e); process.exitCode=1; });
