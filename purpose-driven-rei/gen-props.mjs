import { readFileSync, writeFileSync } from 'node:fs';

const SP = new URL('.', import.meta.url).pathname;
const AS = SP + 'assets/';
// Build a JPEG data URI straight from the downscaled source image (committed under assets/).
const du = (f) => 'data:image/jpeg;base64,' + readFileSync(AS + f).toString('base64');

// Cream-reversed logo (readable on the dark nav/footer), embedded as a PNG data URI.
const LOGO = 'data:image/png;base64,' + readFileSync(AS + 'logo-cream.png').toString('base64');

const PROPS = [
  { slug: 'riverside', addr: '1574 Riverside Dr', loc: 'Barstow, CA 92311',           url: 'https://www.purposedrivenrei.com/1574-riverside-dr-barstow' },
  { slug: 'carey',     addr: '83626 Carey Rd',    loc: 'Twentynine Palms, CA 92277',  url: 'https://www.purposedrivenrei.com/83626-carey-rd-twentynine-palms' },
  { slug: 'villa',     addr: '627 E Villa St',    loc: 'Pasadena, CA 91101',          url: 'https://www.purposedrivenrei.com/627-e-villa-st-pasadena' },
];

const NAV = `
<input type="checkbox" id="pdrei-navtoggle" class="pdrei-navtoggle" aria-hidden="true" tabindex="-1">
<header class="nav" id="nav">
  <div class="wrap nav__in">
    <a href="/" class="nav__logo" aria-label="Purpose Driven REI home">
      <img src="${LOGO}" alt="Purpose Driven REI" onerror="this.style.display='none';this.nextElementSibling.style.display='inline'">
      <span class="mark" style="display:none">Purpose&nbsp;Driven&nbsp;REI</span>
    </a>
    <nav class="nav__links" aria-label="Primary">
      <a class="nav__link" href="/#mission">Mission</a>
      <a class="nav__link" href="/team">Team</a>
      <a class="nav__link" href="/invest">Invest</a>
      <a class="nav__link" href="/#portfolio">Portfolio</a>
      <a class="nav__link" href="/community">Community</a>
    </nav>
    <div class="nav__right">
      <a href="/invest#invest-apply" class="btn nav__cta">Book a Call <span class="ar">&rarr;</span></a>
      <label class="pdrei-burger" for="pdrei-navtoggle" role="button" aria-label="Open menu" tabindex="0"><span></span><span></span><span></span></label>
    </div>
  </div>
</header>
<div class="pdrei-menu" id="pdrei-menu">
  <label class="pdrei-menu__close" for="pdrei-navtoggle" role="button" aria-label="Close menu" tabindex="0">&times;</label>
  <nav class="wrap" aria-label="Full menu" style="display:flex;flex-direction:column">
    <a class="pdrei-menu__link" href="/#mission"><span class="idx">01</span> Our Mission</a>
    <a class="pdrei-menu__link" href="/team"><span class="idx">02</span> Our Team</a>
    <a class="pdrei-menu__link" href="/invest"><span class="idx">03</span> Invest</a>
    <a class="pdrei-menu__link" href="/#portfolio"><span class="idx">04</span> Portfolio</a>
    <a class="pdrei-menu__link" href="/community"><span class="idx">05</span> Community</a>
    <a class="pdrei-menu__link" href="/invest#invest-apply"><span class="idx">06</span> Book a Call</a>
    <div class="pdrei-menu__foot"><span>info@purposedrivenrei.com</span><span>+1 909-345-2383</span><span>Southern California</span></div>
  </nav>
</div>`;

