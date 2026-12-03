/* ==========================================================================
   DADOS INICIAIS DO CATÁLOGO PROSĒRPINA • PEA (1 PEÇA POR ESTAÇÃO)
========================================================================== */
const PRODUCTS = [
  {
    id: 'pea-pri-01',
    name: 'Bagatelle Flora Matin',
    image: 'Bagatelle Flora Matin.jpg',
    season: 'Primavera',
    color: 'Marfim',
    availableColors: ['Marfim', 'Verde Oliva'],
    material: 'Couro Granulado',
    price: 4950,
    rating: 4.9,
    dimensions: '26 cm × 19 cm × 10 cm',
    authCode: 'PEA-PRI-1102',
    description: 'Alça superior rígida e compartimento duplo, pensada para a rotina leve e luminosa da primavera.',
    reviews: [
      { author: 'Clara F.', rating: 5.0, text: 'Leve, luminosa e muito prática para usar durante o dia.' }
    ]
  },
  {
    id: 'pea-ver-01',
    name: 'Clutch Kore Notturna',
    image: 'Clutch Kore Notturna.jpg',
    season: 'Verão',
    color: 'Verde Oliva',
    availableColors: ['Verde Oliva', 'Marfim'],
    material: 'Couro Granulado',
    price: 3900,
    rating: 4.8,
    dimensions: '22 cm × 12 cm × 5 cm',
    authCode: 'PEA-VER-5519',
    description: 'Clutch escultórica com dobra orgânica e corrente oculta, ideal para as noites quentes de verão.',
    reviews: [
      { author: 'Larissa T.', rating: 5.0, text: 'O tom verde oliva é sofisticado e combina com tudo.' }
    ]
  },
  {
    id: 'pea-out-01',
    name: 'Mini Alça Zephyr Soir',
    image: 'Mini Alça Zephyr Soir.jpg',
    season: 'Outono',
    color: 'Marfim',
    availableColors: ['Marfim', 'Bordô'],
    material: 'Couro Box',
    price: 4600,
    rating: 4.8,
    dimensions: '20 cm × 14 cm × 7 cm',
    authCode: 'PEA-OUT-5590',
    description: 'Silhueta compacta com ferragem em latão escovado, ideal para recepções e jantares de outono.',
    reviews: []
  },
  {
    id: 'pea-inv-01',
    name: 'Tote Jardim Botânico',
    image: 'Tote Jardim Botânico.jpg',
    season: 'Inverno',
    color: 'Verde Oliva',
    availableColors: ['Verde Oliva', 'Marfim'],
    material: 'Couro Granulado',
    price: 5200,
    rating: 4.7,
    dimensions: '34 cm × 26 cm × 12 cm',
    authCode: 'PEA-INV-1148',
    description: 'Estrutura flexível em couro verde oliva com divisória interna acolchoada e fecho discreto.',
    reviews: [
      { author: 'Marina R.', rating: 4.5, text: 'Excelente espaço interno e cor fiel às fotos.' }
    ]
  }
];

const REGION_DATA = {
  Brasil: {
    'São Paulo': ['São Paulo', 'Campinas', 'Ribeirão Preto', 'Santos'],
    'Rio de Janeiro': ['Rio de Janeiro', 'Niterói', 'Petrópolis'],
    'Rio Grande do Sul': ['Porto Alegre', 'Santa Cruz do Sul', 'Gramado', 'Caxias do Sul'],
    'Minas Gerais': ['Belo Horizonte', 'Uberlândia', 'Ouro Preto']
  },
  Portugal: {
    'Lisboa': ['Lisboa', 'Cascais', 'Sintra'],
    'Porto': ['Porto', 'Vila Nova de Gaia', 'Matosinhos']
  },
  França: {
    'Île-de-France': ['Paris', 'Versailles'],
    'Provence-Alpes-Côte d’Azur': ['Nice', 'Cannes', 'Marseille']
  }
};

/* ==========================================================================
   ESTADO DA APLICAÇÃO
========================================================================== */
let currentProduct = PRODUCTS[0];
let selectedProductColor = currentProduct.color;
let bag = [{ productId: 'pea-inv-01', color: 'Verde Oliva', qty: 1 }];
let appliedDiscount = 0;

let users = [
  {
    name: 'Helena Vasconcelos',
    email: 'cliente@proserpina.com',
    phone: '(11) 98888-7777',
    password: '123456',
    askAddressUpdate: true,
    address: {
      cep: '01426-001',
      country: 'Brasil',
      state: 'São Paulo',
      city: 'São Paulo',
      streetNumber: 'Rua Oscar Freire, 980',
      complement: 'Jardins'
    }
  }
];

