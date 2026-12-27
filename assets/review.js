/* Review layer. Only appears when the site is opened from the review page (?review=1). Delete this file at launch. */
{const KEY='nmw-review';let on=false;
try{if(new URLSearchParams(location.search).has('review'))sessionStorage.setItem(KEY,'1');on=sessionStorage.getItem(KEY)==='1'}catch(e){}
if(on&&window===window.top){
const v=location.pathname.includes('/b/')?'B':'A';
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{notes:[]}}catch(e){return{notes:[]}}};
const css=document.createElement('style');css.textContent=`
#rv{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:60;display:flex;gap:4px;align-items:center;background:#fff;color:#252525;border:2px solid #310c1f;border-radius:99px;padding:5px;box-shadow:0 12px 34px #280a1966;font:600 14px/1.2 Montserrat,Arial,sans-serif;white-space:nowrap}
#rv a,#rv button{display:inline-flex;align-items:center;min-height:44px;padding:4px 15px;border-radius:99px;border:0;background:none;text-decoration:none;color:inherit;font:inherit;cursor:pointer}
#rv a:hover{background:#f0d9e5}#rv [aria-current]{background:#310c1f;color:#fff}#rv [aria-current]:hover{background:#310c1f}#rv .n{background:#a51f62;color:#fff}
#rvd{width:min(480px,calc(100vw - 24px));border:0;border-radius:20px;padding:26px;color:#252525;font:400 16px/1.5 Montserrat,Arial,sans-serif}#rvd h2{font-size:30px;margin-bottom:16px}
#rvd label{display:block;font-weight:600;font-size:15px;margin:14px 0 6px}#rvd select,#rvd textarea{width:100%;font:inherit;padding:11px 12px;border:1px solid #8a7580;border-radius:10px;background:#fff;color:inherit}#rvd textarea{min-height:120px;resize:vertical}
#rvd .r{display:flex;gap:10px;margin-top:18px}#rvd .rvx{background:none;border:1px solid #252525;border-radius:99px;padding:8px 20px;min-height:48px}#rvd p{font-size:14px;color:#5b5257;margin-top:14px}
.rvn{margin-left:auto;margin-right:10px}body{padding-bottom:76px;background:#280a19}main{background:#fff}
@media(max-width:560px){#rv{font-size:13px}#rv a,#rv button{padding:4px 11px}}`;document.head.append(css);
const bar=document.createElement('div');bar.id='rv';bar.setAttribute('role','region');bar.setAttribute('aria-label','Review tools');
bar.innerHTML=`<a href="../a/index.html"${v==='A'?' aria-current="true"':''} aria-label="Version A">A</a><a href="../b/index.html"${v==='B'?' aria-current="true"':''} aria-label="Version B">B</a><button class="n">Leave a note</button><a href="../index.html#feedback" class="c"></a>`;document.body.append(bar);
const count=()=>{const n=load().notes.length;bar.querySelector('.c').textContent=n?`Finish (${n})`:'Finish'};count();
const d=document.createElement('dialog');d.id='rvd';d.setAttribute('aria-labelledby','rvt');
d.innerHTML='<form method="dialog"><h2 id="rvt">Leave a note</h2><label for="rvs">About which part?</label><select id="rvs"></select><label for="rvx">What would you change, or keep?</label><textarea id="rvx" required></textarea><div class="r"><button class="pill" value="save">Save note</button><button class="rvx" type="button">Cancel</button></div><p>Notes are saved in this browser. Send them from the Finish page.</p></form>';document.body.append(d);
const sel=d.querySelector('select'),txt=d.querySelector('textarea');
const open=name=>{const secs=[...document.querySelectorAll('[data-sec]')];const names=[...new Set(['Whole page',...secs.map(s=>s.dataset.sec),...(name?[name]:[])])];
sel.replaceChildren(...names.map(n=>new Option(n,n)));
const mid=innerHeight*.45,cur=secs.find(s=>{const r=s.getBoundingClientRect();return r.top<=mid&&r.bottom>=mid});sel.value=name||(cur?cur.dataset.sec:'Whole page');d.showModal();txt.focus()};
bar.querySelector('.n').onclick=()=>open();d.querySelector(".rvx").onclick=()=>d.close();
d.querySelector('form').addEventListener('submit',e=>{e.preventDefault();const t=txt.value.trim();if(!t)return;const s=load();
s.notes.push({v,page:document.title.replace(/: Nixon Media Works.*| portfolio$/,'').replace(/^Nixon Media Works.*/,'Home'),sec:sel.value,text:t});
try{localStorage.setItem(KEY,JSON.stringify(s))}catch(err){alert('This browser is blocking saved notes. Try a normal (not private) window.');return}
txt.value='';d.close();count();const b=bar.querySelector('.n');b.textContent='Note saved';setTimeout(()=>b.textContent='Leave a note',1600)});
document.querySelectorAll('dialog[id^="d-"] .dbar').forEach(b=>{const n=document.createElement('button');n.className='rvn';n.textContent='Leave a note';n.onclick=()=>open('Client: '+b.closest('dialog').querySelector('h2').textContent);b.insertBefore(n,b.lastElementChild)});
}}
