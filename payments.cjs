const fs = require("fs");
const path = require("path");

const file = path.resolve("dist/index.html");
if (!fs.existsSync(file)) throw new Error("dist/index.html not found");
let html = fs.readFileSync(file, "utf8");

const paymentSection = `
<section id="payment-options" class="ff-payment-section" aria-labelledby="ff-payment-title">
  <div class="ff-payment-inner">
    <p class="ff-payment-eyebrow" data-pay-i18n="eyebrow">VEILIG ONLINE BETALEN</p>
    <h2 id="ff-payment-title" data-pay-i18n="title">Kies je websitepakket</h2>
    <p class="ff-payment-intro" data-pay-i18n="intro">Bestel je website eenvoudig online. Je betaalt eenmalig en veilig via Stripe.</p>
    <div class="ff-payment-grid">
      <article class="ff-payment-card">
        <p class="ff-payment-plan">BASIC</p><p class="ff-payment-price">€39 <small data-pay-i18n="once">eenmalig · incl. btw</small></p>
        <p data-pay-i18n="basic">Een professionele basiswebsite voor je zaak.</p>
        <button type="button" class="btn ff-pay-button" data-package="basic" data-pay-i18n="chooseBasic">Kies Basic</button>
      </article>
      <article class="ff-payment-card ff-payment-featured">
        <p class="ff-payment-plan">PROFESSIONAL</p><p class="ff-payment-price">€199 <small data-pay-i18n="once">eenmalig · incl. btw</small></p>
        <p data-pay-i18n="professional">Een uitgebreidere website om je diensten en realisaties te tonen.</p>
        <button type="button" class="btn ff-pay-button" data-package="professional" data-pay-i18n="chooseProfessional">Kies Professional</button>
      </article>
      <article class="ff-payment-card">
        <p class="ff-payment-plan">PREMIUM</p><p class="ff-payment-price">€299 <small data-pay-i18n="once">eenmalig · incl. btw</small></p>
        <p data-pay-i18n="premium">Een complete website met extra mogelijkheden.</p>
        <button type="button" class="btn ff-pay-button" data-package="premium" data-pay-i18n="choosePremium">Kies Premium</button>
      </article>
    </div>
    <div class="ff-payment-methods" aria-label="Accepted payment methods">
      <span data-pay-i18n="methods">Betaal veilig met</span>
      <strong class="ff-method-bancontact">Bancontact</strong><strong class="ff-method-card">VISA</strong><strong class="ff-method-card">Mastercard</strong>
    </div>
    <p class="ff-payment-note" data-pay-i18n="note">Je wordt doorgestuurd naar de beveiligde betaalpagina van Stripe. FreelanceFlow bewaart geen kaartgegevens.</p>
    <p class="ff-payment-error" id="ff-payment-error" role="alert" hidden></p>
  </div>
</section>`;

const paymentStyles = `
<style id="freelanceflow-payments-style">
.ff-payment-section{padding:84px 24px;background:rgba(255,255,255,.025);border-top:1px solid var(--line,rgba(255,255,255,.12))}
.ff-payment-inner{max-width:1180px;margin:0 auto}
.ff-payment-eyebrow{font-size:11px;font-weight:750;letter-spacing:.16em;color:#a8d56a}
.ff-payment-inner h2{font-size:clamp(2rem,4vw,3.2rem);letter-spacing:-.055em;margin:10px 0}
.ff-payment-intro{max-width:650px;color:var(--muted,#aaa);line-height:1.7}
.ff-payment-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin:30px 0}
.ff-payment-card{padding:25px;border:1px solid var(--line,rgba(255,255,255,.15));border-radius:16px;background:rgba(255,255,255,.025)}
.ff-payment-featured{border-color:#9cbe70;box-shadow:inset 0 0 0 1px #9cbe70}
.ff-payment-plan{font-size:11px;letter-spacing:.14em;font-weight:800;color:#a8d56a}
.ff-payment-price{font-size:38px;letter-spacing:-.05em;font-weight:800;margin:12px 0}
.ff-payment-price small{display:block;font-size:12px;letter-spacing:0;font-weight:450;color:var(--muted,#aaa)}
.ff-payment-card>p:not(.ff-payment-plan):not(.ff-payment-price){min-height:54px;color:var(--muted,#aaa);line-height:1.6}
.ff-pay-button{width:100%;justify-content:center;cursor:pointer}
.ff-pay-button:disabled{opacity:.6;cursor:wait}
.ff-payment-methods{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:26px;color:var(--muted,#aaa);font-size:13px}
.ff-payment-methods strong{display:inline-flex;align-items:center;justify-content:center;min-width:72px;height:34px;padding:0 10px;border-radius:6px;background:#fff;color:#152019;font-size:12px;font-style:italic;font-weight:850;letter-spacing:-.03em}
.ff-payment-methods .ff-method-bancontact{background:#f8df37;color:#151515;font-style:normal}
.ff-payment-methods .ff-method-card:last-child{background:#f1f1f1}
.ff-payment-note{font-size:12px;color:var(--muted,#999);margin-top:12px}
.ff-payment-error{color:#ffb4a9;margin-top:14px}
@media(max-width:760px){.ff-payment-grid{grid-template-columns:1fr}.ff-payment-section{padding:62px 20px}.ff-payment-card>p:not(.ff-payment-plan):not(.ff-payment-price){min-height:0}}
</style>`;

