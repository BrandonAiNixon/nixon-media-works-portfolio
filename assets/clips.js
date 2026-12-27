/* Muted work clips: play only while visible; one control pauses them all. */
{const vids=[...document.querySelectorAll('video[data-clip]')],btn=document.querySelector('[data-pause]');
let on=!matchMedia('(prefers-reduced-motion:reduce)').matches;
const go=v=>on&&v.dataset.seen==='1'?v.play().catch(()=>{}):v.pause();
const io=new IntersectionObserver(es=>es.forEach(e=>{e.target.dataset.seen=e.isIntersecting?'1':'0';go(e.target)}),{threshold:.2});
vids.forEach(v=>{v.muted=true;io.observe(v)});
const label=()=>{if(btn)btn.textContent=on?'Pause clips':'Play clips'};label();
btn&&btn.addEventListener('click',()=>{on=!on;label();vids.forEach(go)});
document.querySelectorAll('video[controls]').forEach(v=>v.addEventListener('play',()=>document.querySelectorAll('video[controls]').forEach(o=>o!==v&&o.pause())));
const nav=document.querySelector('[data-nav]'),mb=document.querySelector('[data-menu]');
if(mb){const set=o=>{nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu'};
mb.addEventListener('click',()=>set(!nav.classList.contains('open')));nav.addEventListener('click',e=>e.target.closest('a')&&set(false));
addEventListener('keydown',e=>e.key==='Escape'&&set(false))}}
