(function(){
  var M=window.ME||{},$=function(s){return [].slice.call(document.querySelectorAll(s))};
  document.documentElement.classList.add('js');
  $('[data-social]').forEach(function(a){var s=M.social&&M.social[a.getAttribute('data-social')];if(!s)return;a.href=s.url;var h=a.querySelector('[data-handle]');if(h)h.textContent=s.handle});
  $('[data-email]').forEach(function(a){if(!M.email)return;a.href='mailto:'+M.email+'?subject=Hello%20Avinash';var t=a.querySelector('[data-text]');if(t)t.textContent=M.email});
  if(M.showFamily===false){$('[data-family]').forEach(function(e){e.remove()})}
  var B=M.bhaskar;if(B&&B.id){$('[data-bhaskar]').forEach(function(el){var t='Registered on Startup India BHASKAR (ID: '+B.id+')';if(B.url){el.innerHTML='';var a=document.createElement('a');a.href=B.url;a.target='_blank';a.rel='noopener';a.textContent=t;el.appendChild(a)}else el.textContent=t});
    $('script[type="application/ld+json"]').forEach(function(sc){try{var d=JSON.parse(sc.textContent),ch=false;(d['@graph']||[d]).forEach(function(n){if(n['@type']==='Organization'&&n['@id']&&n['@id'].indexOf('#org')>0){n.identifier={"@type":"PropertyValue","name":"Startup India BHASKAR ID","value":B.id};if(B.url)n.sameAs=[B.url];ch=true}});if(ch)sc.textContent=JSON.stringify(d)}catch(e){}})}
  /* Mobile navigation */
  var burger=document.getElementById('burger'),nav=document.getElementById('nav');
  function closeNav(){if(nav)nav.classList.remove('open');if(burger)burger.setAttribute('aria-expanded','false')}
  if(burger&&nav){burger.addEventListener('click',function(e){e.stopPropagation();var open=nav.classList.toggle('open');burger.setAttribute('aria-expanded',open?'true':'false')});nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',closeNav)});document.addEventListener('click',function(e){if(!e.target.closest('#nav')&&!e.target.closest('#burger'))closeNav()});document.addEventListener('keydown',function(e){if(e.key==='Escape')closeNav()})}
  /* Liquid-glass nav theme follows the section behind it, exactly like the NGI header. */
  var header=document.getElementById('siteHeader'),glass=document.getElementById('glassNav'),theme='dark',queued=false;
  function updateNavTheme(){queued=false;if(!header||!glass)return;var r=glass.getBoundingClientRect(),y=r.top+r.height/2,light=0,dark=0;[.25,.5,.75].forEach(function(f){var els=document.elementsFromPoint(window.innerWidth*f,y);for(var i=0;i<els.length;i++){var el=els[i];if(header.contains(el))continue;if(el.closest&&el.closest('.day-section'))light++;else dark++;break}});var next=light>dark?'light':'dark';if(next!==theme){theme=next;header.setAttribute('data-theme',theme)}}
  function queueTheme(){if(!queued){queued=true;requestAnimationFrame(updateNavTheme)}}
  addEventListener('scroll',queueTheme,{passive:true});addEventListener('resize',queueTheme);updateNavTheme();
  document.addEventListener('pointermove',function(e){var el=e.target&&e.target.closest?e.target.closest('.glass-nav'):null;if(!el)return;var r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px')},{passive:true});
  /* Reveal on scroll */
  var reveals=$('.rv');if('IntersectionObserver'in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});reveals.forEach(function(e){io.observe(e)})}else reveals.forEach(function(e){e.classList.add('in')});
  setTimeout(function(){reveals.forEach(function(e){e.classList.add('in')})},4000);
  /* Active navigation and scroll progress */
  var secs=$('main section[id]'),links=$('#nav a'),bar=document.getElementById('bar');
  function onScroll(){var h=document.documentElement,p=h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight);if(bar)bar.style.transform='scaleX('+Math.min(1,Math.max(0,p))+')';var cur='';secs.forEach(function(s){if(s.getBoundingClientRect().top<innerHeight*.42)cur=s.id});links.forEach(function(a){a.classList.toggle('act',a.getAttribute('href')==='#'+cur)})}
  addEventListener('scroll',onScroll,{passive:true});onScroll();
  /* Copy email */
  var cp=document.getElementById('copy');if(cp)cp.onclick=function(){var email=M.email||'';if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(email).then(function(){cp.textContent='Copied'},function(){cp.textContent='Copy unavailable'})}else{cp.textContent='Copy unavailable'}setTimeout(function(){cp.textContent='Copy'},1800)};
  /* Photo tilt: pointer devices only, disabled for reduced-motion users. */
  var ph=document.getElementById('photo');if(ph&&matchMedia('(hover:hover)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){var hero=document.querySelector('.hero');hero.addEventListener('mousemove',function(e){var r=ph.getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)/r.width,y=(e.clientY-r.top-r.height/2)/r.height;ph.style.transform='rotateY('+(x*8)+'deg) rotateX('+(-y*7)+'deg)'});hero.addEventListener('mouseleave',function(){ph.style.transform=''})}
  /* Ambient gold particles in the hero */
  var c=document.getElementById('dust');if(c&&!matchMedia('(prefers-reduced-motion:reduce)').matches){var x=c.getContext('2d'),W,H,P=[];function rs(){W=c.width=c.offsetWidth;H=c.height=c.offsetHeight;P=[];for(var i=0;i<(W<700?22:44);i++)P.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.4+.35,v:Math.random()*.28+.07,a:Math.random()*6})}rs();addEventListener('resize',rs);(function L(){requestAnimationFrame(L);x.clearRect(0,0,W,H);P.forEach(function(p){p.y-=p.v;p.a+=.02;if(p.y<-5){p.y=H+5;p.x=Math.random()*W}x.globalAlpha=.22+.26*Math.sin(p.a);x.fillStyle='#E9C46A';x.beginPath();x.arc(p.x,p.y,p.r,0,6.3);x.fill()})})()}
  var g=document.getElementById('glow');if(g&&matchMedia('(hover:hover)').matches)addEventListener('mousemove',function(e){g.style.opacity=1;g.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)'},{passive:true});
  var y=document.getElementById('y');if(y)y.textContent=new Date().getFullYear();
})();