let currentUser = null;
let recoveryTargetUser = null;
let generatedRecoveryCode = '4829';
let addressWasModifiedInCheckout = false;
let pendingAddressSnapshot = null;

let orders = [
  {
    id: 'PED-9042',
    date: '18/11/2026',
    productId: 'pea-inv-01',
    productName: 'Tote Jardim Botânico',
    color: 'Verde Oliva',
    total: 5200,
    status: 'Entregue ✓',
    userRating: 0,
    userComment: ''
  },
  {
    id: 'PED-9115',
    date: '30/11/2026',
    productId: 'pea-out-01',
    productName: 'Mini Alça Zephyr Soir',
    color: 'Marfim',
    total: 4600,
    status: 'Em Transporte',
    userRating: 0,
    userComment: ''
  }
];

/* ==========================================================================
   NAVEGAÇÃO ENTRE TELAS & MENU GAVETA
========================================================================== */
function navigateTo(viewId) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const target = document.getElementById(`tela-${viewId}`);
  if (target) target.classList.add('active');

  closeDrawer();
  window.scrollTo(0, 0);

  if (viewId === 'sacola') renderBagView();
  if (viewId === 'conta') renderAccountView();
}

const drawerMenu = document.getElementById('menu-gaveta');
const drawerOverlay = document.getElementById('fundo-escuro-gaveta');

function openDrawer() {
  drawerMenu.classList.add('open');
  drawerOverlay.classList.remove('hidden');
}

function closeDrawer() {
  drawerMenu.classList.remove('open');
  drawerOverlay.classList.add('hidden');
}

document.getElementById('botao-abrir-gaveta').addEventListener('click', openDrawer);
document.getElementById('botao-fechar-gaveta').addEventListener('click', closeDrawer);
drawerOverlay.addEventListener('click', closeDrawer);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeDrawer();
});

