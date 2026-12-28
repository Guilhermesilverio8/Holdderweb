const campeoes = [
  {img:'imagens/image_1.png', selo:'desc', off:'-18% OFF', nome:'Smartphone Titan Pro 256GB 5G Câmera Tripla 48MP', nota:'4.9 (2.340)', de:5499, por:4499},
  {img:'imagens/image_2.png', selo:'frete', off:'Frete Grátis', nome:'Notebook UltraSlim 14" Core i7 16GB RAM 512GB SSD', nota:'4.8 (945)', de:4299, por:3699},
  {img:'imagens/image_3.png', selo:'desc', off:'-32% OFF', nome:'Fritadeira Air Fryer Digital Inox 5L Painel Touch 1600W', nota:'4.9 (3.420)', de:589, por:399},
  {img:'imagens/image_4.png', selo:'desc', off:'-22% OFF', nome:'Headphone Studio ANC Bluetooth 5.3 Bateria 45h', nota:'4.8 (912)', de:899, por:699},
  {img:'imagens/image_5.png', selo:'retire', off:'Retire em 2h', nome:'Cafeteira Expresso Automática 15 Bar Moedor Integrado', nota:'4.7 (518)', de:2299, por:1749},
  {img:'imagens/image_6.png', selo:'desc', off:'-25% OFF', nome:'Smart TV OLED 55" 4K UHD 120Hz Gaming Hub', nota:'4.9 (1.280)', de:3599, por:2699},
  {img:'imagens/image_7.png', selo:'desc', off:'-28% OFF', nome:'Robô Aspirador Inteligente Wi-Fi Mop 2 em 1 Alexa', nota:'4.8 (1.120)', de:1799, por:1299},
  {img:'imagens/image_8.png', selo:'frete', off:'Frete Grátis', nome:'Tablet Pro 11" 128GB Wi-Fi Tela 120Hz + Câmera', nota:'4.9 (894)', de:2899, por:2599}
];

const festival = [
  {img:'imagens/image_9.png', selo:'desc', off:'-32% OFF', nome:'Liquidificador PowerMax 1200W 10 velocidades', nota:'4.8 (681)', de:429, por:289},
  {img:'imagens/image_10.png', selo:'frete', off:'Frete Grátis', nome:'Smartwatch Pro AMOLED GPS 5ATM', nota:'4.8 (842)', de:1049, por:899},
  {img:'imagens/image_11.png', selo:'desc', off:'-22% OFF', nome:'Soundbar Dolby Atmos 320W + Subwoofer Sem Fio', nota:'4.8 (530)', de:1799, por:1399},
  {img:'imagens/image_12.png', selo:'desc', off:'-20% OFF', nome:'Monitor Gamer 27" QHD 165Hz Painel IPS 1ms', nota:'4.8 (720)', de:2199, por:1749},
  {img:'imagens/image_13.png', selo:'desc', off:'-25% OFF', nome:'Câmera Segurança Wi-Fi 360° Full HD Visão Noturna', nota:'4.8 (1.045)', de:299, por:219},
  {img:'imagens/image_14.png', selo:'frete', off:'Frete Grátis', nome:'Roteador Wi-Fi 6 Dual Band AX3000 Mesh Gigabit', nota:'4.8 (630)', de:599, por:479},
  {img:'imagens/image_15.png', selo:'desc', off:'-18% OFF', nome:'Micro-ondas Digital Inox 32L Painel Espelhado', nota:'4.8 (760)', de:999, por:819},
  {img:'imagens/image_16.png', selo:'retire', off:'Retire em 2h', nome:'Teclado Mecânico Sem Fio Compacto Bluetooth Switch', nota:'4.8 (605)', de:499, por:399}
];

