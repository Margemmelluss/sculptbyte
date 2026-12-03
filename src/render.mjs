import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { studio } from '../content/studio.mjs';

const h = React.createElement;
const { brand, pages, services, plans, projects, categories, steps, faqs } = studio;
const page = id => pages.find(p => p.id === id);
const asset = name => 'public/assets/' + name;
const price = value => 'NPR ' + value.toLocaleString('en-US');
const ne = (text, cls = '') => h('span', {lang:'ne', className: cls || undefined}, text);
const el = (tag, cls, ...children) => h(tag, {className:cls || undefined}, ...children);
const link = (href, text, cls, extra = {}) => h('a', {href, className:cls || undefined, ...extra}, text);
const external = {target:'_blank', rel:'noopener noreferrer'};
const cta = (id, text, secondary = false) => link(page(id).path, text, secondary ? 'button outline' : 'button');
const paths = {
 personal:'M5 4h14v16H5z M9 15c1-3 5-3 6 0 M12 8a2 2 0 1 0 0 4a2 2 0 1 0 0-4',
 business:'M3 8h18v12H3z M8 8V5h8v3 M3 12c5 3 13 3 18 0 M12 12v3',
 catalogue:'M3 4h8v7H3z M14 4h7v7h-7z M3 14h8v7H3z M14 14h7v7h-7z',
 domain:'M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0 M3 12h18 M12 3c-5 5-5 13 0 18c5-5 5-13 0-18',
 care:'M12 3l8 3v6c0 4-4 7-8 9c-4-2-8-5-8-9V6z M8 12l3 3l5-6',
 graphics:'M3 20l2-6L16 3l5 5L10 19z M13 6l5 5 M5 14l5 5',
 facebook:'M14.5 21v-8h3l.5-3h-3.5V8.5c0-1 .3-1.7 1.7-1.7H18V4c-.7-.1-1.5-.2-2.4-.2C12.8 3.8 11 5.4 11 8.3V10H8v3h3v8',
 instagram:'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z M16 12a4 4 0 1 1-8 0a4 4 0 1 1 8 0 M17.5 6.8h.1',
 email:'M3 5h18v14H3z M3 6l9 7l9-7'
};
function Icon({name}) {
 return h('svg',{viewBox:'0 0 24 24',width:22,height:22,fill:'none',stroke:'currentColor',strokeWidth:1.6,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true}, h('path',{d:paths[name]}));
}
const socialLinks = () => brand.social.map(s => h('a',{href:s.url,...external,className:'social-link',key:s.name},h(Icon,{name:s.icon}),s.name));
function Brand({tagline=false,english=false}) {
 return link(page('home').path, h(React.Fragment,null,h('img',{src:asset('logo.png'),alt:'',width:49,height:49}),el('span','brand-lockup',el('span','brand-name',brand.name),tagline && (english ? el('span','brand-slogan','From thought to screen.') : ne(brand.tagline,'brand-slogan')))),'brand',{'aria-label':brand.name+' home'});
}
function Header({active}) {
 const english=active==='contact';
 const labels={home:'Home',services:'Services',work:'Our work',pricing:'Pricing',about:'About us'};
 const items=['home','services','work','pricing','about'];
 const navigation = () => h('nav',{'aria-label':'Primary navigation'},...items.map(id=>link(page(id).path,english ? labels[id] : ne(page(id).ne),'nav-link',{'aria-current':active===id?'page':undefined,key:id})),link(page('contact').path,english ? 'Contact us' : ne('सम्पर्क गर्नुहोस्'),'button nav-cta',{'aria-current':active==='contact'?'page':undefined}));
 return h('header', {className:'header'},
 el('div','wrap header-inner',h(Brand,{tagline:true,english}),el('div','desktop-navigation',navigation()),h('details',{className:'nav-menu',id:'nav-menu'},h('summary',{'aria-label':'Navigation menu'},el('span','menu-lines'),english ? 'Menu' : ne('मेनु')),navigation())));
}
function Footer() {
 const labels={about:'About us',services:'Services',pricing:'Pricing',work:'Our work',process:'How it works',faq:'FAQs',contact:'Contact',terms:'Terms and conditions',privacy:'Privacy policy'};
 const links=ids=>ids.map(id=>link(page(id).path,labels[id],null,{key:id}));
 return h('footer',{className:'footer'},el('div','wrap',el('div','footer-main',el('div','footer-brand',h(Brand),link('mailto:'+brand.email,brand.email)),el('div','footer-group',h('h2',null,'Explore'),...links(['about','services','pricing','work'])),el('div','footer-group',h('h2',null,'Support'),...links(['process','faq','contact'])),el('div','footer-group footer-social',h('h2',null,'Find us'),...socialLinks())),el('div','footer-base',el('span',null,'© SculptByte'),el('div',null,...links(['terms','privacy'])))));
}
function Heading({label,title,description}) {
 return el('div','section-head',el('div',null,el('p','label',label),h('h2',{lang:'ne'},title)),description && el('p','aside-copy',description));
}
function Intro({p}) {
 return el('section','intro',el('div','wrap',el('p','breadcrumb',link(page('home').path,p.id==='contact'?'Home':ne('गृह')),h('span',{'aria-hidden':true},' / '),p.en),h('h1',{lang:'ne'},p.ne),el('p','lead',p.description)));
}
function ServiceList({limit=services.length}) {
 return el('div','service-grid',...services.slice(0,limit).map(s=>h('article',{className:'service',key:s.id},el('div','service-icon',h(Icon,{name:s.icon})),h('h3',null,s.title),h('p',null,s.description))));
}
function WorkCard({p}) {
 return h('article',{className:'work-card','data-project':p.categories.join(' ')},link(p.url,h('img',{src:p.image,loading:'lazy',width:940,height:650,alt:p.alt}),'work-image',{...external,'aria-label':'Visit '+p.name}),el('div','work-info',el('p','label',ne(p.ne)),h('h3',null,p.name),h('p',null,p.description),link(p.url,'Visit live website','text-link',external)));
}
function FAQList({limit=faqs.length}) {
 return el('div','faq-list',...faqs.slice(0,limit).map(([q,a])=>h('details',{key:q},h('summary',null,q),h('p',null,a))));
}
function ProjectCTA() {
 return el('section','project-band',el('div','wrap band-inner',el('div',null,h('h2',null,'Let’s build your website.')),cta('contact',ne('कुरा गरौँ'))));
}
function Home() {
 return h(React.Fragment,null,el('section','hero',el('div','wrap hero-grid',el('div','hero-copy',el('p','label hero-label',ne('नेपालमा वेबसाइट डिजाइन र विकास')),h('h1',null,h('span',{className:'red'},'Your Vision.'),' ',h('span',{className:'blue'},'Your Website.')),h('p',{className:'hero-slogan',lang:'ne'},el('span','blue','सानो लगानी,'),' ',el('span','red','ठूलो पहिचान।')),h('p',{className:'hero-description'},'Websites for students, founders and local businesses across Nepal. Start with ',price(plans[0].initial),' or let us manage your site for you.'),el('div','actions',cta('pricing','Explore Packages'),cta('contact','Get Your Website',true))),el('figure','hero-photo',h('img',{src:asset('studio-1120.jpg'),srcSet:asset('studio-640.jpg')+' 640w, '+asset('studio-1120.jpg')+' 1120w',sizes:'(max-width: 760px) 100vw, 48vw',width:1120,height:747,alt:'A design workspace looking out over brick pagodas in the Kathmandu Valley',fetchpriority:'high'})))),
 el('section','section',el('div','wrap',h(Heading,{label:'Our services',title:page('services').ne,description:'From a first portfolio to a growing catalogue, choose the kind of website your customers need.'}),h(ServiceList,{limit:3}),link(page('services').path,'Explore all services','text-link section-link'))),
 el('section','section tinted',el('div','wrap',h(Heading,{label:'Selected work',title:page('work').ne}),...projects.slice(0,1).map(p=>h(WorkCard,{p,key:p.name})),link(page('work').path,ne('सबै काम हेर्नुहोस्'),'text-link section-link'))),
 el('section','section',el('div','wrap',h(Heading,{label:'Website packages',title:'आफ्नो प्याकेज छान्नुहोस्',description:'Compare the initial cost, what each plan covers and the fee for the next six months.'}),el('div','home-plans',...['personal','business'].map(group=>{const first=plans.find(p=>p.group===group);return link(page('pricing').path+'#'+group,el('div',null,el('p','label',group==='personal'?'For individuals':'For businesses'),h('h3',{lang:'ne'},group==='personal'?'व्यक्तिगत वेबसाइट':'व्यावसायिक वेबसाइट'),el('p',null,'Packages from ',el('strong',null,price(first.initial)))),'home-package',{key:group});})))),
 el('section','section ruled',el('div','wrap split',el('div',null,h(Heading,{label:'Common questions',title:'केही जिज्ञासा छन्?'}),link(page('faq').path,'Read all FAQs','text-link')),h(FAQList,{limit:3}))),h(ProjectCTA));
}
function About() {
 return el('section','section',el('div','wrap split',el('div',null,el('p','label','Our mission'),h('h2',{lang:'ne'},'आफ्नै डिजिटल पहिचान')),el('div','prose',h('p',null,'A student sharing a first project and a shop introducing its products both need a place online that feels like their own. SculptByte helps people in Nepal afford that first step.'),h('p',null,'We bring website development, domain assistance and deployment together. Choose your own hosting for a one-time portfolio, or let us look after your website through a six-month subscription.'),cta('process','See how we work'))));
}
function Plan({p}) {
 return h('article',{className:'plan'+(p.recommend?' recommended':'')},p.recommend && el('p','recommend',p.recommend),h('h3',null,p.name),h('p',{className:'plan-desc'},p.description),el('div','price',price(p.initial)),el('p','period',p.renewal===null?'One-time payment':'First six months'),el('p','renew',p.renewal===null?'No subscription renewal':price(p.renewal)+' / six-month renewal'),h('ul',null,...[p.format,p.hosting,p.care,'Eligible .np domain assistance'].map(x=>h('li',{key:x},x))),link(page('contact').path+'?plan='+p.id,'Choose Plan',p.recommend?'button':'button outline',{'aria-label':'Choose '+p.name}));
}
function Compare() {
 const rows=[['Website type',p=>p.format],['Initial payment',p=>price(p.initial)],['Renewal every six months',p=>p.renewal===null?'None':price(p.renewal)],['Eligible .np assistance',()=>'Included'],['Hosting configuration & SSL',p=>p.renewal===null?'Customer-managed':'Included'],['Deployment',()=>'Included'],['Basic maintenance & support',p=>p.renewal===null?'Customer-managed':'Included'],['Product showcase',p=>p.id==='enterprise-catalogue'?'Included':'Outside package']];
 return el('section','section compare',el('div','wrap',h(Heading,{label:'Feature comparison',title:'सुविधाहरू दाँज्नुहोस्'}),h('div',{className:'table-scroll',tabIndex:0,role:'region','aria-label':'Scrollable plan comparison'},h('table',null,h('caption',{className:'sr-only'},'Website package comparison'),h('thead',null,h('tr',null,h('th',{scope:'col'},'Feature'),...plans.map(p=>h('th',{key:p.id,scope:'col'},p.name)))),h('tbody',null,...rows.map(([name,get])=>h('tr',{key:name},h('th',{scope:'row'},name),...plans.map(p=>h('td',{key:p.id},get(p))))))))));
}
function Pricing() {
 return h(React.Fragment,null,...['personal','business'].map(group=>h('section',{className:'section pricing-group',id:group,key:group},el('div','wrap',h(Heading,{label:group==='personal'?'Personal solutions':'Business solutions',title:group==='personal'?'व्यक्तिगत वेबसाइट':'व्यावसायिक वेबसाइट'}),el('div','plans '+group,...plans.filter(p=>p.group===group).map(p=>h(Plan,{p,key:p.id})))))),el('div','wrap scope-note',h('p',null,'Managed plans include eligible .np domain assistance, hosting configuration, SSL setup and basic maintenance. Renewals cover our management service. Free domains and free hosting carry no provider fee from SculptByte.'),h('p',null,'Enterprise Catalogue offers product showcases. Checkout, online payment processing and advanced e-commerce are separately scoped.')),h(Compare));
}
function Work() {
 return el('section','section',el('div','wrap',h('fieldset',{className:'filters',hidden:true,id:'work-filters'},h('legend',{className:'sr-only'},'Filter projects by category'),...categories.map(([id,label],i)=>h('button',{key:id,type:'button','data-filter':id,'aria-pressed':String(!i)},label))),...projects.map(p=>h(WorkCard,{p,key:p.name})),h('p',{id:'work-empty',hidden:true,role:'status'},'We have not published a project in this category yet.')));
}
function Process() {
 return el('section','section',el('div','wrap',h('ol',{className:'steps'},...steps.map(([n,t,d],i)=>h('li',{key:t},el('span','step-number',String(i+1).toLocaleString('ne-NP')),el('div',null,h('h2',{lang:'ne'},n),h('h3',null,t),h('p',null,d)))))));
}
function Field({name,title,required=false,type='text',max,options,auto,placeholder}) {
 const attrs={id:name,name,required,maxLength:max,autoComplete:auto,placeholder,'aria-describedby':name+'-error'};
 return el('div','field '+(['plan','requirements','details'].includes(name)?'wide':''),h('label',{htmlFor:name},title,required?' *':' (optional)'),options?h('select',attrs,...options.map(([val,label])=>h('option',{value:val,key:val},label))):type==='textarea'?h('textarea',{...attrs,rows:name==='requirements'?4:3}):h('input',{...attrs,type}),h('span',{id:name+'-error',className:'field-error'}));
}
function Contact({formId,formMode}) {
 return el('section','section',el('div','wrap contact-layout',el('aside','contact-side',h('h2',null,'Get in touch'),h('p',null,'Write to us directly or share your project details in the form.'),link('mailto:'+brand.email,brand.email,'text-link'),el('div','contact-social',...socialLinks())),
 h('form',{id:'enquiry',className:'form',method:'post',action:formId?'https://formspree.io/f/'+formId:formMode==='database'?'/api/enquiries':'mailto:'+brand.email,'data-provider':formId?'formspree':formMode,'data-email':brand.email},h('h2',null,'Project details'),el('p','form-help','Fields marked * are required.'),el('div','form-grid',
 h(Field,{name:'name',title:'Full name',max:100,auto:'name',required:true}),h(Field,{name:'email',title:'Email address',type:'email',max:254,auto:'email',required:true}),h(Field,{name:'phone',title:'Phone number',type:'tel',max:32,auto:'tel'}),h(Field,{name:'domain',title:'Preferred domain name',max:253,placeholder:'yourname.com.np'}),h(Field,{name:'plan',title:'Selected package',required:true,options:[['','Select a package'],['unsure','Help me choose'],...plans.map(p=>[p.id,p.name])]}),h(Field,{name:'requirements',title:'Website requirements',type:'textarea',required:true,max:5000}),h(Field,{name:'details',title:'Additional details',type:'textarea',max:2500})),formId?el('p','form-help','This form sends your enquiry through Formspree.'):formMode==='email'?el('p','form-help','This form opens a draft in your email app. Send the draft to complete your enquiry.'):null,el('div','actions',h('button',{type:'submit',className:'button'},formMode==='email'&&!formId?'Open email draft':'Send enquiry'),link('mailto:'+brand.email,'Email instead','text-link',{id:'email-fallback'})),h('p',{id:'form-status',role:'status','aria-live':'polite'}),h('noscript',null,'For an email enquiry, use the email link above.'))));
}
function Body({p,formId,formMode}) {
 switch(p.id){
 case 'home':return h(Home);
 case 'about':return h(About);
 case 'services':return el('section','section',el('div','wrap',h(ServiceList)));
 case 'pricing':return h(Pricing);
 case 'work':return h(Work);
 case 'process':return h(Process);
 case 'faq':return el('section','section',el('div','wrap narrow',h(FAQList)));
 case 'contact':return h(Contact,{formId,formMode});
 default:return el('section','section',el('div','wrap legal',...studio[p.id].map(([title,body])=>h('article',{key:title},h('h2',null,title),h('p',null,body))),link('mailto:'+brand.email,brand.email,'text-link')));
 }
}
export function renderPage(p,formId='',formMode='email') {
 const title=p.id==='home'?'SculptByte | Web design and development in Nepal':p.ne+' | '+p.en+' | SculptByte';
 const url=brand.site+'/'+(p.id==='home'?'':p.path);
 const og=brand.site+'/'+asset('studio-1120.jpg');
 const structured={'@context':'https://schema.org','@type':'ProfessionalService',name:brand.name,url:brand.site,email:brand.email,logo:brand.site+'/'+asset('logo.png'),areaServed:{'@type':'Country',name:'Nepal'},sameAs:brand.social.map(s=>s.url)};
 return '<!doctype html>\n'+renderToStaticMarkup(h('html',{lang:'en'},h('head',null,h('meta',{charSet:'utf-8'}),h('meta',{name:'viewport',content:'width=device-width, initial-scale=1'}),h('title',null,title),h('meta',{name:'description',content:p.description}),h('meta',{name:'theme-color',content:'#073B91'}),h('link',{rel:'canonical',href:url}),...Object.entries({title,description:p.description,url,type:'website',image:og}).map(([k,v])=>h('meta',{key:k,property:'og:'+k,content:v})),h('link',{rel:'icon',href:asset('logo.png')}),h('link',{rel:'stylesheet',href:'src/style.css'}),h('script',{src:'src/site.js',defer:true}),h('script',{type:'application/ld+json',dangerouslySetInnerHTML:{__html:JSON.stringify(structured).replace(/</g,'\\u003c')}})),h('body',null,h('div',{className:'scroll-progress','aria-hidden':true,hidden:true}),link('#main','Skip to content','skip'),h(Header,{active:p.id}),h('main',{id:'main',tabIndex:-1},p.id!=='home'&&h(Intro,{p}),h(Body,{p,formId,formMode}),['about','services','process','work','faq'].includes(p.id)&&h(ProjectCTA)),h(Footer))))+'\n';
}
