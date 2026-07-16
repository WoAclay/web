<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Clay Lifestyle Coaching | Online Personal Training, Rooted in Culture</title>
<meta name="description" content="Bilingual online personal training and body recomposition coaching. Culturally rooted nutrition, real accountability, custom programming for beginners and beyond — from anywhere." />
<meta property="og:title" content="Clay Lifestyle Coaching | Online Personal Training, Rooted in Culture" />
<meta property="og:description" content="Bilingual online coaching built for beginners. Culture is the foundation, not the obstacle." />
<meta property="og:type" content="website" />
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Clay Lifestyle Coaching",
  "description": "Online personal training and body recomposition coaching, serving clients remotely.",
  "areaServed": "Online / Remote",
  "priceRange": "$$",
  "knowsLanguage": ["en", "es"]
}
</script>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');

  :root {
    --ink: #0D0B08;
    --panel: #17130D;
    --panel2: #1F1A11;
    --line: #2C2416;
    --gold: #C6A15B;
    --gold-bright: #E4C077;
    --gold-dim: #8A6F3B;
    --cream: #F3EDE0;
    --muted: #9C927E;
    --terracotta: #C77B4E;
    --error: #D97757;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body {
    background:
      radial-gradient(ellipse 900px 500px at 50% -10%, rgba(198,161,91,0.16), transparent 60%),
      radial-gradient(ellipse 700px 500px at 90% 30%, rgba(199,123,78,0.08), transparent 60%),
      var(--ink);
    color: var(--cream); font-family: 'Inter', sans-serif; line-height: 1.6; overflow-x: hidden;
  }
  h1, h2, h3 { font-family: 'Fraunces', serif; font-weight: 600; line-height: 1.15; }
  .eyebrow { font-family: 'IBM Plex Mono', monospace; font-size: 12px; letter-spacing: 0.2em; color: var(--gold); text-transform: uppercase; }
  .wrap { max-width: 1080px; margin: 0 auto; padding: 0 24px; }
  .reveal { opacity: 0; transform: translateY(18px); transition: opacity 0.7s ease, transform 0.7s ease; }
  .reveal.visible { opacity: 1; transform: translateY(0); }

  nav { display: flex; align-items: center; justify-content: space-between; padding: 20px 24px; border-bottom: 1px solid var(--line);
    position: sticky; top: 0; background: rgba(13,11,8,0.85); backdrop-filter: blur(10px); z-index: 50; }
  nav .logo { display: flex; align-items: center; gap: 8px; font-family: 'IBM Plex Mono', monospace; letter-spacing: 0.15em; color: var(--gold); font-size: 13px; }
  .bars { display: flex; align-items: flex-end; gap: 2px; }
  .bars span { width: 3px; background: var(--gold); display: block; border-radius: 1px; }
  .bars span:nth-child(1){height:6px;} .bars span:nth-child(2){height:10px;} .bars span:nth-child(3){height:14px;}
  nav .navlinks { display: flex; gap: 20px; font-size: 13px; }
  nav .navlinks a { color: var(--muted); text-decoration: none; }
  nav .navlinks a:hover { color: var(--cream); }
  nav a.cta { background: var(--gold); color: var(--ink); padding: 9px 18px; border-radius: 999px; text-decoration: none; font-size: 13px; font-weight: 600;
    transition: transform 0.2s ease, box-shadow 0.2s ease; }
  nav a.cta:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(198,161,91,0.3); }

  .hero { padding: 90px 24px 60px; text-align: center; }
  .hero h1 { font-size: clamp(32px, 5.2vw, 52px); max-width: 780px; margin: 0 auto 18px; }
  .hero h1 .hl { color: var(--gold-bright); font-style: italic; }
  .hero p.sub { color: var(--muted); font-size: 17px; max-width: 600px; margin: 0 auto 30px; }
  .hero .ctas { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; margin-bottom: 40px; }
  .btn-primary { background: linear-gradient(135deg, var(--gold-bright), var(--gold)); color: var(--ink); padding: 14px 28px; border-radius: 999px;
    text-decoration: none; font-weight: 600; font-size: 14px; border: none; cursor: pointer; transition: transform 0.2s ease, box-shadow 0.2s ease; display: inline-block; }
  .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 10px 26px rgba(198,161,91,0.35); }
  .btn-secondary { background: transparent; color: var(--cream); padding: 14px 28px; border-radius: 999px; text-decoration: none; font-weight: 500; font-size: 14px;
    border: 1px solid var(--line); transition: border-color 0.2s ease, transform 0.2s ease; display: inline-block; }
  .btn-secondary:hover { border-color: var(--gold); transform: translateY(-2px); }

  .stats { display: flex; gap: 48px; justify-content: center; flex-wrap: wrap; margin-bottom: 28px; }
  .stat .num { font-family: 'Fraunces', serif; font-size: 32px; color: var(--gold-bright); }
  .stat .lbl { font-size: 12px; color: var(--muted); font-family: 'IBM Plex Mono', monospace; }
  .heritage-tags { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; font-size: 13px; color: var(--muted); font-family: 'IBM Plex Mono', monospace; }

  .trust { border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); padding: 18px 24px; }
  .trust .wrap { display: flex; gap: 30px; justify-content: center; flex-wrap: wrap; font-family: 'IBM Plex Mono', monospace; font-size: 12px; color: var(--muted); }
  .trust .wrap span { display: flex; align-items: center; gap: 7px; }
  .dot { width: 6px; height: 6px; border-radius: 50%; background: var(--gold); }

  section { padding: 80px 24px; }
  section .eyebrow { display: block; margin-bottom: 10px; }
  section h2 { font-size: clamp(26px, 3.5vw, 36px); margin-bottom: 14px; }
  section p.lead { color: var(--muted); max-width: 580px; margin-bottom: 40px; }

  .philosophy-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px; }
  .phil-card { background: var(--panel); border: 1px solid var(--line); border-radius: 16px; padding: 26px; transition: transform 0.25s ease, border-color 0.25s ease; }
  .phil-card:hover { transform: translateY(-4px); border-color: var(--gold-dim); }
  .phil-card .tag { font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: var(--gold); margin-bottom: 10px; }
  .phil-card h3 { font-size: 16px; margin-bottom: 8px; }
  .phil-card p { font-size: 13.5px; color: var(--muted); }

  .pricing-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px; }
  .price-card { background: var(--panel); border: 1px solid var(--line); border-radius: 18px; padding: 26px; position: relative;
    transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease; display: flex; flex-direction: column; }
  .price-card:hover { transform: translateY(-5px); border-color: var(--gold-dim); box-shadow: 0 14px 30px rgba(0,0,0,0.35); }
  .price-card.popular { border-color: var(--gold); }
  .badge { position: absolute; top: -11px; left: 22px; background: var(--gold); color: var(--ink); font-size: 10px; font-weight: 700;
    padding: 4px 10px; border-radius: 999px; font-family: 'IBM Plex Mono', monospace; letter-spacing: 0.05em; }
  .price-card .tier { font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: var(--gold); margin-bottom: 4px; }
  .price-card h3 { font-size: 19px; margin-bottom: 4px; }
  .price-card .tagline { font-size: 12.5px; color: var(--muted); margin-bottom: 14px; }
  .price-card .amount { font-family: 'Fraunces', serif; font-size: 30px; color: var(--gold-bright); }
  .price-card .amount span { font-size: 13px; color: var(--muted); font-family: 'Inter', sans-serif; }
  .price-card .desc { font-size: 13px; color: var(--muted); margin: 12px 0 14px; }
  .price-card ul { list-style: none; margin-bottom: 20px; flex-grow: 1; }
  .price-card ul li { font-size: 13px; padding: 5px 0; color: var(--cream); position: relative; padding-left: 18px; }
  .price-card ul li::before { content: "✓"; position: absolute; left: 0; color: var(--gold); }

  .signature { background: linear-gradient(160deg, var(--panel), var(--panel2)); border: 1px solid var(--gold-dim); border-radius: 24px; padding: 48px; }
  .signature-months { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px; margin: 30px 0; }
  .month-card { background: var(--panel2); border: 1px solid var(--line); border-radius: 14px; padding: 20px; }
  .month-card .mnum { font-family: 'IBM Plex Mono', monospace; color: var(--gold); font-size: 11px; }
  .month-card h4 { font-size: 15px; margin: 6px 0 10px; }
  .month-card ul { list-style: none; font-size: 12.5px; color: var(--muted); }
  .month-card ul li { padding: 3px 0; padding-left: 14px; position: relative; }
  .month-card ul li::before { content: "–"; position: absolute; left: 0; }
  .signature-invest { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px; margin-top: 20px; padding-top: 24px; border-top: 1px solid var(--line); }
  .signature-invest .amount { font-family: 'Fraunces', serif; font-size: 34px; color: var(--gold-bright); }
  .signature-invest .amount span { font-size: 13px; color: var(--muted); font-family: 'Inter', sans-serif; display: block; }

  .process-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px; }
  .process-step { text-align: left; }
  .process-step .roman { font-family: 'Fraunces', serif; font-size: 26px; color: var(--gold-dim); margin-bottom: 8px; }
  .process-step h3 { font-size: 16px; margin-bottom: 6px; }
  .process-step p { font-size: 13.5px; color: var(--muted); }

  .quote { background: linear-gradient(160deg, var(--panel), var(--panel2)); border: 1px solid var(--line); border-radius: 20px; padding: 30px; position: relative; }
  .quote::before { content: "“"; position: absolute; top: 4px; left: 18px; font-family: 'Fraunces', serif; font-size: 50px; color: var(--gold-dim); opacity: 0.5; }
  .quote .stars { color: var(--gold); font-size: 13px; margin-bottom: 10px; }
  .quote p.text { font-size: 14.5px; margin-bottom: 14px; }
  .quote .who { font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: var(--muted); }
  .quotes-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px; }

  /* Application form */
  .app-shell { max-width: 640px; margin: 0 auto; background: linear-gradient(160deg, var(--panel), var(--panel2)); border: 1px solid var(--line);
    border-radius: 22px; padding: 40px; box-shadow: 0 20px 50px rgba(0,0,0,0.35); }
  .app-progress { display: flex; gap: 6px; margin-bottom: 28px; }
  .app-progress div { flex: 1; height: 4px; border-radius: 2px; background: var(--line); transition: background 0.3s ease; }
  .app-progress div.done { background: var(--gold); }
  .step-panel { display: none; }
  .step-panel.active { display: block; animation: fadein 0.35s ease; }
  @keyframes fadein { from { opacity: 0; transform: translateY(6px);} to { opacity: 1; transform: translateY(0);} }
  .step-title { font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: var(--gold); margin-bottom: 6px; letter-spacing: 0.1em; }
  .step-panel h3 { font-size: 20px; margin-bottom: 18px; }
  .field { margin-bottom: 16px; }
  .field label { display: block; font-size: 12.5px; color: var(--muted); margin-bottom: 6px; }
  .field input, .field select, .field textarea {
    width: 100%; padding: 11px 14px; border-radius: 10px; background: var(--ink); border: 1px solid var(--line);
    color: var(--cream); font-size: 14px; font-family: 'Inter', sans-serif; transition: border-color 0.2s ease;
  }
  .field input:focus, .field select:focus, .field textarea:focus { border-color: var(--gold); outline: none; }
  .field textarea { resize: vertical; min-height: 60px; }
  .field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .radio-row { display: flex; gap: 8px; flex-wrap: wrap; }
  .radio-row label { display: flex; align-items: center; gap: 6px; font-size: 13px; color: var(--cream); background: var(--panel2);
    border: 1px solid var(--line); padding: 8px 12px; border-radius: 999px; cursor: pointer; }
  .radio-row input { width: auto; margin: 0; }
  .step-nav { display: flex; justify-content: space-between; align-items: center; margin-top: 24px; }
  .btn-back { background: none; border: none; color: var(--muted); font-size: 13px; cursor: pointer; font-family: 'IBM Plex Mono', monospace; }
  .btn-back:hover { color: var(--cream); }
  .checkbox-line { display: flex; align-items: flex-start; gap: 8px; font-size: 12.5px; color: var(--muted); margin-top: 6px; }
  .checkbox-line input { width: auto; margin-top: 3px; }
  .confirmation { text-align: center; }
  .confirmation .check { width: 48px; height: 48px; border-radius: 50%; background: var(--gold); display: flex; align-items: center; justify-content: center; margin: 0 auto 18px; }

  footer { border-top: 1px solid var(--line); padding: 44px 24px; text-align: center; }
  footer p { color: var(--muted); font-size: 13px; margin-top: 4px; }
  footer a { color: var(--gold); text-decoration: none; }

  @media (max-width: 560px) { .field-row { grid-template-columns: 1fr; } nav .navlinks { display: none; } }
