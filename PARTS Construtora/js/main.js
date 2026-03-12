// Menu mobile
const navToggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('menu');

if (navToggle && menu) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    menu.style.display = expanded ? 'none' : 'flex';
  });

  // Fecha ao clicar num link (mobile)
  menu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      if (window.innerWidth <= 640) {
        menu.style.display = 'none';
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });
}

// Ano no rodapé
document.getElementById('ano').textContent = new Date().getFullYear();

// Validação básica do formulário e simulação de envio
const form = document.getElementById('form-contato');
const statusEl = document.querySelector('.form__status');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    statusEl.textContent = 'Enviando...';

    // Validação simples
    const data = Object.fromEntries(new FormData(form));
    const required = ['nome', 'email', 'mensagem'];
    for (const field of required) {
      if (!data[field] || String(data[field]).trim().length === 0) {
        statusEl.textContent = 'Por favor, preencha os campos obrigatórios.';
        return;
      }
    }

    // Dica: substitua isso por uma chamada real ao seu backend (API/Forms)
    await new Promise(r => setTimeout(r, 900)); // simula envio
    statusEl.textContent = 'Recebemos sua mensagem! Retornaremos em breve.';
    form.reset();
  });
}