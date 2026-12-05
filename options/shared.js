(function(){
  var header=document.querySelector('.site-header');
  var toggle=document.querySelector('.menu-toggle');
  var offcanvas=header&&header.classList.contains('offcanvas');
  function setMenu(open,keepFocus){
    header.classList.toggle('nav-open',open); toggle.setAttribute('aria-expanded',open);
    if(offcanvas){document.body.classList.toggle('menu-locked',open);
      if(open){var c=header.querySelector('.menu-close');if(c)setTimeout(function(){c.focus();},50);}else if(!keepFocus){toggle.focus({preventScroll:true});}}
  }
  if(toggle){toggle.addEventListener('click',function(){setMenu(!header.classList.contains('nav-open'));});}
  // Off-canvas menu (option 4): close button, and any link tap inside the panel closes it.
  if(offcanvas){
    var close=header.querySelector('.menu-close'); if(close)close.addEventListener('click',function(){setMenu(false);});
    header.querySelectorAll('.site-nav a:not([href^="#"]),.site-nav a[href="#"]').forEach(function(a){a.addEventListener('click',function(){if(header.classList.contains('nav-open'))setMenu(false,true);});});
    window.addEventListener('resize',function(){if(window.innerWidth>960&&header.classList.contains('nav-open'))setMenu(false);});
  }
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
      if(header&&header.classList.contains('nav-open')){setMenu(false);toggle.focus();}}
  });
  // Mockup links go nowhere: keep the page from jumping to the top.
  document.querySelectorAll('a[href="#"]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();});});
  // Offset in-page jumps for the sticky header.
  document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(function(a){a.addEventListener('click',function(e){
    var t=document.querySelector(a.getAttribute('href')); if(!t)return; e.preventDefault();
    var wasOpen=header&&toggle&&header.classList.contains('nav-open');
    if(wasOpen)setMenu(false,true);
    // After the menu closes, wait a frame: Chrome drops a smooth scroll that starts while the page is unlocking.
    function go(){var y=t.getBoundingClientRect().top+window.scrollY-(header?header.offsetHeight:0);window.scrollTo({top:y,behavior:'smooth'});}
    if(wasOpen)requestAnimationFrame(function(){requestAnimationFrame(go);});else go();
  });});
})();
