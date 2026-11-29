// Interacciones de la página: WhatsApp, tema claro/oscuro, menú, FAQ, formulario y animaciones de entrada
(function(){
  var WA=document.body.dataset.wa||'51997966432';
  var waUrl=function(m){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(m);};
  document.querySelectorAll('.wa-link').forEach(function(a){
    a.href=waUrl(a.dataset.msg||'Hola SOS Conductores');a.target='_blank';a.rel='noopener';
  });

  // Theme toggle (light/dark), remembers choice, follows system until chosen
  var root=document.documentElement, tbtn=document.getElementById('themeBtn'), mq=window.matchMedia('(prefers-color-scheme: dark)');
  var isDark=function(){return root.classList.contains('theme-dark');};
  var sync=function(){tbtn.setAttribute('aria-label',isDark()?'Cambiar a modo claro':'Cambiar a modo oscuro');var m=document.querySelector('meta[name=theme-color]');if(m)m.content=isDark()?'#0E0E0D':'#FFFFFF';};
  var apply=function(dark){root.setAttribute('data-theme',dark?'dark':'light');root.classList.toggle('theme-dark',dark);try{localStorage.setItem('sos-theme',dark?'dark':'light')}catch(e){}sync();};
  sync();
  mq.addEventListener&&mq.addEventListener('change',function(e){if(!root.hasAttribute('data-theme')){root.classList.toggle('theme-dark',e.matches);sync();}});
  tbtn.addEventListener('click',function(){
    var next=!isDark();
    var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(!document.startViewTransition||reduce){apply(next);return;}
    var r=tbtn.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
    var rad=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
    var vt=document.startViewTransition(function(){apply(next);});
    vt.ready.then(function(){
      document.documentElement.animate({clipPath:['circle(0px at '+x+'px '+y+'px)','circle('+rad+'px at '+x+'px '+y+'px)']},{duration:450,easing:'cubic-bezier(.23,1,.32,1)',pseudoElement:'::view-transition-new(root)'});
    }).catch(function(){});
  });

  var burger=document.getElementById('burger'),menu=document.getElementById('menu');
  burger.addEventListener('click',function(){var o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o);});
  var closeMenu=function(){menu.classList.remove('open');burger.setAttribute('aria-expanded','false');};
  menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',closeMenu);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeMenu();});
  document.addEventListener('click',function(e){if(menu.classList.contains('open')&&!menu.contains(e.target)&&!burger.contains(e.target))closeMenu();});

  // Active nav link
  var links=[].slice.call(menu.querySelectorAll('a'));
  var secs=links.map(function(a){return document.querySelector(a.getAttribute('href'));});
  var setActive=function(){
    var y=window.scrollY+120,idx=0;
    secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top+window.scrollY<=y)idx=i;});
    links.forEach(function(a,i){a.classList.toggle('on',i===idx);});
  };
  window.addEventListener('scroll',setActive,{passive:true});setActive();

  // FAQ categories
  var cats=document.getElementById('cats');
  cats.addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b)return;
    cats.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b);});
    var n=0;
    document.querySelectorAll('#qa details').forEach(function(d){
      var show=b.dataset.cat==='all'||d.dataset.cat===b.dataset.cat;
      d.hidden=!show; d.classList.remove('show');
      if(show){void d.offsetWidth; d.style.animationDelay=(n++*40)+'ms'; d.classList.add('show');}
    });
  });

  // Form -> WhatsApp
  var form=document.getElementById('quoteForm');
  form.addEventListener('submit',function(e){
    e.preventDefault();var f=form.elements,name=f.name.value.trim();
    if(!name){f.name.classList.remove('bad');void f.name.offsetWidth;f.name.classList.add('bad');f.name.focus();return;}
    f.name.classList.remove('bad');
    var l=['Hola SOS Conductores, soy '+name+'.','Quisiera cotizar: '+f.svc.value+'.'];
    if(f.zone.value.trim())l.push('Zona: '+f.zone.value.trim()+'.');
    if(f.msg.value.trim())l.push('Detalle: '+f.msg.value.trim());
    window.open(waUrl(l.join('\n')),'_blank','noopener');
  });

  form.elements.name.addEventListener('input',function(){this.classList.remove('bad');});
  document.getElementById('yr').textContent=new Date().getFullYear();

  var els=document.querySelectorAll('.rv');
  // Stagger siblings that reveal together (60ms apart, capped at 300ms)
  els.forEach(function(el){
    var sib=[].filter.call(el.parentElement.children,function(c){return c.classList.contains('rv');});
    var i=sib.indexOf(el); if(i>0) el.style.setProperty('--d',Math.min(i*60,300)+'ms');
  });
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    els.forEach(function(el){io.observe(el);});
  } else els.forEach(function(el){el.classList.add('in');});
})();
