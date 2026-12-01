const form = document.querySelector('#lookup-form');
const nameInput = document.querySelector('#name');
const submitButton = form.querySelector('button[type="submit"]');
const status = document.querySelector('#lookup-status');
const records = document.querySelector('#records');
const template = document.querySelector('#record-template');

for (const button of document.querySelectorAll('#sample-names button')) {
  button.addEventListener('click', () => {
    nameInput.value = button.textContent.trim();
    nameInput.focus();
  });
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (submitButton.disabled) return;

  const name = nameInput.value.trim();
  records.replaceChildren();

  if (!name) {
    status.textContent = 'Enter a patient’s full name.';
    nameInput.focus();
    return;
  }

  submitButton.disabled = true;
  status.textContent = 'Looking up patient records…';

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name }),
    });
    const body = await response.json();

    if (!response.ok) {
      status.textContent = body.error;
      return;
    }

    for (const patient of body.patients) {
      const record = template.content.cloneNode(true);
      for (const field of record.querySelectorAll('[data-field]')) {
        field.textContent = patient[field.dataset.field] ?? '—';
      }
      records.append(record);
    }

    status.textContent = body.patients.length === 1
      ? '1 matching patient'
      : `${body.patients.length} matching patients`;
  } catch {
    status.textContent = 'Patient lookup is temporarily unavailable. Try again.';
  } finally {
    submitButton.disabled = false;
  }
});