</style>
</head>
<body>

<nav>
  <div class="logo"><div class="bars"><span></span><span></span><span></span></div>CLAY LIFESTYLE</div>
  <div class="navlinks">
    <a href="#philosophy">Philosophy</a>
    <a href="#packages">Packages</a>
    <a href="#testimonials">Reviews</a>
  </div>
  <a class="cta" href="#apply">Apply Now</a>
</nav>

<header class="hero reveal">
  <span class="eyebrow">Coached personally by Clay · 100% Online</span>
  <h1>Your body holds <span class="hl">more</span> than you think.</h1>
  <p class="sub">Coaching rooted in culture, community, and craft. Built for the beginner, the comeback, and everyone who was told fitness wasn't made for them — wherever you are.</p>
  <div class="ctas">
    <a class="btn-primary" href="#apply">Apply for Custom Program</a>
    <a class="btn-secondary" href="#packages">View All Packages</a>
  </div>
  <div class="stats">
    <div class="stat"><div class="num">50+</div><div class="lbl">CLIENTS COACHED</div></div>
    <div class="stat"><div class="num">3</div><div class="lbl">YEARS COACHING</div></div>
    <div class="stat"><div class="num">100%</div><div class="lbl">CUSTOM PROGRAMMING</div></div>
  </div>
  <div class="heritage-tags"><span>🇲🇽 Mexican Heritage</span><span>🇵🇭 Filipino Roots</span><span>Bilingual · EN / ES</span></div>
