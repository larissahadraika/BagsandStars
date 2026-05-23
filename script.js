/**
 * Bags & Stars — Script Principal
 * Funcionalidades:
 *  1. Sistema de Filtro de Produtos por coleção
 *  2. Simulador de Carrinho com contador no header
 *  3. Botão Voltar ao Topo com aparecimento dinâmico
 *  4. Formulário de contato com feedback visual
 */

'use strict';

/* ============================================================
   1. SISTEMA DE FILTRO DE PRODUTOS
   ============================================================ */

const filterButtons = document.querySelectorAll('.filter-btn');
const productCards  = document.querySelectorAll('.product-card');

/**
 * Aplica o filtro de coleção aos cards de produto.
 * @param {string} filter - Valor do atributo data-filter do botão clicado.
 */
function applyFilter(filter) {
  productCards.forEach(card => {
    const category = card.getAttribute('data-category');

    if (filter === 'all' || category === filter) {
      card.classList.remove('hidden');
    } else {
      card.classList.add('hidden');
    }
  });
}

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // Remove a classe "active" de todos os botões
    filterButtons.forEach(b => b.classList.remove('active'));

    // Ativa o botão clicado
    btn.classList.add('active');

    // Aplica o filtro
    const filter = btn.getAttribute('data-filter');
    applyFilter(filter);
  });
});


/* ============================================================
   2. SIMULADOR DE CARRINHO
   ============================================================ */

let cartCount = 0;
const cartLabel        = document.getElementById('cart-label');
const addCartButtons   = document.querySelectorAll('.btn-add-cart');

/**
 * Cria e exibe uma notificação flutuante com a mensagem informada.
 * @param {string} message - Texto da notificação.
 */
function showCartNotification(message) {
  // Remove notificação anterior, se existir
  const existing = document.querySelector('.cart-notification');
  if (existing) {
    existing.remove();
  }

  const notification = document.createElement('div');
  notification.classList.add('cart-notification');
  notification.textContent = message;
  document.body.appendChild(notification);

  // Força reflow para a transição CSS funcionar
  notification.getBoundingClientRect();
  notification.classList.add('show');

  // Remove após 3 segundos
  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => notification.remove(), 450);
  }, 3000);
}

addCartButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // Incrementa o contador
    cartCount++;

    // Atualiza o texto do carrinho no header
    cartLabel.textContent = `Carrinho (${cartCount})`;

    // Exibe a notificação mágica
    showCartNotification('✦ Seu item mágico foi adicionado! ✦');
  });
});


/* ============================================================
   3. BOTÃO VOLTAR AO TOPO
   ============================================================ */

const backToTopBtn = document.getElementById('back-to-top');

/**
 * Exibe ou oculta o botão "Voltar ao Topo" com base na posição de rolagem.
 */
function handleScrollVisibility() {
  if (window.scrollY > 300) {
    backToTopBtn.classList.add('visible');
  } else {
    backToTopBtn.classList.remove('visible');
  }
}

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Usa requestAnimationFrame para otimizar o evento de scroll
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      handleScrollVisibility();
      ticking = false;
    });
    ticking = true;
  }
});

// Verifica estado inicial ao carregar a página
handleScrollVisibility();


/* ============================================================
   4. FORMULÁRIO DE CONTATO — Feedback visual
   ============================================================ */

const contactForm = document.getElementById('contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name    = contactForm.querySelector('#contact-name').value.trim();
    const email   = contactForm.querySelector('#contact-email').value.trim();
    const message = contactForm.querySelector('#contact-message').value.trim();

    if (!name || !email || !message) {
      showCartNotification('Por favor, preencha todos os campos.');
      return;
    }

    // Feedback de sucesso
    showCartNotification(`✦ Mensagem enviada com sucesso, ${name}! Em breve entraremos em contato. ✦`);
    contactForm.reset();
  });
}


/* ============================================================
   5. NAVEGAÇÃO SUAVE — Fecha o menu mobile ao clicar em link
   ============================================================ */

const navLinks = document.querySelectorAll('.nav-list a');

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    // Em implementações futuras com menu hambúrguer, fechar o menu aqui
    // Por ora, apenas garante o scroll suave já definido no CSS
  });
});