/* ==========================================================================
   HOME & CATÁLOGO
========================================================================== */
function formatBRL(val) {
  return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function createProductCardHTML(product) {
  return `
    <article class="product-card">
      <div class="img-placeholder ratio-3-4" onclick="openProductDetail('${product.id}')" style="cursor:pointer;">
        <img src="${encodeURI(product.image)}" alt="${product.name}" class="foto-espaco" />
      </div>
      <div class="product-card-body">
        <span class="product-meta">${product.season}</span>
        <h3>${product.name}</h3>
        <p class="muted-text">${product.material} • ${product.color}</p>
        <div class="product-card-footer">
          <strong>${formatBRL(product.price)}</strong>
          <button class="btn-secondary btn-sm" onclick="openProductDetail('${product.id}')">Detalhes</button>
        </div>
      </div>
    </article>
  `;
}

function renderHomeFeatured() {
  const container = document.getElementById('grade-destaques-inicio');
  container.innerHTML = PRODUCTS.slice(0, 4).map(createProductCardHTML).join('');
}

function applyCatalogFilters() {
  const keyword = document.getElementById('filtro-palavra-chave').value.trim().toLowerCase();
  const season = document.getElementById('filtro-estacoes').value;
  const color = document.getElementById('filtro-cor').value;
  const material = document.getElementById('filtro-material').value;
  const maxPrice = parseFloat(document.getElementById('filtro-preco').value) || Infinity;
  const minRating = parseFloat(document.getElementById('filtro-avaliacao').value) || 0;

  const filtered = PRODUCTS.filter(p => {
    const matchKeyword = !keyword ||
      p.name.toLowerCase().includes(keyword) ||
      p.authCode.toLowerCase().includes(keyword) ||
      p.material.toLowerCase().includes(keyword);
    const matchSeason = !season || p.season === season;
    const matchColor = !color || p.availableColors.includes(color) || p.color === color;
    const matchMaterial = !material || p.material === material;
    const matchPrice = p.price <= maxPrice;
    const matchRating = p.rating >= minRating;

    return matchKeyword && matchSeason && matchColor && matchMaterial && matchPrice && matchRating;
  });

  const grid = document.getElementById('grade-catalogo');
  const label = document.getElementById('rotulo-contagem-catalogo');
  label.textContent = `Exibindo ${filtered.length} de ${PRODUCTS.length} peças`;

  if (filtered.length === 0) {
    grid.innerHTML = `<p class="muted-text">Nenhuma bolsa encontrada com os filtros selecionados.</p>`;
  } else {
    grid.innerHTML = filtered.map(createProductCardHTML).join('');
  }
}

function resetFilters() {
  document.getElementById('filtro-palavra-chave').value = '';
  document.getElementById('filtro-estacoes').value = '';
  document.getElementById('filtro-cor').value = '';
  document.getElementById('filtro-material').value = '';
  document.getElementById('filtro-preco').value = '';
  document.getElementById('filtro-avaliacao').value = '0';
  applyCatalogFilters();
}

function filterBySeason(season) {
  resetFilters();
  document.getElementById('filtro-estacoes').value = season;
  applyCatalogFilters();
  navigateTo('catalogo');
}

document.getElementById('campo-busca-rapida').addEventListener('input', (e) => {
  document.getElementById('filtro-palavra-chave').value = e.target.value;
  navigateTo('catalogo');
  applyCatalogFilters();
});

['filtro-palavra-chave', 'filtro-estacoes', 'filtro-cor', 'filtro-material', 'filtro-preco', 'filtro-avaliacao']
  .forEach(id => {
    document.getElementById(id).addEventListener('input', applyCatalogFilters);
    document.getElementById(id).addEventListener('change', applyCatalogFilters);
  });

/* ==========================================================================
   TELA 3: PRODUTO & AVALIAÇÕES
========================================================================== */
function openProductDetail(productId) {
  const found = PRODUCTS.find(p => p.id === productId);
  if (!found) return;
  currentProduct = found;
  selectedProductColor = found.color;

  document.getElementById('detalhe-estacao').textContent = found.season;
  document.getElementById('detalhe-nome').textContent = found.name;
  document.getElementById('detalhe-resumo-avaliacao').textContent = `★ ${found.rating.toFixed(1)} (${found.reviews.length} avaliações verificadas)`;
  document.getElementById('detalhe-preco').textContent = formatBRL(found.price);
  document.getElementById('detalhe-descricao').textContent = found.description;
  document.getElementById('detalhe-dimensoes').textContent = found.dimensions;
  document.getElementById('detalhe-material').textContent = found.material;
  document.getElementById('detalhe-codigo-autenticidade').textContent = found.authCode;

  selectAngle('Ângulo Frontal');
  renderProductColors();
  renderProductReviews();
  navigateTo('produto');
}

function selectAngle(angleName) {
  const fotoAngulo = document.getElementById('foto-angulo-produto');
  if (fotoAngulo) {
    fotoAngulo.src = encodeURI(currentProduct.image);
    fotoAngulo.alt = `${currentProduct.name} — ${angleName}`;
  }
  document.querySelectorAll('.thumb-btn').forEach(btn => {
    btn.classList.toggle('active', angleName.includes(btn.textContent));
  });
}

function renderProductColors() {
  document.getElementById('detalhe-cor-selecionada').textContent = selectedProductColor;
  const container = document.getElementById('detalhe-cores');
  container.innerHTML = currentProduct.availableColors.map(color => `
    <button class="swatch-btn ${color === selectedProductColor ? 'active' : ''}"
            onclick="chooseProductColor('${color}')">${color}</button>
  `).join('');
}

function chooseProductColor(color) {
  selectedProductColor = color;
  renderProductColors();
}

function renderProductReviews() {
  const container = document.getElementById('lista-avaliacoes-produto');
  if (currentProduct.reviews.length === 0) {
    container.innerHTML = `<p class="muted-text">Ainda não há avaliações publicadas para esta edição.</p>`;
    return;
  }
  container.innerHTML = currentProduct.reviews.map(rev => `
    <div class="review-item">
      <strong>${rev.author}</strong> <span style="color:#8c6d46">★ ${rev.rating.toFixed(1)}</span>
      <p class="muted-text" style="margin-top:6px;">${rev.text || 'Avaliação registrada sem comentário escrito.'}</p>
    </div>
  `).join('');
}

document.getElementById('botao-adicionar-sacola').addEventListener('click', () => {
  const existing = bag.find(item => item.productId === currentProduct.id && item.color === selectedProductColor);
  if (existing) {
    existing.qty += 1;
  } else {
    bag.push({ productId: currentProduct.id, color: selectedProductColor, qty: 1 });
  }
  updateBagBadge();
  navigateTo('sacola');
});

function updateBagBadge() {
  const totalQty = bag.reduce((acc, item) => acc + item.qty, 0);
  document.getElementById('contador-sacola').textContent = totalQty;
}

/* ==========================================================================
   TELA 4: SOBRE & CONTATO VALIDADO
========================================================================== */
document.getElementById('formulario-contato-sobre').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('sobre-nome').value.trim();
  const email = document.getElementById('sobre-email').value.trim();
  const msg = document.getElementById('sobre-mensagem').value.trim();
  const fb = document.getElementById('retorno-contato-sobre');

  if (!name || !email.includes('@') || msg.length < 5) {
    fb.textContent = 'Por favor, preencha nome, um e-mail válido e sua mensagem.';
    fb.className = 'form-feedback error';
    return;
  }

  fb.textContent = 'Mensagem enviada com sucesso ao Concierge Prosērpina • PEA.';
  fb.className = 'form-feedback success';
  e.target.reset();
});

