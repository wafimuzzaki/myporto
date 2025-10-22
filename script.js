
/* Main JS for portfolio (no video, no intro) */
document.addEventListener('DOMContentLoaded', ()=>{

  // typing effect in hero
  const phrases = ['a Future Machine Learning Engineer & Web Development'];
  const typedEl = document.getElementById('typed');
  let pIndex = 0, cIndex = 0, deleting = false;
  function typeLoop(){
    const current = phrases[pIndex];
    if(!deleting){
      if(cIndex <= current.length){
        cIndex++;
        typedEl.textContent = current.slice(0,cIndex);
      } else {
        deleting = true;
        setTimeout(typeLoop, 800);
        return;
      }
    } else {
      cIndex--;
      typedEl.textContent = current.slice(0,cIndex);
      if(cIndex === 0){ deleting = false; }
    }
    setTimeout(typeLoop, deleting ? 30 : 60);
  }
  setTimeout(typeLoop, 400);

  // reveal on scroll
  const revealEls = document.querySelectorAll('.reveal');
  const reveal = ()=>{
    const top = window.innerHeight * 0.85;
    revealEls.forEach(el=>{
      const r = el.getBoundingClientRect();
      if(r.top < top){
        el.style.opacity = 1;
        el.style.transform = 'translateY(0)';
      }
    });
  };
  reveal();
  window.addEventListener('scroll', reveal);
  window.addEventListener('resize', reveal);

  // skill bars animate
  const bars = document.querySelectorAll('.bar-fill');
  const animateBars = ()=>{
    bars.forEach(b=>{
      const target = b.getAttribute('data-width');
      const r = b.getBoundingClientRect();
      if(r.top < window.innerHeight && (b.style.width === '' || b.style.width === '0px')){
        b.style.width = target + '%';
      }
    });
  };
  animateBars();
  window.addEventListener('scroll', animateBars);

  // modal for project details
  const modal = document.getElementById('modal');
  const modalImg = document.getElementById('modalImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalTech = document.getElementById('modalTech');
  const modalDesc = document.getElementById('modalDesc');
  const modalPurpose = document.getElementById('modalPurpose');
  const modalClose = document.getElementById('modalClose');
  document.querySelectorAll('.card').forEach(card=>{
    card.addEventListener('click', ()=>{
      const img = card.getAttribute('data-img');
      const title = card.getAttribute('data-title');
      const tech = card.getAttribute('data-tech');
      const desc = card.getAttribute('data-desc');
      const purpose = card.getAttribute('data-purpose');
      modalImg.src = img;
      modalTitle.textContent = title;
      modalTech.textContent = tech;
      modalDesc.textContent = desc;
      modalPurpose.innerHTML = '<strong>Purpose:</strong> ' + purpose;
      modal.setAttribute('aria-hidden','false');
      document.body.style.overflow = 'hidden';
    });
  });
  modalClose.addEventListener('click', ()=>{ modal.setAttribute('aria-hidden','true'); document.body.style.overflow = ''; });
  modal.addEventListener('click', (e)=>{ if(e.target === modal){ modal.setAttribute('aria-hidden','true'); document.body.style.overflow = ''; } });

  // robot follow cursor in about section (disabled on small screens)
  const aboutSection = document.getElementById('about');
  const robot = document.getElementById('robot');
  const robotBubble = document.getElementById('robotBubble');
  let bubbleTimer = null;
  const showBubble = (text)=>{ robotBubble.textContent = text; robotBubble.style.opacity = 1; clearTimeout(bubbleTimer); bubbleTimer = setTimeout(()=> robotBubble.style.opacity = 0, 2200); };
  setInterval(()=> showBubble(['Hello! I am your AI assistant 🤖','Nice portfolio! 😎','Move your cursor... I can see you 👀'][Math.floor(Math.random()*3)]), 4500);

  function handleMove(e){
    const rect = aboutSection.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width/2)) / (rect.width/2);
    const y = (e.clientY - (rect.top + 80)) / (rect.height/2);
    const maxRotate = 14;
    const rx = Math.max(Math.min(y * maxRotate, maxRotate), -maxRotate);
    const ry = Math.max(Math.min(x * maxRotate, maxRotate), -maxRotate);
    robot.style.transform = `rotateX(${ -rx }deg) rotateY(${ ry }deg) translateZ(0)`;
    robot.style.transition = 'transform 0.06s linear';
  }

  if(window.innerWidth > 900){
    aboutSection.addEventListener('mousemove', handleMove);
    aboutSection.addEventListener('mouseleave', ()=>{ robot.style.transform = ''; });
  }

  // mobile resize handling - remove robot listener if resized small
  window.addEventListener('resize', ()=>{
    if(window.innerWidth <= 900){
      aboutSection.removeEventListener('mousemove', handleMove);
      robot.style.transform = '';
    } else {
      aboutSection.addEventListener('mousemove', handleMove);
    }
  });

  // nav toggle mobile
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  navToggle && navToggle.addEventListener('click', ()=>{
    if(navLinks.style.display === 'flex') navLinks.style.display = 'none';
    else navLinks.style.display = 'flex';
  });

  // contact form mock send
  const sendBtn = document.getElementById('sendBtn');
  sendBtn && sendBtn.addEventListener('click', ()=>{
    sendBtn.textContent = 'Sending...'; sendBtn.disabled = true;
    setTimeout(()=>{ sendBtn.textContent = 'Sent ✓'; setTimeout(()=>{ sendBtn.textContent = 'Send Message'; sendBtn.disabled = false; },1600); },1200);
  });

});
