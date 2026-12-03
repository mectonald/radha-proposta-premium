/* Dados da demonstração.
   Produtos, preços e imagens vêm do site atual da Radha (radhajoias.com.br) e do
   servidor de imagens da BW. Na loja real, tudo isto é gerado pela BW a partir do
   cadastro: nada aqui substitui o catálogo. */
const IMG = 'https://radhajoias.bwimg.com.br/radhajoias/';
const P_IMG = IMG + 'produtos/';
const T_IMG = IMG + 'template/1776887393_';

const BANNERS = [
  {d:'assets/img/natal-paloma-desktop.jpg', m:'assets/img/natal-paloma-mobile.jpg', alt:'Natal com Paloma Bernardi', link:'categoria.html'},
  {d:IMG+'banners/bannersite-nuances1920-600-jpg-1794317467.2675.jpeg', m:IMG+'banners/bannermobile-nuances768-960-jpg-1794317481.859.jpeg', alt:'Coleção Nuances, pedras naturais', link:'categoria.html'},
  {d:IMG+'banners/bannersite-frete-fixo-desktop-1920x600-jpg-1795024372.2932.jpeg', m:IMG+'banners/banner-frete-fixo-mobile-vertical-768x960-jpg-1795024394.3166.jpeg', alt:'Frete fixo de R$ 9,90 para o estado de São Paulo', link:'categoria.html'}
];

const PRODUTOS = [
  ['co1','Colar entrelaçado com zircônia','Semijoia','colar','colar-entrelacado-com-zirconia-semijoias-1796154354.8124.jpg',719.90,{paloma:1}],
  ['co2','Colar cordão baiano cravejado','Semijoia','colar','colar-cordao-baiano-cravejado-semijoias-1796220020.2745.jpg',999.90,{paloma:1}],
  ['br1','Brinco entrelaçado zircônia','Semijoia','brinco','brinco-entrelacado-zirconia-semijoias-1796222335.0846.jpg',379.90,{paloma:1}],
  ['an1','Anel statement dourado fosco organic','Semijoia','anel','anel-statement-dour-fosco-organic-semijoias-1791567913.5241.jpg',195.00,{paloma:1}],
  ['pu1','Pulseira capri','Semijoia','pulseira','pulseira-capri-1789156512.9347.jpg',369.90,{paloma:1}],
  ['co3','Colar pingente duplo redondo','Semijoia','colar','colar-pingente-duplo-redondo-semijoias-1794843333.2675.jpg',99.80,{paloma:1}],
  ['pu2','Pulseira elo liso','Semijoia','pulseira','pulseira-elo-liso-1789154112.9268.jpg',289.90,{paloma:1}],
  ['br2','Brinco lapidação ilusion','Semijoia','brinco','brinco-lapidacao-ilusion-semijoias-1791475217.348.jpg',49.90,{}],
  ['an2','Anel ajustável zircônia gota','Semijoia','anel','anel-ajustavel-zirconia-gota-1788287119.3195.jpg',79.90,{}],
  ['pi1','Piercing dourado croassan','Semijoia','piercing','piercing-dourado-croassan-semijoias-1791899415.3112.jpg',98.00,{}],
  ['pu3','Pulseira riviera quadrada pedra colorida','Semijoia','pulseira','pulseira-riviera-quadrada-pedra-maior-colorida-1788299413.193.jpg',198.00,{oferta:1}],
  ['an3','Anel coração','Prata 925 com moissanite','anel','anel-coracao-moissanite-6-5x6-5mm-1788278714.5411.jpg',500.00,{novo:1}],
  ['an4','Anel íris','Prata 925 com moissanite','anel','anel-de-moissanite-prata-925-banho-de-ouro-1788278720.3479.jpg',602.00,{novo:1}],
  ['an5','Anel duo orgânico e aparador','Prata 925 com moissanite','anel','anel-duo-organico-e-aparador-moissanite-1788278725.357.jpg',728.00,{novo:1}],
  ['an6','Anel lady','Prata 925 com moissanite','anel','anel-lady-moissanite-1788278725.848.jpg',829.00,{novo:1}],
  ['an7','Anel solitário 5 mm','Prata 925 com moissanite','anel','anel-solitario-5-mm-prata-925-com-moissanite-1788278718.4269.jpg',247.00,{mais:1}],
  ['an8','Anel ponto de luz cravejado','Prata 925 com moissanite','anel','anel-ponto-de-luz-cravejado-4mm-prata925-c-moissanite-1788278724.0275.jpg',690.00,{mais:1}],
  ['an9','Anel capri','Prata 925 com moissanite','anel','anel-moissanite-6x6-prata-925-1788278723.7624.jpg',627.00,{novo:1}],
  ['br3','Brinco argola cinco fileiras meia cravação','Prata 925 com moissanite','brinco','brinco-argola-13mm-cinco-fileiras-meia-cravacao-1-1mm-1788283515.8097.jpg',729.90,{mais:1}],
  ['pu4','Pulseira ajustável com ponto de luz','Prata 925 com moissanite','pulseira','pulseira-ajustavel-com-ponto-de-luz-em-moissanite-1788299114.6421.jpg',229.80,{mais:1}],
  ['co4','Colar de cruz','Prata 925 com moissanite','colar','colar-de-cruz-2-5mm-prata925-c-moissanite-1788360612.658.jpg',399.80,{mais:1}]
].map(([id,nome,linha,tipo,img,preco,f])=>({id,nome,linha,tipo,img:P_IMG+img,preco,...f}));

const CATEGORIAS_DESTAQUE = [
  {img:T_IMG+'4-17956075697927.png', nome:'Colares', sub:'Do ponto de luz ao statement', alto:true},
  {img:T_IMG+'6-17956076076555.png', nome:'Brincos', sub:'Argolas, ear cuffs e piercings'},
  {img:T_IMG+'1-17956074727596.png', nome:'Anéis', sub:'Solitários e empilháveis'},
  {img:T_IMG+'5-17956075898212.png', nome:'Pulseiras', sub:'Rivieras e elos'},
  {img:T_IMG+'3-17956075489855.png', nome:'Braceletes', sub:'Peças de presença'}
];

const LINHAS = [
  {img:T_IMG+'moissanites-17882837185122.png', nome:'Moissanite', txt:'Pedra de brilho intenso, cravada em prata 925. Para quem quer uma peça que dure.'},
  {img:T_IMG+'prata-925-17882840857224.png', nome:'Prata 925', txt:'Prata de lei com acabamento polido. Peças leves para usar todos os dias.'},
  {img:T_IMG+'cla--ssicas-17882838430756.png', nome:'Semijoias', txt:'Banho de ouro ou ródio, com o desenho das tendências da estação, para usar e combinar todo dia.'}
];

/* Compre Junto: no painel da BW, cada produto recebe as peças e o desconto
   (Cadastro do produto › Comprar Junto). Aqui reproduzimos essa configuração. */
const COMPRE_JUNTO = {an3:['br3','co4'],an7:['pu4','co4'],co1:['br1','an1'],co2:['br1','pu2'],an6:['br3','pu4'],padrao:['br3','pu4']};
const DESCONTO_JUNTO = 10;

const WHATS = '5519996810280';