/* ==========================================================================
   TELA 5: SACOLA INTERATIVA, VIACEP OPCIONAL & CASCATA PAÍS/ESTADO/CIDADE
========================================================================== */
function renderBagView() {
  const container = document.getElementById('itens-sacola-container');
  if (bag.length === 0) {
    container.innerHTML = `<div class="card-box"><p class="muted-text">Sua sacola está vazia.</p></div>`;
  } else {
    container.innerHTML = bag.map((item, idx) => {
      const prod = PRODUCTS.find(p => p.id === item.productId);
      return `
        <div class="bag-item-row">
          <div>
            <strong>${prod.name}</strong>
            <div class="muted-text">Cor: ${item.color} • ${formatBRL(prod.price)}</div>
          </div>
          <div class="qty-controls">
            <button class="qty-btn" onclick="changeBagQty(${idx}, -1)">-</button>
            <span>${item.qty}</span>
            <button class="qty-btn" onclick="changeBagQty(${idx}, 1)">+</button>
            <button class="btn-text" onclick="removeBagItem(${idx})" style="margin-left:8px;color:#a63232;">✕</button>
          </div>
        </div>
      `;
    }).join('');
  }

  const subtotal = bag.reduce((sum, item) => {
    const prod = PRODUCTS.find(p => p.id === item.productId);
    return sum + (prod.price * item.qty);
  }, 0);

  const discountVal = subtotal * appliedDiscount;
  const total = Math.max(0, subtotal - discountVal);

  document.getElementById('sacola-subtotal').textContent = formatBRL(subtotal);
  document.getElementById('sacola-desconto').textContent = `- ${formatBRL(discountVal)}`;
  document.getElementById('sacola-total').textContent = formatBRL(total);

  prefillCheckoutFromAccount();
}

function changeBagQty(index, delta) {
  bag[index].qty += delta;
  if (bag[index].qty <= 0) bag.splice(index, 1);
  updateBagBadge();
  renderBagView();
}

function removeBagItem(index) {
  bag.splice(index, 1);
  updateBagBadge();
  renderBagView();
}

function applyCoupon() {
  const code = document.getElementById('campo-cupom').value.trim().toUpperCase();
  const fb = document.getElementById('retorno-cupom');
  if (code === 'PEA10') {
    appliedDiscount = 0.10;
    fb.textContent = 'Cupom PEA10 aplicado (10% de desconto).';
    fb.style.color = '#2a6f4b';
  } else {
    appliedDiscount = 0;
    fb.textContent = 'Cupom inválido.';
    fb.style.color = '#a63232';
  }
  renderBagView();
}

const cepInput = document.getElementById('entrega-cep');
const countrySelect = document.getElementById('entrega-pais');
const stateSelect = document.getElementById('entrega-estado');
const citySelect = document.getElementById('entrega-cidade');

function toggleRegionModeByCEP() {
  const hasCep = cepInput.value.replace(/\D/g, '').length > 0;
  document.getElementById('cascata-regiao-manual').classList.toggle('hidden', hasCep);
  document.getElementById('exibicao-regiao-viacep').classList.toggle('hidden', !hasCep);
}

cepInput.addEventListener('input', () => {
  toggleRegionModeByCEP();
  markAddressAsEdited();
});

countrySelect.addEventListener('change', () => {
  const country = countrySelect.value;
  const groupState = document.getElementById('grupo-estado');
  const groupCity = document.getElementById('grupo-cidade');

  stateSelect.innerHTML = '<option value="">Selecione o Estado...</option>';
  citySelect.innerHTML = '<option value="">Selecione a Cidade...</option>';
  groupCity.classList.add('hidden');

  if (country && REGION_DATA[country]) {
    Object.keys(REGION_DATA[country]).forEach(st => {
      stateSelect.innerHTML += `<option value="${st}">${st}</option>`;
    });
    groupState.classList.remove('hidden');
  } else {
    groupState.classList.add('hidden');
  }
  markAddressAsEdited();
});

