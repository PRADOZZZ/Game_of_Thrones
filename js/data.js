/* Conteúdo do site. Datas: a.C. = antes da Conquista de Aegon, d.C. = depois dela. */
window.GOT = {};

GOT.timeline = [
  { date: '~12.000 a.C.', title: 'A chegada dos Primeiros Homens', glyph: 'tree',
    text: 'Vindos de Essos pela antiga ponte de terra, os Primeiros Homens entram em Westeros e entram em guerra com os Filhos da Floresta.',
    more: 'A guerra durou séculos e só terminou com o Pacto da Ilha das Faces: os homens ficariam com as terras abertas e os Filhos da Floresta, com as matas profundas. Os represeiros de rosto entalhado são desse tempo.' },
  { date: '~8.000 a.C.', title: 'A Longa Noite', glyph: 'moon',
    text: 'Um inverno que durou uma geração inteira. Os Outros desceram do extremo norte e quase acabaram com os vivos.',
    more: 'Na Batalha pela Alvorada, Primeiros Homens e Filhos da Floresta lutaram juntos e empurraram os Outros de volta para o gelo. A Patrulha da Noite nasce dessa vitória, com o juramento de guardar o reino dos homens.' },
  { date: '~8.000 a.C.', title: 'A construção da Muralha', glyph: 'wall',
    text: 'Bran, o Construtor, ergue a Muralha: cerca de 480 quilômetros de gelo, com mais de 200 metros de altura.',
    more: 'A lenda diz que gigantes ajudaram a erguer os blocos e que os Filhos da Floresta teceram feitiços no gelo, para que os Outros não pudessem passar. O mesmo Bran teria fundado Winterfell, a sede da Casa Stark.' },
  { date: '~6.000 a.C.', title: 'A chegada dos Ândalos', glyph: 'star',
    text: 'Os Ândalos atravessam o Mar Estreito trazendo ferro, cavalaria e a Fé dos Sete, e conquistam quase todo o sul.',
    more: 'Só o Norte resistiu, e por isso os Stark continuam sendo uma casa dos Primeiros Homens que reza aos deuses antigos. Os Lannister, os Arryn e muitas outras casas do sul se misturaram com os Ândalos ou descendem deles.' },
  { date: '1 d.C.', title: 'A Conquista de Aegon', glyph: 'crown',
    text: 'Aegon Targaryen e suas irmãs, Visenya e Rhaenys, conquistam seis dos Sete Reinos com três dragões.',
    more: 'Balerion, o Terror Negro, derreteu Harrenhal com seus donos dentro. Aegon mandou forjar o Trono de Ferro com as espadas dos inimigos rendidos, e o calendário de Westeros passou a ser contado a partir da sua coroação. Dorne só se juntou ao reino quase dois séculos depois, por casamento.' },
  { date: '129–131 d.C.', title: 'A Dança dos Dragões', glyph: 'flames',
    text: 'Uma guerra civil entre os Targaryen: Rhaenyra e seu meio-irmão Aegon II disputam o trono. Dragão contra dragão.',
    more: 'Vhagar, Caraxes, Syrax e Meleys morreram nos céus e nas batalhas. A guerra matou a maior parte dos dragões, e o último deles morreu poucas décadas depois. Os Targaryen continuaram no trono, mas nunca mais com o mesmo poder.' },
  { date: '282–283 d.C.', title: 'A Rebelião de Robert', glyph: 'hammer',
    text: 'Robert Baratheon, Eddard Stark e Jon Arryn se levantam contra o Rei Louco, Aerys II Targaryen.',
    more: 'A guerra começa quando Aerys executa o pai e o irmão de Eddard. Robert vence a Batalha dos Sinos e mata Rhaegar no Tridente. Em Porto Real, Jaime Lannister mata Aerys, que planejava queimar a cidade com fogovivo, e ganha o apelido de Regicida.' },
  { date: '298 d.C.', title: 'Eddard Stark vira Mão do Rei', glyph: 'pin',
    text: 'Depois da morte de Jon Arryn, Robert vai a Winterfell e chama Eddard para ser sua Mão. É aqui que a série começa.',
    more: 'Em Porto Real, Eddard descobre que os filhos de Cersei não são de Robert, e sim de Jaime. O segredo custa a vida dele e acende a guerra que vem a seguir.' },
  { date: '298–300 d.C.', title: 'A Guerra dos Cinco Reis', glyph: 'swords',
    text: 'Joffrey, Robb, Stannis, Renly e Balon disputam a coroa, enquanto o inverno e os Outros chegam pelo norte.',
    more: 'Do outro lado do mar, Daenerys choca três dragões e começa sua volta a Westeros. Na série, a guerra termina com a queda dos Outros em Winterfell, a destruição de Porto Real e Bran Stark escolhido rei dos Seis Reinos.' }
];

