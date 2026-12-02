export const brand = {
  name: 'SculptByte', url: 'https://sculptbyte.tech', email: 'sculptbyte@gmail.com',
  tagline: 'सोचदेखि स्क्रिनसम्म।', slogan: 'सानो लगानी, ठूलो पहिचान।',
  socials: [{ name: 'Facebook', handle: 'SculptByte', url: '' }, { name: 'Instagram', handle: 'SculptByte', url: '' }]
};

export const plans = [
  { id: 'portfolio-lite', name: 'Portfolio Lite', group: 'Personal', price: 999, renewal: null, scope: 'Personal portfolio', description: 'Your hosting, our design, your digital identity.' },
  { id: 'portfolio-pro', name: 'Portfolio Pro', group: 'Personal', price: 1499, renewal: 599, scope: 'Personal portfolio', recommended: 'Student pick', description: 'Everything managed, zero technical hassle for you.' },
  { id: 'enterprise-starter', name: 'Enterprise Starter', group: 'Business', price: 2499, renewal: 1499, scope: 'Single-page business site', description: 'Get your business online without breaking budgets.' },
  { id: 'enterprise-pro', name: 'Enterprise Pro', group: 'Business', price: 4499, renewal: 1999, scope: 'Multi-page business site', recommended: 'Business pick', description: 'Professional websites built to grow your business.' },
  { id: 'enterprise-catalogue', name: 'Enterprise Catalogue', group: 'Business', price: 6499, renewal: 2499, scope: 'Multi-page site + catalogue', description: 'Everything in Pro, plus stunning product showcases.' }
];
export const money = n => 'NPR ' + n.toLocaleString('en-US');
export const services = [
  ['Personal portfolios', 'Bring your best projects, CV and contact details together in one link you can share with confidence.', 'layout'],
  ['Business websites', 'Make your services, opening hours and location easy to find, even after you close for the day.', 'store'],
  ['Product catalogues', 'Show buyers what you stock with dedicated product showcases and an easy route to enquire.', 'grid'],
  ['Domains & hosting', 'Get help choosing a web address, applying for an eligible .np domain and connecting your hosting.', 'globe'],
  ['Website maintenance', 'Keep your managed site running with SSL setup, basic upkeep and technical support.', 'settings'],
  ['Social media design', 'Bring your visual identity across to social posts and campaign graphics. Contact us for a quote.', 'pen']
];
export const workCategories = ['Student Portfolios', 'Business Websites', 'Product Catalogues'];
export const projects = [{
  name: 'SK Trading & Filter House', category: 'Business Websites', url: 'https://skfilter.com.np',
  image: '/assets/sk-filter.webp', description: 'A digital home for SK Trading & Filter House, giving customers a place to explore the business and get in touch.'
}];
export const steps = [
  ['Choose your package', 'Start with the site type and level of support that fit your budget.'],
  ['Contact SculptByte', 'Send an enquiry with your chosen package and contact details.'],
  ['Discuss the details', 'Tell us about your audience, your content and your preferred domain.'],
  ['Confirm your order', 'Agree on the scope, costs and timing before work begins.'],
  ['We build your site', 'We shape the layout, develop your pages and adapt them for mobile.'],
  ['Review & approve', 'Check the site, share feedback and approve it for launch.'],
  ['Launch your website', 'We connect the approved domain and deploy your finished site.'],
  ['Keep it running', 'Managed plans include six months of support from launch. Lite customers manage their own hosting.']
];
export const faqs = [
  ['Can I use my own hosting?', 'Yes. Portfolio Lite includes initial deployment to a compatible account that you provide. You manage the site and hosting after handover.'],
  ['What does a six-month renewal cover?', 'Renewals pay for website management and basic maintenance. The first six months start on launch day. Free domains and free hosting services carry no separate registration or hosting fee from us.'],
  ['Am I eligible for a free .np domain?', 'Eligibility depends on the registry’s rules, your supporting documents and approval. We help with the application. The registry decides whether to approve it.'],
  ['Can customers pay through my product catalogue?', 'The catalogue displays your products and helps buyers enquire. Online payments and advanced e-commerce require a separate agreement.'],
  ['Who owns my domain and content?', 'You retain ownership of your domain, branding and personal content. Our reusable components and templates remain ours. Original source files are available only by separate agreement.']
];