</header>

<div class="trust">
  <div class="wrap">
    <span><span class="dot"></span>BILINGUAL · EN / ES</span>
    <span><span class="dot"></span>100% ONLINE, ANYWHERE</span>
    <span><span class="dot"></span>BEGINNER-FIRST</span>
    <span><span class="dot"></span>REAL ACCOUNTABILITY</span>
  </div>
</div>

<section id="philosophy" class="reveal">
  <span class="eyebrow">The Philosophy</span>
  <h2>Fitness was always <em style="color:var(--gold-bright); font-family:'Fraunces',serif;">cultural.</em></h2>
  <p class="lead">Growing up between two worlds — Mexican family dinners and Filipino community gatherings — I learned that food, movement, and identity are inseparable. I didn't become a trainer to hand out generic PDFs. I became one to coach the way I wish someone had coached me.</p>
  <div class="philosophy-grid">
    <div class="phil-card"><div class="tag">ON HERITAGE</div><h3>Your culture is the foundation, not an obstacle.</h3><p>Meal plans that honor arroz con pollo, adobo, caldo, and sinigang. No food shaming, no "just skip the tortillas." Real nutrition built around the food that made you.</p></div>
    <div class="phil-card"><div class="tag">ON ACCESS</div><h3>Quality coaching shouldn't require a high-end budget.</h3><p>I keep packages accessible because I know what it means to scroll past something that costs as much as rent. Honest pricing, no games.</p></div>
    <div class="phil-card"><div class="tag">ON METHOD</div><h3>Evidence-based. No broscience, no miracle supplements.</h3><p>Progressive overload, body recomposition science, sustainable deficit strategies — paired with real accountability and cultural fluency.</p></div>
    <div class="phil-card"><div class="tag">ON COMMUNITY</div><h3>You're a person with a story, not a client number.</h3><p>I remember your goals, your setbacks, your schedule, your food preferences. This is relationship-based coaching, not a subscription box.</p></div>
  </div>