GOT.houses = [
  { id: 'stark', name: 'Stark', motto: 'O Inverno Está Chegando', seat: 'Winterfell', region: 'Norte',
    sigil: 'Um lobo gigante cinzento num campo branco.',
    story: 'A casa mais antiga do Norte, descendente dos Primeiros Homens. Rezam aos deuses antigos diante do represeiro de Winterfell e guardam o Norte há oito mil anos.',
    people: 'Eddard, Catelyn, Robb, Sansa, Arya, Bran, Rickon e Jon Snow' },
  { id: 'lannister', name: 'Lannister', motto: 'Ouça-me Rugir!', seat: 'Rochedo Casterly', region: 'Oeste',
    sigil: 'Um leão dourado num campo vermelho.',
    story: 'A família mais rica dos Sete Reinos, dona das minas de ouro do Oeste. "Um Lannister sempre paga suas dívidas" não é o lema, mas é o ditado mais famoso deles.',
    people: 'Tywin, Cersei, Jaime e Tyrion' },
  { id: 'targaryen', name: 'Targaryen', motto: 'Fogo e Sangue', seat: 'Pedra do Dragão', region: 'Mar Estreito',
    sigil: 'Um dragão vermelho de três cabeças num campo negro.',
    story: 'Os senhores dos dragões, últimos sobreviventes da Velha Valíria. Governaram Westeros por quase trezentos anos, do Trono de Ferro que eles mesmos forjaram.',
    people: 'Aegon, Rhaenyra, Aerys II, Rhaegar, Viserys e Daenerys' },
  { id: 'greyjoy', name: 'Greyjoy', motto: 'Nós Não Semeamos', seat: 'Pyke', region: 'Ilhas de Ferro',
    sigil: 'Uma lula gigante dourada num campo negro.',
    story: 'Saqueadores do mar que vivem pelo "preço de ferro": o que se toma pela força vale mais do que o que se compra. Seguem o Deus Afogado.',
    people: 'Balon, Theon, Yara (Asha nos livros) e Euron' },
  { id: 'baratheon', name: 'Baratheon', motto: 'Nossa é a Fúria', seat: 'Ponta Tempestade', region: 'Terras da Tempestade',
    sigil: 'Um veado coroado negro num campo dourado.',
    story: 'A casa mais jovem entre as grandes, fundada por Orys Baratheon, meio-irmão de Aegon, o Conquistador. Chegou ao trono com Robert depois da rebelião.',
    people: 'Robert, Stannis e Renly' },
  { id: 'tyrell', name: 'Tyrell', motto: 'Crescendo Fortes', seat: 'Jardim de Cima', region: 'Campina',
    sigil: 'Uma rosa dourada num campo verde.',
    story: 'Senhores da Campina, a terra mais fértil do reino. Alimentam exércitos e fazem política com casamentos, sob o olhar afiado de Olenna, a Rainha dos Espinhos.',
    people: 'Mace, Olenna, Margaery e Loras' },
  { id: 'martell', name: 'Martell', motto: 'Insubmissos, Não Curvados, Não Quebrados', seat: 'Lançassolar', region: 'Dorne',
    sigil: 'Um sol vermelho atravessado por uma lança dourada.',
    story: 'Dorne foi o único reino que Aegon não conseguiu conquistar com fogo. Os Martell só se juntaram ao Trono de Ferro por casamento, e guardam suas próprias leis.',
    people: 'Doran, Oberyn, Elia e Arianne' },
  { id: 'arryn', name: 'Arryn', motto: 'Tão Alto Como a Honra', seat: 'Ninho da Águia', region: 'Vale de Arryn',
    sigil: 'Uma lua e um falcão brancos num campo azul.',
    story: 'Reis da Montanha e do Vale antes da Conquista. O Ninho da Águia fica no alto de um pico e tem uma porta da lua que dá para o vazio.',
    people: 'Jon, Lysa e Robin' },
  { id: 'tully', name: 'Tully', motto: 'Família, Dever, Honra', seat: 'Correrrio', region: 'Terras Fluviais',
    sigil: 'Uma truta prateada saltando sobre listras azuis e vermelhas.',
    story: 'Senhores das Terras Fluviais, cortadas pelo Tridente. Pelos casamentos de Catelyn com Eddard e de Lysa com Jon Arryn, ligam o Norte ao Vale.',
    people: 'Hoster, Catelyn, Lysa, Edmure e Brynden, o Peixe Negro' }
];

