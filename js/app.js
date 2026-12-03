/* Comportamento compartilhado da demonstração.
   Cada bloco indica a origem na BW: NATIVO (painel), CSS, CÓDIGO (custom.js) ou APP (Aplicativos da BW).
   Na loja real, os blocos NATIVO e APP são renderizados pela própria BW. */

/* ---------- Ícones (SVG próprios, traço fino) ---------- */
const I = {
  busca:'<path d="M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15Zm5.3-2.2L21 21"/>',
  conta:'<path d="M12 12.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9ZM4 21c1.4-3.6 4.4-5.5 8-5.5s6.6 1.9 8 5.5"/>',
  coracao:'<path d="M12 20.5s-7.5-4.6-9-9.4C1.9 7.6 4 4.5 7.3 4.5c2 0 3.6 1.2 4.7 2.9 1.1-1.7 2.7-2.9 4.7-2.9 3.3 0 5.4 3.1 4.3 6.6-1.5 4.8-9 9.4-9 9.4Z"/>',
  sacola:'<path d="M5 8h14l-1 12.5H6L5 8Z"/><path d="M8.5 8V6.5a3.5 3.5 0 0 1 7 0V8"/>',
  menu:'<path d="M3.5 7h17M3.5 12h17M3.5 17h11"/>',
  fechar:'<path d="M6 6l12 12M18 6 6 18"/>',
  mais:'<path d="M12 5v14M5 12h14"/>',
  menos:'<path d="M5 12h14"/>',
  esq:'<path d="M15 5l-7 7 7 7"/>',
  dir:'<path d="M9 5l7 7-7 7"/>',
  seta:'<path d="M4 12h15m-5-5 5 5-5 5"/>',
  caminhao:'<path d="M2.5 6.5h11v9h-11zM13.5 9.5h4l3 3v3h-7"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  cartao:'<rect x="2.5" y="5.5" width="19" height="13" rx="1.5"/><path d="M2.5 9.5h19M6 15h4"/>',
  presente:'<path d="M3.5 9.5h17v3h-17zM5 12.5h14v8H5zM12 9.5v11"/><path d="M12 9.5S10.8 5 8.3 5C6.8 5 6.2 6.9 7.6 7.9 9 8.9 12 9.5 12 9.5Zm0 0s1.2-4.5 3.7-4.5c1.5 0 2.1 1.9.7 2.9-1.4 1-4.4 1.6-4.4 1.6Z"/>',
  pino:'<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21Z"/><circle cx="12" cy="10" r="2.3"/>',
  diamante:'<path d="M6.5 4h11l3.5 5-9 11-9-11 3.5-5Z"/><path d="M3 9h18M9.5 4 8 9l4 11 4-11-1.5-5"/>',
  loja:'<path d="M3.5 9.5 5 4.5h14l1.5 5"/><path d="M3.5 9.5c0 1.6 1.2 2.8 2.8 2.8s2.8-1.2 2.8-2.8c0 1.6 1.3 2.8 2.9 2.8s2.9-1.2 2.9-2.8c0 1.6 1.2 2.8 2.8 2.8s2.8-1.2 2.8-2.8M5 12.2v8.3h14v-8.3M10 20.5v-5h4v5"/>',
  estrela:'<path d="M12 3.5l2.4 5.3 5.6.6-4.2 3.8 1.2 5.6L12 16l-5 2.8 1.2-5.6L4 9.4l5.6-.6L12 3.5Z"/>',
  regua:'<path d="M3 15.5 15.5 3 21 8.5 8.5 21 3 15.5Z"/><path d="M7 11.5l2 2M10 8.5l2 2M13 5.5l2 2"/>',
  calendario:'<rect x="3.5" y="5" width="17" height="15.5" rx="1.5"/><path d="M3.5 10h17M8 3v4M16 3v4M9 14.5l2 2 4-4"/>',
  laco:'<path d="M12 11c-2.5-3.5-7-5-7.8-3.2-.8 1.9 3.5 3.8 7.8 3.2Zm0 0c2.5-3.5 7-5 7.8-3.2.8 1.9-3.5 3.8-7.8 3.2Zm0 0-3 9m3-9 3 9"/>',
  lista:'<path d="M9 6.5h11M9 12h11M9 17.5h11"/><circle cx="4.5" cy="6.5" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="17.5" r="1"/>',
  check:'<path d="M5 12.5l4.2 4.2L19 7"/>',
  escudo:'<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6L12 3Z"/><path d="M8.8 12l2.2 2.2 4.2-4.4"/>',
  troca:'<path d="M4 9h13l-3.5-3.5M20 15H7l3.5 3.5"/>',
  gota:'<path d="M12 3.5s6 6.4 6 10.8a6 6 0 0 1-12 0C6 9.9 12 3.5 12 3.5Z"/>',
  filtro:'<path d="M4 6.5h16M7 12h10M10 17.5h4"/>',
  zap:'<path d="M5.2 18.8 6.3 15A7.6 7.6 0 1 1 9 17.7l-3.8 1.1Z"/><path d="M9.6 9.2c.2-.6.6-.7 1-.7.3 0 .6.8.8 1.3.1.3-.4.8-.5 1 .5 1 1.3 1.8 2.3 2.3.2-.1.7-.6 1-.5.5.2 1.3.5 1.3.8 0 .4-.1.8-.7 1-1.6.6-5.4-2.6-5.2-5.2Z"/>'
};
const ico = (n,c='') => `<svg class="ico ${c}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const brl = v => 'R$ ' + v.toFixed(2).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const $ = (s,c=document) => c.querySelector(s);
const $$ = (s,c=document) => [...c.querySelectorAll(s)];
const porId = id => PRODUTOS.find(p=>p.id===id);
const V = (t,txt) => `<span class="viab ${t}">${txt}</span>`;
const wa = msg => `https://wa.me/${WHATS}?text=${encodeURIComponent(msg)}`;

