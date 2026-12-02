// Inline interface icons inherit the surrounding text colour.
const shapes = {
  arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>', up:'<path d="M6 18 18 6M6 6h12v12"/>',
  down:'<path d="M12 4v15m-6-6 6 6 6-6"/>', check:'<path d="m4 12 5 5L20 6"/>',
  globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  code:'<path d="m7 7-5 5 5 5m10-10 5 5-5 5m-3-14-4 18"/>',
  layout:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/>',
  store:'<path d="M4 11v10h16V11M3 10l2-6h14l2 6M3 10q2 5 5 0 2 5 5 0 2 5 5 0 2 3 3 0"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  settings:'<path d="M4 6h16M4 12h16M4 18h16"/><path stroke-width="4" d="M8 3v6m8 0v6m-6 0v6"/>',
  pen:'<path d="m4 20 5-1L21 7l-4-4L5 15zM14 6l4 4"/>',
  mail:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>',
  instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="1"/>',
  facebook:'<path d="M14 22V13h3l1-4h-4V7c0-2 1-3 4-2V2c-6-1-8 1-8 5v2H7v4h3v9"/>',
  menu:'<path d="M3 7h18M3 12h18M3 17h18"/>', chat:'<path d="M21 11a9 8 0 0 1-13 7l-5 2 1-5a9 8 0 1 1 17-4Z"/><path d="M8 11h8"/>'
};
export function icon(name) {return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">'+ shapes[name] +'</svg>';}
