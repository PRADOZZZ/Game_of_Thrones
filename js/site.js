(function(){
  document.documentElement.classList.add('js');
  var nav=document.getElementById('nav');
  function topo(){nav.classList.toggle('solida',scrollY>60)}
  addEventListener('scroll',topo,{passive:true});topo();

  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('visto');io.unobserve(e.target)}})},{rootMargin:'0px 0px -10% 0px'});
    document.querySelectorAll('.historia h2,.historia .intro,.casas h2,.mapas h2,.trailers h2,.quiz h2').forEach(function(el){el.classList.add('revela');io.observe(el)});
  }

})();