</section>

<section id="packages" class="reveal">
  <span class="eyebrow">Investment</span>
  <h2>Choose your <em style="color:var(--gold-bright); font-family:'Fraunces',serif;">level</em> of commitment.</h2>
  <p class="lead">Every package starts with a free 30-minute call — an honest conversation about where you want to go and whether it's the right fit.</p>
  <div class="pricing-grid">
    <div class="price-card">
      <div class="tier">TIER I · STARTER</div><h3>The solid foundation</h3><div class="tagline">For complete beginners who need a real plan</div>
      <div class="amount">$79<span> / month</span></div>
      <ul><li>Custom 4-week training program</li><li>Calorie & macro starting targets</li><li>One 30-min check-in call / month</li><li>Exercise video library access</li><li>Text support (Mon–Fri)</li></ul>
      <a class="btn-secondary" href="#apply" style="text-align:center;">Get Started</a>
    </div>
    <div class="price-card popular">
      <span class="badge">MOST POPULAR</span>
      <div class="tier">TIER II · COACHED</div><h3>Real sessions, real results</h3><div class="tagline">Built entirely around your goals & schedule</div>
      <div class="amount">$199<span> / mo · 4 sessions</span></div>
      <ul><li>4 virtual or in-person sessions</li><li>Full periodized program</li><li>Culture-inclusive meal plan</li><li>Weekly progress check-ins</li><li>Form video reviews</li><li>Priority text & voice support</li></ul>
      <a class="btn-primary" href="#apply" style="text-align:center;">Book This Package</a>
    </div>
    <div class="price-card">
      <div class="tier">TIER I · REMOTE</div><h3>Anywhere, anytime</h3><div class="tagline">Full coaching delivered remotely, no gym required</div>
      <div class="amount">$59<span> / month</span></div>
      <ul><li>Monthly custom training program</li><li>Nutrition plan + grocery list</li><li>2 virtual check-ins / month</li><li>Video form review via app</li><li>Goal tracking dashboard</li></ul>
      <a class="btn-secondary" href="#apply" style="text-align:center;">Go Remote</a>
    </div>
    <div class="price-card">
      <div class="tier">SINGLE SESSION</div><h3>Shop & Eat Right</h3><div class="tagline">Grocery trip coaching, in person or live video</div>
      <div class="amount">$89<span> / one-time</span></div>
      <ul><li>90-min store session or live video walkthrough</li><li>Label reading & smart swaps</li><li>Culturally adapted food choices</li><li>Budget-first strategies</li><li>Follow-up meal prep PDF</li></ul>
      <a class="btn-secondary" href="#apply" style="text-align:center;">Book a Trip</a>
    </div>
    <div class="price-card">
      <div class="tier">TIER II · FAMILY / DUO</div><h3>Train together, win together</h3><div class="tagline">Bring a partner, parent, or sibling</div>
      <div class="amount">$269<span> / mo · 6 sessions</span></div>
      <ul><li>6 shared virtual or in-person sessions</li><li>Individual programs for each person</li><li>Household meal planning</li><li>Compatible nutrition for both</li><li>Bi-weekly group check-ins</li></ul>
      <a class="btn-secondary" href="#apply" style="text-align:center;">Train Together</a>
    </div>
    <div class="price-card">
      <div class="tier">TIER III · FULL BUILD</div><h3>The complete transformation</h3><div class="tagline">For those who are all-in</div>
      <div class="amount">$349<span> / mo · 8 sessions</span></div>
      <ul><li>8 sessions / month</li><li>Advanced program + overload tracking</li><li>Full macro-based nutrition plan</li><li>Monthly grocery trip included</li><li>Body composition assessments</li><li>Daily accountability check-ins</li></ul>
      <a class="btn-secondary" href="#apply" style="text-align:center;">Let's Build</a>
    </div>
  </div>