/* Mapa: coordenadas no viewBox 1000 x 800 */
GOT.places = [
  { id: 'alem', name: 'Além da Muralha', region: 'Terras do eterno inverno', x: 215, y: 62, text: 'Florestas, gelo e o povo livre, que os do sul chamam de selvagens. Mais ao norte ficam os Outros.' },
  { id: 'castelo-negro', name: 'Castelo Negro', region: 'A Muralha', x: 232, y: 122, text: 'A sede da Patrulha da Noite, ao pé da Muralha. Foi aqui que Jon Snow fez o seu juramento.' },
  { id: 'winterfell', name: 'Winterfell', region: 'Norte · Casa Stark', x: 196, y: 222, text: 'O castelo dos Stark, construído sobre fontes quentes que correm pelas paredes. No centro fica o bosque sagrado, com o seu represeiro.' },
  { id: 'pyke', name: 'Pyke', region: 'Ilhas de Ferro · Casa Greyjoy', x: 44, y: 298, text: 'Um castelo partido em torres sobre rochas no mar, ligadas por pontes que balançam com o vento.' },
  { id: 'correrrio', name: 'Correrrio', region: 'Terras Fluviais · Casa Tully', x: 196, y: 362, text: 'Fica onde dois rios se encontram. Quando as comportas se abrem, o castelo vira uma ilha.' },
  { id: 'ninho', name: 'Ninho da Águia', region: 'Vale · Casa Arryn', x: 296, y: 330, text: 'O castelo mais alto do reino, no topo da Lança do Gigante. Nunca foi tomado à força.' },
  { id: 'rochedo', name: 'Rochedo Casterly', region: 'Oeste · Casa Lannister', x: 92, y: 405, text: 'Um castelo escavado dentro de uma montanha sobre o mar, e a fonte do ouro Lannister.' },
  { id: 'porto-real', name: 'Porto Real', region: 'Terras da Coroa', x: 302, y: 452, text: 'A capital, construída por Aegon na foz do Água Negra. Ali ficam a Fortaleza Vermelha e o Trono de Ferro.' },
  { id: 'pedra', name: 'Pedra do Dragão', region: 'Mar Estreito · Casa Targaryen', x: 384, y: 430, text: 'Uma ilha vulcânica, antiga fortaleza Targaryen. Foi daqui que Aegon partiu para a Conquista.' },
  { id: 'jardim', name: 'Jardim de Cima', region: 'Campina · Casa Tyrell', x: 160, y: 522, text: 'Um castelo de muralhas brancas cercado de jardins, no coração da terra mais fértil do reino.' },
  { id: 'ponta', name: 'Ponta Tempestade', region: 'Terras da Tempestade · Casa Baratheon', x: 344, y: 548, text: 'Uma única torre de pedra que resiste às tempestades do Mar Estreito. Dizem que foi erguida com magia.' },
  { id: 'vilavelha', name: 'Vilavelha', region: 'Campina', x: 118, y: 604, text: 'A cidade mais antiga de Westeros, onde fica a Cidadela, a escola dos meistres.' },
  { id: 'lancassolar', name: 'Lançassolar', region: 'Dorne · Casa Martell', x: 318, y: 660, text: 'A sede dos Martell, na costa leste de Dorne, com a Torre da Lança e a cidade de muros de barro aos seus pés.' },
  { id: 'braavos', name: 'Braavos', region: 'Essos · Cidades Livres', x: 668, y: 150, text: 'Cidade de canais, protegida por um Titã de bronze. Lar do Banco de Ferro e da Casa do Preto e Branco, onde Arya treinou.' },
  { id: 'pentos', name: 'Pentos', region: 'Essos · Cidades Livres', x: 626, y: 326, text: 'Cidade de comerciantes. Foi aqui que Daenerys se casou com Khal Drogo.' },
  { id: 'vaes', name: 'Vaes Dothrak', region: 'Essos · Mar Dothraki', x: 858, y: 330, text: 'A única cidade dos dothraki, cheia de estátuas roubadas de povos vencidos.' },
  { id: 'volantis', name: 'Volantis', region: 'Essos · Cidades Livres', x: 666, y: 612, text: 'A mais antiga das Cidades Livres, dividida em duas pela foz do Roine.' },
  { id: 'meereen', name: 'Meereen', region: 'Essos · Baía dos Escravos', x: 902, y: 642, text: 'Cidade de pirâmides. Daenerys a tomou e governou antes de seguir para Westeros.' }
];

