const form = document.querySelector('#contact-form');
const status = document.querySelector('#form-status');
const preview = document.querySelector('#form-preview');

form.addEventListener('submit', (event) => event.preventDefault());

function clearPreview() {
  preview.hidden = true;
  preview.textContent = '';
  status.textContent = '';
}

for (const link of document.querySelectorAll('[data-topic]')) {
  link.addEventListener('click', () => {
    form.elements.topic.value = link.dataset.topic;
    clearPreview();
  });
}

form.addEventListener('input', clearPreview);

document.querySelector('#preview-button').addEventListener('click', () => {
  if (!form.reportValidity()) return;

  const fields = new FormData(form);
  preview.textContent = [
    `お名前　${fields.get('name')}`,
    `チーム名・団体名　${fields.get('organization') || '（入力なし）'}`,
    `メールアドレス　${fields.get('email')}`,
    `お問い合わせ種別　${fields.get('topic')}`,
    '',
    fields.get('message'),
  ].join('\n');
  preview.hidden = false;
  status.textContent = '入力内容を表示しました。';
});

const menu = document.querySelector('.menu');
for (const link of menu.querySelectorAll('a')) {
  link.addEventListener('click', () => { menu.open = false; });
}
menu.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});
