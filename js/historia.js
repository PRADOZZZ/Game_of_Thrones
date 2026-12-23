(function(){
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}

  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('visto');io.unobserve(e.target)}})},{rootMargin:'0px 0px -12% 0px'});
    document.querySelectorAll('.ev,.era').forEach(function(x){io.observe(x)});
  }

  /* trailers: a tela toca o trailer escolhido na lista */
  var tela=document.getElementById('tela'),img=document.getElementById('tela-img'),play=document.getElementById('tela-play');
  var temps=[].slice.call(document.querySelectorAll('.temp'));
  function marca(a){temps.forEach(function(t){t.toggleAttribute('aria-current',t===a)})}
  function toca(id,titulo){
    var f=document.createElement('iframe');
    f.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0';
    f.title=titulo;f.allow='autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;
    var velho=tela.querySelector('iframe');if(velho)velho.remove();
    tela.classList.add('tocando');tela.append(f);
  }
  if(tela){
    img.addEventListener('error',function(){img.hidden=true});
    play.addEventListener('click',function(){toca(play.dataset.yt,play.getAttribute('aria-label'))});
    temps.forEach(function(a){
      if(a.dataset.yt===play.dataset.yt)marca(a);
      a.addEventListener('click',function(ev){
        ev.preventDefault();marca(a);
        img.src=a.dataset.img;play.dataset.yt=a.dataset.yt;play.setAttribute('aria-label',a.getAttribute('aria-label').replace('Trailer','Assistir ao trailer'));
        toca(a.dataset.yt,a.getAttribute('aria-label'));
        var r=tela.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)tela.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});
      });
    });
  }

  /* quiz: doze perguntas em ordem de tempo */
  var Q=[
    {y:'1 d.C.',q:'Quem conquistou os Sete Reinos?',o:['Aegon Targaryen','Robert Baratheon','Eddard Stark','Daenerys Targaryen'],a:0,
     e:'Aegon, o Conquistador, unificou seis dos Sete Reinos com as irmãs, Visenya e Rhaenys, e três dragões. Dorne ficou de fora.'},
    {y:'1 d.C.',q:'Segundo as canções, quantas espadas formam o Trono de Ferro?',o:['Cem','Setecentas','Mil','Dez mil'],a:2,
     e:'Mil espadas dos inimigos rendidos, amolecidas pelo fogo de Balerion, o Terror Negro. Nos livros, o trono é enorme, torto e corta quem senta nele.'},
    {y:'129 d.C.',q:'Quem disputou o trono na Dança dos Dragões?',o:['Aegon e Visenya','Rhaenyra e Aegon II','Daemon e Viserys I','Daenerys e Viserys'],a:1,
     e:'Rhaenyra e o meio-irmão Aegon II, entre 129 e 131 d.C. A guerra matou a maior parte dos dragões.'},
    {y:'209 d.C.',q:'Quem é Egg, o escudeiro de Sor Duncan, o Alto?',o:['Um órfão de Porto Real','Um filho de Daemon Blackfyre','O futuro rei Aegon V','Um irmão de Brienne de Tarth'],a:2,
     e:'Egg é Aegon Targaryen, neto do rei Daeron II. Ele raspava a cabeça para esconder o cabelo prateado da família e virou rei em 233 d.C.'},
    {y:'283 d.C.',q:'Quem é conhecido como o Regicida?',o:['Barristan Selmy','Jaime Lannister','Gregor Clegane','Sandor Clegane'],a:1,
     e:'Jaime Lannister matou o Rei Louco, Aerys II, que pretendia queimar Porto Real com fogovivo.'},
    {y:'283 d.C.',q:'Quem é o pai de Jon Snow?',o:['Eddard Stark','Robert Baratheon','Rhaegar Targaryen','Jaime Lannister'],a:2,
     e:'Jon é filho de Lyanna Stark e Rhaegar Targaryen. Eddard o criou como seu bastardo para protegê-lo de Robert.'},
    {q:'Qual é o lema da Casa Stark?',o:['Fogo e Sangue','O Inverno Está Chegando','Ouça-me Rugir!','Nossa é a Fúria'],a:1,
     e:'O lema dos Stark é "O Inverno Está Chegando". "O Norte se lembra" é um ditado do Norte, não o lema da casa.'},
    {q:'Qual casa tem o lema "Nós Não Semeamos"?',o:['Martell','Tyrell','Greyjoy','Arryn'],a:2,
     e:'É o lema dos Greyjoy de Pyke: eles não plantam, tomam o que querem do mar e da costa.'},
    {q:'O que anuncia um corvo branco da Cidadela?',o:['A morte de um rei','A troca de estação','Uma guerra','O nascimento de um herdeiro'],a:1,
     e:'Só a Cidadela solta corvos brancos, e só para anunciar que uma estação acabou. Em Westeros, um verão pode durar anos.'},
    {y:'298 d.C.',q:'Como se chama a espada de Arya Stark?',o:['Garra Longa','Agulha','Lamento de Viúva','Gelo'],a:1,
     e:'Agulha foi um presente de Jon Snow, feita sob medida pelo ferreiro de Winterfell. Garra Longa é a espada de Jon, e Gelo era a de Eddard.'},
    {y:'298 d.C.',q:'Quais são os dragões de Daenerys?',o:['Balerion, Meraxes e Vhagar','Syrax, Caraxes e Meleys','Drogon, Rhaegal e Viserion','Vermithor, Silverwing e Tessarion'],a:2,
     e:'Drogon, Rhaegal e Viserion nasceram na pira de Khal Drogo. Balerion, Meraxes e Vhagar eram os dragões de Aegon e das irmãs.'},
    {y:'300 d.C.',q:'Quem envenenou o rei Joffrey?',o:['Tyrion Lannister','Sansa Stark','Olenna Tyrell','Cersei Lannister'],a:2,
     e:'Olenna Tyrell, com a ajuda de Mindinho. Tyrion foi acusado e julgado pelo crime, mas era inocente.'}
  ];
  var caixa=document.getElementById('quiz-caixa'),trilha=document.getElementById('q-trilha'),i=0,pts=0,c=document.getElementById('quiz-comecar');
  if(!caixa||!c)return;
  function monta(){trilha.replaceChildren();Q.forEach(function(){trilha.append(el('li'))})}
  function pergunta(){
    var q=Q[i];caixa.replaceChildren();
    trilha.children[i].className='agora';
    var topo=el('p','q-cont');topo.append(el('span','',(i+1)+' de '+Q.length));if(q.y)topo.append(el('span','q-ano',q.y));
    caixa.append(topo,el('p','q-perg',q.q));
    var ops=el('div','q-ops');
    q.o.forEach(function(o,k){var b=el('button','q-op',o);b.type='button';b.addEventListener('click',function(){responde(k,ops)});ops.append(b)});
    caixa.append(ops);ops.firstChild.focus({preventScroll:true});
  }
  function responde(k,ops){
    var q=Q[i],bs=ops.querySelectorAll('button'),ok=k===q.a;
    bs.forEach(function(b,j){b.disabled=true;if(j===q.a)b.classList.add('certa');else if(j===k)b.classList.add('errada')});
    if(ok)pts++;
    trilha.children[i].className=ok?'acerto':'erro';
    caixa.append(el('p','q-exp',(ok?'Certo. ':'Não. ')+q.e));
    var nx=el('button','btn',i<Q.length-1?'Próxima':'Ver resultado');nx.type='button';
    nx.addEventListener('click',function(){i++;i<Q.length?pergunta():fim()});caixa.append(nx);nx.focus({preventScroll:true});
  }
  function fim(){
    var t=pts===Q.length?'Digno do Trono de Ferro.':pts>=Q.length*.75?'Um meistre te receberia na Cidadela.':pts>=Q.length*.4?'Ainda falta um inverno para aprender.':'Você não sabe nada, Jon Snow.';
    var n=el('p','q-fim');n.append(el('span','q-pts',String(pts)),document.createTextNode(' de '+Q.length));
    caixa.replaceChildren(n,el('p','q-veredito',t));
    var r=el('button','btn','Jogar de novo');r.type='button';r.addEventListener('click',function(){i=0;pts=0;monta();pergunta()});caixa.append(r);r.focus({preventScroll:true});
  }
  c.addEventListener('click',function(){monta();pergunta()});
})();