const FOOTER = `
<footer class="footer" id="contact">
  <div class="wrap">
    <div class="footer__grid">
      <div>
        <div class="footer__logo"><img src="${LOGO}" alt="Purpose Driven REI" onerror="this.style.display='none';this.nextElementSibling.style.display='inline'"><span class="mark" style="display:none">Purpose Driven REI</span></div>
        <p>Acquiring, renovating, and reselling residential property across Southern California and beyond, profiting with purpose.</p>
        <div class="socials" style="margin-top:24px">
          <a class="social" href="https://www.instagram.com/pdreinv_/" target="_blank" rel="noopener" style="padding:12px 18px"><svg viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.6 0 4.9.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.86s0 3.6-.07 4.86c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.86.07s-3.6 0-4.86-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.86c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.4 2.2 8.8 2.2 12 2.2Zm0 4.86A4.94 4.94 0 1 1 7.06 12 4.94 4.94 0 0 1 12 7.06Zm0 8.14A3.2 3.2 0 1 0 8.8 12 3.2 3.2 0 0 0 12 15.2Zm5.14-8.34a1.15 1.15 0 1 1-1.15-1.15 1.15 1.15 0 0 1 1.15 1.15Z"/></svg><b>Instagram</b></a>
          <a class="social" href="https://www.facebook.com/ricardo.realtor909/" target="_blank" rel="noopener" style="padding:12px 18px" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5H17V3.6c-.3-.04-1.3-.13-2.47-.13-2.44 0-4.11 1.49-4.11 4.23v2.36H7.7V13h2.72v8Z"/></svg><b>Facebook</b></a>
        </div>
      </div>
      <div>
        <h4>Explore</h4>
        <ul>
          <li><a class="f-link" href="/#mission">Our Mission</a></li>
          <li><a class="f-link" href="/team">Our Team</a></li>
          <li><a class="f-link" href="/invest">Invest</a></li>
          <li><a class="f-link" href="/#portfolio">Portfolio</a></li>
          <li><a class="f-link" href="/community">Community</a></li>
        </ul>
      </div>
      <div>
        <h4>Contact</h4>
        <ul>
          <li><a class="f-link" href="mailto:info@purposedrivenrei.com">info@purposedrivenrei.com</a></li>
          <li><a class="f-link" href="tel:+19093452383">+1 909-345-2383</a></li>
          <li><a class="f-link" href="https://www.google.com/maps/search/?api=1&query=4795+Holt+Blvd+Montclair+CA+91763" target="_blank" rel="noopener">4795 Holt Blvd,<br>Montclair, CA 91763</a></li>
        </ul>
      </div>
    </div>
    <div class="footer__bottom">
      <span>© <span id="yr"></span> Purpose Driven REI. All rights reserved.</span>
      <span>Southern California · Nationwide</span>
    </div>
    <p class="footer__disc">This page is for informational purposes only and does not constitute an offer to sell or a solicitation to buy any security. Project figures, where shown, are illustrative. Real estate investments carry risk; returns and principal repayment are not guaranteed.</p>
  </div>
</footer>`;

const STYLE = `<style>
/* ============================================================================
   PROPERTY DETAIL PAGE (before/after). Base system + nav + fonts come from the
   shared head spliced in at build time.
   ============================================================================ */
.pd-hero{position:relative;overflow:hidden;background:var(--green);color:var(--cream);padding:clamp(128px,17vh,172px) 0 clamp(54px,7vh,80px)}
.pd-hero__bg{position:absolute;inset:0;background-size:cover;background-position:center}
.pd-hero::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,16,14,.80) 0%,rgba(6,16,14,.78) 40%,rgba(6,16,14,.92) 100%)}
.pd-hero__in{position:relative;z-index:2}
.bcrumb{font-size:13px;letter-spacing:.06em;color:rgba(247,244,236,.6);margin:0 0 18px}
.bcrumb a{color:rgba(247,244,236,.8);text-decoration:none}
.bcrumb a:hover{color:var(--gold-2)}
.pd-badge{display:inline-block;font-size:12px;letter-spacing:.14em;text-transform:uppercase;font-weight:600;color:var(--green);background:var(--gold-2);padding:7px 14px;border-radius:100px;margin-bottom:18px}
.pd-hero h1{font-size:clamp(34px,5.4vw,62px);line-height:1.04;margin:0;max-width:18ch}
.pd-hero__loc{margin:16px 0 0;font-size:clamp(16px,2vw,19px);color:rgba(247,244,236,.82)}
.pd-hero .btnrow{margin-top:clamp(28px,4vw,38px)}

/* before/after slider */
.ba{position:relative;width:100%;aspect-ratio:16/10;margin:clamp(34px,5vw,52px) auto 0;border-radius:calc(var(--r) + 2px);overflow:hidden;box-shadow:0 50px 100px -60px rgba(18,60,53,.6);background:var(--green-2);user-select:none;touch-action:none;cursor:ew-resize}
.ba__img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;-webkit-user-drag:none}
.ba__before{clip-path:inset(0 50% 0 0)}
.ba__tag{position:absolute;top:16px;z-index:3;font-size:12px;letter-spacing:.14em;text-transform:uppercase;font-weight:600;padding:7px 14px;border-radius:100px;background:rgba(6,16,14,.6);color:var(--cream);backdrop-filter:blur(4px)}
.ba__tag--before{left:16px}
.ba__tag--after{right:16px}
.ba__handle{position:absolute;top:0;bottom:0;left:50%;width:2px;background:var(--cream);transform:translateX(-50%);z-index:2;pointer-events:none}
.ba__grip{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:48px;height:48px;border-radius:50%;background:var(--cream);color:var(--green);display:flex;align-items:center;justify-content:center;box-shadow:0 8px 24px rgba(0,0,0,.35);font-size:20px;font-weight:700}
.ba__hint{text-align:center;margin:16px 0 0;font-size:13px;letter-spacing:.1em;text-transform:uppercase;color:var(--stone);font-weight:600}

/* project details */
.pd-specs{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--stone);border:1px solid var(--stone);border-radius:var(--r);overflow:hidden;margin-top:clamp(30px,4vw,44px)}
.spec{background:#fff;padding:26px clamp(18px,2vw,28px)}
.spec__k{display:block;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--stone);font-weight:700}
.spec__v{display:block;margin-top:10px;font-family:var(--serif);font-size:clamp(20px,2.2vw,26px);color:var(--ink);line-height:1.2}
.pd-soon{color:var(--gold);font-style:italic;font-family:var(--sans);font-size:16px}
.pd-note{max-width:68ch;margin:clamp(26px,3vw,36px) auto 0;text-align:center;color:#5c635e;font-size:16px;line-height:1.7}

/* more transformations */
.pd-more{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:clamp(30px,4vw,44px)}
.pd-card{display:flex;flex-direction:column;background:#fff;border:1px solid var(--stone);border-radius:calc(var(--r) + 2px);overflow:hidden;text-decoration:none;color:inherit;box-shadow:0 30px 70px -58px rgba(18,60,53,.45);transition:transform .5s var(--ease),border-color .5s}
.pd-card:hover{transform:translateY(-6px);border-color:var(--gold)}
.pd-card__img{aspect-ratio:16/10;background-size:cover;background-position:center}
.pd-card__body{padding:22px 26px 26px}
.pd-card__body h3{font-family:var(--serif);font-size:22px;color:var(--ink);margin:0}
.pd-card__body p{font-size:15px;color:#5c635e;margin:6px 0 0}
.pd-card__cta{display:inline-flex;align-items:center;gap:8px;margin-top:16px;font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--gold)}
.pd-card:hover .pd-card__cta{color:var(--green)}
.pd-card__cta .ar{transition:transform .4s var(--ease)}
.pd-card:hover .pd-card__cta .ar{transform:translateX(5px)}

@media(max-width:760px){.pd-specs{grid-template-columns:1fr 1fr}.pd-more{grid-template-columns:1fr}}
@media(max-width:460px){.pd-specs{grid-template-columns:1fr}}
</style>`;

