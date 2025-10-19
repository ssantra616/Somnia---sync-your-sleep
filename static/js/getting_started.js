(function(){
    const btn = document.getElementById('syncBtn');
    const menu = document.getElementById('syncMenu');
    const cancel = document.getElementById('syncCancel');
    const apply = document.getElementById('syncApply');
  
    if(!btn || !menu) return;
  
    function openMenu(){
      menu.hidden = false;
      btn.setAttribute('aria-expanded','true');
      document.addEventListener('click', outsideClose);
      document.addEventListener('keydown', escClose);
    }
    function closeMenu(){
      menu.hidden = true;
      btn.setAttribute('aria-expanded','false');
      document.removeEventListener('click', outsideClose);
      document.removeEventListener('keydown', escClose);
    }
    function toggleMenu(){
      menu.hidden ? openMenu() : closeMenu();
    }
    function outsideClose(e){
      if (!menu.contains(e.target) && !btn.contains(e.target)) closeMenu();
    }
    function escClose(e){
      if (e.key === 'Escape') closeMenu();
    }
  
    btn.addEventListener('click', toggleMenu);
    cancel?.addEventListener('click', closeMenu);
    apply?.addEventListener('click', () => {
  // collect selected values (use this later to POST or show a toast)
  const selected = Array.from(menu.querySelectorAll('input[type="checkbox"]:checked'))
                        .map(i => i.value);
  console.log('Selected integrations:', selected);

  closeMenu();

  // Redirect to dashboard. Falls back to '/dashboard/' if data-next isn't present.
  const next = apply.dataset.next || '/dashboard/';
  window.location.assign(next);
});
  })();
  