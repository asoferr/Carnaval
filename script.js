// Confetes com canvas-confetti
const btnConfete = document.getElementById('btn-confete');
let confetesAtivos = false;

btnConfete.addEventListener('click', () => {
  confetesAtivos = !confetesAtivos;
  if(confetesAtivos) {
    startConfete();
    btnConfete.textContent = '🎊 Desativar Confetes';
  } else {
    stopConfete();
    btnConfete.textContent = '🎊 Ativar Confetes';
  }
});

let confeteInterval;
function startConfete() {
  confeteInterval = setInterval(() => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff6fbf','#ffd166','#7be495','#6ec8ff','#a07bff']
    });
  }, 500);
}

function stopConfete() {
  clearInterval(confeteInterval);
}

// Dark Mode
const btnTema = document.getElementById('btn-tema');
btnTema.addEventListener('click', () => {
  if(document.body.dataset.tema === 'escuro') {
    document.body.dataset.tema = 'claro';
  } else {
    document.body.dataset.tema = 'escuro';
  }
});

// Acessibilidade - Fonte maior e contraste alto
const btnFonteMais = document.getElementById('btn-fonte');
const btnFonteMenos = document.getElementById('btn-fonte-menos');

btnFonteMais.addEventListener('click', () => {
  const atual = parseInt(getComputedStyle(document.body).fontSize);
  document.body.style.fontSize = (atual + 2) + 'px';
});

btnFonteMenos.addEventListener('click', () => {
  const atual = parseInt(getComputedStyle(document.body).fontSize);
  document.body.style.fontSize = (atual - 2) + 'px';
});

const btnContraste = document.getElementById('btn-contraste');
btnContraste.addEventListener('click', () => {
  if(document.body.dataset.contraste === 'alto') {
    document.body.dataset.contraste = 'normal';
  } else {
    document.body.dataset.contraste = 'alto';
  }
});

// Rolagem suave para menu
document.querySelectorAll('.menu a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const id = this.getAttribute('href').substring(1);
    const target = document.getElementById(id);
    if(target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Botão voltar ao topo
const btnTopo = document.getElementById('btn-topo');
btnTopo.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const video = document.querySelector('.imagem-destaque video');
video.play().catch(err => {
  console.log('Autoplay bloqueado:', err);
});

// Menu Hamburguer
document.addEventListener('DOMContentLoaded', () => {
  const btnHamburguer = document.getElementById('btn-hamburger');
  const menu = document.querySelector('.menu');

  if (btnHamburguer && menu) {
    btnHamburguer.addEventListener('click', () => {
      menu.classList.toggle('aberto');
    });
  }

  document.querySelectorAll('.menu a').forEach(link => {
    link.addEventListener('click', () => {
      if (menu.classList.contains('aberto')) {
        menu.classList.remove('aberto');
      }
    });
  });
});