function page(p) {
  const before = du(p.slug + '-before.jpg');
  const after  = du(p.slug + '-after.jpg');
  const others = PROPS.filter(o => o.slug !== p.slug);
  const moreCards = others.map(o => `
      <a class="pd-card" href="${o.url}">
        <div class="pd-card__img" style="background-image:url(${du(o.slug + '-thumb.jpg')})"></div>
        <div class="pd-card__body"><h3>${o.addr}</h3><p>${o.loc}</p><span class="pd-card__cta">View Project <span class="ar">&rarr;</span></span></div>
      </a>`).join('');

  return `${STYLE}

<div class="pdrei">
${NAV}

<!-- ================= HERO ================= -->
<section class="pd-hero">
  <div class="pd-hero__bg" style="background-image:url(${after})"></div>
  <div class="wrap pd-hero__in">
    <p class="bcrumb"><a href="/#portfolio">Portfolio</a> &nbsp;/&nbsp; <span>${p.addr}</span></p>
    <span class="pd-badge">Before &amp; After</span>
    <h1>${p.addr}</h1>
    <p class="pd-hero__loc">${p.loc} &nbsp;·&nbsp; A Purpose Driven REI transformation</p>
    <div class="btnrow">
      <a href="/invest" class="btn">Invest With Us <span class="ar">&rarr;</span></a>
      <a href="/#portfolio" class="btn btn--ghost btn--onDark">Back to Portfolio</a>
    </div>
  </div>
</section>

<!-- ================= BEFORE / AFTER ================= -->
<section class="section">
  <div class="wrap">
    <div style="text-align:center;max-width:720px;margin:0 auto">
      <p class="eyebrow center">The Transformation</p>
      <h2 style="margin:0 auto;max-width:16ch">Before &amp; After</h2>
      <p class="lede" style="margin:16px auto 0">Drag the slider to see how we took this property from where it started to where it is now.</p>
    </div>
    <div class="ba" id="ba">
      <img class="ba__img ba__after" src="${after}" alt="${p.addr} after renovation">
      <img class="ba__img ba__before" src="${before}" alt="${p.addr} before renovation">
      <span class="ba__tag ba__tag--before">Before</span>
      <span class="ba__tag ba__tag--after">After</span>
      <div class="ba__handle" id="baHandle"><span class="ba__grip">&#8646;</span></div>
    </div>
    <p class="ba__hint">&larr; Drag to compare &rarr;</p>
  </div>
</section>

<!-- ================= PROJECT DETAILS ================= -->
<section class="section" style="background:var(--stone-soft)">
  <div class="wrap">
    <div style="text-align:center;max-width:720px;margin:0 auto">
      <p class="eyebrow center">Project Details</p>
      <h2 style="margin:0 auto;max-width:18ch">The breakdown.</h2>
    </div>
    <div class="pd-specs">
      <div class="spec"><span class="spec__k">Location</span><span class="spec__v">${p.loc}</span></div>
      <div class="spec"><span class="spec__k">Project Type</span><span class="spec__v">Full Renovation</span></div>
      <div class="spec"><span class="spec__k">Scope of Work</span><span class="spec__v pd-soon">Coming soon</span></div>
      <div class="spec"><span class="spec__k">Timeline</span><span class="spec__v pd-soon">Coming soon</span></div>
      <div class="spec"><span class="spec__k">Purchase</span><span class="spec__v pd-soon">Coming soon</span></div>
      <div class="spec"><span class="spec__k">After-Repair Value</span><span class="spec__v pd-soon">Coming soon</span></div>
    </div>
    <p class="pd-note">The full story of this project, our purchase thesis, the scope of the renovation, the timeline, and the numbers, is coming soon. For now, drag the slider above to see the transformation.</p>
  </div>
</section>

<!-- ================= CTA ================= -->
<section class="section dark" style="background:var(--green)">
  <div class="wrap" style="text-align:center;max-width:760px;margin:0 auto">
    <p class="eyebrow center" style="color:var(--gold-2)">Profit With Purpose</p>
    <h2 style="color:var(--cream);margin:0 auto;max-width:20ch">Want to invest in projects like this?</h2>
    <p class="lede" style="color:rgba(247,244,236,.82);margin:18px auto 0;max-width:60ch">Your capital funds the next transformation, secured by real estate, with strong returns and real impact on the neighborhood.</p>
    <div class="btnrow" style="justify-content:center;margin-top:30px">
      <a href="/invest" class="btn">Explore Investing <span class="ar">&rarr;</span></a>
      <a href="/invest#invest-apply" class="btn btn--ghost btn--onDark">Book a Call</a>
    </div>
  </div>
</section>

<!-- ================= MORE TRANSFORMATIONS ================= -->
<section class="section">
  <div class="wrap">
    <div style="text-align:center;max-width:720px;margin:0 auto">
      <p class="eyebrow center">More Transformations</p>
      <h2 style="margin:0 auto clamp(6px,1vw,10px);max-width:20ch">See the rest of the portfolio.</h2>
    </div>
    <div class="pd-more">${moreCards}
    </div>
    <div class="btnrow" style="justify-content:center;margin-top:clamp(34px,4vw,46px)">
      <a href="/#portfolio" class="btn btn--ghost">View Full Portfolio</a>
    </div>
  </div>
</section>
${FOOTER}

<script>
(function(){
  var yrEl=document.getElementById('yr'); if(yrEl){yrEl.textContent=new Date().getFullYear();}
  /* nav: solid on scroll */
  var nav=document.getElementById('nav');
  function onScroll(){if(nav)nav.classList.toggle('solid',window.scrollY>40);}
  onScroll();window.addEventListener('scroll',onScroll,{passive:true});
  /* mobile menu: relocate to <body> to escape GHL transformed wrappers */
  var navToggle=document.getElementById('pdrei-navtoggle');
  var menuEl=document.getElementById('pdrei-menu');
  if(navToggle&&menuEl){
    try{document.body.appendChild(navToggle);document.body.appendChild(menuEl);}catch(e){}
    menuEl.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){navToggle.checked=false;});});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')navToggle.checked=false;});
  }
  /* button click acknowledgement */
  document.querySelectorAll('.btn').forEach(function(b){
    b.addEventListener('click',function(){b.classList.add('clicked');setTimeout(function(){b.classList.remove('clicked');},260);});
  });
  /* before/after slider */
  var ba=document.getElementById('ba');
  if(ba){
    var before=ba.querySelector('.ba__before'), handle=ba.querySelector('.ba__handle'), drag=false;
    function set(pos){pos=Math.max(0,Math.min(100,pos));before.style.clipPath='inset(0 '+(100-pos)+'% 0 0)';handle.style.left=pos+'%';}
    function fromEvent(e){var r=ba.getBoundingClientRect();var cx=(e.touches&&e.touches[0]?e.touches[0].clientX:e.clientX);set((cx-r.left)/r.width*100);}
    ba.addEventListener('pointerdown',function(e){drag=true;try{ba.setPointerCapture(e.pointerId);}catch(_){}fromEvent(e);});
    ba.addEventListener('pointermove',function(e){if(drag)fromEvent(e);});
    window.addEventListener('pointerup',function(){drag=false;});
    set(50);
  }
})();
</script>
</div>
`;
}

for (const p of PROPS) {
  const out = SP + 'property-' + p.slug + '_body.html';
  writeFileSync(out, page(p));
  console.log('wrote', out, (page(p).length/1024).toFixed(0)+'KB');
}
