/* Product-style demos for every project. All names, messages and numbers inside them are made-up samples unless noted. */
(()=>{
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait=ms=>new Promise(r=>setTimeout(r,calm?0:ms));
const win=(title,body,{dark,note='Simulation'}={})=>`<div class="win${dark?' dk':''}"><div class="win-top"><span class="dots"><i></i><i></i><i></i></span><b>${title}</b><span class="sim">${note}</span></div><div class="win-body">${body}</div></div>`;
const B=(label,k,alt)=>`<button type="button" class="d-btn${alt?' alt':''}" data-k="${k}">${label}</button>`;
const tools=root=>({q:s=>root.querySelector(s),all:s=>[...root.querySelectorAll(s)],k:k=>root.querySelector(`[data-k="${k}"]`)});
const chip=(t,c='')=>`<span class="d-chip ${c}">${t}</span>`;
const add=(list,html,max=6)=>{const li=document.createElement('li');li.innerHTML=html;list.append(li);while(list.children.length>max)list.firstElementChild.remove()};
const flowSet=(items,i)=>items.forEach((li,n)=>li.className=n<i?'done':n===i?'on':'');

const D={};

/* ---------- YourInboxHero ---------- */
D.yourinboxhero=root=>{
  root.innerHTML=win('Chase an overdue invoice',`
    <div class="d-card soft d-row"><div><b>INV-2041 · $7,850</b><div class="d-note">Sample client</div></div><span data-k="state">${chip('Overdue','bad')}</span></div>
    <ul class="d-flow"><li>Email</li><li>SMS</li><li>Voice call</li></ul>
    <div class="d-card" data-k="preview" style="min-height:112px"><span class="d-k">Next message</span><p class="d-note">Press "Send next reminder" to see what the client gets.</p></div>
    <div class="d-acts">${B('Send next reminder','next')}${B('Client pays','pay',1)}</div>
    <ul class="d-log" data-k="log"></ul>
    <details><summary class="d-k" style="cursor:pointer;min-height:36px;display:flex;align-items:center">See the real invoices screen (demo data)</summary><img class="d-img" src="assets/v2/img/invoices.jpg" alt="YourInboxHero invoices screen with demo data" loading="lazy"></details>`);
  const {k,all}=tools(root),steps=all('.d-flow li');let n=0,paid=false;
  const M=[['Email','<b>Invoice INV-2041 is overdue</b><p class="d-note">Hi, a friendly reminder that $7,850 was due last week. You can pay from the link in this email.</p>'],
    ['SMS','<div class="d-bub">Reminder: invoice INV-2041 ($7,850) is still open. Reply if something is wrong.</div>'],
    ['Voice call','<div class="d-row"><b>Calling accounts team…</b>'+chip('ringing','warn')+'</div><p class="d-note">"I\'m calling about invoice INV-2041. Is there anything holding up payment?"</p>']];
  const reset=()=>{n=0;paid=false;flowSet(steps,-1);k('state').innerHTML=chip('Overdue','bad');k('preview').innerHTML='<span class="d-k">Next message</span><p class="d-note">Press "Send next reminder" to see what the client gets.</p>';k('log').innerHTML='';k('next').textContent='Send next reminder';k('next').disabled=k('pay').disabled=false};
  k('next').onclick=()=>{if(paid||n===3)return reset();k('preview').innerHTML=`<span class="d-k">${M[n][0]}</span>${M[n][1]}`;flowSet(steps,n);k('state').innerHTML=chip('Chasing','warn');add(k('log'),`<span>${M[n][0]} sent</span>${chip('no reply yet')}`,3);n++;if(n===3)k('next').textContent='Start again'};
  k('pay').onclick=()=>{paid=true;flowSet(steps,n);steps.slice(n).forEach(s=>s.className='');k('state').innerHTML=chip('Paid','good');k('preview').innerHTML='<span class="d-k">Payment received</span><b>All further reminders are cancelled automatically.</b><p class="d-note">A signature-verified Stripe webhook is what confirms the money arrived.</p>';add(k('log'),`<span>Payment confirmed</span>${chip('chasing stopped','good')}`,3);k('next').textContent='Start again';k('pay').disabled=true};
};

/* ---------- Exotic Lobby ---------- */
D['exotic-lobby']=root=>{
  const route='M46 372 C90 340 96 300 150 292 S236 300 262 254 S262 170 330 160 S424 188 456 142 S486 66 556 48';
  let streets='';for(let x=-40;x<660;x+=46)streets+=`<path d="M${x} -10 L${x+90} 430"/>`;for(let y=10;y<430;y+=42)streets+=`<path d="M-10 ${y} L610 ${y-64}"/>`;
  const cars=[['Lead','#fff','L'],['You','#e9b23c','Y'],['Car 3','#6fb7ff','3'],['Sweep','#ff7a59','S']];
  root.innerHTML=win('Exotic Lobby · Convoy',`
    <div class="d-tabs">${[['map','Live map'],['chat','Chat'],['event','Event'],['app','App screens']].map((t,i)=>`<button type="button" data-tab="${t[0]}" aria-pressed="${!i}">${t[1]}</button>`).join('')}</div>
    <div data-pane="map" style="display:grid;gap:10px">
      <div class="ex-map">
        <svg viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Sample map: four cars driving one route together">
          <rect x="-100" y="-100" width="800" height="620" fill="#15171c"/>
          <g stroke="#23262d" stroke-width="3" fill="none">${streets}</g>
          <path d="M360 440 C380 360 450 350 470 300 S540 230 640 236 L640 440 Z" fill="#0f2230"/>
          <path d="M360 440 C380 360 450 350 470 300 S540 230 640 236" fill="none" stroke="#1d3b52" stroke-width="3"/>
          <path d="M40 60 h110 l18 70 -96 30 -40 -40z" fill="#16261d"/><path d="M300 300 h80 v56 h-92z" fill="#16261d"/>
          <g fill="none" stroke="#343842" stroke-linecap="round"><path d="M-10 230 C120 240 250 120 610 110" stroke-width="10"/><path d="M180 -10 C200 130 300 250 300 430" stroke-width="10"/></g>
          <path d="${route}" fill="none" stroke="#e9b23c" stroke-opacity=".22" stroke-width="14" stroke-linecap="round"/>
          <path data-k="route" d="${route}" fill="none" stroke="#e9b23c" stroke-width="4.5" stroke-linecap="round"/>
          <circle cx="46" cy="372" r="7" fill="#15171c" stroke="#e9b23c" stroke-width="4"/>
          <g transform="translate(556 48)"><circle r="11" fill="#e9b23c"/><path d="M-3 -5 V6 M-3 -5 H5 L2 -2 L5 1 H-3" stroke="#17120a" stroke-width="2" fill="none"/></g>
          ${cars.map((c,i)=>`<g data-car="${i}"><circle class="halo" r="19" fill="${c[1]}" fill-opacity=".18"/><circle r="11" fill="${c[1]}" stroke="#0d0e11" stroke-width="3"/><text y="4" text-anchor="middle" font-size="11" font-weight="800" fill="#0d0e11">${c[2]}</text></g>`).join('')}
        </svg>
        <div class="ex-hud" style="top:10px"><div class="ex-pill"><small>Sample drive</small>Coast Run</div><div class="ex-pill ex-live">4 sharing location</div></div>
        <div class="ex-hud" style="bottom:10px"><div class="ex-pill"><small data-k="who">Whole convoy</small><span data-k="info">Together on route</span></div></div>
      </div>
      <div class="ex-cars"><button type="button" data-pick="-1" aria-pressed="true">Overview<small>whole route</small></button>${cars.map((c,i)=>`<button type="button" data-pick="${i}" aria-pressed="false">${c[0]}<small data-gap="${i}">on route</small></button>`).join('')}</div>
    </div>
    <div data-pane="chat" hidden style="display:grid;gap:10px">
      <div class="d-thread" data-k="thread"><div class="d-bub"><small>Lead</small>Fuel stop just after the bridge.</div><div class="d-bub"><small>Car 3</small>Copy that.</div><div class="d-bub"><small>Sweep</small>All four still together.</div></div>
      <div class="d-acts">${['On my way','Stopping for fuel','Caught up'].map(t=>`<button type="button" class="d-btn alt" data-say="${t}">${t}</button>`).join('')}</div>
    </div>
    <div data-pane="event" hidden>
      <div class="d-card soft"><span class="d-k">Sample event</span><b style="font-size:20px">Sunday Coast Run</b><p class="d-note">Meet 07:00 · coast road loop · breakfast after</p>
        <div class="d-row" style="margin-top:12px"><span class="d-note" data-k="going">3 members going</span>${B('RSVP','rsvp')}</div></div>
    </div>
    <div data-pane="app" hidden><img class="d-img" src="assets/v2/img/lobby.jpg" alt="Exotic Lobby app screens: communities, events and garage" loading="lazy" style="background:#000"></div>
    <div class="d-card ex-pay"><div class="d-row"><b>Media the app had to load</b><span data-k="mb">${chip('68 MB before','bad')}</span></div><div class="ex-bar"><i data-k="bar" style="width:100%"></i></div><div class="d-row"><span class="d-note">Real result: 73 assets moved off a failing CDN.</span>${B('Show after my fix','slim',1)}</div></div>`,
    {dark:1,note:'Simulated data'});
  const {q,all,k}=tools(root);
  const path=k('route'),svg=q('svg'),marks=all('[data-car]'),len=path.getTotalLength?.()||800;
  let t=.3,pick=-1,seen=false,raf=0,view=[0,0,600,420],tab='map';
  const gaps=[0,.055,.115,.175];
  const frame=()=>{
    if(!calm)t=(t+.0009)%1;
    const pos=gaps.map(g=>path.getPointAtLength(((t+.18-g+1)%1)*len));
    marks.forEach((m,i)=>{m.setAttribute('transform',`translate(${pos[i].x} ${pos[i].y})`);m.querySelector('.halo').setAttribute('r',i===pick?28:19)});
    const goal=pick<0?[0,0,600,420]:[pos[pick].x-150,pos[pick].y-105,300,210];
    view=view.map((v,i)=>v+(goal[i]-v)*(calm?1:.09));svg.setAttribute('viewBox',view.join(' '));
    const left=Math.max(.1,(1-((t+.18)%1))*18);
    if(pick<0){k('who').textContent='Whole convoy';k('info').textContent=left.toFixed(1)+' km to the meet point'}
    else{k('who').textContent=cars[pick][0];k('info').textContent=pick?`${(gaps[pick]*18).toFixed(1)} km behind the lead`:`Leading · ${left.toFixed(1)} km to go`}
    if(seen&&tab==='map'&&!calm)raf=requestAnimationFrame(frame);
  };
  const kick=()=>{cancelAnimationFrame(raf);if(tab==='map')frame()};
  cars.forEach((c,i)=>q(`[data-gap="${i}"]`).textContent=i?`${(gaps[i]*18).toFixed(1)} km back`:'front');
  new IntersectionObserver(es=>{seen=es[es.length-1].isIntersecting;if(seen)kick();else cancelAnimationFrame(raf)}).observe(q('.ex-map'));
  all('[data-pick]').forEach(b=>b.onclick=()=>{pick=+b.dataset.pick;all('[data-pick]').forEach(x=>x.setAttribute('aria-pressed',x===b));kick()});
  all('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;all('[data-tab]').forEach(x=>x.setAttribute('aria-pressed',x===b));all('[data-pane]').forEach(p=>p.hidden=p.dataset.pane!==tab);all('[data-pane]').forEach(p=>p.style.display=p.hidden?'none':'grid');kick()});
  all('[data-pane][hidden]').forEach(p=>p.style.display='none');
  all('[data-say]').forEach(b=>b.onclick=async()=>{const box=k('thread');const say=(who,text,me)=>{const d=document.createElement('div');d.className='d-bub'+(me?' me':'');d.innerHTML=`<small>${who}</small>${text}`;box.append(d);box.scrollTop=box.scrollHeight};say('You',b.dataset.say,1);await wait(600);say('Lead','Got it. Holding the pace.')});
  let going=false;k('rsvp').onclick=()=>{going=!going;k('going').textContent=going?'4 members going, including you':'3 members going';k('rsvp').textContent=going?'Cancel RSVP':'RSVP'};
  let slim=false;k('slim').onclick=()=>{slim=!slim;k('bar').style.width=slim?'20.6%':'100%';k('mb').innerHTML=slim?chip('14 MB after','good'):chip('68 MB before','bad');k('slim').textContent=slim?'Show before':'Show after my fix'};
  frame();
};

/* ---------- SOPBot + WorkflowIQ ---------- */
D.sopbot=root=>{
  root.innerHTML=win('SOPBot · call to document',`
    <div class="d-card soft"><div class="d-row"><b data-k="status">Ready to call</b>${B('📞 Call SOPBot','call')}</div><div class="wave" aria-hidden="true">${'<i></i>'.repeat(34)}</div><div class="d-thread" data-k="talk" style="height:118px"><p class="d-note">Describe a process out loud. Watch it become a document and a ranked list.</p></div></div>
    <ul class="d-flow"><li>Voice</li><li>Transcript</li><li>Claude</li><li>JSON schema</li><li>Google Docs</li></ul>
    <div class="d-tabs"><button type="button" data-tab="doc" aria-pressed="true">SOP document</button><button type="button" data-tab="rank" aria-pressed="false">WorkflowIQ ranking</button></div>
    <div class="d-card sop-doc" data-pane="doc"><div><b style="font-size:17px">Client Onboarding</b></div><div><b>Purpose:</b> set up every new client the same way within one business day.</div><div><b>Trigger:</b> contract signed in the CRM.</div><div>1. Create the client folder from the template.</div><div>2. Send the welcome email and intake form.</div><div>3. Schedule the kickoff call.</div><div><b>Edge case:</b> no signed NDA? Pause and route to Legal.</div></div>
    <ul class="d-card sop-rank" data-pane="rank" hidden><li><span class="d-note">Make a call first to get a ranking.</span></li></ul>`);
  const {q,all,k}=tools(root),bars=all('.wave i'),flow=all('.d-flow li'),doc=all('.sop-doc div');
  doc.forEach(d=>d.classList.add('in'));
  const show=name=>{all('[data-tab]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.tab===name));all('[data-pane]').forEach(p=>p.hidden=p.dataset.pane!==name)};
  all('[data-tab]').forEach(b=>b.onclick=()=>show(b.dataset.tab));
  let busy=false;
  k('call').onclick=async()=>{if(busy)return;busy=true;const btn=k('call'),talk=k('talk');btn.disabled=true;talk.innerHTML='';doc.forEach(d=>d.classList.remove('in'));show('doc');
    const iv=calm?0:setInterval(()=>bars.forEach(b=>b.style.height=6+Math.random()*34+'px'),120);
    const say=async(who,text,me)=>{const d=document.createElement('div');d.className='d-bub'+(me?' me':'');d.innerHTML=`<small>${who}</small>${text}`;talk.append(d);talk.scrollTop=talk.scrollHeight;await wait(900)};
    k('status').textContent='On the call…';flowSet(flow,0);
    await say('SOPBot','Which process should we write down?');await say('Teammate','Onboarding. When a client signs, we create their folder, send the intake form and book a kickoff.',1);await say('SOPBot','What if something is missing, like the NDA?');await say('Teammate','Then we pause and send it to Legal.',1);
    clearInterval(iv);bars.forEach(b=>b.style.height='5px');
    for(let i=1;i<5;i++){flowSet(flow,i);k('status').textContent=['','Transcribing…','Claude is structuring it…','Checking the schema…','Writing the Google Doc…'][i];await wait(450)}
    flowSet(flow,5);for(const d of doc){d.classList.add('in');await wait(160)}
    q('.sop-rank').innerHTML=[['Send welcome email and intake form','Automate first',92],['Create client folder from template','Automate next',78],['Schedule the kickoff call','Then this',55],['Route a missing NDA to Legal','Keep a person in',30]].map(r=>`<li><div><b>${r[0]}</b><div class="d-note">${r[1]} · sample ranking</div></div><i style="width:${r[2]}%"></i></li>`).join('');
    k('status').textContent='Document and ranking ready';btn.textContent='Call again';btn.disabled=false;busy=false};
};

/* ---------- Private AI OS ---------- */
D['agent-os']=root=>{
  const ROLES=['Scheduling','Research','Script & notes','Email & comms','Budget','Production docs','Knowledge base','Travel','Social & PR','Admin'];
  const REQ=[['Move the shoot',0,'shoot calendar'],['Find that contract note',6,'knowledge base'],['Reply to the producer',3,'email drafts'],['Are we over budget?',4,'budget sheet']];
  root.innerHTML=win('One router, ten agents',`
    <div class="router"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg><div class="hub">Intent<br>router</div><div class="pk"></div></div>
    <div class="d-acts">${REQ.map(r=>`<button type="button" class="d-btn alt" data-to="${r[1]}" data-can="${r[2]}">${r[0]}</button>`).join('')}</div>
    <div class="d-card soft" data-k="card" style="min-height:92px"><p class="d-note">Tap a request and follow it to the one agent that handles it.</p></div>`,{dark:1,note:'Illustrative roles'});
  root.querySelector('.win').style.setProperty('--ac','#c9ff3d');
  const {q,all,k}=tools(root),router=q('.router'),wires=q('.router svg'),pk=q('.pk');
  const nodes=ROLES.map((r,i)=>{const a=-Math.PI/2+i*Math.PI/5,x=50+36*Math.cos(a),y=50+43*Math.sin(a);
    wires.insertAdjacentHTML('beforeend',`<line x1="50" y1="50" x2="${x}" y2="${y}" stroke="#c9ff3d33" stroke-width=".4"/>`);
    const n=document.createElement('span');n.className='node';n.textContent=r;n.style.left=x+'%';n.style.top=y+'%';router.append(n);return{n,x,y}});
  all('[data-to]').forEach(b=>b.onclick=async()=>{const i=+b.dataset.to,t=nodes[i];nodes.forEach(o=>o.n.classList.remove('hit'));k('card').innerHTML='<p class="d-note">Routing on your machine…</p>';
    if(!calm)pk.animate([{left:'50%',top:'50%',opacity:1},{left:t.x+'%',top:t.y+'%',opacity:1}],{duration:450,easing:'ease-in'});
    await wait(440);nodes.forEach(o=>o.n.classList.remove('hit'));t.n.classList.add('hit');
    k('card').innerHTML=`<div class="d-row"><b>${ROLES[i]} agent</b>${chip('stays local','good')}</div><p class="d-note">"${b.textContent}" goes to this agent only. It can open the ${b.dataset.can} and nothing else.</p>`});
};

/* ---------- Relentless ---------- */
D.relentless=root=>{
  root.innerHTML=win('Relentless · coaching by text',`
    <div class="rl-top"><div class="rl-ring" style="--v:0" data-k="ring"><b data-k="score">–</b></div><div><b>Today's readiness</b><p class="d-note">Reply to the morning text to score it. This formula is illustrative, not the real engine.</p></div></div>
    <div class="d-thread" data-k="thread"><div class="d-bub"><small>Coach · morning briefing</small>Morning, Alex. Top 3 today: close the hiring plan, prep the investor call, protect 9 to 11 for deep work.</div><div class="d-bub"><small>Coach</small>Reply with sleep, energy and soreness, each 1 to 5.</div></div>
    <div class="d-three keep">${[['4 3 2'],['5 5 1'],['2 1 4']].map(r=>`<button type="button" class="d-btn alt" data-r="${r[0]}">${r[0]}</button>`).join('')}</div>`,{note:'Made-up messages'});
  root.querySelector('.win').style.setProperty('--ac','#8a2bd1');
  const {all,k}=tools(root);
  all('[data-r]').forEach(b=>b.onclick=async()=>{const [s,e,so]=b.dataset.r.split(' ').map(Number),score=Math.round((s+e+(6-so))/15*100),box=k('thread');
    const say=(who,text,me)=>{const d=document.createElement('div');d.className='d-bub'+(me?' me':'');d.innerHTML=`<small>${who}</small>${text}`;box.append(d);box.scrollTop=box.scrollHeight};
    all('[data-r]').forEach(x=>x.disabled=true);say('Alex',b.dataset.r,1);await wait(600);k('ring').style.setProperty('--v',score);k('score').textContent=score;
    say('Coach',score>=75?'Strong day. Take the investor call prep first.':score>=50?'Steady day. Keep the 9 to 11 block and cut one meeting.':'Low tank. Move the hard call and protect an early night.');
    all('[data-r]').forEach(x=>x.disabled=false)});
};

/* ---------- Selvenza: snapshot, compare, update the tests ---------- */
D.selvenza=root=>{
  const before="<span>await page.fill('#email', 'qa@example.com');</span><span>await page.click('a.guest-link');</span><span>await page.click('#btn-submit-order');</span><span>await expect(page).toHaveURL(/confirmation/);</span>";
  root.innerHTML=win('Selvenza · after a deployment',`
    <div class="d-two">
      <div><span class="d-k">Baseline snapshot</span><div class="sz-page"><span class="sz-el sz-in" data-el="email-a">Email</span><span class="sz-el sz-buy" data-el="buy-a">Place order</span><span class="sz-el sz-link" data-el="guest">Guest checkout</span></div></div>
      <div><span class="d-k">New deployment</span><div class="sz-page"><span class="sz-el sz-in">Email</span><span class="sz-el sz-in" data-el="promo">Promo code</span><span class="sz-el sz-buy new" data-el="buy-b">Complete purchase</span></div></div>
    </div>
    <div class="sz-cmd"><span>$ selvenza heal</span><button type="button" class="d-btn" data-k="run">▶ Run one command</button></div>
    <ul class="d-flow"><li>New snapshot</li><li>Compare</li><li>Update tests</li><li>Run tests</li></ul>
    <ul class="sz-diff" data-k="diff"><li class="idle">The page changed. The old tests still point at the old selectors.</li></ul>
    <div><div class="d-row" style="margin-bottom:6px"><span class="d-k" style="margin:0">checkout.spec.js</span><span data-k="result">${chip('2 selectors broken','bad')}</span></div><div class="d-code" data-k="code">${before}</div></div>
    <div class="d-two sz-stat"><div class="d-card soft"><b>~1 min</b><span class="d-note">one command, start to finish</span></div><div class="d-card soft"><b>~40 h</b><span class="d-note">of QA work saved a week</span></div></div>`);
  const {q,all,k}=tools(root),flow=all('.d-flow li'),el=n=>q(`[data-el="${n}"]`);
  let busy=false,done=false;
  const reset=()=>{done=false;flowSet(flow,-1);all('.sz-el').forEach(e=>e.classList.remove('chg','add','del'));k('diff').innerHTML='<li class="idle">The page changed. The old tests still point at the old selectors.</li>';k('code').innerHTML=before;k('result').innerHTML=chip('2 selectors broken','bad');k('run').textContent='▶ Run one command'};
  k('run').onclick=async()=>{if(busy)return;if(done)return reset();busy=true;k('run').disabled=true;const diff=k('diff');
    flowSet(flow,0);diff.innerHTML='<li class="idle">Capturing the new snapshot…</li>';await wait(800);
    flowSet(flow,1);diff.innerHTML='';
    for(const [cls,word,text,marks] of [['chg','Changed','#btn-submit-order → [data-testid="place-order"]',['buy-a','buy-b']],['add','Added','#promo-code',['promo']],['del','Removed','a.guest-link',['guest']]]){marks.forEach(m=>el(m).classList.add(cls));add(diff,`<b>${word}</b><span></span>`);const li=diff.lastElementChild;li.className=cls;li.lastElementChild.textContent=text;await wait(650)}
    flowSet(flow,2);k('code').innerHTML="<span>await page.fill('#email', 'qa@example.com');</span><span class=\"del\">await page.click('a.guest-link');</span><span class=\"add\">await page.fill('#promo-code', 'SAVE10');</span><span class=\"chg\">await page.click('[data-testid=\"place-order\"]');</span><span>await expect(page).toHaveURL(/confirmation/);</span>";await wait(1100);
    flowSet(flow,3);k('result').innerHTML=chip('running…','warn');await wait(800);
    flowSet(flow,4);k('result').innerHTML=chip('✓ tests updated and passing','good');k('run').textContent='Reset';k('run').disabled=false;busy=false;done=true};
};

/* ---------- CFUH Connect ---------- */
D.cfuh=root=>{
  root.innerHTML=win('CFUH Connect',`
    <div class="d-tabs"><button type="button" data-role="office" aria-pressed="true">Office login</button><button type="button" data-role="care" aria-pressed="false">Caregiver login</button></div>
    <ul class="d-flow"><li>Scheduled</li><li>Clocked in</li><li>Clocked out</li><li>Timesheet</li></ul>
    <div class="d-card soft"><div class="d-row"><div><b>Visit · Client A</b><div class="d-note">Today, 9:00 to 1:00 · sample</div></div><span data-k="state">${chip('not scheduled')}</span></div></div>
    <div class="d-acts">${B('Schedule the visit','act')}${B('Open office pages','office',1)}</div>
    <p class="d-note" data-k="msg" aria-live="polite">Start as the office, then switch to the caregiver.</p>
    <table class="d-table"><thead><tr><th>Caregiver</th><th>In</th><th>Out</th><th>Hours</th></tr></thead><tbody><tr><td>Caregiver 1</td><td data-k="in">–</td><td data-k="out">–</td><td data-k="hrs">–</td></tr></tbody></table>`,{note:'Sample data'});
  const {all,k}=tools(root),flow=all('.d-flow li');let role='office',i=0;
  const steps=[['office','Schedule the visit','scheduled','info'],['care','Clock in','on visit','warn'],['care','Clock out','visit done','good'],['office','Check the timesheet','on timesheet','good']];
  const paint=()=>{const s=steps[i];k('act').textContent=s?s[1]:'Start again';k('act').disabled=!!s&&s[0]!==role;k('msg').textContent=!s?'Done: one visit became hours on a timesheet.':s[0]===role?(role==='office'?'Office: your turn.':'Caregiver: your turn.'):`This step belongs to the ${s[0]==='office'?'office':'caregiver'} login. Switch above.`};
  all('[data-role]').forEach(b=>b.onclick=()=>{role=b.dataset.role;all('[data-role]').forEach(x=>x.setAttribute('aria-pressed',x===b));paint()});
  k('office').onclick=()=>{k('msg').textContent=role==='care'?'Office only: a caregiver is sent back to their Schedule.':'Office pages: schedules, timesheets, procedures and forms.'};
  k('act').onclick=()=>{if(i===4){i=0;flowSet(flow,-1);k('state').innerHTML=chip('not scheduled');k('in').textContent=k('out').textContent=k('hrs').textContent='–';return paint()}
    const s=steps[i];k('state').innerHTML=chip(s[2],s[3]);flowSet(flow,i+1);if(i===1)k('in').textContent='9:00';if(i===2)k('out').textContent='1:00';if(i===3)k('hrs').textContent='4.0';i++;paint()};
  paint();
};

/* ---------- Cleaning Admin ---------- */
D['cleaning-admin']=root=>{
  root.innerHTML=win('Cleaning Admin · job board',`
    <div class="d-card soft d-row"><div><span class="d-k">Admin</span><b>Deep clean · 2 bedrooms</b><div class="d-note">Sample job</div></div>${B('Post the job','post')}</div>
    <div class="d-three">${'ABC'.split('').map((c,i)=>`<div class="d-card"><div class="d-row"><b>Contractor ${c}</b><span data-state="${i}">${chip('waiting')}</span></div><p class="d-note" data-feed="${i}" style="min-height:38px;margin:8px 0">Live feed is quiet.</p><button type="button" class="d-btn alt" data-take="${i}" disabled style="width:100%">Accept</button></div>`).join('')}</div>
    <div class="d-acts">${B('All three accept at once','race',1)}</div>
    <div class="d-card soft"><span class="d-k">Cross-process lock</span><b data-k="lock">Open</b></div>`,{note:'Sample data'});
  const {q,all,k}=tools(root);let open=false;
  const set=(i,state,c,feed)=>{q(`[data-state="${i}"]`).innerHTML=chip(state,c);q(`[data-feed="${i}"]`).textContent=feed};
  k('post').onclick=()=>{open=true;[0,1,2].forEach(i=>set(i,'new job','info','Deep clean just appeared on your feed.'));all('[data-take]').forEach(b=>b.disabled=false);k('race').disabled=false;k('lock').textContent='Open: first accept wins';k('post').textContent='Post again'};
  const take=async first=>{if(!open)return;open=false;all('[data-take]').forEach(b=>b.disabled=true);k('race').disabled=true;k('lock').textContent=`Locked by Contractor ${'ABC'[first]}`;set(first,'won','good','The job is yours.');for(const i of [0,1,2].filter(i=>i!==first)){await wait(250);set(i,'taken','bad','Already taken. Your feed updated.')}};
  all('[data-take]').forEach(b=>b.onclick=()=>take(+b.dataset.take));
  k('race').onclick=()=>take(Math.floor(Math.random()*3));k('race').disabled=true;
};

/* ---------- Digital Timesheet (scoping brief only) ---------- */
D.timesheet=root=>{
  root.innerHTML=win('Timesheet · one week',`
    <table class="d-table"><thead><tr><th>Day</th><th>In</th><th>Out</th><th>Hours</th></tr></thead><tbody>
      <tr><td>Mon</td><td>9:00</td><td>1:00</td><td>4.0</td></tr><tr><td>Tue</td><td>9:00</td><td>12:00</td><td>3.0</td></tr><tr><td>Wed</td><td>10:00</td><td>2:00</td><td>4.0</td></tr>
      <tr class="hl" data-k="thu"><td>Thu</td><td>9:00</td><td data-k="out">missing</td><td data-k="h">–</td></tr></tbody></table>
    <div class="d-card soft d-row"><div><span class="d-k">Total for payroll</span><b style="font-size:24px" data-k="total">11.0 h</b></div><span data-k="state">${chip('1 entry to fix','warn')}</span></div>
    <div class="d-acts">${B('Caregiver asks for a correction','ask')}${B('Office approves','ok',1)}${B('Send hours to payroll','pay',1)}</div>
    <p class="d-note" data-k="msg" aria-live="polite">Thursday has no clock-out.</p>`,{note:'Concept from the brief'});
  const {k}=tools(root);let at=0;
  const paint=()=>{k('ask').disabled=at!==0;k('ok').disabled=at!==1;k('pay').disabled=at!==2};
  k('ask').onclick=()=>{at=1;k('out').textContent='1:00 ?';k('state').innerHTML=chip('awaiting approval','info');k('msg').textContent='The caregiver says they left at 1:00. A person has to approve it.';paint()};
  k('ok').onclick=()=>{at=2;k('thu').className='';k('out').textContent='1:00';k('h').textContent='4.0';k('total').textContent='15.0 h';k('state').innerHTML=chip('approved','good');k('msg').textContent='Approved, with the change kept on record.';paint()};
  k('pay').onclick=()=>{at=3;k('state').innerHTML=chip('sent to payroll','good');k('msg').textContent='15.0 hours go to payroll.';paint()};
  paint();
};

/* ---------- DocuChase AI ---------- */
D.docuchase=root=>{
  const docs=['W-2 form','1099 form','Bank statement'];
  root.innerHTML=win('DocuChase · missing documents',`
    <div class="d-card soft"><div class="d-row"><b>Client file · sample</b><span data-k="count">${chip('0 of 3 received','warn')}</span></div>
      <ul class="d-log" style="margin-top:10px">${docs.map((d,i)=>`<li><span>${d}</span><span data-doc="${i}">${chip('missing','bad')}</span></li>`).join('')}</ul></div>
    <ul class="d-flow"><li>Email</li><li>SMS</li><li>Voice</li><li>Person</li></ul>
    <p class="d-note" data-k="msg" aria-live="polite">Nothing sent yet.</p>
    <div class="d-acts">${B('No reply? Escalate','next')}${B('A document arrives','got',1)}</div>`,{note:'Sample data'});
  const {q,all,k}=tools(root),flow=all('.d-flow li');let i=0,got=0;
  const M=['Email: "We still need these documents for your return."','SMS reminder sent.','Voice call placed.','Task created: a person at the firm takes over.'];
  const reset=()=>{i=got=0;flowSet(flow,-1);docs.forEach((d,n)=>q(`[data-doc="${n}"]`).innerHTML=chip('missing','bad'));k('count').innerHTML=chip('0 of 3 received','warn');k('msg').textContent='Nothing sent yet.';k('next').textContent='No reply? Escalate';k('got').disabled=false;k('next').disabled=false};
  k('next').onclick=()=>{if(i===4||got===3)return reset();flowSet(flow,i);k('msg').textContent=M[i];i++;if(i===4)k('next').textContent='Start again'};
  k('got').onclick=()=>{q(`[data-doc="${got}"]`).innerHTML=chip('received','good');got++;k('count').innerHTML=chip(`${got} of 3 received`,got===3?'good':'warn');k('msg').textContent=got===3?'Everything is in. All chasing stops.':'Ticked off. Only what is still missing gets chased.';if(got===3){k('got').disabled=true;k('next').textContent='Start again'}};
};

/* ---------- InvoiceChaser ---------- */
D.invoicechaser=root=>{
  root.innerHTML=win('InvoiceChaser · decision engine',`
    <ul class="d-flow"><li>Reminding</li><li>Waiting</li><li>With a person</li><li>Stopped</li></ul>
    <div class="d-card soft"><div class="d-row" style="margin-bottom:8px"><span class="d-k" style="margin:0">Message preview</span><div class="d-tabs" style="width:170px"><button type="button" data-lang="en" aria-pressed="true">English</button><button type="button" data-lang="ar" aria-pressed="false">العربية</button></div></div><div class="d-bub" data-k="msg"></div></div>
    <div class="d-acts">${B('Invoice goes overdue','due')}${B("It's late at night",'quiet',1)}${B('Customer replies','reply',1)}${B('Day 30, unpaid','d30',1)}${B('Customer pays','paid',1)}</div>
    <div class="d-card"><span class="d-k">Audit log (only ever added to)</span><ul class="d-log" data-k="log"><li><span class="d-note">No events yet.</span></li></ul></div>`,{note:'Sample data'});
  const {all,k}=tools(root),flow=all('.d-flow li');let n=0;
  const text={en:'Hello, invoice INV-2041 is now overdue. Could you let us know when to expect payment?',ar:'مرحباً، الفاتورة INV-2041 متأخرة الآن. هل يمكنكم إبلاغنا بموعد الدفع المتوقع؟'};
  const lang=l=>{k('msg').textContent=text[l];k('msg').dir=l==='ar'?'rtl':'ltr';all('[data-lang]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.lang===l))};
  all('[data-lang]').forEach(b=>b.onclick=()=>lang(b.dataset.lang));lang('en');
  const log=(t,tag,c,state)=>{if(!n++)k('log').innerHTML='';add(k('log'),`<span>${n}. ${t}</span>${chip(tag,c)}`,5);flow.forEach((f,i)=>f.className=i===state?'on':'')};
  k('due').onclick=()=>log('Policy says: send the first reminder','sent','info',0);
  k('quiet').onclick=()=>log('Quiet hours: hold until morning','held','warn',1);
  k('reply').onclick=()=>log('Reply read: "I\'ll pay Friday"','promise noted','info',1);
  k('d30').onclick=()=>log('Day 30: hand over with the history','human','bad',2);
  k('paid').onclick=()=>log('Payment seen: stop all chasing','stopped','good',3);
};

/* ---------- LevelUp portal ---------- */
D.levelup=root=>{
  const rows=[['Participant 1','p1@example.com','valid','good'],['Participant 2','p2@example,com','fixed','warn'],['Participant 3','p3@example.com','valid','good'],['Participant 4','(empty)','needs a person','bad']];
  root.innerHTML=win('Registrations · bulk import',`
    <table class="d-table"><thead><tr><th>Name</th><th>Email</th><th>Check</th></tr></thead><tbody>${rows.map((r,i)=>`<tr><td>${r[0]}</td><td data-mail="${i}">${r[1]}</td><td data-check="${i}">${chip('not checked')}</td></tr>`).join('')}</tbody></table>
    <div class="d-card soft d-row"><div><span class="d-k">Saved to the database</span><b style="font-size:24px" data-k="saved">0 rows</b></div><span data-k="state">${chip('nothing written yet')}</span></div>
    <div class="d-acts">${B('1. Dry run','dry')}${B('2. Commit good rows','go',1)}</div>`,{note:'Sample rows'});
  const {q,k}=tools(root);let stage=0;k('go').disabled=true;
  k('dry').onclick=async()=>{if(stage===2){rows.forEach((r,i)=>{q(`[data-check="${i}"]`).innerHTML=chip('not checked');q(`[data-mail="${i}"]`).textContent=r[1]});k('saved').textContent='0 rows';k('state').innerHTML=chip('nothing written yet');k('dry').textContent='1. Dry run';stage=0;return}
    k('dry').disabled=true;for(let i=0;i<rows.length;i++){await wait(280);q(`[data-check="${i}"]`).innerHTML=chip(rows[i][2],rows[i][3]);if(i===1)q(`[data-mail="${i}"]`).textContent='p2@example.com'}k('state').innerHTML=chip('dry run done, still nothing written','info');k('dry').disabled=false;k('go').disabled=false;stage=1};
  k('go').onclick=()=>{k('saved').textContent='3 rows';k('state').innerHTML=chip('committed, 1 row held back','good');k('go').disabled=true;k('dry').textContent='Start again';stage=2};
};

/* ---------- A Square Merch ---------- */
D['a-square-merch']=root=>{
  const V=[['assets/v2/img/asquare.jpg','A Square Merch products page with a name-on-a-tee preview','Name on a tee'],['assets/v2/img/studio.jpg','A Square Merch three-step quote form','Quote form']];
  root.innerHTML=win('A Square Merch',`
    <div class="d-tabs">${V.map((v,i)=>`<button type="button" data-v="${i}" aria-pressed="${!i}">${v[2]}</button>`).join('')}</div>
    <img class="d-img" src="${V[0][0]}" alt="${V[0][1]}">`,{note:'Real screenshots'});
  const {q,all}=tools(root);
  all('[data-v]').forEach(b=>b.onclick=()=>{const v=V[+b.dataset.v];all('[data-v]').forEach(x=>x.setAttribute('aria-pressed',x===b));q('img').src=v[0];q('img').alt=v[1]});
};

window.DEMOS=D;
document.querySelectorAll('#top .demo[data-demo]').forEach(d=>D[d.dataset.demo]?.(d));
})();