stateSelect.addEventListener('change', () => {
  const country = countrySelect.value;
  const state = stateSelect.value;
  const groupCity = document.getElementById('grupo-cidade');

  citySelect.innerHTML = '<option value="">Selecione a Cidade...</option>';

  if (country && state && REGION_DATA[country][state]) {
    REGION_DATA[country][state].forEach(ct => {
      citySelect.innerHTML += `<option value="${ct}">${ct}</option>`;
    });
    groupCity.classList.remove('hidden');
  } else {
    groupCity.classList.add('hidden');
  }
  markAddressAsEdited();
});

citySelect.addEventListener('change', markAddressAsEdited);
document.getElementById('entrega-rua-numero').addEventListener('input', markAddressAsEdited);

async function lookupViaCEP() {
  const rawCep = cepInput.value.replace(/\D/g, '');
  const status = document.getElementById('status-cep');

  if (rawCep.length !== 8) {
    status.textContent = 'Informe um CEP com 8 dígitos ou deixe vazio para selecionar País/Estado/Cidade.';
    return;
  }

  status.textContent = 'Consultando ViaCEP...';
  toggleRegionModeByCEP();

  try {
    const res = await fetch(`https://viacep.com.br/ws/${rawCep}/json/`);
    const data = await res.json();
    if (data.erro) {
      status.textContent = 'CEP não encontrado. Você pode apagar o CEP e selecionar manualmente.';
      return;
    }
    document.getElementById('entrega-uf-automatico').value = data.uf || '';
    document.getElementById('entrega-cidade-automatico').value = data.localidade || '';
    if (data.logradouro) {
      document.getElementById('entrega-rua-numero').value = `${data.logradouro}, `;
    }
    if (data.bairro) {
      document.getElementById('entrega-complemento').value = data.bairro;
    }
    status.textContent = 'Endereço localizado via ViaCEP. Complete o número da residência.';
    markAddressAsEdited();
  } catch (err) {
    status.textContent = 'Não foi possível consultar o ViaCEP agora. Preencha manualmente.';
  }
}

function prefillCheckoutFromAccount() {
  const banner = document.getElementById('aviso-endereco-salvo');
  addressWasModifiedInCheckout = false;
  document.getElementById('aviso-atualizar-endereco').classList.add('hidden');

  if (!currentUser) {
    banner.classList.add('hidden');
    return;
  }

  if (currentUser.email) document.getElementById('entrega-email').value = currentUser.email;
  if (currentUser.phone) document.getElementById('entrega-telefone').value = currentUser.phone;

  if (currentUser.address && currentUser.address.streetNumber) {
    const addr = currentUser.address;
    banner.classList.remove('hidden');

    cepInput.value = addr.cep || '';
    toggleRegionModeByCEP();

    if (addr.cep) {
      document.getElementById('entrega-uf-automatico').value = addr.state || '';
      document.getElementById('entrega-cidade-automatico').value = addr.city || '';
    } else if (addr.country) {
      countrySelect.value = addr.country;
      countrySelect.dispatchEvent(new Event('change'));
      if (addr.state) {
        stateSelect.value = addr.state;
        stateSelect.dispatchEvent(new Event('change'));
      }
      if (addr.city) citySelect.value = addr.city;
    }

    document.getElementById('entrega-rua-numero').value = addr.streetNumber || '';
    document.getElementById('entrega-complemento').value = addr.complement || '';

    setAddressInputsDisabled(true);
    addressWasModifiedInCheckout = false;
  } else {
    banner.classList.add('hidden');
    setAddressInputsDisabled(false);
  }
}

function setAddressInputsDisabled(disabled) {
  const wrapper = document.getElementById('bloco-campos-endereco');
  wrapper.querySelectorAll('input, select, button').forEach(el => {
    el.disabled = disabled;
  });
}

function enableAddressEditing() {
  setAddressInputsDisabled(false);
  addressWasModifiedInCheckout = true;
}

function markAddressAsEdited() {
  if (currentUser && currentUser.address && currentUser.address.streetNumber) {
    addressWasModifiedInCheckout = true;
  }
}