/* ---------- Cabeçalho e rodapé (na BW são gerados pelo tema) ---------- */
function montarCabecalho(){
  const sub = (titulo,itens) => `<div><h4>${titulo}</h4>${itens.map(i=>`<a href="categoria.html">${i}</a>`).join('')}</div>`;
  const mega = (cols,img,legenda) => `<div class="mega"><div class="mega__in">${cols}<a class="mega__img" href="categoria.html"><img src="${img}" alt="" loading="lazy"><span>${legenda}</span></a></div></div>`;
  const tipos = ['Anéis','Brincos','Colares','Pulseiras','Piercings','Braceletes'];
  $('#cabecalho').innerHTML = `
  <div class="alerta viab-pos" role="region" aria-label="Avisos">${V('n','NATIVO · Alerta')}
    <div class="alerta__trilho">${[0,1].map(()=>`<span>Frete fixo de R$ 9,90 para o estado de SP</span><span>Parcele em até 6x sem juros</span><span>Cupom RADHA10 na primeira compra</span><span>Enviamos de Limeira, SP</span>`).join('')}</div>
  </div>
  <header class="topo">
    <div class="wrap topo__linha">
      <div class="topo__esq">
        <button class="icone-btn menu-btn" aria-label="Abrir menu" data-abre="gaveta">${ico('menu')}</button>
        <button class="icone-btn" aria-label="Buscar" data-busca>${ico('busca')}</button>
      </div>
      <a class="logo" href="index.html" aria-label="Radha, página inicial"><img src="${IMG}template/logo.png" alt="Radha" width="150" height="30"></a>
      <div class="topo__dir">
        <a class="icone-btn so-desk" href="#" aria-label="Minha conta">${ico('conta')}</a>
        <a class="icone-btn" href="#" aria-label="Lista de desejos">${ico('coracao')}</a>
        <button class="icone-btn" aria-label="Abrir sacola" data-abre="sacola">${ico('sacola')}<span class="cont" id="cont-sacola" hidden>0</span></button>
      </div>
    </div>
    <nav aria-label="Categorias"><ul class="menu viab-pos">${V('n','NATIVO · Menu de categorias')}
      <li><a href="categoria.html" class="destaque">Paloma Bernardi</a>${mega(sub('Semijoias',['Anéis','Braceletes','Brincos','Colares','Conjuntos','Piercings','Pulseiras'])+sub('Moissanite',['Anéis','Braceletes','Brincos','Colares','Piercings','Pingentes','Pulseiras'])+'<div></div>',T_IMG+'moissanites-17882837185122.png','Ver a coleção')}</li>
      <li><a href="categoria.html">Semijoias</a>${mega(sub('Por tipo',tipos)+sub('Por ocasião',['Dia a dia','Festa','Presentes'])+'<div></div>',T_IMG+'cla--ssicas-17882838430756.png','Semijoias')}</li>
      <li><a href="categoria.html">Prata 925</a>${mega(sub('Por tipo',['Anéis','Brincos','Colares','Pingentes','Pulseiras'])+'<div></div><div></div>',T_IMG+'prata-925-17882840857224.png','Prata 925')}</li>
      <li><a href="categoria.html">Moissanite</a>${mega(sub('Por tipo',tipos)+'<div></div><div></div>',T_IMG+'best-sellers-17882840565377.png','Moissanite')}</li>
      <li><a href="categoria.html">Coleções</a>${mega(sub('Coleções',['Paloma Bernardi','Pedras Naturais - Nuances'])+'<div></div><div></div>',IMG+'banners/bannermobile-nuances768-960-jpg-1794317481.859.jpeg','Nuances')}</li>
      <li><a href="categoria.html">Acessórios</a></li>
    </ul></nav>
    <div class="busca" id="busca"><div class="wrap"><form role="search" onsubmit="event.preventDefault();location.href='categoria.html'">${ico('busca')}<label class="sr" for="q">Buscar produtos</label><input id="q" placeholder="Busque por anel, colar, moissanite…" autocomplete="off"><button type="button" class="icone-btn" aria-label="Fechar busca" data-busca>${ico('fechar')}</button></form></div></div>
  </header>
  <aside class="gaveta" id="gaveta" aria-label="Menu">
    <div class="gaveta__topo"><img src="${IMG}template/logo.png" alt="Radha" height="22" style="height:22px;width:auto"><button class="icone-btn" aria-label="Fechar menu" data-fecha>${ico('fechar')}</button></div>
    <details class="destaque"><summary>Paloma Bernardi ${ico('mais')}</summary>
      <details><summary>Semijoias ${ico('mais','ico-s')}</summary><div class="lst">${['Anéis','Braceletes','Brincos','Colares','Conjuntos','Piercings','Pulseiras'].map(t=>`<a href="categoria.html">${t}</a>`).join('')}</div></details>
      <details><summary>Moissanite ${ico('mais','ico-s')}</summary><div class="lst">${['Anéis','Braceletes','Brincos','Colares','Piercings','Pingentes','Pulseiras'].map(t=>`<a href="categoria.html">${t}</a>`).join('')}</div></details>
    </details>
    ${['Semijoias','Prata 925','Moissanite'].map(l=>`<details><summary>${l} ${ico('mais')}</summary><div class="lst">${tipos.map(t=>`<a href="categoria.html">${t}</a>`).join('')}</div></details>`).join('')}
    <details><summary>Coleções ${ico('mais')}</summary><div class="lst"><a href="categoria.html">Paloma Bernardi</a><a href="categoria.html">Pedras Naturais - Nuances</a></div></details>
    <details><summary>Acessórios ${ico('mais')}</summary><div class="lst"><a href="categoria.html">Ver tudo</a></div></details>
    <div class="gaveta__pe"><a href="#">${ico('conta')} Entrar ou criar conta</a><a href="${wa('Olá! Quero comprar no atacado da Radha.')}" target="_blank" rel="noopener">${ico('loja')} Atacado</a><a href="${wa('Olá! Quero ser revendedora Radha.')}" target="_blank" rel="noopener">${ico('diamante')} Seja revendedora</a></div>
  </aside>`;
}