GOT.routes = {
  ned:  { label: 'Eddard: de Winterfell a Porto Real', stops: ['winterfell', 'correrrio', 'porto-real'], d: 'M196 222 C 220 290, 200 330, 196 362 S 270 420, 302 452' },
  jon:  { label: 'Jon: de Winterfell à Muralha, e além', stops: ['winterfell', 'castelo-negro', 'alem'], d: 'M196 222 C 210 180, 226 150, 232 122 S 222 80, 215 62' },
  dany: { label: 'Daenerys: de Pentos a Pedra do Dragão', stops: ['pentos', 'vaes', 'meereen', 'pedra'], d: 'M626 326 C 720 300, 800 300, 858 330 S 980 520, 902 642 S 520 560, 384 430' }
};

/* Grafo de personagens: coordenadas no viewBox 1000 x 640 */
GOT.people = [
  { id: 'eddard', name: 'Eddard', house: 'stark', x: 250, y: 170 },
  { id: 'catelyn', name: 'Catelyn', house: 'tully', x: 120, y: 170 },
  { id: 'lyanna', name: 'Lyanna', house: 'stark', x: 380, y: 110 },
  { id: 'robb', name: 'Robb', house: 'stark', x: 70, y: 330 },
  { id: 'sansa', name: 'Sansa', house: 'stark', x: 160, y: 360 },
  { id: 'arya', name: 'Arya', house: 'stark', x: 240, y: 330 },
  { id: 'bran', name: 'Bran', house: 'stark', x: 120, y: 450 },
  { id: 'jon', name: 'Jon Snow', house: 'stark', x: 400, y: 300 },
  { id: 'theon', name: 'Theon', house: 'greyjoy', x: 40, y: 230 },
  { id: 'tywin', name: 'Tywin', house: 'lannister', x: 820, y: 80 },
  { id: 'cersei', name: 'Cersei', house: 'lannister', x: 700, y: 210 },
  { id: 'jaime', name: 'Jaime', house: 'lannister', x: 860, y: 230 },
  { id: 'tyrion', name: 'Tyrion', house: 'lannister', x: 930, y: 380 },
  { id: 'joffrey', name: 'Joffrey', house: 'lannister', x: 720, y: 380 },
  { id: 'robert', name: 'Robert', house: 'baratheon', x: 560, y: 150 },
  { id: 'stannis', name: 'Stannis', house: 'baratheon', x: 600, y: 40 },
  { id: 'renly', name: 'Renly', house: 'baratheon', x: 470, y: 40 },
  { id: 'aerys', name: 'Aerys II', house: 'targaryen', x: 560, y: 470 },
  { id: 'rhaegar', name: 'Rhaegar', house: 'targaryen', x: 470, y: 400 },
  { id: 'viserys', name: 'Viserys', house: 'targaryen', x: 640, y: 580 },
  { id: 'daenerys', name: 'Daenerys', house: 'targaryen', x: 470, y: 580 },
  { id: 'margaery', name: 'Margaery', house: 'tyrell', x: 840, y: 520 },
  { id: 'olenna', name: 'Olenna', house: 'tyrell', x: 940, y: 590 },
  { id: 'oberyn', name: 'Oberyn', house: 'martell', x: 300, y: 560 }
];

