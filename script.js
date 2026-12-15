const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const menu = document.getElementById('mobileMenu');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
function toggleMenu(open) { menu?.classList.toggle('open', open); hamburger?.setAttribute('aria-expanded', String(open)); }
hamburger?.setAttribute('aria-controls', 'mobileMenu');
toggleMenu(false);
hamburger?.addEventListener('click', () => toggleMenu(!menu?.classList.contains('open')));
document.querySelectorAll('.mobile-link').forEach(a => a.addEventListener('click', () => toggleMenu(false)));
document.addEventListener('keydown', e => { if(e.key === 'Escape') toggleMenu(false); });
function updateNav() {
 navbar?.classList.toggle('scrolled', scrollY > 40);
 let current = 'home';
 document.querySelectorAll('section[id]').forEach(s => { if(s.getBoundingClientRect().top <= 100) current = s.id; });
 document.querySelectorAll('.nav-links a, .mobile-link').forEach(a => { const active = a.hash === '#' + current; a.classList.toggle('active', active); if(active) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current'); });
}
addEventListener('scroll', updateNav, {passive:true}); updateNav();
const roles = ['Software Quality Engineer','Test Automation Specialist','Computer Science Graduate Student','Software Development Enthusiast','Data Visualization Enthusiast'];
const role = document.getElementById('roleText');
let i=0, n=0, deleting=false;
function type() {
 if(!role || reduced.matches) { if(role) role.textContent=roles[0]; return; }
 const word=roles[i]; n += deleting ? -1 : 1; role.textContent=word.slice(0,n);
 let delay=deleting?45:80;
 if(n===word.length){deleting=true;delay=2200;} else if(n===0){deleting=false;i=(i+1)%roles.length;delay=400;}
 setTimeout(type,delay);
}
if(role) setTimeout(type,800);
const reveal = document.querySelectorAll('.reveal,.fade-in,.lang-section');
function show(el){el.classList.add('visible');el.querySelectorAll('.lang-fill').forEach(f=>f.classList.add('animated'));}
if('IntersectionObserver' in window && !reduced.matches){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){show(e.target);observer.unobserve(e.target);}}),{threshold:0.12});reveal.forEach(e=>observer.observe(e));}else reveal.forEach(show);
document.querySelectorAll('.hero .reveal').forEach(show);
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
const form=document.getElementById('contactForm');
const FORMSPREE_URL='https://formspree.io/f/YOUR_FORM_ID';
form?.addEventListener('submit',async e=>{
 e.preventDefault();
 if(FORMSPREE_URL.includes('YOUR_FORM_ID')){alert('The contact form is not configured yet.');return;}
 const btn=form.querySelector('button[type="submit"]'), label=document.getElementById('btnText'), loading=document.getElementById('btnLoading');
 btn.disabled=true;label.hidden=true;label.style.display='none';loading.style.display='inline';
 try{const response=await fetch(FORMSPREE_URL,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});if(!response.ok)throw Error('Submission failed');form.innerHTML='<p role="status">Message sent. Thank you for reaching out!</p>';}
 catch{alert('Unable to send your message. Please try again later.');}
 finally{btn.disabled=false;label.hidden=false;label.style.display='inline';loading.style.display='none';}
});
