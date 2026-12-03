// The core navigation, pricing and FAQ pages also work without JavaScript.
const menu = document.querySelector('#nav-menu');
if (menu) {
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
  document.addEventListener('click', event => {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });
}
const filters = document.querySelector('#work-filters');
if (filters) {
  const projects = [...document.querySelectorAll('[data-project]')];
  filters.hidden = false;
  filters.addEventListener('click', event => {
    const selected = event.target.closest('button[data-filter]');
    if (!selected) return;
    const category = selected.dataset.filter;
    for (const button of filters.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button === selected));
    }
    for (const project of projects) {
      project.hidden = category !== 'all' && !project.dataset.project.split(' ').includes(category);
    }
    document.querySelector('#work-empty').hidden = projects.some(project => !project.hidden);
  });
}
const form = document.querySelector('#enquiry');
if (form) {
  const fields = ['name', 'email', 'phone', 'plan', 'domain', 'requirements', 'details'];
  const plan = form.elements.namedItem('plan');
  const selected = new URLSearchParams(location.search).get('plan');
  if ([...plan.options].some(option => option.value === selected)) plan.value = selected;
  const status = document.querySelector('#form-status');
  const fallback = document.querySelector('#email-fallback');
  const submit = form.querySelector('[type="submit"]');
  function values() {
    return Object.fromEntries(fields.map(name => [name, form.elements.namedItem(name).value.trim()]));
  }
  function emailDraft() {
    const data = values();
    const names = {name:'Full name',email:'Email',phone:'Phone',domain:'Preferred domain',requirements:'Website requirements',details:'Additional details'};
    const planName = plan.value ? plan.selectedOptions[0].textContent : 'Website enquiry';
    const body = Object.entries(names).filter(([key]) => data[key]).map(([key,label]) => label + ': ' + data[key]).join('\n\n');
    return 'mailto:' + form.dataset.email + '?subject=' + encodeURIComponent('SculptByte enquiry — ' + planName) + '&body=' + encodeURIComponent(body);
  }
  function errorFor(field) {
    if (field.required && !field.value.trim()) return 'Please complete this field.';
    if (field.validity.typeMismatch) return 'Enter a valid email address.';
    if (field.name === 'phone' && field.value && !/^[+\d\s().-]{5,32}$/.test(field.value.trim())) return 'Enter a phone number using digits and an optional country code.';
    return field.validity.valid ? '' : field.validationMessage;
  }
  function setError(field, message) {
    field.setAttribute('aria-invalid', String(Boolean(message)));
    document.getElementById(field.name + '-error').textContent = message;
  }
  form.noValidate = true;
  form.addEventListener('input', event => {
    if (fields.includes(event.target.name) && event.target.getAttribute('aria-invalid') === 'true') {
      setError(event.target, errorFor(event.target));
    }
    fallback.href = emailDraft();
  });
  fallback.addEventListener('click', () => { fallback.href = emailDraft(); });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    let first;
    for (const name of fields) {
      const field = form.elements.namedItem(name);
      const error = errorFor(field);
      setError(field, error);
      if (error && !first) first = field;
    }
    if (first) { status.textContent = 'Check the highlighted fields.'; first.focus(); return; }
    fallback.href = emailDraft();
    if (form.dataset.provider === 'email') {
      status.textContent = 'Complete the enquiry by sending the draft in your email app.';
      location.href = fallback.href;
      return;
    }
    submit.disabled = true;
    status.textContent = 'Sending your enquiry…';
    try {
      const response = await fetch(form.action, {
        method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
        body:JSON.stringify(values())
      });
      const result = await response.json();
      if (!response.ok || result.error || result.errors || (form.dataset.provider === 'database' && result.ok !== true)) {
        throw new Error('Submission failed');
      }
      form.reset();
      fallback.href = 'mailto:' + form.dataset.email;
      status.textContent = 'Your enquiry has been received. SculptByte will reply by email.';
    } catch {
      status.textContent = 'We could not confirm delivery. Use “Email instead” to send your enquiry with your details filled in.';
    } finally { submit.disabled = false; }
  });
}

const progress = document.querySelector('.scroll-progress');
if (progress) {
  let frame = 0;
  function updateProgress() {
    frame = 0;
    const root = document.scrollingElement || document.documentElement;
    const distance = root.scrollHeight - root.clientHeight;
    progress.hidden = distance <= 0;
    const ratio = distance > 0 ? Math.max(0, Math.min(1, root.scrollTop / distance)) : 0;
    progress.style.transform = 'scaleX(' + ratio + ')';
  }
  function scheduleProgress() {
    if (!frame) frame = requestAnimationFrame(updateProgress);
  }
  window.addEventListener('scroll', scheduleProgress, {passive:true});
  window.addEventListener('resize', scheduleProgress);
  window.addEventListener('pageshow', scheduleProgress);
  if ('ResizeObserver' in window) new ResizeObserver(scheduleProgress).observe(document.body);
  updateProgress();
}