function montarRodape(){
  $('#rodape').innerHTML = `
  <footer class="rodape viab-pos">${V('n','NATIVO · Rodapé')}
    <div class="wrap">
      <div class="rodape__grade">
        <div class="rodape__marca"><img src="${IMG}template/logo.png" alt="Radha" width="140" height="28"><p>Semijoias, prata 925 e moissanite. Brilho que se reconhece.</p></div>
        <div><h4>Comprar</h4><a href="categoria.html">Paloma Bernardi</a><a href="categoria.html">Semijoias</a><a href="categoria.html">Prata 925</a><a href="categoria.html">Moissanite</a><a href="categoria.html">Coleções</a></div>
        <div><h4>Ajuda</h4><a href="#">Como comprar</a><a href="#">Política de entrega</a><a href="#">Trocas e devoluções</a><a href="#">Política de privacidade</a><a href="${wa('Olá! Quero comprar no atacado da Radha.')}" target="_blank" rel="noopener">Atacado e revenda</a></div>
        <div><h4>Contato</h4><a href="tel:+5519999899057">(19) 99989-9057</a><a href="${wa('Olá!')}" target="_blank" rel="noopener">WhatsApp (19) 99681-0280</a><a href="mailto:radha@radhajoias.com">radha@radhajoias.com</a><a>Segunda a sexta, 8h30 às 18h</a>
          <div class="pagamentos"><span>Pix</span><span>Visa</span><span>Mastercard</span><span>Elo</span><span>Amex</span></div></div>
      </div>
      <div class="rodape__base"><span>© 2026 Radha Ltda · CNPJ 64.777.827/0001-99 · Limeira, SP</span><a href="relatorio.html" style="display:inline;color:inherit;text-decoration:underline">Relatório da proposta</a></div>
    </div>
  </footer>
  <a class="zap" href="${wa('Olá!')}" target="_blank" rel="noopener" aria-label="Falar no WhatsApp">${ico('zap')}</a>
  <div class="b2b-flut" id="b2b">
    <div class="b2b-flut__menu"><a href="${wa('Olá! Quero comprar no atacado da Radha.')}" target="_blank" rel="noopener">${ico('loja')}<span>Comprar no atacado<small>Condições para lojistas</small></span></a><a href="${wa('Olá! Quero ser revendedora Radha.')}" target="_blank" rel="noopener">${ico('diamante')}<span>Ser revendedora<small>Venda Radha com margem</small></span></a></div>
    <button class="b2b-flut__btn" aria-expanded="false" aria-controls="b2b">${ico('loja','ico-s')}<span>Atacado<span class="txt-long"> e revenda</span></span></button>
    <button class="b2b-flut__x" aria-label="Fechar atalho de atacado">${ico('fechar','ico-s')}</button>
  </div>
  <div class="ferramentas"><span class="opcao-selo">Opção 2</span><a href="relatorio.html">Relatório</a><button id="btn-pop">Ver popup</button></div>
  <div class="veu" id="veu"></div>
  <aside class="sacola" id="sacola" aria-label="Sacola">
    <div class="sacola__topo"><h3>Sua sacola</h3><button class="icone-btn" aria-label="Fechar sacola" data-fecha>${ico('fechar')}</button></div>
    <div class="sacola__itens viab-pos" id="sacola-itens"></div>
    <div class="sacola__pe">
      <div class="campo-acao"><label class="sr" for="cep">CEP</label><input id="cep" inputmode="numeric" placeholder="Digite seu CEP"><button onclick="avisar('O frete aparece aqui com o prazo de entrega')">Calcular</button></div>
      <div class="campo-acao"><label class="sr" for="cupom">Cupom</label><input id="cupom" placeholder="Cupom de desconto"><button onclick="avisar('Cupom aplicado no carrinho')">Aplicar</button></div>
      <div class="total"><span>Subtotal</span><strong id="subtotal">R$ 0,00</strong></div>
      <button class="btn btn--cheio" onclick="avisar('Aqui segue para o checkout da BW')">Finalizar compra</button>
    </div>
  </aside>
  <div class="aviso" id="aviso" role="status" aria-live="polite"></div>
  <div class="janela" id="janela-rapida" role="dialog" aria-modal="true" aria-label="Compra rápida"><div class="janela__caixa rapida" id="rapida"></div></div>
  <div class="janela" id="janela-pop" role="dialog" aria-modal="true" aria-label="Cadastro com cupom">
    <div class="janela__caixa pop viab-pos">${V('i','APP · Popup e Newsletter')}
      <button class="fechar" aria-label="Fechar" data-fecha-janela>${ico('fechar')}</button>
      <div class="pop__img"><img src="assets/img/natal-paloma-mobile.jpg" alt=""></div>
      <form class="pop__corpo" id="pop-form">
        <h3>Ganhe desconto na primeira compra</h3>
        <p>Deixe seu contato e receba o cupom agora. Você também fica sabendo dos lançamentos antes.</p>
        <label class="sr" for="pn">Nome</label><input class="input" id="pn" placeholder="Nome" required>
        <label class="sr" for="pe">E-mail</label><input class="input" id="pe" type="email" placeholder="E-mail" required>
        <label class="sr" for="pt">WhatsApp</label><input class="input" id="pt" inputmode="tel" placeholder="WhatsApp">
        <button class="btn btn--paloma">Quero meu cupom</button>
        <button type="button" class="nao" data-fecha-janela>Agora não</button>
      </form>
    </div>
  </div>`;
}

