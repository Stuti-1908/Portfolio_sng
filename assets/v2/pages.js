/* Router and inner pages. Routes live in the hash: #work, #case-<slug>, #resume, #credentials, #consulting, #contact. */
(()=>{
const {projects:PROJ,certs,moreCerts}=window.PF;
const $=id=>document.getElementById(id);
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait=ms=>new Promise(r=>setTimeout(r,calm?0:ms));
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const el=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e;};
const page=$('page'),top_=$('top'),curtain=$('curtain');
const bySlug=Object.fromEntries(PROJ.map(p=>[p.slug,p]));
const num=n=>String(n).padStart(2,'0');
const ext='target="_blank" rel="noopener"';
let moved=null,io=null,timers=[];

const foot=()=>`<footer class="sfoot"><div class="wrap"><a href="#top">Home</a><a href="#work">All tickets</a><a href="#resume">Resume</a><a href="#credentials">Credentials</a><a href="#consulting">Consulting</a><a href="#contact">Contact</a><a href="https://github.com/Stuti-1908" ${ext}>GitHub</a><a href="https://linkedin.com/in/stuti-gohil" ${ext}>LinkedIn</a></div></footer>`;
const hero=(bg,fg,kicker,title,one,extra='')=>`<header class="phero" style="--bg:${bg};--fg:${fg}"><div class="wrap">${kicker}<h1 class="disp fit">${title.split(' ').map((w,i)=>`<span style="animation-delay:${i*70}ms">${esc(w)}</span>`).join(' ')}</h1>${one?`<p class="one">${esc(one)}</p>`:''}${extra}</div></header>`;

/* demos for projects without one on the home page live in demos.js */
const DEMOS=window.DEMOS;
function mountDemo(slot,slug){const d=el('div','demo');slot.replaceChildren(d);DEMOS[slug](d)}

/* ---------- case study ---------- */
function caseView(p){
  const idx=PROJ.indexOf(p),next=PROJ[(idx+1)%PROJ.length];
  const homeDemo=document.querySelector(`#top .ch [data-demo="${p.slug}"], #top .ch[data-slug="${p.slug}"] .demo`);
  const hasDemo=homeDemo||DEMOS[p.slug];
  const stubs=[['Client',p.client],['Where',p.region],['When',p.period||''],['My role',p.role],['Platform',p.platform]].filter(x=>x[1]);
  let h=hero(p.bg,p.fg,
    `<a class="back" href="#work">← All tickets</a><div class="ticket"><span class="tag fill" style="--bg:${p.bg}"><span>Ticket ${num(p.n)} · cleared</span></span><span class="tag">${esc(p.status)}</span></div><p class="quote"><span class="mono">The headache</span><br>${esc(p.headache)}</p>`,
    p.title,p.oneLine,
    `<div class="links">${p.live&&p.slug!=='a-square-merch'?`<a class="btn" style="--bg:${p.bg}" href="${esc(p.live)}" ${ext}><span>${p.liveLabel&&p.liveLabel.startsWith('Try')?esc(p.liveLabel):'Visit '+esc(p.liveLabel)} ↗</span></a>`:''}${p.slug==='a-square-merch'?`<a class="btn" style="--bg:${p.bg}" href="${esc(p.live)}" ${ext}><span>Visit the site ↗</span></a>`:''}<a class="btn" style="--bg:${p.bg}" href="#contact"><span>Talk about this</span></a></div>`+
    (p.kpis.length?`<div class="kpis">${p.kpis.map(k=>`<div class="kpi"><b>${esc(k[0])}</b><span>${esc(k[1])}</span></div>`).join('')}</div>`:''));
  if(stubs.length)h+=`<div class="stubs">${stubs.map(s=>`<div><small>${s[0]}</small><b>${esc(s[1])}</b></div>`).join('')}</div>`;
  if(hasDemo)h+=`<section class="sec tint ch-demo" style="--bg:${p.bg};--fg:${p.fg}"><div class="wrap"><h2 class="disp">Play with it</h2><div class="slot" id="slot"></div></div></section>`;
  if(p.brief.length)h+=`<section class="sec"><div class="wrap"><h2 class="disp">The brief</h2>${p.brief.map(t=>`<p class="big-lead">${t}</p>`).join('')}${p.challenges.length?`<div class="notes">${p.challenges.map((c,i)=>`<div class="note"><small>Challenge ${num(i+1)}</small>${esc(c)}</div>`).join('')}</div>`:''}</div></section>`;
  if(p.owned.length)h+=`<section class="sec dark"><div class="wrap"><h2 class="disp">What I owned</h2><ul class="checks">${p.owned.map(o=>`<li><i>✓</i>${esc(o)}</li>`).join('')}</ul></div></section>`;
  if(p.features.length)h+=`<section class="sec"><div class="wrap"><h2 class="disp">What got built</h2><div class="feats">${p.features.map((f,i)=>`<div class="feat"><em>${num(i+1)}</em><b class="disp">${esc(f[1])}</b><p>${esc(f[2])}</p></div>`).join('')}</div></div></section>`;
  if(p.arch.length)h+=`<section class="sec dark"><div class="wrap"><h2 class="disp">How it works</h2><div class="pipe">${p.arch.map(c=>`<div class="col"><h4>${esc(c[0])}</h4>${c[1].map(n=>`<div><b>${esc(n[0])}</b>${esc(n[1])}</div>`).join('')}</div>`).join('<span class="arrow">→</span>')}</div><button type="button" class="run" id="run">Send a request through ▶</button><p class="cap">${esc(p.archCaption)}</p></div></section>`;
  if(p.decisions.length)h+=`<section class="sec"><div class="wrap dec"><h2 class="disp">Hard calls</h2>${p.decisions.map((d,i)=>`<details${i?'':' open'}><summary class="disp">${esc(d[0])}</summary><p>${esc(d[1])}</p></details>`).join('')}</div></section>`;
  if(p.outcomes.length)h+=`<section class="sec tint" style="--bg:${p.bg};--fg:${p.fg}"><div class="wrap"><h2 class="disp">What it delivered</h2><div class="outs">${p.outcomes.map(o=>`<div><b>${esc(o[0])}</b><span>${esc(o[1])}</span></div>`).join('')}</div></div></section>`;
  if(p.stack.length||p.phases.length)h+=`<section class="sec"><div class="wrap">${p.stack.length?`<h2 class="disp">Stack</h2><ul class="chips">${p.stack.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>`:''}${p.phases.length?`<div class="phases">${p.phases.map(s=>`<span>${s}</span>`).join('')}</div>`:''}</div></section>`;
  h+=`<a class="next" href="#case-${next.slug}" style="--bg:${next.bg};--fg:${next.fg}"><div class="wrap"><span class="mono">Next ticket · ${num(next.n)}</span><b class="disp">${esc(next.title)} →</b></div></a>`;
  page.innerHTML=h+foot();
  const slot=$('slot');
  if(homeDemo&&slot){ // borrow the live demo from the home page, give it back on leave
    const mark=document.createComment('demo');homeDemo.before(mark);slot.append(homeDemo);moved={node:homeDemo,mark};
  }else if(slot)mountDemo(slot,p.slug);
  const run=$('run');
  if(run){let busy=false;run.onclick=async()=>{if(busy)return;busy=true;const cols=[...page.querySelectorAll('.col')];for(const c of cols){c.classList.add('lit');await (calm?null:new Promise(r=>timers.push(setTimeout(r,520))));}await wait(700);cols.forEach(c=>c.classList.remove('lit'));busy=false;};}
  io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const li=e.target;io.unobserve(li);setTimeout(()=>li.classList.add('done'),calm?0:[...li.parentNode.children].indexOf(li)*140)}}),{threshold:.6});
  page.querySelectorAll('.checks li').forEach(li=>io.observe(li));
  window.home.see(String(p.n));
  return p.title;
}