const appExclusivos = [
  {img:'imagens/image_16.png', selo:'desc', off:'-15% OFF', nome:'Teclado Mecânico Gamer RGB Sem Fio ABNT2', nota:'4.8 (455)', de:399, por:339},
  {img:'imagens/image_13.png', selo:'frete', off:'Frete Grátis', nome:'Câmera de Segurança Wi-Fi 360° Full HD Noturna', nota:'4.8 (688)', de:299, por:239},
  {img:'imagens/image_10.png', selo:'desc', off:'-20% OFF', nome:'Smartwatch Fit AMOLED Monitor Cardíaco GPS 5ATM', nota:'4.7 (912)', de:799, por:639},
  {img:'imagens/image_8.png', selo:'desc', off:'-25% OFF', nome:'Tablet Kids 10" 64GB Wi-Fi Tela HD + Capa', nota:'4.8 (540)', de:1299, por:974},
  {img:'imagens/image_12.png', selo:'retire', off:'Retire em 2h', nome:'Monitor UltraWide 29" Full HD IPS 75Hz 1ms', nota:'4.9 (760)', de:1599, por:1199},
  {img:'imagens/image_14.png', selo:'frete', off:'Frete Grátis', nome:'Repetidor Wi-Fi 6 Mesh Dual Band AX1800', nota:'4.8 (388)', de:449, por:349}
];

const fmt = v => v.toLocaleString('pt-BR', {minimumFractionDigits:2, maximumFractionDigits:2});
const rating = s => '⭐ ' + s;

const categorias = [
  {icone:'⊞', nome:'Todos'},
  {icone:'📺', nome:'TV & Vídeo'},
  {icone:'📱', nome:'Smartphones'},
  {icone:'💻', nome:'Informática'},
  {icone:'🍳', nome:'Casa & Cozinha'},
  {icone:'🎧', nome:'Áudio'}
];

function criarCard(p) {
  const desconto = Math.round((1 - p.por / p.de) * 100);
  const verde = p.selo !== 'desc';
  const texto = p.selo === 'desc' ? '-' + desconto + '% OFF' : p.off;
  const classeSelo = verde ? 'produto__selo produto__selo--verde' : 'produto__selo';
  return `
  <article class="produto" data-nome="${p.nome.replace(/"/g,'')}" data-por="${p.por}" data-de="${p.de}" data-img="${p.img}" data-nota="${p.nota}">
    <span class="${classeSelo}">${texto}</span>
    <button class="produto__favorito" aria-label="Favoritar">♡</button>
    <div class="produto__imagem"><img src="${p.img}" alt="${p.nome}" onerror="this.style.display='none'"></div>
    <p class="produto__nota">⭐ ${p.nota}</p>
    <h3 class="produto__nome">${p.nome}</h3>
    <p class="produto__preco-antigo">R$ ${fmt(p.de)}</p>
    <p class="produto__preco">R$ ${fmt(p.por)} <span>no Pix</span></p>
    <p class="produto__parcelas">ou 10x de R$ ${fmt(p.por / 10)} sem juros</p>
    <button class="btn-adicionar btn-comprar" data-nome="${p.nome.replace(/"/g,'')}" data-preco="${p.por}" data-img="${p.img}">🛒 Adicionar</button>
  </article>`;
}

function render(id, lista) {
  const el = document.getElementById(id);
  if (el) el.innerHTML = lista.map(criarCard).join('');
}

render('grid-campeoes', campeoes);
render('grid-destaques', festival);
render('grid-app', appExclusivos);

/* ---- BUSCA ---- */
const todosProdutos = campeoes.concat(festival, appExclusivos);

const removerAcentos = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

const formBusca = document.getElementById('form-busca');
const campoBusca = document.getElementById('campo-busca');
const secaoBusca = document.getElementById('secao-busca');
const gridBusca = document.getElementById('grid-busca');
const buscaTitulo = document.getElementById('busca-titulo');
const buscaSub = document.getElementById('busca-sub');
const buscaVazio = document.getElementById('busca-vazio');