/* ---------- Card de produto ---------- */
function card(p,{rapida=true}={}){
  const selo = p.paloma ? '<span class="selo selo--paloma">Paloma Bernardi</span>' : p.novo ? '<span class="selo">Novo</span>' : p.oferta ? '<span class="selo">Oferta</span>' : '';
  return `<article class="card">
    <a class="card__foto viab-pos" href="produto.html?id=${p.id}">${selo}<img class="pri" src="${p.img}" alt="${p.nome}" loading="lazy" width="600" height="750"></a>
    <button class="icone-btn card__fav ${fav.has(p.id)?'on':''}" aria-label="Salvar ${p.nome} na lista de desejos" aria-pressed="${fav.has(p.id)}" data-fav="${p.id}">${ico('coracao','ico-s')}</button>
    ${rapida?`<button class="card__compra" data-rapida="${p.id}">Adicionar à sacola</button>`:''}
    <div class="card__info"><a href="produto.html?id=${p.id}" class="card__nome">${p.nome}</a><div class="card__linha">${p.linha}</div>
      <div class="card__preco">${p.oferta?`<s>${brl(p.preco*1.25)}</s>`:''}${brl(p.preco)}</div><div class="card__parc">ou 3x de ${brl(p.preco/3)} sem juros</div></div>
  </article>`;
}