const translations = {
 nl:{eyebrow:"VEILIG ONLINE BETALEN",title:"Kies je websitepakket",intro:"Bestel je website eenvoudig online. Je betaalt eenmalig en veilig via Stripe.",once:"eenmalig · incl. btw",basic:"Een professionele basiswebsite voor je zaak.",professional:"Een uitgebreidere website om je diensten en realisaties te tonen.",premium:"Een complete website met extra mogelijkheden.",chooseBasic:"Kies Basic",chooseProfessional:"Kies Professional",choosePremium:"Kies Premium",methods:"Betaal veilig met",note:"Je wordt doorgestuurd naar de beveiligde betaalpagina van Stripe. FreelanceFlow bewaart geen kaartgegevens.",error:"Betalen starten is momenteel niet gelukt. Probeer het opnieuw of contacteer ons."},
 fr:{eyebrow:"PAIEMENT EN LIGNE SÉCURISÉ",title:"Choisissez votre forfait de site web",intro:"Commandez votre site web en ligne. Paiement unique et sécurisé via Stripe.",once:"paiement unique · TVA incluse",basic:"Un site web professionnel essentiel pour votre activité.",professional:"Un site plus complet pour présenter vos services et réalisations.",premium:"Un site complet avec des fonctionnalités supplémentaires.",chooseBasic:"Choisir Basic",chooseProfessional:"Choisir Professional",choosePremium:"Choisir Premium",methods:"Payez en toute sécurité avec",note:"Vous serez redirigé vers la page de paiement sécurisée de Stripe. FreelanceFlow ne conserve aucune donnée de carte.",error:"Impossible de démarrer le paiement. Réessayez ou contactez-nous."},
 en:{eyebrow:"SECURE ONLINE PAYMENT",title:"Choose your website package",intro:"Order your website online with a secure one-time payment through Stripe.",once:"one-time · VAT included",basic:"A professional starter website for your business.",professional:"A more complete website to showcase your services and work.",premium:"A complete website with additional features.",chooseBasic:"Choose Basic",chooseProfessional:"Choose Professional",choosePremium:"Choose Premium",methods:"Pay securely with",note:"You will be redirected to Stripe's secure checkout. FreelanceFlow does not store card details.",error:"We couldn't start the payment. Please try again or contact us."}
};