function executarBusca(termo) {
  const t = removerAcentos(termo.trim());
  if (!t) { secaoBusca.hidden = true; return; }
  const resultados = todosProdutos.filter(p => removerAcentos(p.nome).includes(t));
  gridBusca.innerHTML = resultados.map(criarCard).join('');
  buscaTitulo.textContent = `Resultados para "${termo}"`;
  buscaSub.textContent = resultados.length + (resultados.length === 1 ? ' produto encontrado' : ' produtos encontrados');
  buscaVazio.hidden = resultados.length > 0;
  secaoBusca.hidden = false;
  secaoBusca.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

formBusca.addEventListener('submit', e => {
  e.preventDefault();
  executarBusca(campoBusca.value);
});

campoBusca.addEventListener('input', () => {
  if (campoBusca.value.trim() === '') secaoBusca.hidden = true;
});

document.getElementById('busca-limpar').addEventListener('click', e => {
  e.preventDefault();
  campoBusca.value = '';
  secaoBusca.hidden = true;
});

const catGrid = document.getElementById('categorias-grid');
if (catGrid) {
  catGrid.innerHTML = categorias.map(c => `
    <a href="#" class="categoria">
      <span class="categoria__icone">${c.icone}</span>
      <span class="categoria__nome">${c.nome}</span>
    </a>`).join('');
}

/* ---- CARRINHO ---- */
let carrinho = [];
const contador = document.getElementById('contador');
const listaCarrinho = document.getElementById('lista-carrinho');
const campoTotal = document.getElementById('total');
const carrinhoLateral = document.getElementById('carrinho-lateral');
const overlay = document.getElementById('overlay');

const abrir = () => { carrinhoLateral.classList.add('aberto'); overlay.classList.add('ativo'); };
const fechar = () => { carrinhoLateral.classList.remove('aberto'); overlay.classList.remove('ativo'); };

document.getElementById('abrir-carrinho').addEventListener('click', e => { e.preventDefault(); abrir(); });
document.getElementById('fechar-carrinho').addEventListener('click', fechar);
overlay.addEventListener('click', fechar);

document.addEventListener('click', e => {
  const btn = e.target.closest('.btn-comprar');
  if (!btn) return;
  adicionarItem({nome: btn.dataset.nome, preco: parseFloat(btn.dataset.preco), img: btn.dataset.img});
  abrir();
});

document.addEventListener('click', e => {
  const card = e.target.closest('.produto');
  if (!card) return;
  if (e.target.closest('.btn-comprar') || e.target.closest('.produto__favorito')) return;
  const q = new URLSearchParams({
    nome: card.dataset.nome,
    por: card.dataset.por,
    de: card.dataset.de,
    img: card.dataset.img,
    nota: card.dataset.nota
  });
  location.href = 'produto.html?' + q.toString();
});

function adicionarItem(novo) {
  const existe = carrinho.find(i => i.nome === novo.nome);
  if (existe) existe.qtd++;
  else carrinho.push({...novo, qtd: 1});
  atualizar();
}

listaCarrinho.addEventListener('click', e => {
  const b = e.target.closest('[data-acao]');
  if (!b) return;
  const i = Number(b.dataset.i);
  if (b.dataset.acao === 'mais') carrinho[i].qtd++;
  if (b.dataset.acao === 'menos') { carrinho[i].qtd--; if (carrinho[i].qtd <= 0) carrinho.splice(i, 1); }
  if (b.dataset.acao === 'remover') carrinho.splice(i, 1);
  atualizar();
});

function atualizar() {
  contador.textContent = carrinho.reduce((s, i) => s + i.qtd, 0);
  if (carrinho.length === 0) {
    listaCarrinho.innerHTML = `<li class="carrinho-vazio"><span>🛒</span><p>Seu carrinho está vazio</p><small>Adicione produtos para começar</small></li>`;
  } else {
    listaCarrinho.innerHTML = carrinho.map((item, i) => `
      <li class="carrinho-item">
        <div class="carrinho-item__img"><img src="${item.img}" alt="${item.nome}" onerror="this.style.visibility='hidden'"></div>
        <div class="carrinho-item__info">
          <p class="carrinho-item__nome">${item.nome}</p>
          <span class="carrinho-item__preco">R$ ${fmt(item.preco)}</span>
          <div class="carrinho-item__qtd">
            <button data-acao="menos" data-i="${i}">−</button>
            <span>${item.qtd}</span>
            <button data-acao="mais" data-i="${i}">+</button>
          </div>
        </div>
        <button class="carrinho-item__remover" data-acao="remover" data-i="${i}" aria-label="Remover">✕</button>
      </li>`).join('');
  }
  campoTotal.textContent = fmt(carrinho.reduce((s, i) => s + i.preco * i.qtd, 0));
}

document.getElementById('form-checkout').addEventListener('submit', e => {
  e.preventDefault();
  const msg = document.getElementById('mensagem');
  if (carrinho.length === 0) { msg.textContent = 'Seu carrinho está vazio!'; return; }
  const principal = carrinho[0];
  sessionStorage.setItem('holdderCheckout', JSON.stringify({
    nome: principal.nome, preco: principal.preco, img: principal.img, qtd: principal.qtd || 1
  }));
  location.href = 'checkout.html';
});

/* ---- TIMER OFERTA ---- */
let segundos = 2 * 3600 + 47 * 60 + 18;
const timerEl = document.getElementById('timer');
setInterval(() => {
  segundos = segundos > 0 ? segundos - 1 : 2 * 3600 + 47 * 60 + 18;
  const h = String(Math.floor(segundos / 3600)).padStart(2, '0');
  const m = String(Math.floor((segundos % 3600) / 60)).padStart(2, '0');
  const s = String(segundos % 60).padStart(2, '0');
  timerEl.textContent = `${h}:${m}:${s}`;
}, 1000);

/* ---- CHAT AO VIVO ---- */
const chatToggle = document.getElementById('holdder-chat-toggle');
if (chatToggle) {
  const chatBox = document.getElementById('holdder-chat-box');
  const chatMsgs = document.getElementById('holdder-chat-msgs');
  const chatForm = document.getElementById('holdder-chat-form');
  const chatInput = document.getElementById('holdder-chat-input');
  const fecharChat = () => { chatBox.hidden = true; };

  const addMsg = (texto, tipo) => {
    const div = document.createElement('div');
    div.className = 'holdder-chat__msg holdder-chat__msg--' + tipo;
    div.textContent = texto;
    chatMsgs.appendChild(div);
    chatMsgs.scrollTop = chatMsgs.scrollHeight;
  };

  const responder = txt => {
    const t = txt.toLowerCase();
    if (t.includes('entrega') || t.includes('prazo') || t.includes('frete')) return 'Fazemos entrega expressa que chega amanhã nas capitais e retirada em 2 horas na loja. 😊';
    if (t.includes('pix') || t.includes('desconto') || t.includes('pagamento')) return 'No Pix você ganha 10% de desconto e também parcelamos em até 10x sem juros no cartão.';
    if (t.includes('troca') || t.includes('devolu')) return 'Você tem 30 dias para trocas ou devolução grátis. Preciso de mais algum detalhe?';
    if (t.includes('garantia')) return 'Todos os produtos têm 12 meses de garantia oficial do fabricante. 🛡️';
    if (t.includes('hor') || t.includes('atendimento')) return 'Nosso atendimento funciona de Seg a Sex das 8h às 20h e Sáb das 9h às 18h.';
    return 'Entendi! Um atendente da HOLDDER vai te responder em instantes. Enquanto isso, posso ajudar com entrega, pagamento, trocas ou garantia.';
  };

  chatToggle.addEventListener('click', () => {
    if (chatBox.hidden) { chatBox.hidden = false; chatInput.focus(); } else { fecharChat(); }
  });
  document.getElementById('holdder-chat-fechar').addEventListener('click', fecharChat);

  chatForm.addEventListener('submit', e => {
    e.preventDefault();
    const txt = chatInput.value.trim();
    if (!txt) return;
    addMsg(txt, 'user');
    chatInput.value = '';
    setTimeout(() => addMsg(responder(txt), 'bot'), 600);
  });
}