</section>

<section class="reveal">
  <span class="eyebrow">✦ Signature Offering ✦</span>
  <h2>3-Month Custom Program</h2>
  <p class="lead">This isn't a package — it's a partnership. Over three months, we build everything from scratch around your body, your culture, your schedule, and your goals.</p>
  <div class="signature">
    <div class="signature-months">
      <div class="month-card"><div class="mnum">MONTH 01</div><h4>Assess & Build</h4>
        <ul><li>Full body composition baseline</li><li>Movement & mobility screen</li><li>Custom foundational program launched</li><li>Cultural food audit — nothing eliminated</li><li>2 sessions + weekly calls</li></ul></div>
      <div class="month-card"><div class="mnum">MONTH 02</div><h4>Push & Refine</h4>
        <ul><li>Program progression & load increases</li><li>Nutrition adjustments based on data</li><li>Mid-point body comp reassessment</li><li>Grocery trip session</li><li>2 sessions + weekly calls</li></ul></div>
      <div class="month-card"><div class="mnum">MONTH 03</div><h4>Peak & Sustain</h4>
        <ul><li>Advanced phase training block</li><li>Final body comp assessment</li><li>Sustainability & maintenance roadmap</li><li>Independent training guide</li><li>2 sessions + exit strategy call</li></ul></div>
    </div>
    <div class="signature-invest">
      <div class="amount">$749<span>/ 3 months · $249.67/mo effective · payment plans available</span></div>
      <a class="btn-primary" href="#apply">Apply for the 3-Month Program</a>
    </div>
  </div>