function getCurrentCheckoutAddress() {
  const hasCep = cepInput.value.replace(/\D/g, '').length > 0;
  return {
    cep: cepInput.value.trim(),
    country: hasCep ? 'Brasil' : countrySelect.value,
    state: hasCep ? document.getElementById('entrega-uf-automatico').value : stateSelect.value,
    city: hasCep ? document.getElementById('entrega-cidade-automatico').value : citySelect.value,
    streetNumber: document.getElementById('entrega-rua-numero').value.trim(),
    complement: document.getElementById('entrega-complemento').value.trim()
  };
}

function handleAddressUpdateChoice(choice) {
  const promptBox = document.getElementById('aviso-atualizar-endereco');
  if (!currentUser) return;

  if (choice === 'yes' && pendingAddressSnapshot) {
    currentUser.address = { ...pendingAddressSnapshot };
  } else if (choice === 'never') {
    currentUser.askAddressUpdate = false;
  }
  promptBox.classList.add('hidden');
  completeOrderCreation();
}

function finalizePurchase() {
  const fb = document.getElementById('retorno-finalizacao');

  if (bag.length === 0) {
    fb.textContent = 'Sua sacola está vazia.';
    fb.className = 'form-feedback error';
    return;
  }

  if (!currentUser) {
    fb.innerHTML = `É necessário ter uma conta cadastrada e estar conectado para concluir a compra. <button class="btn-link" onclick="navigateTo('conta')">Acessar ou Cadastrar Conta →</button>`;
    fb.className = 'form-feedback error';
    return;
  }

  const email = document.getElementById('entrega-email').value.trim();
  const phone = document.getElementById('entrega-telefone').value.trim();
  if (!email && !phone) {
    fb.textContent = 'Informe pelo menos um meio de contato: E-mail ou Telefone.';
    fb.className = 'form-feedback error';
    return;
  }

  const addr = getCurrentCheckoutAddress();
  if (!addr.streetNumber || !addr.city || !addr.state) {
    fb.textContent = 'Preencha o endereço completo (País/Estado/Cidade ou CEP, e Rua e Número).';
    fb.className = 'form-feedback error';
    return;
  }

  if (
    currentUser.address &&
    currentUser.address.streetNumber &&
    addressWasModifiedInCheckout &&
    currentUser.askAddressUpdate !== false
  ) {
    pendingAddressSnapshot = addr;
    document.getElementById('aviso-atualizar-endereco').classList.remove('hidden');
    fb.textContent = 'Confirme acima se deseja salvar o novo endereço na sua conta antes de concluir.';
    fb.className = 'form-feedback';
    return;
  }

  if (!currentUser.address || !currentUser.address.streetNumber) {
    currentUser.address = addr;
  }

  completeOrderCreation();
}

function completeOrderCreation() {
  const fb = document.getElementById('retorno-finalizacao');
  const firstItem = bag[0];
  const prod = PRODUCTS.find(p => p.id === firstItem.productId);

  orders.unshift({
    id: `PED-${Math.floor(1000 + Math.random() * 9000)}`,
    date: new Date().toLocaleDateString('pt-BR'),
    productId: prod.id,
    productName: prod.name,
    color: firstItem.color,
    total: prod.price * firstItem.qty,
    status: 'Em Transporte',
    userRating: 0,
    userComment: ''
  });

  bag = [];
  updateBagBadge();
  fb.textContent = 'Pedido concluído com sucesso! Redirecionando para a Área do Cliente...';
  fb.className = 'form-feedback success';

  setTimeout(() => {
    fb.textContent = '';
    navigateTo('conta');
  }, 1200);
}

/* ==========================================================================
   TELA 6: ÁREA DO CLIENTE
========================================================================== */
function switchAuthMode(mode) {
  document.getElementById('caixa-entrar').classList.toggle('hidden', mode !== 'login');
  document.getElementById('caixa-cadastrar').classList.toggle('hidden', mode !== 'register');
  document.getElementById('caixa-esqueci-senha').classList.toggle('hidden', mode !== 'forgot');

  document.getElementById('aba-entrar').classList.toggle('active', mode === 'login');
  document.getElementById('aba-cadastrar').classList.toggle('active', mode === 'register');

  if (mode === 'forgot') {
    document.getElementById('esqueci-passo-1').classList.remove('hidden');
    document.getElementById('esqueci-passo-2').classList.add('hidden');
    document.getElementById('esqueci-passo-3').classList.add('hidden');
    document.getElementById('retorno-esqueci-senha').textContent = '';
  }
}