/* ---------- Estado ---------- */
const fav = new Set(JSON.parse(sessionStorage.getItem('fav')||'[]'));
let sacola = JSON.parse(sessionStorage.getItem('sacola')||'{}');
let descontoJunto = +sessionStorage.getItem('dj')||0;
const salvar = () => {try{sessionStorage.setItem('sacola',JSON.stringify(sacola));sessionStorage.setItem('fav',JSON.stringify([...fav]));sessionStorage.setItem('dj',descontoJunto)}catch(e){}};

function renderSacola(){
  const ids = Object.keys(sacola); let sub=0, n=0;
  const itens = ids.map(id=>{const p=porId(id),q=sacola[id];sub+=p.preco*q;n+=q;return `<div class="item"><img src="${p.img}" alt=""><div><div>${p.nome}</div><div class="rotulo">${p.linha}</div><div class="qtd"><button aria-label="Diminuir" data-q="${id}" data-d="-1">${ico('menos','ico-s')}</button><span>${q}</span><button aria-label="Aumentar" data-q="${id}" data-d="1">${ico('mais','ico-s')}</button></div></div><div style="text-align:right"><div>${brl(p.preco*q)}</div><button class="item__rem" data-q="${id}" data-d="-99">Remover</button></div></div>`}).join('');
  const sug = PRODUTOS.find(p=>!sacola[p.id]&&p.mais) || PRODUTOS.find(p=>!sacola[p.id]);
  $('#sacola-itens').innerHTML = V('n','NATIVO · Minicarrinho') + (ids.length ? itens : '<div class="sacola__vazia"><h4>Sua sacola está vazia</h4><p>Explore a coleção e adicione as peças que você quer levar.</p></div>')
    + `<div class="sugere"><p>Combina com você</p><div class="sugere__item"><img src="${sug.img}" alt=""><div>${sug.nome}<br><b>${brl(sug.preco)}</b></div><button class="btn btn--linha" style="min-height:36px;padding:0 12px" data-add="${sug.id}">Adicionar</button></div></div>`;
  if(!ids.length) descontoJunto=0;
  $('#subtotal').textContent = brl(Math.max(0,sub-descontoJunto));
  const c=$('#cont-sacola'); c.textContent=n; c.hidden=!n;
  salvar();
}
function adicionar(id,q=1,silencioso){sacola[id]=(sacola[id]||0)+q;renderSacola();if(!silencioso){const p=porId(id);avisar(`<img src="${p.img}" alt=""><div><strong>Adicionado à sacola</strong>${p.nome}</div>`,true)}}
let tAviso;function avisar(html,rico){const a=$('#aviso');a.innerHTML=rico?html:`<div>${html}</div>`;a.classList.add('on');clearTimeout(tAviso);tAviso=setTimeout(()=>a.classList.remove('on'),2800)}

