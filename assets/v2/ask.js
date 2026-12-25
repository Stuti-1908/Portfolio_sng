/* Typed questions go to the site's AI chat endpoint (/api/ask). */
(()=>{
const form=document.getElementById('askf'),input=document.getElementById('askq'),out=document.getElementById('ans');
if(!form)return;
const history=[];let busy=false;
form.addEventListener('submit',async e=>{
  e.preventDefault();
  const q=input.value.trim();if(!q||busy)return;
  busy=true;window._run=(window._run||0)+1;
  document.querySelectorAll('#qs button').forEach(b=>b.setAttribute('aria-pressed','false'));
  out.textContent='Thinking…';input.value='';history.push({role:'user',content:q});
  let text='';
  try{
    const res=await fetch('/api/ask',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:history})});
    if(!res.ok||!res.body){const d=await res.json().catch(()=>({}));text=res.status===429&&d.error?d.error:'The assistant is offline right now. Email sng19.work@gmail.com or book a call at https://cal.com/stuti-sg19'}
    else{const r=res.body.getReader(),dec=new TextDecoder();for(;;){const {value,done}=await r.read();if(done)break;text+=dec.decode(value,{stream:true});out.textContent=text}}
  }catch(_){text=text||'Connection problem. Please try again.'}
  out.textContent=text;history.push({role:'assistant',content:text});busy=false;
});
})();
