// Small progressive enhancement: mark form buttons while submitting to prevent double clicks.
document.addEventListener('submit', (event) => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement)) return;
  const submit = form.querySelector('button[type="submit"]');
  if (!submit) return;
  submit.dataset.originalText = submit.innerHTML;
  submit.disabled = true;
  submit.innerHTML = '<span class="spinner-border spinner-border-sm ms-1" aria-hidden="true"></span> جارٍ الإرسال';
});
