/* ==========================================================
   Dina's 25th Birthday — main.js
   ========================================================== */
(function(){
  "use strict";

  /* ---------- Helpers ---------- */
  const $  = (s,ctx=document)=>ctx.querySelector(s);
  const $$ = (s,ctx=document)=>Array.from(ctx.querySelectorAll(s));
  const rand = (a,b)=> a + Math.random()*(b-a);

  /* ---------- Photo + caption data ---------- */
  const CAPTIONS = {
    p1: "Mirror check ✓",
    p2: "Doorstep duo",
    p3: "Neon nights",
    p4: "Carousel & bags",
    p5: "Golden hour",
    p6: "Lost in the crowd",
    p7: "Festival thumbs up",
    p8: "IKEA, obviously"
  };

  const MEMORY_LINES = {
    p1: "That time a sneaker-store mirror became our best impromptu photoshoot.",
    p2: "Random doorsteps, random poses — somehow always iconic.",
    p3: "Neon corridors and conversations that always run too late.",
    p4: "Carousel lights, a shopping bag, and zero regrets about the spending.",
    p5: "Golden-hour walks and matching bows we definitely didn't plan.",
    p6: "Shoulder to shoulder in a crowd of thousands — still found each other first.",
    p7: "Festival dust on our shoes, thumbs up for another night well spent.",
    p8: "An IKEA run that turned into a full photoshoot. No regrets at all."
  };

  const PHOTO_ORDER = ["p1","p2","p3","p4","p5","p6","p7","p8"];

  /* ---------- Fill all <img data-photo> ---------- */
  function hydratePhotos(){
    $$('[data-photo]').forEach(el=>{
      const key = el.getAttribute('data-photo');
      if(window.PHOTOS && PHOTOS[key]) el.src = PHOTOS[key];
    });
  }

  /* ---------- Preloader ---------- */
  function initPreloader(){
    const pre = $('#preloader');
    const start = Date.now();
    const MIN = 1100;
    window.addEventListener('load', ()=>{
      const wait = Math.max(0, MIN-(Date.now()-start));
      setTimeout(()=> pre.classList.add('hide'), wait);
    });
    // fallback in case load already fired
    setTimeout(()=> pre.classList.add('hide'), 3000);
  }

  /* ---------- Scroll progress bar ---------- */
  function initProgress(){
    const bar = $('#progress');
    function update(){
      const h = document.documentElement;
      const scrolled = h.scrollTop || document.body.scrollTop;
      const max = h.scrollHeight - h.clientHeight;
      bar.style.width = (max>0 ? (scrolled/max)*100 : 0) + '%';
    }
    document.addEventListener('scroll', update, {passive:true});
    update();
  }

  /* ---------- Theme toggle ---------- */
  function initTheme(){
    const root = document.documentElement;
    const btn = $('#themeToggle');
    btn.addEventListener('click', ()=>{
      const cur = root.getAttribute('data-theme');
      const next = cur === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      btn.textContent = next === 'dark' ? '☾' : '☼';
    });
  }

  /* ---------- Cursor sparkle trail ---------- */
  function initCursorTrail(){
    let last = 0;
    window.addEventListener('mousemove', (e)=>{
      const now = Date.now();
      if(now-last < 45) return;
      last = now;
      const dot = document.createElement('div');
      dot.className = 'spark-dot';
      dot.style.left = (e.clientX-2)+'px';
      dot.style.top  = (e.clientY-2)+'px';
      document.body.appendChild(dot);
      setTimeout(()=>dot.remove(), 950);
    }, {passive:true});
  }

  /* ---------- Hero starfield ---------- */
  function initStarfield(){
    const field = $('#starfield');
    if(!field) return;
    const N = 60;
    let html = '';
    for(let i=0;i<N;i++){
      const size = rand(2,5);
      html += `<span class="spark" style="
        left:${rand(0,100)}%; top:${rand(0,100)}%;
        width:${size}px; height:${size}px;
        animation-duration:${rand(2.5,6)}s;
        animation-delay:${rand(0,4)}s;"></span>`;
    }
    field.innerHTML = html;
  }

  /* ---------- Ambient floating sparkles ---------- */
  function initFloaters(){
    const host = $('#floaters');
    const symbols = ['✦','✧','✶'];
    function spawn(){
      const el = document.createElement('span');
      el.className = 'floater';
      el.textContent = symbols[Math.floor(rand(0,symbols.length))];
      el.style.left = rand(2,98) + 'vw';
      el.style.setProperty('--drift', rand(-60,60)+'px');
      el.style.animationDuration = rand(9,16)+'s';
      el.style.fontSize = rand(10,20)+'px';
      host.appendChild(el);
      setTimeout(()=>el.remove(), 17000);
    }
    setInterval(spawn, 1400);
    for(let i=0;i<4;i++) setTimeout(spawn, i*400);
  }

  /* ---------- Hero name letter reveal ---------- */
  function initNameReveal(){
    const el = $('#nameReveal');
    const name = 'Dina';
    let html = '';
    name.split('').forEach((ch,i)=>{
      html += `<span class="ch" style="animation-delay:${0.15 + i*0.09}s">${ch}</span>`;
    });
    el.innerHTML = html;
  }

  /* ---------- Scroll reveal (IntersectionObserver) ---------- */
  function initReveal(){
    const items = $$('[data-reveal]');
    const obs = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target);
        }
      });
    }, {threshold:0.18, rootMargin:'0px 0px -40px 0px'});
    items.forEach(el=>obs.observe(el));
  }

  /* ---------- Gallery ---------- */
  function buildGallery(){
    const grid = $('#galleryGrid');
    let html = '';
    PHOTO_ORDER.forEach(key=>{
      html += `<figure class="polaroid" data-key="${key}">
        <img src="${PHOTOS[key]}" alt="${CAPTIONS[key]}">
        <figcaption>${CAPTIONS[key]}</figcaption>
      </figure>`;
    });
    grid.innerHTML = html;

    grid.addEventListener('click', (e)=>{
      const fig = e.target.closest('.polaroid');
      if(!fig) return;
      openLightbox(fig.getAttribute('data-key'));
    });
  }

  function openLightbox(key){
    let lb = $('#lightbox');
    if(!lb){
      lb = document.createElement('div');
      lb.id = 'lightbox';
      lb.innerHTML = `<button class="lb-close" aria-label="Close">✕</button><img alt="">`;
      document.body.appendChild(lb);
      lb.addEventListener('click', (e)=>{
        if(e.target === lb || e.target.classList.contains('lb-close')) lb.classList.remove('open');
      });
    }
    lb.querySelector('img').src = PHOTOS[key];
    lb.classList.add('open');
  }

  /* ---------- Reasons grid ---------- */
  function buildReasons(){
    const reasons = [
      {ico:'😄', t:'Your laugh that makes everyone else laugh too'},
      {ico:'🧠', t:'You remember the tiny details nobody else does'},
      {ico:'✨', t:"Five years in and you still manage to surprise me"},
      {ico:'🗣️', t:"The brutally honest advice I never asked for (but needed)"},
      {ico:'🛍️', t:'Turning the most boring errands into the best stories'},
      {ico:'🤝', t:'Always the first to show up, no questions asked'},
      {ico:'💬', t:'Making every group chat ten times funnier'},
      {ico:'🌟', t:'Being exactly, unapologetically yourself'}
    ];
    const grid = $('#reasonsGrid');
    grid.innerHTML = reasons.map((r,i)=>`
      <div class="reason-card frame" data-reveal="up" style="transition-delay:${(i%4)*0.08}s">
        <span class="rn">No. ${String(i+1).padStart(2,'0')}</span>
        <span class="ico">${r.ico}</span>
        <p>${r.t}</p>
      </div>
    `).join('');
    // note: these elements get picked up by the global initReveal() observer,
    // which runs after all dynamic content is built (see init order below).
  }

  /* ---------- Memories carousel ---------- */
  function buildCarousel(){
    const track = $('#carTrack');
    const dotsHost = $('#carDots');
    let html = '';
    PHOTO_ORDER.forEach((key,i)=>{
      html += `<div class="car-slide">
        <img src="${PHOTOS[key]}" alt="Memory ${i+1}">
        <div class="car-cap"><span class="car-num">Memory ${String(i+1).padStart(2,'0')} / ${PHOTO_ORDER.length}</span>${MEMORY_LINES[key]}</div>
      </div>`;
    });
    track.innerHTML = html;
    dotsHost.innerHTML = PHOTO_ORDER.map((_,i)=>`<span class="car-dot${i===0?' active':''}"></span>`).join('');

    let idx = 0;
    const slides = $$('.car-slide', track);
    const dots = $$('.car-dot', dotsHost);

    function go(i){
      idx = (i + slides.length) % slides.length;
      track.style.transform = `translateX(-${idx*100}%)`;
      dots.forEach((d,j)=>d.classList.toggle('active', j===idx));
    }
    $('#carPrev').addEventListener('click', ()=>go(idx-1));
    $('#carNext').addEventListener('click', ()=>go(idx+1));

    let auto = setInterval(()=>go(idx+1), 5000);
    const wrap = $('.carousel');
    wrap.addEventListener('mouseenter', ()=>clearInterval(auto));
    wrap.addEventListener('mouseleave', ()=> auto = setInterval(()=>go(idx+1), 5000));
  }

  /* ---------- Secret letter ---------- */
  const LETTER_TEXT = "Dina, five years ago neither of us could've guessed how far \u2018just friends\u2019 would take us \u2014 through festival nights, terrible jokes, mirror selfies we definitely didn't need to take, and conversations that somehow always end up being the best part of my week. Today you turn twenty-five, and if there's one thing I've learned watching you grow into who you are, it's that the world is lucky to have you in it \u2014 and I'm luckier than most, because I get to call you my friend. Thank you for the laughter, the late-night voice notes, the brutally honest opinions I didn't ask for but always needed, and for showing up, every single time, no matter what. Here's to twenty-five being your loudest, brightest, most main-character year yet. Happy Birthday, Dina. I hope today feels exactly as special as you are.";

  function initLetter(){
    const envelope = $('#envelope');
    const paper = $('#letterPaper');
    const textEl = $('#letterText');
    const signEl = $('#letterSign');
    let opened = false;

    envelope.addEventListener('click', ()=>{
      envelope.classList.toggle('open');
      if(envelope.classList.contains('open') && !opened){
        opened = true;
        setTimeout(()=>{
          paper.classList.add('show');
          typeWriter(textEl, LETTER_TEXT, 18, ()=>{ signEl.style.display = 'block'; });
        }, 500);
      }
    });
  }

  function typeWriter(el, text, speed, done){
    el.textContent = '';
    const cursor = document.createElement('span');
    cursor.className = 'type-cursor';
    let i = 0;
    function step(){
      if(i <= text.length){
        el.textContent = text.slice(0,i);
        el.appendChild(cursor);
        i++;
        setTimeout(step, speed);
      } else {
        cursor.remove();
        if(done) done();
      }
    }
    step();
  }

  /* ---------- Cake blow ---------- */
  function initCake(){
    const cake = $('#cake3');
    const btn = $('#blowBtn');
    const msg = $('#cakeMsg');
    btn.addEventListener('click', ()=>{
      if(cake.classList.contains('blown')) return;
      cake.classList.add('blown');
      const rect = cake.getBoundingClientRect();
      burstConfetti(rect.left+rect.width/2, rect.top, 90);
      setTimeout(()=> msg.classList.add('show'), 300);
    });
  }

  /* ---------- 25 candle wall ---------- */
  function initCandleWall(){
    const wall = $('#candleWall');
    const countEl = $('#blownCount');
    const reveal = $('#candleReveal');
    const relightBtn = $('#relightBtn');
    const TOTAL = 25;
    let blown = 0;

    let html = '';
    for(let i=1;i<=TOTAL;i++){
      html += `<button class="mini-candle" data-i="${i}" aria-label="Blow candle ${i}">
        <div class="stick"><div class="mflame"></div><div class="msmoke"></div></div>
        <span class="mnum">${i}</span>
      </button>`;
    }
    wall.innerHTML = html;

    wall.addEventListener('click', (e)=>{
      const c = e.target.closest('.mini-candle');
      if(!c || c.classList.contains('out')) return;
      c.classList.add('out');
      blown++;
      countEl.textContent = blown;
      if(blown === TOTAL){
        setTimeout(()=>{
          reveal.classList.add('show');
          const rect = wall.getBoundingClientRect();
          burstConfetti(rect.left+rect.width/2, rect.top+rect.height/2, 160);
        }, 350);
      }
    });

    relightBtn.addEventListener('click', ()=>{
      $$('.mini-candle', wall).forEach(c=>c.classList.remove('out'));
      blown = 0;
      countEl.textContent = 0;
      reveal.classList.remove('show');
    });
  }

  /* ---------- Friendship day counter ---------- */
  function initCounter(){
    // 🔧 Edit this constant to the real day you became friends.
    const FRIENDSHIP_START = new Date('2021-04-01T00:00:00');
    const el = $('#dayCount');
    const target = Math.max(0, Math.floor((Date.now() - FRIENDSHIP_START.getTime()) / 86400000));

    let started = false;
    const obs = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting && !started){
          started = true;
          animateCount(el, target, 1800);
          obs.unobserve(entry.target);
        }
      });
    }, {threshold:0.4});
    obs.observe($('#counterSection'));
  }

  function animateCount(el, target, duration){
    const startTime = performance.now();
    function frame(now){
      const p = Math.min(1, (now-startTime)/duration);
      const eased = 1 - Math.pow(1-p, 3);
      el.textContent = Math.floor(eased*target).toLocaleString();
      if(p < 1) requestAnimationFrame(frame);
      else el.textContent = target.toLocaleString();
    }
    requestAnimationFrame(frame);
  }

  /* ---------- Parallax on hero starfield ---------- */
  function initParallax(){
    const field = $('#starfield');
    if(!field) return;
    document.addEventListener('scroll', ()=>{
      const y = window.scrollY;
      field.style.transform = `translateY(${y*0.18}px)`;
    }, {passive:true});
  }

  /* ---------- Confetti (lightweight canvas particle burst) ---------- */
  const canvas = document.getElementById('confettiCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let confettiRunning = false;

  function resizeCanvas(){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  const CONFETTI_COLORS = ['#cda86a','#e7cd9a','#c98a82','#f3ecdf','#a9824a'];

  function burstConfetti(x, y, count){
    for(let i=0;i<count;i++){
      particles.push({
        x, y,
        vx: rand(-6,6),
        vy: rand(-9,-3),
        size: rand(4,9),
        color: CONFETTI_COLORS[Math.floor(rand(0,CONFETTI_COLORS.length))],
        rot: rand(0,360),
        vr: rand(-8,8),
        life: 0,
        maxLife: rand(70,110),
        shape: Math.random()>0.5 ? 'rect' : 'circle'
      });
    }
    if(!confettiRunning){
      confettiRunning = true;
      requestAnimationFrame(tickConfetti);
    }
  }

  function tickConfetti(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    particles.forEach(p=>{
      p.vy += 0.16; // gravity
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      p.life++;
      const alpha = Math.max(0, 1 - p.life/p.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot*Math.PI/180);
      ctx.fillStyle = p.color;
      if(p.shape==='rect'){
        ctx.fillRect(-p.size/2, -p.size/3, p.size, p.size/1.6);
      } else {
        ctx.beginPath();
        ctx.arc(0,0,p.size/2,0,Math.PI*2);
        ctx.fill();
      }
      ctx.restore();
    });
    particles = particles.filter(p=> p.life < p.maxLife && p.y < canvas.height+40);
    if(particles.length>0){
      requestAnimationFrame(tickConfetti);
    } else {
      confettiRunning = false;
      ctx.clearRect(0,0,canvas.width,canvas.height);
    }
  }

  /* ---------- Init everything ---------- */
  document.addEventListener('DOMContentLoaded', ()=>{
    hydratePhotos();
    initPreloader();
    initProgress();
    initTheme();
    initCursorTrail();
    initStarfield();
    initFloaters();
    initNameReveal();
    buildGallery();
    buildReasons();
    buildCarousel();
    initLetter();
    initCake();
    initCandleWall();
    initCounter();
    initParallax();
    // reveal must run after dynamic content (reasons) is built once; small delay also covers others
    initReveal();
  });

})();
