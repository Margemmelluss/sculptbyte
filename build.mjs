import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { renderPage } from './src/render.mjs';
import { studio } from './content/studio.mjs';

const formId = (process.env.FORMSPREE_ID || process.env.VITE_FORMSPREE_ID || '').trim();
if (formId && !/^[a-zA-Z0-9]+$/.test(formId)) throw new Error('Invalid public Formspree ID');
const formMode = process.env.ENQUIRY_MODE || (process.env.CF_PAGES ? 'database' : 'email');
if (!['database','email'].includes(formMode)) throw new Error('Set ENQUIRY_MODE to database or email.');
const target = 'dist';
await rm(target, {recursive:true,force:true});
await mkdir(target+'/src', {recursive:true});
await Promise.all([
  cp('public', target+'/public', {recursive:true}),
  ...['src/site.js','src/style.css','CNAME'].map(path=>cp(path,target+'/'+path)),
  ...studio.pages.map(p=>writeFile(target+'/'+p.path,renderPage(p,formId,formMode))),
  writeFile(target+'/sitemap.xml',sitemap()),
  writeFile(target+'/robots.txt','User-agent: *\nAllow: /\nSitemap: '+studio.brand.site+'/sitemap.xml\n')
]);
function sitemap() {
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
    studio.pages.map(p=>'  <url><loc>'+studio.brand.site+'/'+(p.id==='home'?'':p.path)+'</loc></url>').join('\n')+'\n</urlset>\n';
}
console.log('Built '+studio.pages.length+' pages to dist/ with '+(formId?'Formspree':formMode)+' enquiries.');