/* ---------- work ---------- */
function workView(){
  const F=[['all','All'],['agents','AI agents'],['rag','RAG & LLM'],['product','Apps & platforms'],['auto','Automation'],['consult','Consulting']];
  page.innerHTML=hero('#ff4d1c','#120f0d','<a class="back" href="#top">← Home</a>',`${PROJ.length} tickets. All cleared.`,'Employer, client and self-initiated work. Pick the headache that sounds like yours.')+
   `<div class="wrap"><div class="filters">${F.map((f,i)=>`<button type="button" data-f="${f[0]}" aria-pressed="${!i}">${f[1]}</button>`).join('')}</div><div class="tix" id="tix"></div></div>`+foot();
  const draw=f=>{$('tix').innerHTML=PROJ.filter(p=>f==='all'||p.tags.split(' ').includes(f)).map((p,i)=>`<a class="tk" href="#case-${p.slug}" style="--bg:${p.bg};--fg:${p.fg};animation-delay:${i*45}ms"><span class="mono"><span>Ticket ${num(p.n)}</span><span>${esc(p.status)}</span></span><p>${esc(p.headache)}</p><b class="disp">${esc(p.title)}</b><span class="mono">Open →</span></a>`).join('');};
  page.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{page.querySelectorAll('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));draw(b.dataset.f)});
  draw('all');return 'All work';
}

/* ---------- resume ---------- */
function resumeView(){
  const J=(when,h,org,items)=>`<article class="job"><div class="when">${when}</div><div><h3 class="disp">${h}</h3><b>${org}</b><ul>${items.map(i=>`<li>${i}</li>`).join('')}</ul></div></article>`;
  page.innerHTML=hero('#c9ff3d','#120f0d','<a class="back" href="#top">← Home</a>','Stuti Gohil','AI engineer. LLM agents, RAG, voice agents and workflow automation, shipped full stack. Gandhinagar, India; open to Mumbai, Pune or Bengaluru. Notice period 15 days.',
   `<div class="links"><a class="btn" style="--bg:#c9ff3d" href="assets/Stuti_Gohil_AI_Engineer.pdf" ${ext}><span>Open the PDF ↗</span></a><a class="btn" style="--bg:#c9ff3d" href="#contact"><span>Contact me</span></a></div>`)+
  `<section class="sec"><div class="wrap"><h2 class="disp">Experience</h2>`+
  J('Dec 2026 – now','Freelance Full Stack &amp; AI Developer','Life coaching client, remote',['AI app on Next.js and Supabase.'])+
  J('May 2026 – now','AI Developer','Digital Dada Consulting, New York (remote)',['Relentless: SMS-first AI executive coaching on n8n, Claude and Twilio, with a 0 to 100 scoring engine in Node.js covered by 51 tests.','DocuChase AI: escalating chase for missing tax documents; 260 Word checklists parsed into 1,501 items.','Cleaning Admin: three-role job marketplace on Next.js 15 where the first contractor to accept a job wins.'])+
  J('Apr 2026 – now','Lead Application Developer','Exotic Lobby, Dubai (remote)',['Sole developer of the iOS and Android app, public website and admin platform for a private hypercar network.','Live location, convoy chat, maps and events; media payload cut by 80% (68 MB to 14 MB).'])+
  J('Mar – Aug 2026','AI Consultant &amp; Trainer','Private clients, Europe and Dubai',['Local-first multi-agent system for a film director: 1 orchestrator and 10 agents on n8n, Docker and Ollama; trained the client to run it.'])+
  J('Jan – Jul 2026','AI Developer Intern','SporTech Innovation Lab, Pune',['LevelUp Northeast 2026 registration portal: 5,000+ users on launch day with zero data corruption.','Two-tier RAG with a sub-500 ms fast path and a deeper fallback on FastAPI, Qdrant and Gemini.'])+
  J('May – Jul 2025','Software Developer Intern','Infosoft LLC, Colorado Springs (remote)',['Selvenza: detects and heals UI selector drift, saving 40+ QA hours per release.'])+
  `</div></section><section class="sec dark"><div class="wrap"><h2 class="disp">Skills</h2><ul class="chips">${['Python','TypeScript','SQL','Claude','OpenAI','Gemini','Ollama','LangChain','LangGraph','CrewAI','RAG','Vapi','FastAPI','Node.js','Next.js','React Native','PostgreSQL','Supabase','pgvector','Qdrant','Redis','n8n','Make','Zapier','Twilio','Stripe','Docker','AWS','Azure','Playwright'].map(s=>`<li>${s}</li>`).join('')}</ul></div></section>`+
  `<section class="sec"><div class="wrap"><h2 class="disp">Education</h2><p class="big-lead">B.Tech, Information and Communication Technology, Pandit Deendayal Energy University. CPI 8.89/10, Nov 2022 to May 2026.</p><div class="links"><a class="btn" style="--bg:#f4eee2" href="#credentials"><span>Certifications →</span></a><a class="btn" style="--bg:#f4eee2" href="#work"><span>All the work →</span></a></div></div></section>`+foot();
  return 'Resume';
}

/* ---------- credentials ---------- */
function credView(){
  const F=[['all','All'],['ai','AI & ML'],['cloud','Cloud'],['data','Data'],['business','Business']];
  page.innerHTML=hero('#2433e6','#f4eee2','<a class="back" href="#top">← Home</a>','Receipts, certified','Two proctored Oracle Cloud professional certifications, plus 40+ certificates from courses and programs.',
   `<div class="kpis"><div class="kpi"><b>2</b><span>proctored Oracle certifications</span></div><div class="kpi"><b>8.89</b><span>CPI out of 10</span></div><div class="kpi"><b>Top 1%</b><span>PepsiCo Sales Star, 35,000+</span></div><div class="kpi"><b>200K+</b><span>LinkedIn impressions on AI writing</span></div></div>`)+
   `<section class="sec"><div class="wrap"><h2 class="disp">The wall</h2><p class="big-lead">Tap any picture to open it.</p><div class="filters">${F.map((f,i)=>`<button type="button" data-f="${f[0]}" aria-pressed="${!i}">${f[1]}</button>`).join('')}</div><div class="wall" id="wall"></div></div></section>`+
   `<section class="sec dark"><div class="wrap"><h2 class="disp">Also completed</h2><ul class="chips">${moreCerts.map(c=>`<li>${esc(c[1])} · ${esc(c[0])}</li>`).join('')}</ul></div></section>`+foot();
  const draw=f=>{$('wall').innerHTML=certs.filter(c=>f==='all'||c[3].split(' ').includes(f)).map(c=>{const inner=`${c[2]?`<img src="assets/certs/${esc(c[2])}.webp" alt="" loading="lazy">`:''}<small>${esc(c[0])}</small><b>${esc(c[1])}</b>`;return c[2]?`<button type="button" class="cert" data-img="certs/${esc(c[2])}.webp">${inner}</button>`:`<div class="cert">${inner}</div>`}).join('');
    $('wall').querySelectorAll('img').forEach(i=>i.onerror=()=>i.remove());};
  page.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{page.querySelectorAll('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));draw(b.dataset.f)});
  draw('all');
  $('wall').onclick=e=>{const b=e.target.closest('[data-img]');if(!b)return;const l=el('div','light',`<button type="button" class="pill">Close ✕</button><img src="${b.dataset.img}" alt="${esc(b.querySelector('b').textContent)} certificate">`);
    const shut=()=>{l.remove();removeEventListener('keydown',key);b.focus()},key=ev=>{if(ev.key==='Escape')shut()};l.onclick=ev=>{if(ev.target.tagName!=='IMG')shut()};addEventListener('keydown',key);page.append(l);l.querySelector('button').focus();};
  return 'Credentials';
}

/* ---------- consulting ---------- */
function consultView(){
  const M=[['AI for decision-makers',"What LLMs can and can't do, and how to spot real opportunities."],['Prompting & AI tools','Getting reliable, professional output from ChatGPT, Claude and Gemini.'],['Custom automations','Building workflows in n8n, Make and Zapier that remove repetitive work.'],['AI agents','How agents, routers and tools work together, and how to supervise them.'],['Governance & privacy','Access control, human-in-the-loop design and local-first options for confidential data.'],['Ownership & handover','Running, monitoring and extending the system without outside help.']];
  page.innerHTML=hero('#ff7ac6','#120f0d','<a class="back" href="#top">← Home</a>','Teach them, then leave','Past consulting and training, March to August 2026: AI systems for private clients in Europe and Dubai, and the training to run them without me.')+
   `<section class="sec"><div class="wrap"><h2 class="disp">Who I worked with</h2><div class="feats"><div class="feat"><em>Film · Europe &amp; Dubai</em><b class="disp">A private AI operating system</b><p>An 11-agent local-first system with a master intent router and per-agent access control. The director now runs it independently.</p><p style="margin-top:10px"><a href="#case-agent-os">Open the ticket →</a></p></div><div class="feat"><em>Operations · Dubai</em><b class="disp">AI and automation for managers</b><p>Advised operations leaders on where AI, automations and agents fit their workflows, then taught their teams the tools.</p></div></div></div></section>`+
   `<section class="sec dark"><div class="wrap dec"><h2 class="disp">What I taught</h2>${M.map((m,i)=>`<details><summary class="disp">${num(i+1)} ${m[0]}</summary><p>${m[1]}</p></details>`).join('')}</div></section>`+
   `<section class="sec"><div class="wrap"><h2 class="disp">How it ran</h2><ul class="checks" style="color:var(--ink)">${['Audit: map processes and find where AI returns the most','Blueprint: a clear written plan leadership can approve','Build: systems built with the team','Train: hands-on sessions on their own workflows','Independence: the client owns it'].map(s=>`<li class="done"><i>✓</i>${s}</li>`).join('')}</ul></div></section>`+foot();
  return 'Consulting';
}

/* ---------- contact ---------- */
function contactView(){
  page.innerHTML=hero('#ff4d1c','#120f0d','<a class="back" href="#top">← Home</a>',"Let's talk",'Open to full-time AI engineering and full-stack roles. Based in Gandhinagar, India, open to relocate or work remotely.')+
   `<section class="sec"><div class="wrap"><h2 class="disp">Write the ticket</h2><form class="cform" id="cform" novalidate><input name="name" placeholder="Name" aria-label="Name" autocomplete="name" maxlength="80"><input name="email" type="email" placeholder="Email" aria-label="Email" autocomplete="email" maxlength="120"><select name="topic" aria-label="What do you need?"><option>Full-time role</option><option>Discuss a project</option><option>Past consulting and training work</option><option>Something else</option></select><textarea name="message" placeholder="Message" aria-label="Message" maxlength="3000"></textarea><input name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px"><div class="links"><button class="btn" type="submit" id="csend" style="--bg:#f4eee2"><span>Send message →</span></button><a class="btn" style="--bg:#f4eee2" href="https://cal.com/stuti-sg19" ${ext}><span>Book a 20-minute call ↗</span></a></div><p class="mono" id="cstat" role="status">Or email <a href="mailto:sng19.work@gmail.com">sng19.work@gmail.com</a></p></form></div></section>`+foot();
  const form=$('cform'),stat=$('cstat'),send=$('csend');
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    const f=Object.fromEntries(new FormData(form));
    if((f.name||'').trim().length<2||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email||'')||(f.message||'').trim().length<10){stat.textContent='Please add your name, a valid email and a message of at least 10 characters.';return}
    if(f._honey)return;
    send.disabled=true;stat.textContent='Sending…';
    try{
      const res=await fetch('https://formsubmit.co/ajax/sng19.work@gmail.com',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
        body:JSON.stringify({name:f.name,email:f.email,topic:f.topic,message:f.message,_subject:`Portfolio enquiry from ${f.name}`,_replyto:f.email,_template:'table',_captcha:'false',
          _autoresponse:'Thank you for getting in touch. I have received your message and will reply within 24 hours. - Stuti Gohil'})});
      const data=await res.json().catch(()=>({}));
      if(!res.ok||data.success==='false')throw new Error('failed');
      form.reset();stat.textContent='Message received. You will get a reply within 24 hours.';
    }catch(_){stat.textContent='Could not send right now. Please email me directly at sng19.work@gmail.com.'}
    send.disabled=false;
  });
  return 'Contact';
}