GOT.links = [
  ['eddard', 'catelyn', 'casamento', 'casados'],
  ['eddard', 'lyanna', 'sangue', 'irmãos'],
  ['eddard', 'robb', 'sangue', 'pai e filho'], ['eddard', 'sansa', 'sangue', 'pai e filha'], ['eddard', 'arya', 'sangue', 'pai e filha'], ['eddard', 'bran', 'sangue', 'pai e filho'],
  ['catelyn', 'robb', 'sangue', 'mãe e filho'], ['catelyn', 'sansa', 'sangue', 'mãe e filha'], ['catelyn', 'arya', 'sangue', 'mãe e filha'], ['catelyn', 'bran', 'sangue', 'mãe e filho'],
  ['eddard', 'jon', 'segredo', 'criou Jon como filho bastardo para protegê-lo'],
  ['lyanna', 'jon', 'segredo', 'mãe e filho'],
  ['rhaegar', 'jon', 'segredo', 'pai e filho'],
  ['lyanna', 'rhaegar', 'segredo', 'casados em segredo'],
  ['robert', 'lyanna', 'casamento', 'noivos'],
  ['eddard', 'theon', 'conflito', 'Theon foi criado em Winterfell como refém'],
  ['robb', 'theon', 'conflito', 'amigos de infância, depois traição'],
  ['tywin', 'cersei', 'sangue', 'pai e filha'], ['tywin', 'jaime', 'sangue', 'pai e filho'], ['tywin', 'tyrion', 'sangue', 'pai e filho'],
  ['cersei', 'jaime', 'segredo', 'gêmeos e amantes'],
  ['jaime', 'joffrey', 'segredo', 'pai verdadeiro'],
  ['cersei', 'joffrey', 'sangue', 'mãe e filho'],
  ['robert', 'cersei', 'casamento', 'casados'],
  ['robert', 'stannis', 'sangue', 'irmãos'], ['robert', 'renly', 'sangue', 'irmãos'],
  ['robert', 'rhaegar', 'conflito', 'Robert matou Rhaegar no Tridente'],
  ['jaime', 'aerys', 'conflito', 'Jaime matou Aerys'],
  ['aerys', 'rhaegar', 'sangue', 'pai e filho'], ['aerys', 'viserys', 'sangue', 'pai e filho'], ['aerys', 'daenerys', 'sangue', 'pai e filha'],
  ['viserys', 'daenerys', 'sangue', 'irmãos'],
  ['jon', 'daenerys', 'segredo', 'sobrinho e tia, e amantes'],
  ['sansa', 'joffrey', 'casamento', 'noivos'],
  ['sansa', 'tyrion', 'casamento', 'casados à força'],
  ['margaery', 'joffrey', 'casamento', 'casados'],
  ['olenna', 'margaery', 'sangue', 'avó e neta'],
  ['olenna', 'joffrey', 'conflito', 'Olenna envenenou Joffrey'],
  ['oberyn', 'tywin', 'conflito', 'Oberyn quer vingar a irmã, Elia'],
  ['arya', 'jon', 'sangue', 'primos, criados como irmãos']
];

