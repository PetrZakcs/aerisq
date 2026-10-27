(function(){
  var menus = [].slice.call(document.querySelectorAll('.aqn-menu'));
  function closeAll(except){ menus.forEach(function(m){ if(m!==except){ m.classList.remove('open'); m.querySelector('.aqn-trigger').setAttribute('aria-expanded','false'); } }); }
  menus.forEach(function(m){
    var b = m.querySelector('.aqn-trigger');
    b.addEventListener('click', function(e){ e.stopPropagation(); var open = !m.classList.contains('open'); closeAll(m); m.classList.toggle('open', open); b.setAttribute('aria-expanded', open ? 'true' : 'false'); });
  });
  document.addEventListener('click', function(e){ if(!e.target.closest('.aqn-menu')) closeAll(); });
  var drawer = document.getElementById('aqn-drawer'), burger = document.querySelector('.aqn-burger');
  function setDrawer(open){ if(!drawer) return; drawer.hidden = !open; burger.setAttribute('aria-expanded', open ? 'true' : 'false'); document.body.style.overflow = open ? 'hidden' : ''; }
  if(burger) burger.addEventListener('click', function(){ setDrawer(true); });
  if(drawer){
    drawer.addEventListener('click', function(e){ if(e.target===drawer || e.target.closest('.aqn-close') || e.target.closest('a')) setDrawer(false); });
  }
  document.addEventListener('keydown', function(e){ if(e.key==='Escape'){ closeAll(); setDrawer(false); } });
})();
