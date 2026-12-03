import { studio } from '../../content/studio.mjs';

const limits = {name:100,email:254,phone:32,plan:64,domain:253,requirements:5000,details:2500};
const planIds = new Set(['unsure', ...studio.plans.map(p => p.id)]);
const reply = (body,status) => Response.json(body,{status,headers:{'Cache-Control':'no-store'}});

export async function onRequestPost({request,env}) {
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) return reply({error:'Invalid origin.'},403);
  if (!env.DB) return reply({error:'Form storage is unavailable. Please email the studio.'},503);
  const type = (request.headers.get('Content-Type') || '').split(';')[0].trim();
  if (!['application/json','application/x-www-form-urlencoded'].includes(type)) return reply({error:'Unsupported content type.'},415);
  const maxBytes = 60_000;
  if (Number(request.headers.get('content-length')) > maxBytes) return reply({error:'Enquiry too large.'},413);
  let input;
  try {
    const reader = request.body?.getReader();
    if (!reader) return reply({error:'Empty enquiry.'},400);
    let bytes = 0, text = '';
    const decoder = new TextDecoder();
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      bytes += chunk.value.byteLength;
      if (bytes > maxBytes) { await reader.cancel(); return reply({error:'Enquiry too large.'},413); }
      text += decoder.decode(chunk.value,{stream:true});
    }
    text += decoder.decode();
    input = type === 'application/json' ? JSON.parse(text) : Object.fromEntries(new URLSearchParams(text));
  } catch { return reply({error:'Invalid enquiry.'},400); }
  if (!input || typeof input !== 'object' || Array.isArray(input)) return reply({error:'Invalid enquiry.'},422);
  const data = {};
  for (const [key,limit] of Object.entries(limits)) {
    const value = input[key] ?? '';
    if (typeof value !== 'string' || value.length > limit) return reply({error:'Check '+key+'.'},422);
    data[key] = value.trim();
  }
  if (!data.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) || !planIds.has(data.plan) || !data.requirements ||
      (data.phone && !/^[+\d\s().-]{5,32}$/.test(data.phone))) return reply({error:'Check your contact details, package and requirements.'},422);
  try {
    await env.DB.prepare('INSERT INTO enquiries (id,received,name,email,phone,plan,domain,requirements,details) VALUES (?,?,?,?,?,?,?,?,?)')
      .bind(crypto.randomUUID(),new Date().toISOString(),data.name,data.email,data.phone,data.plan,data.domain,data.requirements,data.details).run();
  } catch { return reply({error:'Unable to save enquiry. Please try email.'},503); }
  return reply({ok:true},201);
}