/* ---------- router ---------- */
const STATIC={work:[workView,'#ff4d1c','#120f0d','All tickets'],resume:[resumeView,'#c9ff3d','#120f0d','Resume'],credentials:[credView,'#2433e6','#f4eee2','Credentials'],consulting:[consultView,'#ff7ac6','#120f0d','Consulting'],contact:[contactView,'#ff4d1c','#120f0d',"Let's talk"]};
function resolve(h){
  if(h.startsWith('case-')){const p=bySlug[h.slice(5)];return p?{draw:()=>caseView(p),bg:p.bg,fg:p.fg,label:p.title}:null;}
  const s=STATIC[h];return s?{draw:s[0],bg:s[1],fg:s[2],label:s[3]}:null;
}
const fit=()=>page.querySelectorAll('.fit').forEach(h=>{let s=Math.min(190,innerWidth*.19);h.style.fontSize=s+'px';while(s>34&&h.scrollWidth>h.clientWidth+1){s-=4;h.style.fontSize=s+'px'}});
function leave(){timers.forEach(clearTimeout);timers=[];io&&io.disconnect();io=null;if(moved){moved.mark.replaceWith(moved.node);moved=null;}}
let shown=null,token=0;
const jumpTo=y=>{document.documentElement.style.scrollBehavior='auto';scrollTo(0,y);document.documentElement.style.scrollBehavior='';};
async function route(first){
  const h=decodeURIComponent(location.hash.slice(1)),r=resolve(h),me=++token;
  const swap=()=>{
    leave();
    if(r){window.home.hide();top_.hidden=true;page.hidden=false;const t=r.draw();document.title=t+' · Stuti Gohil';jumpTo(0);fit();document.fonts.ready.then(fit);shown=h;}
    else{const back=shown!==null;page.hidden=true;page.innerHTML='';top_.hidden=false;shown=null;document.title='Stuti Gohil · Clear my plate';window.home.show();
      if(h&&h!=='top'){const t=$(h);if(t&&(back||first===true))jumpTo(t.getBoundingClientRect().top+scrollY);}else if(back||h==='top')jumpTo(0);}
  };
  const changing=r||shown!==null;
  if(!changing||calm||first===true){swap();return;}
  const c=r||{bg:'#ff4d1c',fg:'#120f0d',label:'Home'};
  curtain.style.setProperty('--bg',c.bg);curtain.style.setProperty('--fg',c.fg);curtain.innerHTML=`<b>${esc(c.label)}</b>`;
  curtain.classList.remove('go');void curtain.offsetWidth;curtain.classList.add('go');
  await wait(390);if(me!==token)return;swap();
}
addEventListener('hashchange',route);
let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==rw){rw=innerWidth;fit()}});
route(true);
})();
