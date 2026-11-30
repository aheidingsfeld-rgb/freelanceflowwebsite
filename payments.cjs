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
fs.writeFileSync(file, html);
console.log("Added multilingual one-time Stripe checkout options to the homepage.");