</section>

<section class="reveal">
  <span class="eyebrow">The Process</span>
  <h2>Simple from <em style="color:var(--gold-bright); font-family:'Fraunces',serif;">day one.</em></h2>
  <div class="process-grid">
    <div class="process-step"><div class="roman">I</div><h3>Free Intro Call (30 min)</h3><p>We talk about your goals, history, and life. I'll be honest if I'm not the right fit — no pitch, no pressure.</p></div>
    <div class="process-step"><div class="roman">II</div><h3>Program Built Within 48 Hours</h3><p>A fully personalized training program and nutrition starting point, ready before we ever train together.</p></div>
    <div class="process-step"><div class="roman">III</div><h3>We Train, Adjust, Progress</h3><p>Every few weeks, the program evolves with your body. Nothing stays static.</p></div>
    <div class="process-step"><div class="roman">IV</div><h3>You Leave Knowing How to Do This Without Me</h3><p>The goal is never dependency — you finish with the knowledge and habits to keep going.</p></div>
  </div>
</section>

<section id="testimonials" class="reveal">
  <span class="eyebrow">Client Stories</span>
  <h2 style="margin-bottom:32px;">Real people. <em style="color:var(--gold-bright); font-family:'Fraunces',serif;">Real results.</em></h2>
  <div class="quotes-grid">
    <div class="quote"><div class="stars">★★★★★</div><p class="text">I was scared to even step into a gym. Clay made me feel like I belonged there from day one. Down 18 lbs in 3 months and I'm actually enjoying it.</p><p class="who">MARIA R. · Starter → 3-Month Custom Program</p></div>
    <div class="quote"><div class="stars">★★★★★</div><p class="text">The grocery trip changed everything. Clay broke it down without making me feel dumb — and kept my mom's recipes in the plan.</p><p class="who">JAMES T. · Shop & Eat Right · Coached</p></div>
    <div class="quote"><div class="stars">★★★★★</div><p class="text">He's the only trainer who asked what food I grew up eating and worked with it instead of against it. I'm not giving up rice and that's final.</p><p class="who">KEVIN L. · 3-Month Custom Program</p></div>
  </div>
</section>

