(function(){
  document.documentElement.classList.add('js');
  var nav=document.getElementById('nav');
  function topo(){nav.classList.toggle('solida',scrollY>60)}
  addEventListener('scroll',topo,{passive:true});topo();

  var mb=document.getElementById('menu-btn');
  function menu(abre){
    nav.classList.toggle('aberto',abre);mb.setAttribute('aria-expanded',String(abre));mb.textContent=abre?'Fechar':'Menu';
    if(abre){var ms=document.getElementById('menu-secoes');nav.style.setProperty('--menu-h',ms.offsetHeight+'px');ms.querySelector('a').focus()}
  }
  mb.addEventListener('click',function(){menu(!nav.classList.contains('aberto'))});
  nav.addEventListener('click',function(e){if(e.target.closest('nav a')&&nav.classList.contains('aberto'))menu(false)});
  document.addEventListener('click',function(e){if(nav.classList.contains('aberto')&&!nav.contains(e.target))menu(false)});
  addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('aberto')){menu(false);mb.focus()}});
  matchMedia('(min-width:901px)').addEventListener('change',function(m){if(m.matches)menu(false)});

  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('visto');io.unobserve(e.target)}})},{rootMargin:'0px 0px -10% 0px'});
    document.querySelectorAll('.historia h2,.historia .intro,.casas h2,.mapas h2,.trailers h2,.lista-tr,.quiz h2').forEach(function(el){el.classList.add('revela');io.observe(el)});
  }

  document.querySelectorAll('.tr-img').forEach(function(im){im.addEventListener('error',function(){im.remove()})});
  document.querySelectorAll('.tr').forEach(function(b){
    b.addEventListener('click',function(){
      var f=document.createElement('iframe');
      f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.yt+'?autoplay=1';
      f.title=b.getAttribute('aria-label');f.allow='autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;
      b.replaceWith(f);
    });
  });

  var Q=(window.GOT&&GOT.quiz)||[],caixa=document.getElementById('quiz-caixa'),i=0,pts=0;
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
  function pergunta(){
    var q=Q[i];caixa.replaceChildren();
    caixa.append(el('p','q-cont','Pergunta '+(i+1)+' de '+Q.length),el('p','q-perg',q.q));
    var ops=el('div','q-ops');
    q.o.forEach(function(o,k){var b=el('button','q-op',o);b.addEventListener('click',function(){responde(k,ops)});ops.append(b)});
    caixa.append(ops);ops.firstChild.focus({preventScroll:true});
  }
  function responde(k,ops){
    var q=Q[i],bs=ops.querySelectorAll('button');
    bs.forEach(function(b,j){b.disabled=true;if(j===q.a)b.classList.add('certa');else if(j===k)b.classList.add('errada')});
    if(k===q.a)pts++;
    caixa.append(el('p','q-exp',q.e));
    var nx=el('button','btn',i<Q.length-1?'Próxima':'Ver resultado');
    nx.addEventListener('click',function(){i++;i<Q.length?pergunta():fim()});caixa.append(nx);nx.focus({preventScroll:true});
  }
  function fim(){
    var t=pts===Q.length?'Digno do Trono de Ferro.':pts>=Q.length*.7?'Um meistre te receberia na Cidadela.':pts>=Q.length*.4?'Ainda falta um inverno para aprender.':'Você não sabe nada, Jon Snow.';
    caixa.replaceChildren(el('p','q-fim',pts+' de '+Q.length),el('p','q-exp',t));
    var r=el('button','btn','Jogar de novo');r.addEventListener('click',function(){i=0;pts=0;pergunta()});caixa.append(r);
  }
  var c=document.getElementById('quiz-comecar');if(c&&Q.length)c.addEventListener('click',pergunta);

})();
