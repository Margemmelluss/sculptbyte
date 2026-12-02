document.documentElement.classList.add('js');

const menu = document.querySelector('.menu');
const navigation = document.getElementById('navigation');

function closeMenu() {
  navigation.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}

menu.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
navigation.addEventListener('click', closeMenu);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    closeMenu();
    menu.focus();
  }
});

const study = document.querySelector('.study');
if (study) {
  const finishes = study.querySelector('.finishes');
  const label = study.querySelector('.finish-name');
  finishes.hidden = false;
  for (const option of finishes.querySelectorAll('button')) {
    option.addEventListener('click', () => {
      study.dataset.finish = option.dataset.material;
      label.textContent = option.title;
      for (const button of finishes.querySelectorAll('button')) {
        button.setAttribute('aria-pressed', String(button === option));
      }
    });
  }
}

const filters = document.querySelectorAll('[data-filter]');
for (const filter of filters) {
  filter.addEventListener('click', () => {
    for (const item of filters) item.setAttribute('aria-pressed', String(item === filter));
    const projects = document.querySelectorAll('[data-category]');
    let shown = 0;
    for (const project of projects) {
      project.hidden = filter.dataset.filter !== 'All' && project.dataset.category !== filter.dataset.filter;
      if (!project.hidden) shown++;
    }
    document.getElementById('empty').hidden = shown > 0;
  });
}

const form = document.getElementById('enquiry');
if (form) {
  const selectedPlan = new URLSearchParams(location.search).get('plan');
  if ([...form.elements.plan.options].some(option => option.value === selectedPlan)) {
    form.elements.plan.value = selectedPlan;
  }
  const send = document.getElementById('send');
  const status = document.getElementById('form-status');
  const draft = document.getElementById('draft-link');
  const deliveryId = form.dataset.formId.trim();
  send.disabled = false;
  if (deliveryId) send.textContent = 'Send enquiry';

  form.addEventListener('input', () => {
    draft.hidden = true;
    status.textContent = '';
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    for (const field of ['name', 'requirements']) {
      if (!data[field].trim()) {
        const input = form.elements[field];
        input.setCustomValidity('Please enter a value.');
        input.reportValidity();
        input.addEventListener('input', () => input.setCustomValidity(''), {once: true});
        return;
      }
    }
    data.plan = form.elements.plan.selectedOptions[0].textContent;
    const subject = 'SculptByte website enquiry';
    const body = Object.entries(data).filter(([, value]) => value)
      .map(([key, value]) => key + ': ' + value).join('\n\n');
    draft.href = 'mailto:' + form.dataset.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);

    if (!deliveryId) {
      draft.hidden = false;
      status.textContent = 'Your draft is ready. Open it in your mail app to send your enquiry.';
      return;
    }
    send.disabled = true;
    draft.hidden = true;
    status.textContent = 'Sending enquiry…';
    try {
      const result = await fetch('https://formspree.io/f/' + encodeURIComponent(deliveryId), {
        method: 'POST',
        headers: {Accept: 'application/json', 'Content-Type': 'application/json'},
        body: JSON.stringify({...data, _subject: subject})
      });
      if (!result.ok) throw new Error('Delivery failed');
      form.reset();
      status.textContent = 'Your enquiry has been sent.';
    } catch {
      draft.hidden = false;
      status.textContent = 'Delivery failed. Try again or open the email draft below.';
    } finally {
      send.disabled = false;
    }
  });
}