<section id="apply" class="reveal">
  <span class="eyebrow" style="text-align:center; display:block;">Apply</span>
  <h2 style="text-align:center; margin-bottom:10px;">Apply for the 3-Month Program</h2>
  <p class="lead" style="text-align:center; margin:0 auto 32px;">Takes 8–12 minutes. Clay reviews every application personally within 48 hours.</p>

  <form class="app-shell" id="appForm" action="https://formsubmit.co/claymatias01@gmail.com" method="POST">
    <input type="hidden" name="_subject" value="New 3-Month Program Application — Clay Lifestyle Coaching" />
    <input type="hidden" name="_template" value="table" />
    <input type="hidden" name="_captcha" value="false" />
    <input type="text" name="_honey" style="display:none" tabindex="-1" autocomplete="off" />

    <div class="app-progress" id="progressBar"></div>

    <div class="step-panel active" data-step="1">
      <div class="step-title">STEP 1 OF 6</div>
      <h3>Personal Information</h3>
      <div class="field-row">
        <div class="field"><label>First Name *</label><input type="text" name="first_name" required /></div>
        <div class="field"><label>Last Name *</label><input type="text" name="last_name" required /></div>
      </div>
      <div class="field"><label>Email Address *</label><input type="email" name="email" required /></div>
      <div class="field-row">
        <div class="field"><label>Phone Number</label><input type="tel" name="phone" /></div>
        <div class="field"><label>Age *</label><input type="number" name="age" required /></div>
      </div>
      <div class="field"><label>Preferred Language for Coaching</label>
        <select name="language"><option>English</option><option>Spanish (Español)</option><option>Both / Bilingual</option></select>
      </div>
      <div class="field"><label>General Location (city/timezone)</label><input type="text" name="location" placeholder="Helps schedule live sessions across time zones" /></div>
    </div>

    <div class="step-panel" data-step="2">
      <div class="step-title">STEP 2 OF 6</div>
      <h3>Goals & Fitness History</h3>
      <div class="field"><label>Primary Goal *</label>
        <select name="primary_goal" required><option value="">Select</option><option>Fat Loss</option><option>Muscle Building</option><option>Body Recomp</option><option>Strength</option><option>General Health</option><option>Athletic Performance</option></select>
      </div>
      <div class="field"><label>Current Training Experience Level</label>
        <select name="experience"><option>No experience</option><option>Beginner (&lt; 1 yr)</option><option>Intermediate (1–3 yrs)</option><option>Advanced (3+ yrs)</option></select>
      </div>
      <div class="field"><label>Have you worked with a personal trainer before?</label>
        <select name="prior_trainer"><option>No, first time</option><option>Yes — positive experience</option><option>Yes — it didn't work out</option></select>
      </div>
      <div class="field"><label>What has held you back from reaching your goals before?</label><textarea name="held_back"></textarea></div>
    </div>

    <div class="step-panel" data-step="3">
      <div class="step-title">STEP 3 OF 6</div>
      <h3>Health & Medical Background</h3>
      <div class="field"><label>Do you have any current injuries or physical limitations?</label>
        <select name="injuries"><option>No injuries</option><option>Minor (managed)</option><option>Active injury / recovering</option></select>
      </div>
      <div class="field"><label>If yes, please describe</label><textarea name="injury_detail"></textarea></div>
      <div class="field"><label>Diagnosed medical conditions relevant to training or nutrition?</label><input type="text" name="conditions" placeholder="e.g. none, or list conditions" /></div>
      <div class="field"><label>Food allergies or intolerances?</label><input type="text" name="allergies" /></div>
    </div>

    <div class="step-panel" data-step="4">
      <div class="step-title">STEP 4 OF 6</div>
      <h3>Training Preferences & Schedule</h3>
      <div class="field"><label>How many days per week can you train?</label>
        <select name="days_per_week"><option>2 days</option><option>3 days</option><option>4 days</option><option>5 days</option><option>6 days</option></select>
      </div>
      <div class="field"><label>What equipment do you have access to?</label>
        <select name="equipment"><option>Commercial gym</option><option>Home gym (full)</option><option>Home gym (basic)</option><option>Dumbbells only</option><option>Resistance bands</option><option>No equipment</option></select>
      </div>
      <div class="field"><label>Any exercises you hate, or favorites you want included?</label><textarea name="exercise_prefs"></textarea></div>
    </div>

    <div class="step-panel" data-step="5">
      <div class="step-title">STEP 5 OF 6</div>
      <h3>Nutrition & Lifestyle</h3>
      <div class="field"><label>Cultural foods you eat regularly (what's on the table at home)</label><textarea name="cultural_foods" placeholder="This is important — plans are built around your food culture, not against it."></textarea></div>
      <div class="field"><label>Do you currently track calories or macros?</label>
        <select name="tracks_macros"><option>No</option><option>Sometimes</option><option>Yes, consistently</option></select>
      </div>
      <div class="field"><label>Monthly grocery budget (approximate)</label>
        <select name="grocery_budget"><option>Under $150</option><option>$150–$300</option><option>$300–$500</option><option>$500+</option><option>Flexible</option></select>
      </div>
    </div>

    <div class="step-panel" data-step="6">
      <div class="step-title">STEP 6 OF 6</div>
      <h3>Mindset & Commitment</h3>
      <div class="field"><label>Why now? What made you decide to apply today?</label><textarea name="why_now"></textarea></div>
      <div class="field"><label>What does success look like at the end of 3 months?</label><textarea name="success_looks_like"></textarea></div>
      <div class="field"><label>How did you find out about Clay?</label>
        <select name="referral_source"><option value="">Select</option><option>Instagram</option><option>TikTok</option><option>Referred by a friend or family</option><option>Google search</option><option>Other</option></select>
      </div>
      <div class="checkbox-line">
        <input type="checkbox" required id="ack" />
        <label for="ack">I understand this is an application, not a purchase. Clay will contact me within 48 hours to schedule a free intro call before any payment is made.</label>
      </div>
    </div>

    <div class="step-nav">
      <button type="button" class="btn-back" id="backBtn" style="visibility:hidden;">← Back</button>
      <button type="button" class="btn-primary" id="nextBtn">Continue →</button>
      <button type="submit" class="btn-primary" id="submitBtn" style="display:none;">Submit Application →</button>
    </div>
  </form>
</section>

<footer>
  <div class="eyebrow">CLAY LIFESTYLE COACHING</div>
  <p>Coached personally by Clay Matias · 100% online, anywhere</p>
  <p><a href="mailto:claymatias01@gmail.com">claymatias01@gmail.com</a> · <a href="sms:+17029065769">(702) 906-5769</a></p>
</footer>

<script>
  const totalSteps = 6;
  let currentStep = 1;
  const progressBar = document.getElementById('progressBar');
  for (let i = 0; i < totalSteps; i++) {
    const seg = document.createElement('div');
    if (i === 0) seg.classList.add('done');
    progressBar.appendChild(seg);
  }
  const segs = progressBar.children;

  function showStep(n) {
    document.querySelectorAll('.step-panel').forEach((p) => p.classList.remove('active'));
    document.querySelector(`.step-panel[data-step="${n}"]`).classList.add('active');
    for (let i = 0; i < totalSteps; i++) segs[i].classList.toggle('done', i < n);
    document.getElementById('backBtn').style.visibility = n === 1 ? 'hidden' : 'visible';
    document.getElementById('nextBtn').style.display = n === totalSteps ? 'none' : 'inline-block';
    document.getElementById('submitBtn').style.display = n === totalSteps ? 'inline-block' : 'none';
  }

  document.getElementById('nextBtn').addEventListener('click', () => {
    const panel = document.querySelector(`.step-panel[data-step="${currentStep}"]`);
    const requiredFields = panel.querySelectorAll('[required]');
    for (const f of requiredFields) { if (!f.reportValidity()) return; }
    if (currentStep < totalSteps) { currentStep++; showStep(currentStep); window.scrollTo({top: document.getElementById('appForm').offsetTop - 40, behavior:'smooth'}); }
  });
  document.getElementById('backBtn').addEventListener('click', () => {
    if (currentStep > 1) { currentStep--; showStep(currentStep); }
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
</script>

</body>
</html>