const paymentScript = `
<script id="freelanceflow-stripe-checkout">
(function(){
 const copy=${JSON.stringify(translations)};
 function language(){return (document.documentElement.lang||"nl").slice(0,2)}
 function translate(){
  const dict=copy[language()]||copy.nl;
  document.querySelectorAll("[data-pay-i18n]").forEach(el=>{
   const value=dict[el.getAttribute("data-pay-i18n")];
   if(value) el.textContent=value;
  });
 }
 async function startCheckout(button){
  const original=button.textContent;
  const error=document.getElementById("ff-payment-error");
  document.querySelectorAll(".ff-pay-button").forEach(b=>b.disabled=true);
  error.hidden=true;
  button.textContent=language()==="fr"?"Ouverture…":language()==="en"?"Opening…":"Even geduld…";
  try{
   const response=await fetch("/api/create-checkout-session",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({package:button.dataset.package})});
   const raw=await response.text();
   let data={}; try{data=JSON.parse(raw)}catch{}
   if(!response.ok||!data.url){
    const stripe=data.stripe_error;
    const stripeDetail=stripe ? [
      stripe.message,
      stripe.code ? "code: "+stripe.code : null,
      stripe.param ? "parameter: "+stripe.param : null,
      stripe.request_id ? "request: "+stripe.request_id : null
    ].filter(Boolean).join(" | ") : null;
    const detail=stripeDetail || data.error || ("HTTP "+response.status+" - "+raw.slice(0,180).replace(/<[^>]*>/g," "));
    throw new Error(detail);
   }
   window.location.assign(data.url);
  }catch(e){
   console.error("FreelanceFlow checkout error:",e);
   error.textContent=(copy[language()]||copy.nl).error+" ("+(e.message||"unknown error")+")";
   error.hidden=false;
   document.querySelectorAll(".ff-pay-button").forEach(b=>b.disabled=false);
   button.textContent=original;
  }
 }
 document.addEventListener("click",event=>{
  const button=event.target.closest(".ff-pay-button");
  if(button) startCheckout(button);
 });
 document.addEventListener("DOMContentLoaded",translate);
 new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
 translate();
})();
</script>`;

if (!html.includes('id="payment-options"')) {
  const close = html.toLowerCase().lastIndexOf("</body>");
  if (close < 0) throw new Error("Could not find </body> in homepage");
  html = html.slice(0, close) + paymentSection + paymentStyles + paymentScript + html.slice(close);
}

console.log("Added multilingual one-time Stripe checkout options to the homepage.");

