import {cp,mkdir,rm,readFile,writeFile} from 'node:fs/promises';
const pages=['index.html','pricing.html','work.html','contact.html','terms.html','privacy.html'];
await rm('dist',{recursive:true,force:true});await mkdir('dist',{recursive:true});
for(const file of [...pages,'robots.txt','sitemap.xml','src','public'])await cp(file,'dist/'+file,{recursive:true});
const id=(process.env.VITE_FORMSPREE_ID||process.env.FORMSPREE_ID||'').trim();if(id){if(!/^[a-zA-Z0-9]+$/.test(id))throw new Error('Invalid public Formspree form ID');const file='dist/contact.html';await writeFile(file,(await readFile(file,'utf8')).replace('data-form-id=""','data-form-id="'+id+'"'))}
console.log('Static site ready in dist/');