GOT.quiz = [
  { q: 'Quem conquistou os Sete Reinos?', o: ['Aegon Targaryen', 'Robert Baratheon', 'Eddard Stark', 'Daenerys Targaryen'], a: 0,
    e: 'Aegon, o Conquistador, unificou seis dos Sete Reinos com suas irmãs, Visenya e Rhaenys, e três dragões. Dorne só entrou mais tarde, por casamento.' },
  { q: 'Qual é o lema da Casa Stark?', o: ['Fogo e Sangue', 'O Inverno Está Chegando', 'Ouça-me Rugir!', 'Nossa é a Fúria'], a: 1,
    e: 'O lema dos Stark é "O Inverno Está Chegando". "O Norte se lembra" é um ditado do Norte, não o lema da casa.' },
  { q: 'O que foi a Dança dos Dragões?', o: ['Uma dança tradicional', 'Uma guerra civil Targaryen', 'Um torneio', 'Uma festa de casamento'], a: 1,
    e: 'Foi a guerra civil entre Rhaenyra Targaryen e seu meio-irmão Aegon II pelo Trono de Ferro, entre 129 e 131 d.C.' },
  { q: 'Quem é o pai de Jon Snow?', o: ['Eddard Stark', 'Rhaegar Targaryen', 'Robert Baratheon', 'Jaime Lannister'], a: 1,
    e: 'Jon é filho de Lyanna Stark e Rhaegar Targaryen. Eddard o criou como seu bastardo para protegê-lo de Robert.' },
  { q: 'Quais são os dragões de Daenerys?', o: ['Balerion', 'Vhagar', 'Drogon, Rhaegal e Viserion', 'Meraxes'], a: 2,
    e: 'Daenerys chocou três ovos na pira de Khal Drogo: Drogon (negro), Rhaegal (verde) e Viserion (creme).' },
  { q: 'Como se chama a espada de Arya Stark?', o: ['Agulha', 'Garra Longa', 'Lamento de Viúva', 'Gelo'], a: 0,
    e: 'Agulha foi um presente de Jon Snow, feita sob medida pelo ferreiro de Winterfell. Garra Longa é a espada de Jon, e Gelo era a de Eddard.' },
  { q: 'Quem envenenou o rei Joffrey?', o: ['Tyrion Lannister', 'Olenna Tyrell', 'Sansa Stark', 'Mindinho'], a: 1,
    e: 'Olenna Tyrell, com a ajuda de Mindinho. Tyrion foi acusado e julgado pelo crime, mas era inocente.' },
  { q: 'Qual é o nome do lobo gigante de Bran Stark?', o: ['Fantasma', 'Verão', 'Nymeria', 'Lady'], a: 1,
    e: 'Verão é o lobo de Bran. Fantasma é de Jon, Nymeria de Arya e Lady de Sansa.' },
  { q: 'Quem é conhecido como o Regicida?', o: ['Jaime Lannister', 'Barristan Selmy', 'Gregor Clegane', 'Sandor Clegane'], a: 0,
    e: 'Jaime Lannister matou o Rei Louco, Aerys II, que pretendia queimar Porto Real com fogovivo.' },
  { q: 'Qual casa tem o lema "Nós Não Semeamos"?', o: ['Greyjoy', 'Martell', 'Tyrell', 'Arryn'], a: 0,
    e: 'É o lema dos Greyjoy de Pyke: eles não plantam, tomam o que querem do mar e da costa.' }
];

/* Quiz de casa: cada opção soma pontos para casas */
GOT.houseQuiz = [
  { q: 'Um inimigo antigo pede abrigo na sua casa numa noite de inverno. Você…', o: [
    ['Abre a porta. A lei da hospitalidade vem antes de tudo.', { stark: 2, tully: 1 }],
    ['Aceita, e descobre o que ele sabe enquanto janta.', { lannister: 2, tyrell: 1 }],
    ['Manda embora. Quem não é dos seus não entra.', { greyjoy: 2, martell: 1 }],
    ['Recebe, mas com a espada ao alcance da mão.', { baratheon: 2, arryn: 1 }] ] },
  { q: 'Qual paisagem parece com você?', o: [
    ['Floresta de pinheiros coberta de neve', { stark: 2 }],
    ['Penhasco sobre um mar agitado', { greyjoy: 2, baratheon: 1 }],
    ['Jardins, rios e campos de trigo', { tyrell: 2, tully: 1 }],
    ['Deserto quente com palácios de areia', { martell: 2, targaryen: 1 }] ] },
  { q: 'O que você mais valoriza?', o: [
    ['Honra', { stark: 1, arryn: 2 }],
    ['Família', { tully: 2, lannister: 1 }],
    ['Liberdade', { martell: 2, greyjoy: 1 }],
    ['Um destino maior', { targaryen: 2, baratheon: 1 }] ] },
  { q: 'Numa disputa, a sua arma preferida é…', o: [
    ['A palavra certa na hora certa', { tyrell: 2, lannister: 1 }],
    ['Um martelo de guerra e muita coragem', { baratheon: 2 }],
    ['Fogo', { targaryen: 2 }],
    ['Paciência. A vingança é servida fria.', { martell: 1, stark: 1, lannister: 1 }] ] },
  { q: 'Seus amigos diriam que você é…', o: [
    ['Leal até o fim', { stark: 2, tully: 1 }],
    ['Ambicioso', { lannister: 2, targaryen: 1 }],
    ['Intenso e imprevisível', { greyjoy: 1, martell: 2 }],
    ['Calmo e reservado', { arryn: 2, tyrell: 1 }] ] },
  { q: 'Escolha um animal para o seu estandarte.', o: [
    ['Lobo', { stark: 3 }],
    ['Dragão', { targaryen: 3 }],
    ['Leão', { lannister: 3 }],
    ['Falcão', { arryn: 3 }] ] }
];