/* ---------- Abrir e fechar painéis ---------- */
function abrir(id){$('#'+id).classList.add('aberta');$('#veu').classList.add('ativo');document.body.style.overflow='hidden'}
function fecharTudo(){$$('.gaveta,.sacola,.filtros').forEach(e=>e.classList.remove('aberta'));$('#veu').classList.remove('ativo');document.body.style.overflow=''}
function janela(id,on=true){$('#'+id).classList.toggle('on',on);document.body.style.overflow=on?'hidden':''}

function compraRapida(id){
  const p=porId(id); let q=1; const aro = p.tipo==='anel';
  $('#rapida').innerHTML = `<button class="fechar" aria-label="Fechar" data-fecha-janela>${ico('fechar')}</button>${V('n','NATIVO · Compra rápida')}
    <div class="rapida__cab"><img src="${p.img}" alt=""><div><h4>${p.nome}</h4><div class="rotulo">${p.linha}</div><b>${brl(p.preco)}</b></div></div>
    ${aro?`<span class="rotulo">Aro</span><div class="opcoes" role="radiogroup">${[12,14,16,18,20].map((a,i)=>`<button class="opcao ${i===1?'sel':''}" role="radio" aria-checked="${i===1}">${a}</button>`).join('')}</div>`:''}
    <span class="rotulo">Quantidade</span><div class="qtd" style="margin:6px 0 18px"><button aria-label="Diminuir" id="rq-">${ico('menos','ico-s')}</button><span id="rq">1</span><button aria-label="Aumentar" id="rq+">${ico('mais','ico-s')}</button></div>
    <button class="btn btn--cheio" style="width:100%" id="rq-ok">Adicionar à sacola</button>`;
  $('#rq-').onclick=()=>{q=Math.max(1,q-1);$('#rq').textContent=q};$('#rq\\+').onclick=()=>{q++;$('#rq').textContent=q};
  $$('.opcao',$('#rapida')).forEach(b=>b.onclick=()=>{$$('.opcao',$('#rapida')).forEach(x=>{x.classList.remove('sel');x.setAttribute('aria-checked','false')});b.classList.add('sel');b.setAttribute('aria-checked','true')});
  $('#rq-ok').onclick=()=>{adicionar(id,q);janela('janela-rapida',false)};
  janela('janela-rapida');
}

