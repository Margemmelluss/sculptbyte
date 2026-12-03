import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { renderPage } from '../src/render.mjs';
import { studio } from '../content/studio.mjs';
import { onRequestPost } from '../functions/api/enquiries.js';

test('all ten pages render and all internal resources and links resolve', async () => {
  assert.equal(studio.pages.length,10);
  const files = new Map(await Promise.all(studio.pages.map(async p => [p.path,await readFile('dist/'+p.path,'utf8')])));
  for (const [path,html] of files) {
    assert.equal((html.match(/<h1\b/g)||[]).length,1,path);
    assert.match(html,/<main id="main"/);
    assert.match(html,/<link rel="canonical"/);
    assert.doesNotMatch(html,/Valley Journal|Hamra|Hamara|Hamro|Samparka|Griha|data-device|view-buttons/i);
    const footer = html.split('<footer')[1];
    for (const s of studio.brand.social) assert.ok(footer.includes('href="'+s.url+'"'));
    assert.ok(!footer.includes(studio.brand.site));
    for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const url = match[1];
      if (/^[a-z]+:/i.test(url)) continue;
      const [resource,anchor] = url.split('#');
      const target = resource.split('?')[0] || path;
      await access(resolve('dist',dirname(path),target));
      if (anchor) assert.ok(files.get(target)?.includes('id="'+anchor+'"'),url);
    }
  }
});

test('pricing, preselection URLs, accessible fields and submission modes', () => {
  const pricing = renderPage(studio.pages.find(p=>p.id==='pricing'));
  const contact = studio.pages.find(p=>p.id==='contact');
  assert.deepEqual(studio.plans.map(p=>[p.initial,p.renewal]),[[999,null],[1499,599],[2499,1499],[4499,1999],[6499,2499]]);
  for (const p of studio.plans) assert.ok(pricing.includes('contact.html?plan='+p.id));
  for (const name of ['name','email','phone','domain','plan','requirements','details']) assert.ok(renderPage(contact).includes('for="'+name+'"'));
  assert.ok(renderPage(contact).includes('Open email draft'));
  assert.ok(renderPage(contact,'','database').includes('action="/api/enquiries"'));
  assert.ok(renderPage(contact,'publicID').includes('action="https://formspree.io/f/publicID"'));
});

test('enquiry handler validates before writing and reports actual storage outcome', async () => {
  const writes = [];
  const DB = {prepare:()=>({bind:(...values)=>({run:async()=>{writes.push(values);}})})};
  const submit = (data,env={DB})=>onRequestPost({request:new Request('https://studio.example/api/enquiries',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}),env});
  const valid={name:'Test visitor',email:'test@example.com',plan:'portfolio-pro',requirements:'I need a portfolio.'};
  assert.equal((await submit({...valid,email:'invalid'})).status,422);
  assert.equal((await submit({...valid,plan:'unknown'})).status,422);
  assert.equal((await submit(valid,{})).status,503);
  assert.equal(writes.length,0);
  assert.equal((await submit(valid)).status,201);
  assert.equal(writes.length,1);
  assert.equal(writes[0][2],valid.name);
});