document.getElementById('formulario-entrar').addEventListener('submit', (e) => {
  e.preventDefault();
  const id = document.getElementById('entrar-identificador').value.trim();
  const pass = document.getElementById('entrar-senha').value;
  const fb = document.getElementById('retorno-entrar');

  const user = users.find(u => (u.email === id || u.phone === id) && u.password === pass);
  if (!user) {
    fb.textContent = 'Credenciais inválidas. Verifique seu e-mail/telefone e senha.';
    fb.className = 'form-feedback error';
    return;
  }

  currentUser = user;
  fb.textContent = '';
  renderAccountView();
});

function sendRecoveryCode(isResend = false) {
  const id = document.getElementById('esqueci-identificador').value.trim();
  const fb = document.getElementById('retorno-esqueci-senha');

  const user = users.find(u => u.email === id || u.phone === id);
  if (!user) {
    fb.textContent = 'Nenhuma conta encontrada com este e-mail ou telefone.';
    fb.className = 'form-feedback error';
    return;
  }

  recoveryTargetUser = user;
  generatedRecoveryCode = String(Math.floor(1000 + Math.random() * 9000));
  document.getElementById('dica-codigo-simulado').textContent = generatedRecoveryCode;

  document.getElementById('esqueci-passo-1').classList.add('hidden');
  document.getElementById('esqueci-passo-2').classList.remove('hidden');
  document.getElementById('botao-reenviar-codigo').classList.add('hidden');

  fb.textContent = isResend
    ? 'Um novo código foi enviado para seu contato.'
    : 'Código de verificação enviado!';
  fb.className = 'form-feedback success';
}

function verifyRecoveryCode() {
  const typedCode = document.getElementById('campo-codigo-verificacao').value.trim();
  const fb = document.getElementById('retorno-esqueci-senha');

  if (typedCode !== generatedRecoveryCode) {
    fb.textContent = 'Código incorreto. Tente novamente ou solicite o reenvio.';
    fb.className = 'form-feedback error';
    document.getElementById('botao-reenviar-codigo').classList.remove('hidden');
    return;
  }

  fb.textContent = '';
  document.getElementById('esqueci-passo-2').classList.add('hidden');
  document.getElementById('esqueci-passo-3').classList.remove('hidden');
}

function confirmNewPassword() {
  const p1 = document.getElementById('nova-senha').value;
  const p2 = document.getElementById('confirmar-nova-senha').value;
  const fb = document.getElementById('retorno-esqueci-senha');

  if (p1.length < 4 || p1 !== p2) {
    fb.textContent = 'As senhas devem coincidir e ter ao menos 4 caracteres.';
    fb.className = 'form-feedback error';
    return;
  }

  if (recoveryTargetUser) {
    recoveryTargetUser.password = p1;
  }

  alert('Senha redefinida com sucesso! Faça login com sua nova senha.');
  switchAuthMode('login');
}

document.getElementById('formulario-cadastrar').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('cadastro-nome').value.trim();
  const email = document.getElementById('cadastro-email').value.trim();
  const phone = document.getElementById('cadastro-telefone').value.trim();
  const pass = document.getElementById('cadastro-senha').value;
  const passConfirm = document.getElementById('cadastro-confirmar-senha').value;
  const fb = document.getElementById('retorno-cadastro');

  if (!name) {
    fb.textContent = 'Informe seu nome completo.';
    fb.className = 'form-feedback error';
    return;
  }

  if (!email && !phone) {
    fb.textContent = 'Preencha pelo menos o E-mail ou o Telefone.';
    fb.className = 'form-feedback error';
    return;
  }

  if (pass.length < 4 || pass !== passConfirm) {
    fb.textContent = 'A senha deve ter ao menos 4 caracteres e coincidir com a confirmação.';
    fb.className = 'form-feedback error';
    return;
  }

  const newUser = {
    name,
    email,
    phone,
    password: pass,
    askAddressUpdate: true,
    address: {
      cep: document.getElementById('cadastro-cep').value.trim(),
      country: document.getElementById('cadastro-pais').value,
      state: document.getElementById('cadastro-estado').value.trim(),
      city: document.getElementById('cadastro-cidade').value.trim(),
      streetNumber: document.getElementById('cadastro-rua').value.trim(),
      complement: ''
    }
  };

  users.push(newUser);
  currentUser = newUser;
  fb.textContent = '';
  renderAccountView();
});