/* ---------- Popup (app Popup e Newsletter: tempo para exibir + "exibir quando o mouse sair da tela") ---------- */
function prepararPopup(){
  let visto=false; try{visto=sessionStorage.getItem('pop')}catch(e){}
  const mostrar=()=>{if(visto)return;visto=1;try{sessionStorage.setItem('pop',1)}catch(e){}janela('janela-pop')};
  document.addEventListener('mouseout',e=>{if(!e.relatedTarget&&e.clientY<8)mostrar()});
  setTimeout(mostrar,25000);
  $('#pop-form').addEventListener('submit',e=>{e.preventDefault();e.target.innerHTML=`<h3>Seu cupom chegou</h3><p>Use na primeira compra, direto no carrinho.</p><div class="cupom">RADHA10</div><button type="button" class="btn btn--cheio" data-fecha-janela>Ver a coleção</button>`});
}

/* ---------- Eventos globais ---------- */
function ligarEventos(){
  document.addEventListener('click',e=>{
    const t=e.target.closest('button,a'); if(!t) return;
    if(t.dataset.abre){e.preventDefault();abrir(t.dataset.abre);if(t.dataset.abre==='sacola')renderSacola()}
    else if(t.hasAttribute('data-fecha')) fecharTudo();
    else if(t.hasAttribute('data-fecha-janela')) $$('.janela').forEach(j=>{j.classList.remove('on');document.body.style.overflow=''});
    else if(t.hasAttribute('data-busca')){$('#busca').classList.toggle('aberta');if($('#busca').classList.contains('aberta'))$('#q').focus()}
    else if(t.dataset.fav){const id=t.dataset.fav;fav.has(id)?fav.delete(id):fav.add(id);$$(`[data-fav="${id}"]`).forEach(b=>{b.classList.toggle('on',fav.has(id));b.setAttribute('aria-pressed',fav.has(id))});salvar();avisar(fav.has(id)?'Salvo na lista de desejos':'Removido da lista de desejos')}
    else if(t.dataset.rapida) compraRapida(t.dataset.rapida);
    else if(t.dataset.add) adicionar(t.dataset.add);
    else if(t.dataset.q){const id=t.dataset.q;sacola[id]+=+t.dataset.d;if(sacola[id]<=0)delete sacola[id];renderSacola()}
  });
  $('#veu').onclick=fecharTudo;
  $$('.janela').forEach(j=>j.addEventListener('click',e=>{if(e.target===j){j.classList.remove('on');document.body.style.overflow=''}}));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){fecharTudo();$$('.janela').forEach(j=>j.classList.remove('on'));document.body.style.overflow=''}});
  const b2b=$('#b2b');
  $('.b2b-flut__btn').onclick=()=>{const on=b2b.classList.toggle('on');$('.b2b-flut__btn').setAttribute('aria-expanded',on)};
  $('.b2b-flut__x').onclick=()=>b2b.remove();
  $('#btn-pop').onclick=()=>janela('janela-pop');
}

/* trilhos com setas */
function ligarSetas(){
  $$('[data-trilho]').forEach(b=>b.onclick=()=>{const r=$('#'+b.dataset.trilho);r.scrollBy({left:(+b.dataset.dir)*r.clientWidth*.9,behavior:'smooth'})});
}

/* ---------- Início ---------- */
montarCabecalho(); montarRodape(); ligarEventos(); renderSacola(); prepararPopup();
