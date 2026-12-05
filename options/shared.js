(function(){
  var header=document.querySelector('.site-header');
  var toggle=document.querySelector('.menu-toggle');
  if(toggle){toggle.addEventListener('click',function(){
    var open=header.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded',open);
  });}
  document.querySelectorAll('.sub-toggle').forEach(function(b){
    b.addEventListener('click',function(e){
      e.stopPropagation();
      var li=b.parentElement, open=!li.classList.contains('open');
      document.querySelectorAll('.has-sub.open').forEach(function(o){if(o!==li){o.classList.remove('open');o.querySelector('.sub-toggle').setAttribute('aria-expanded','false');}});
      li.classList.toggle('open',open); b.setAttribute('aria-expanded',open);
    });
  });
  document.addEventListener('click',function(e){
    if(!e.target.closest('.site-nav')&&window.innerWidth>960){
      document.querySelectorAll('.has-sub.open').forEach(function(o){o.classList.remove('open');});
    }
  });
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'){document.querySelectorAll('.has-sub.open').forEach(function(o){o.classList.remove('open');});
      if(header&&header.classList.contains('nav-open')){header.classList.remove('nav-open');toggle.setAttribute('aria-expanded','false');toggle.focus();}}
  });
  // Mockup links go nowhere: keep the page from jumping to the top.
  document.querySelectorAll('a[href="#"]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();});});
  // Offset in-page jumps for the sticky header.
  document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(function(a){a.addEventListener('click',function(e){
    var t=document.querySelector(a.getAttribute('href')); if(!t)return; e.preventDefault();
    var y=t.getBoundingClientRect().top+window.scrollY-(header?header.offsetHeight:0);
    window.scrollTo({top:y,behavior:'smooth'});
    if(header){header.classList.remove('nav-open');if(toggle)toggle.setAttribute('aria-expanded','false');}
  });});
})();