function refineHomepage(page) {
  const copy = {
    nl:['Webdesign voor zelfstandigen in België','Jouw zaak online.<br><em>Vanaf €39.</em>','Laat klanten in één oogopslag zien wat je doet, waar je werkt en hoe ze je bereiken. Vraag eerst een gratis ontwerp aan voor jouw zaak.','Vraag je gratis ontwerp aan ↗','Bekijk 6 voorbeelden','Zes zaken, zes ontwerpen','Kies een sector en probeer de voorbeeldsite uit. Alle zes zijn concepten voor fictieve bedrijven.'],
    fr:['Création de sites pour indépendants en Belgique','Votre site web<br><em>dès 39 €.</em>','Présentez vos services, votre zone d’activité et vos coordonnées en un coup d’œil. Découvrez gratuitement une première maquette pour votre entreprise.','Demander ma maquette gratuite ↗','Voir les 6 exemples','Six métiers, six sites','Choisissez un secteur et explorez le site de démonstration. Les six entreprises sont fictives.'],
    en:['Web design for small businesses in Belgium','Your website,<br><em>from €39.</em>','Show customers what you do, where you work and how to get in touch. Start with a free design concept tailored to your business.','Get my free design ↗','See 6 examples','Six businesses, six designs','Pick an industry to explore a working demo. All six businesses are fictional.']
  };
  const keys=['heroEyebrow','heroTitle','heroText','heroCta','heroWork','workTitle','workIntro'];
  const marker='function setLanguage(lang)';
  if(!page.includes(marker))throw Error('Missing language switch');
  const updates=Object.entries(copy).map(([lang,values])=>{
    const fields=Object.fromEntries(keys.map((key,i)=>[key,values[i]]));
    return 'Object.assign(translations.'+lang+','+JSON.stringify(fields)+');';
  });
  page=page.replace(marker,()=>updates.join('\n')+'\n'+marker);
  keys.forEach((key,i)=>{
    const pattern=new RegExp('(<(\\w+)[^>]*data-i="'+key+'"[^>]*>)[\\s\\S]*?(</\\2>)');
    page=page.replace(pattern,(_,start,tag,end)=>start+copy.nl[i]+end);
  });
  const sections=[...page.matchAll(/<section\b[^>]*>[\s\S]*?<\/section>/g)].map(m=>m[0]);
  const find=id=>sections.find(s=>s.split('>')[0].includes('id="'+id+'"'));
  const work=find('werk'), prices=find('prijzen'), hero=sections.find(s=>s.startsWith('<section class="wrap hero">'));
  if(!work||!prices||!hero) throw Error('Missing homepage section');
  page=page.replace(work,'').replace(prices,'').replace(hero,()=>hero+work+prices);
  page=page.replace('<nav class="navlinks">','<button class="ff-menu" type="button" aria-expanded="false" aria-controls="ff-links">Menu</button><nav class="navlinks" id="ff-links">')
    .replace('<main>','<main id="ff-main">')
    .replace(/<input [^>]+>/g,tag=>{
      if(tag.includes('autocomplete='))return tag;
      const token=/type="email"/.test(tag)?'email':/type="tel"/.test(tag)?'tel':/name="Bedrijfsnaam"/.test(tag)?'organization':/name="(Naam|name)"/.test(tag)?'name':/id="freeWebsite"/.test(tag)?'url':null;
      return token?tag.replace('<input ','<input autocomplete="'+token+'" '):tag;
    });
  return page.replace('</head>',`<style id="ff-layout">
.ff-menu{display:none}
body :focus-visible{outline:3px solid #78bbff;outline-offset:4px}
body .hero h1{line-height:1.04;letter-spacing:-.055em;text-wrap:balance}
body .hero p{line-height:1.6;color:#ced5d1;max-width:min(49%,490px)}
body .hero .ff-globe-bg{opacity:.22}
body .hero .hero-actions{max-width:54%}
body .hero .btn{min-height:48px;padding:13px 17px;border-radius:10px}
body .hero .ghost{border-color:#67716a;color:#f5f7f4;background:#151a18}
body .hero .ghost:hover{border-color:var(--accent);color:var(--accent)}
body .card,body .portfolio-item{border-radius:18px}
body #werk{background:linear-gradient(180deg,#131917,#0b0d0e);border-top:1px solid #28322b}
body #werk .section-head{align-items:end}
body .section-intro{line-height:1.65}
body .language-switch button{min-width:36px;min-height:36px}
@media(min-width:1001px){
body .hero{padding:94px 0 70px;min-height:590px}
body .hero h1{max-width:53%;font-size:clamp(48px,5vw,74px)}
body .hero .hero-visual{position:absolute;top:80px;right:0;width:45%;margin:0}
}
@media(max-width:1180px){
body header.nav{position:relative;z-index:20;align-items:center;flex-direction:row;flex-wrap:wrap;gap:8px;padding:14px 0}
body header .navright{display:flex;flex-direction:row;align-items:center;gap:8px;width:auto;margin-left:auto}
.ff-menu{display:block;color:var(--accent);background:#151a18;border:1px solid #445042;border-radius:9px;padding:10px 12px;font:inherit;cursor:pointer}
body header #ff-links{position:absolute;inset:100% 0 auto;display:grid;gap:4px;padding:14px;background:#141918;border:1px solid #354239;border-radius:14px;box-shadow:0 20px 50px #0008;max-height:70vh;overflow:auto;justify-content:stretch}
body header #ff-links a{display:flex;align-items:center;padding:11px 15px;min-height:44px;font-size:1rem}
body header .ff-menu[aria-expanded=false]+#ff-links{display:none}
}
@media(max-width:1000px){
body .hero{padding:54px 0 36px;min-height:0}
body .hero p,body .hero .hero-actions,body .hero h1{max-width:100%}
body .hero .hero-visual{position:relative;top:auto;right:auto;margin:32px auto 0;width:min(100%,600px)}
body .hero .ff-globe-bg{display:none}
body input,body select,body textarea{font-size:16px}
}
@media(max-width:560px){
body header .brand{font-size:1.1rem;letter-spacing:-.05em}
body .hero h1{font-size:clamp(34px,10vw,54px)}
body .hero .btn{width:100%;margin:0}
body .hero .hero-actions{gap:10px}
body .section{padding-block:52px}
body .hero p{font-size:1rem;margin:18px 0 24px}
}
@media(prefers-reduced-motion:reduce){
html,body{scroll-behavior:auto!important}
body *,body *::before,body *::after{transition:none!important;animation-duration:.01ms!important;animation-iteration-count:1!important}
body .ff-globe-bg{display:none}
}
</style></head>`).replace('</body>',`<script>
(()=>{
 const menu=document.querySelector('.ff-menu'),links=document.getElementById('ff-links');
 const close=()=>menu.setAttribute('aria-expanded','false');
 menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(menu.getAttribute('aria-expanded')!=='true')));
 document.addEventListener('click',e=>{if(!menu.contains(e.target))close()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){close();menu.focus()}});
 document.addEventListener('focusin',e=>{if(!links.contains(e.target)&&e.target!==menu)close()});
})();
</script></body>`);
}
fs.writeFileSync(file,refineHomepage(html));
