(function(){
  document.documentElement.classList.add('js');
  var nav=document.getElementById('nav');
  function topo(){nav.classList.toggle('solida',scrollY>60)}
  addEventListener('scroll',topo,{passive:true});topo();

  var mb=document.getElementById('menu-btn');
  function menu(abre){
    nav.classList.toggle('aberto',abre);mb.setAttribute('aria-expanded',String(abre));mb.querySelector('.vh').textContent=abre?'Fechar menu':'Menu';
    if(abre){var ms=document.getElementById('menu-secoes');nav.style.setProperty('--menu-h',ms.offsetHeight+'px');ms.querySelector('a').focus()}
  }
  mb.addEventListener('click',function(){menu(!nav.classList.contains('aberto'))});
  nav.addEventListener('click',function(e){if(e.target.closest('nav a')&&nav.classList.contains('aberto'))menu(false)});
  document.addEventListener('click',function(e){if(nav.classList.contains('aberto')&&!nav.contains(e.target))menu(false)});
  addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('aberto')){menu(false);mb.focus()}});
  matchMedia('(min-width:901px)').addEventListener('change',function(m){if(m.matches)menu(false)});

  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('visto');io.unobserve(e.target)}})},{rootMargin:'0px 0px -10% 0px'});
    document.querySelectorAll('.historia h2,.historia .intro,.casas h2,.mapas h2,.trailers h2,.quiz h2').forEach(function(el){el.classList.add('revela');io.observe(el)});
  }

})();
