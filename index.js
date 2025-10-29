
document.querySelectorAll('.nav-link').forEach(a=>{
    a.addEventListener('click', e=>{
      e.preventDefault();
      const href = a.getAttribute('href');
      const el = document.querySelector(href);
      if(!el) return;
      el.scrollIntoView({behavior:'smooth', block:'start'});
      // close mobile nav if open
      if(document.body.classList.contains('nav-open')){
        toggleMobileNav(false);
      }
    });
  });
  
  
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  
  const observerOptions = { root: null, rootMargin: '0px 0px -35% 0px', threshold: 0 };
  
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      const id = entry.target.getAttribute('id');
      const link = document.querySelector('.nav-link[href="#' + id + '"]');
      if(entry.isIntersecting){
        navLinks.forEach(n=>n.classList.remove('active'));
        if(link) link.classList.add('active');
      }
    });
  }, observerOptions);
  
  sections.forEach(s => observer.observe(s));
  
  // Mobile nav toggle (simple)
  const hamburger = document.getElementById('hamburger');
  hamburger?.addEventListener('click', ()=>{
    const open = document.body.classList.toggle('nav-open');
    toggleMobileNav(open);
    hamburger.setAttribute('aria-expanded', String(open));
  });
  
  function toggleMobileNav(open){
    const nav = document.querySelector('.nav-links');
    if(open){
      nav.style.display = 'flex';
      nav.style.flexDirection = 'column';
      nav.style.position = 'absolute';
      nav.style.right = '20px';
      nav.style.top = '68px';
      nav.style.background = 'rgba(10,12,18,0.88)';
      nav.style.padding = '12px';
      nav.style.borderRadius = '10px';
    } else {
      nav.style.display = '';
      nav.style.flexDirection = '';
      nav.style.position = '';
      nav.style.right = '';
      nav.style.top = '';
      nav.style.background = '';
      nav.style.padding = '';
      nav.style.borderRadius = '';
    }
  }
  
  // small: prefer reduce-motion settings
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.scrollBehavior = 'auto';
  }
  