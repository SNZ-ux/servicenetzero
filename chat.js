// ===== ZEE PLACEHOLDER CHAT =====
// Lightweight intake chat: greets, routes by role + interest, captures email,
// asks 3 contextual follow-up questions, confirms follow-up. The real Zee
// (document upload, report generation) will live in a separate embedded widget.
(function(){
  const body  = document.getElementById('chatBody');
  const meter = document.getElementById('co2Meter');
  const howLink = document.getElementById('co2How');
  const A = window.SNZAnalytics || { track:()=>{}, identify:()=>{} };

  let tokens = 0;
  let co2g = 0;
  let state = { role:null, path:null, email:'', history:[] };

  // ===== CO2 math: real token count × published factor =====
  // Chars ≈ tokens × 4 (OpenAI rule-of-thumb, good enough for English).
  // 0.0001 g CO₂e per token is the ServiceNetZero published placeholder
  // factor (conservative vs. most published estimates; grid-adjusted to
  // EPA eGRID 2023 US average, 0.363 kg/kWh).
  const G_PER_TOKEN = 0.0001;
  function addMessageCarbon(text){
    const tk = Math.max(1, Math.round((text || '').length / 4));
    tokens += tk;
    co2g = tokens * G_PER_TOKEN;
    renderMeter();
  }
  function renderMeter(){
    if (!meter) return;
    const display = co2g < 0.01 ? co2g.toFixed(3) : co2g.toFixed(2);
    meter.firstChild.nodeValue = display + 'g CO₂e ';
  }

  // ===== render helpers =====
  function scrollBottom(){ setTimeout(()=>{ body.scrollTop = body.scrollHeight; }, 40); }

  function zee(text, opts){
    opts = opts || {};
    const t = document.createElement('div');
    t.className = 'typing';
    t.innerHTML = '<span></span><span></span><span></span>';
    body.appendChild(t);
    scrollBottom();
    return new Promise(r=>{
      setTimeout(()=>{
        t.remove();
        const m = document.createElement('div');
        m.className = 'chat-msg zee';
        m.innerHTML = text;
        body.appendChild(m);
        addMessageCarbon(text);
        scrollBottom();
        r();
      }, opts.delay || 650);
    });
  }
  function user(text){
    const m = document.createElement('div');
    m.className = 'chat-msg user';
    m.textContent = text;
    body.appendChild(m);
    addMessageCarbon(text);
    scrollBottom();
  }
  function choices(opts, onPick){
    const wrap = document.createElement('div');
    wrap.className = 'chat-choices';
    opts.forEach(o=>{
      const b = document.createElement('button');
      b.className = 'chat-choice';
      b.textContent = o.label || o;
      b.onclick = ()=>{
        wrap.remove();
        user(o.label || o);
        onPick(o.value !== undefined ? o.value : o);
      };
      wrap.appendChild(b);
    });
    body.appendChild(wrap);
    scrollBottom();
  }
  function inputField(placeholder, onSubmit, opts){
    opts = opts || {};
    const wrap = document.createElement('div');
    wrap.style.cssText = 'display:flex; gap:8px; align-self:stretch;';
    const i = document.createElement('input');
    i.className = 'chat-input';
    i.placeholder = placeholder;
    i.style.flex = '1';
    i.name = 'chat_reply';
    const send = document.createElement('button');
    send.className = 'chat-send';
    send.textContent = opts.btnLabel || 'Next';
    send.onclick = ()=>{
      const v = i.value.trim();
      if(!v && !opts.optional) { i.focus(); return; }
      wrap.remove();
      if(v) user(v);
      onSubmit(v);
    };
    i.addEventListener('keydown', e=>{ if(e.key==='Enter') send.click(); });
    wrap.appendChild(i); wrap.appendChild(send);
    if(opts.skipLabel){
      const skip = document.createElement('button');
      skip.className = 'chat-send skip';
      skip.textContent = opts.skipLabel;
      skip.onclick = ()=>{ wrap.remove(); onSubmit(''); };
      wrap.appendChild(skip);
    }
    body.appendChild(wrap);
    i.focus();
    scrollBottom();
  }
  function emailGate(next){
    const wrap = document.createElement('div');
    wrap.className = 'chat-email';
    wrap.innerHTML = `
      <input type="email" name="email" placeholder="you@work.com" required>
      <label class="chat-email-row">
        <input type="checkbox" name="consent" required>
        <span>I'd like occasional updates from ServiceNetZero. I agree to the <a href="#" style="color:var(--dk);">Terms</a> and <a href="#" style="color:var(--dk);">Privacy Policy</a>.</span>
      </label>
      <button class="chat-send" style="align-self:flex-end;">Continue →</button>
    `;
    body.appendChild(wrap);
    const email = wrap.querySelector('input[type="email"]');
    const cb    = wrap.querySelector('input[type="checkbox"]');
    const btn   = wrap.querySelector('button');
    btn.onclick = ()=>{
      if(!email.value || !email.validity.valid){ email.focus(); return; }
      if(!cb.checked){ cb.focus(); return; }
      state.email = email.value;
      wrap.remove();
      user(email.value);
      A.identify(email.value, { role: state.role, path: state.path });
      A.track('lead.email_submit', { email: email.value, role: state.role, path: state.path });
      next();
    };
    email.focus();
    scrollBottom();
  }

  // ===== flow =====
  async function start(){
    body.innerHTML = '';
    tokens = 0; co2g = 0; renderMeter();
    state = { role:null, path:null, email:'', history:[] };
    A.track('demo.start', {});
    await zee("Hi, I'm Zee. I help kitchens and event teams turn scattered documents — BEOs, invoices, inventory sheets — into reports, menus, and labels you can actually use.");
    await zee("I'm in limited release right now, but I'd love to understand what you're working on. Which team fits your role best?");
    choices(
      [{label:'Sales &amp; events', value:'sales'},
       {label:'Culinary', value:'culinary'},
       {label:'Operations', value:'ops'},
       {label:'Something else', value:'other'}],
      role => askIntent(role)
    );
  }

  async function askIntent(role){
    state.role = role;
    A.track('demo.role', { role });
    const intro = {
      sales:    "Sales drives the whole operation. Let me take grunt work off your plate so you can focus on the experience. What would help most?",
      culinary: "Chefs are the heart of every operation. Let me help you spend less time at the screen and more time at the pass. What would help most?",
      ops:      "Operations teams hold everything together. You notice what everyone else misses. What's taking too much time right now?",
      other:    "Happy to hear more about what you're working on. What would help most?"
    }[role];
    await zee(intro);
    choices([
      {label:'Make a custom menu using extra inventory', value:'menu'},
      {label:"Find where my food costs are going",       value:'cost'},
      {label:'Something else',                            value:'misc'}
    ], pick => routePath(pick));
  }

  async function routePath(p){
    state.path = p;
    A.track('demo.intent', { role: state.role, path: p });
    if (p === 'menu')      { await zee("Using up excess inventory is one of the fastest ways to cut food waste — and pre-service carbon. Mind if I ask a few quick questions so the right person on our team can follow up with something useful?"); emailGate(runMenuInterview); }
    else if (p === 'cost') { await zee("At scale, costs slip through the cracks in ways no one notices until month-end. Mind if I ask a few quick questions about how your team tracks this today?"); emailGate(runCostInterview); }
    else                   { await zee("Got it — tell me more. A few quick questions and I'll route it to the right person on our team."); emailGate(runGeneralInterview); }
  }

  async function runMenuInterview(){
    await zee("Thanks. First — what system do you use most for menu planning and tracking what's in the walk-in? Total Party Planner, Caterease, spreadsheets, something else?");
    inputField("e.g. Google Sheets + Canva", async v1 => {
      await zee("Got it. What about things that live outside the computer — paper prep sheets, walk-in whiteboards, handwritten inventory counts?");
      inputField("e.g. paper prep sheet on the walk-in", async v2 => {
        await zee("Last one — when excess inventory piles up, what's the time-consuming part of turning it into a menu you can actually run?");
        inputField("e.g. figuring out yields and re-costing", async v3 => {
          await finishInterview({ kind:'menu', a1:v1, a2:v2, a3:v3 });
        });
      });
    });
  }

  async function runCostInterview(){
    await zee("Thanks. First — what system do you use most for purchasing and invoice tracking day to day?");
    inputField("e.g. BuyerQuest, QuickBooks, spreadsheets…", async v1 => {
      await zee("And what lives outside that system — handwritten vendor notes, credit memos, texts with reps?");
      inputField("e.g. receipts in a folder, texts with vendors", async v2 => {
        await zee("Last one — where do you most often feel food costs slip through the cracks right now?");
        inputField("e.g. price creep from one vendor nobody notices", async v3 => {
          await finishInterview({ kind:'cost', a1:v1, a2:v2, a3:v3 });
        });
      });
    });
  }

  async function runGeneralInterview(){
    await zee("Thanks. First — in a sentence or two, what are you hoping a tool like Zee could help with?");
    inputField("e.g. sustainability reporting for a client", async v1 => {
      await zee("What's the part of that work that takes the most time today?");
      inputField("e.g. manually rebuilding carbon numbers for each event", async v2 => {
        await zee("And who on your team would use something like this — you alone, a whole department?");
        inputField("e.g. me + one planner", async v3 => {
          await finishInterview({ kind:'other', a1:v1, a2:v2, a3:v3 });
        });
      });
    });
  }

  async function finishInterview(data){
    A.track('interview.complete', Object.assign({ role:state.role, email:state.email }, data));
    await zee(`Thank you — this is really helpful. Someone from our team will be in touch with <strong>${state.email}</strong> within one business day. In the meantime, reach us anytime at <a href="mailto:hello@servicenetzero.com" style="color:var(--dk);font-weight:500;">hello@servicenetzero.com</a> or <a href="https://calendly.com/katey-servicenetzero/30min" target="_blank" rel="noopener" style="color:var(--dk);font-weight:500;">book a 30-min consultation ↗</a>.`);
    choices([
      {label:'Start a new conversation', value:'restart'},
      {label:"I'm done for now",         value:'done'}
    ], async v => {
      if (v === 'restart') start();
      else await zee("Talk soon.");
    });
  }

  window.restartChat = start;
  start();
})();