function logoutUser() {
  currentUser = null;
  renderAccountView();
}

function renderAccountView() {
  const authContainer = document.getElementById('bloco-autenticacao');
  const dashboard = document.getElementById('painel-cliente');
  const headerLabel = document.getElementById('rotulo-conta-cabecalho');

  if (!currentUser) {
    authContainer.classList.remove('hidden');
    dashboard.classList.add('hidden');
    headerLabel.textContent = 'Conta';
    return;
  }

  authContainer.classList.add('hidden');
  dashboard.classList.remove('hidden');
  headerLabel.textContent = currentUser.name.split(' ')[0];

  document.getElementById('titulo-boas-vindas').textContent = `Olá, ${currentUser.name}`;
  document.getElementById('resumo-contato-usuario').textContent =
    [currentUser.email, currentUser.phone].filter(Boolean).join(' • ');

  renderOrdersList();
}

function createOrderCardHTML(order) {
  const isDelivered = order.status === 'Entregue ✓';
  const starSteps = [1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5];

  return `
    <div class="order-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>Pedido #${order.id}</strong>
        <span class="status-badge ${isDelivered ? 'status-delivered' : 'status-transit'}">${order.status}</span>
      </div>
      <p><strong>${order.productName}</strong> (${order.color})</p>
      <p class="muted-text">Data: ${order.date} • Total: ${formatBRL(order.total)}</p>

      ${isDelivered ? `
        <div class="review-card-inner">
          <label style="font-size:0.84rem;font-weight:600;">Avalie esta peça (1 a 5 estrelas, incluindo meia estrela):</label>
          <div class="half-star-selector">
            ${starSteps.map(val => `
              <button type="button" class="star-step-btn ${order.userRating === val ? 'active' : ''}"
                      onclick="setOrderRating('${order.id}', ${val})">${val} ★</button>
            `).join('')}
          </div>
          <textarea id="comentario-${order.id}" rows="2" placeholder="Comentário opcional sobre a bolsa...">${order.userComment}</textarea>
          <button type="button" class="btn-primary btn-sm mt-1" onclick="submitOrderReview('${order.id}')">Salvar Avaliação</button>
        </div>
      ` : `
        <div class="review-card-locked">
          Formulário de avaliação bloqueado: disponível somente após a confirmação de entrega (<strong>Entregue ✓</strong>).
        </div>
      `}
    </div>
  `;
}

function renderOrdersList() {
  document.getElementById('lista-pedidos-ativos').innerHTML =
    orders.slice(0, 2).map(createOrderCardHTML).join('');

  document.getElementById('lista-todos-pedidos').innerHTML =
    orders.map(createOrderCardHTML).join('');
}

function togglePurchaseHistory() {
  const container = document.getElementById('container-historico-completo');
  container.classList.toggle('hidden');
}

function setOrderRating(orderId, value) {
  const order = orders.find(o => o.id === orderId);
  if (order) {
    order.userRating = value;
    renderOrdersList();
  }
}

function submitOrderReview(orderId) {
  const order = orders.find(o => o.id === orderId);
  if (!order || order.userRating === 0) {
    alert('Selecione uma nota de 1 a 5 estrelas (incluindo meia estrela) antes de salvar.');
    return;
  }

  const commentText = document.getElementById(`comentario-${orderId}`).value.trim();
  order.userComment = commentText;

  const prod = PRODUCTS.find(p => p.id === order.productId);
  if (prod) {
    prod.reviews.unshift({
      author: currentUser.name,
      rating: order.userRating,
      text: commentText
    });
  }

  alert(`Avaliação de ${order.userRating} ★ registrada com sucesso!`);
}

document.getElementById('formulario-contato-conta').addEventListener('submit', (e) => {
  e.preventDefault();
  const subj = document.getElementById('conta-contato-assunto').value.trim();
  const msg = document.getElementById('conta-contato-mensagem').value.trim();
  const fb = document.getElementById('retorno-contato-conta');

  if (!subj || !msg) {
    fb.textContent = 'Preencha o assunto e a mensagem.';
    fb.className = 'form-feedback error';
    return;
  }

  fb.textContent = 'Sua solicitação foi enviada ao Concierge da Prosērpina • PEA.';
  fb.className = 'form-feedback success';
  e.target.reset();
});

/* ==========================================================================
   INICIALIZAÇÃO
========================================================================== */
renderHomeFeatured();
applyCatalogFilters();
updateBagBadge();
toggleRegionModeByCEP();