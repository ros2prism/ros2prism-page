(() => {
  const steps = [...document.querySelectorAll('[data-message-step]')];
  const details = [...document.querySelectorAll('[data-message-detail]')];
  const previous = document.querySelector('[data-message-prev]');
  const next = document.querySelector('[data-message-next]');
  const count = document.querySelector('#message-step-count');
  let active = steps.findIndex(step => step.getAttribute('aria-pressed') === 'true');

  function show(index) {
    active = index;
    steps.forEach((step, i) => {
      step.setAttribute('aria-pressed', String(i === active));
      details[i].hidden = i !== active;
    });
    previous.disabled = active === 0;
    next.disabled = active === steps.length - 1;
    count.textContent = `${active + 1} of ${steps.length}`;
  }

  steps.forEach((step, index) => step.addEventListener('click', () => show(index)));
  previous.addEventListener('click', () => {
    show(active - 1);
    if (previous.disabled) next.focus();
  });
  next.addEventListener('click', () => {
    show(active + 1);
    if (next.disabled) previous.focus();
  });
})();
