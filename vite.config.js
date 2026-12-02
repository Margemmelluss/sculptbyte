import {defineConfig} from 'vite';
import {basename, resolve} from 'node:path';
import {pages, header, footer} from './src/pages.js';
import {brand} from './src/content.js';
import {icon} from './src/icons.js';

const route = key => key === 'index' ? '/' : '/' + key + '.html';
const urls = Object.keys(pages).map(k => brand.url + route(k));
const sitemap = '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.map(url=>'<url><loc>'+url+'</loc></url>').join('') + '</urlset>';
const robots = 'User-agent: *\nAllow: /\nSitemap: '+brand.url+'/sitemap.xml\n';
export default defineConfig({
  plugins:[{
    name:'sculptbyte-static-pages',
    transformIndexHtml:{order:'pre', handler(html,ctx){
      const key=basename(ctx.filename,'.html');
      const page=pages[key];
      const url=brand.url+route(key);
      const structuredData=JSON.stringify({'@context':'https://schema.org','@type':'Organization',name:brand.name,url:brand.url,email:brand.email,logo:brand.url+'/assets/logo.png',areaServed:'Nepal'});
      const meta=`<title>${page.title} | SculptByte</title><meta name="description" content="${page.description}"><link rel="canonical" href="${url}"><meta property="og:type" content="website"><meta property="og:site_name" content="SculptByte"><meta property="og:title" content="${page.title} | SculptByte"><meta property="og:description" content="${page.description}"><meta property="og:url" content="${url}"><meta property="og:image" content="${brand.url}/assets/logo.png"><script type="application/ld+json">${structuredData}</script>`;
      const floating=key==='contact'?'':`<a class="floating" href="/contact.html" aria-label="Contact SculptByte">${icon('chat')}</a>`;
      return html.replace('<!--metadata-->',meta).replace('<!--site-->',header(route(key))+'<main id="main">'+page.render()+'</main>'+footer()+floating);
    }},
    generateBundle(){
      for(const [fileName,source] of [['robots.txt',robots],['sitemap.xml',sitemap]])this.emitFile({type:'asset',fileName,source});
    }
  }],
  build:{sourcemap:false,rollupOptions:{input:Object.keys(pages).map(k=>resolve(k+'.html'))}}
});
