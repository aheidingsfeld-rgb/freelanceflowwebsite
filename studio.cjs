const fs=require('node:fs');
const file='dist/index.html';
let h=fs.readFileSync(file,'utf8');
const read=p=>fs.readFileSync(p,'utf8');
const sections=h.match(/<section\b[^>]*>[\s\S]*?<\/section>/g);
const [hero,work,prices,services,chat,free,book,processBlock,faq,cta,contact,pay]=sections;
if(!work.includes('id="werk"')||!pay.includes('id="payment-options"'))throw Error('Unexpected homepage structure');
const slots=['heroEyebrow','heroTitle','heroText','heroCta','heroWork','workEyebrow','workTitle','workIntro','pricesTitle','pricesIntro','processTitle','faqTitle','ctaTitle','ctaButton','navContact','starterCta','businessCta','premiumCta','stats1','stats2','stats3','demo','demoNav','more','prev','next','theme','skip','concept','preview','contactTitle'];
const copy={
nl:['Webdesign voor zelfstandigen in België','Jouw zaak.<br><em>Online op maat.</em>','Van de eerste indruk tot de eerste aanvraag. Laat zien wat je doet en maak contact eenvoudig, op elk scherm. Vanaf €39.','Vraag een gratis concept aan ↗','Bekijk de ontwerpen ↓','Conceptportfolio','Kijk even binnen.','Verken zes fictieve zaken. Open een ontwerp om de volledige website uit te proberen.','Wat past bij jouw zaak?','Van één heldere pagina tot een uitgebreide website. Je krijgt vooraf een offerte op maat.','Van idee tot lancering.','Nog vragen?','Hoe zou jouw site eruitzien?','Vraag een gratis concept aan ↗','Vraag een offerte ↗','Kies Basic ↗','Kies Professional ↗','Kies Premium ↗','interactieve demo’s','talen voor elke demo','websitepakketten','Open demo','Diensten　 Over ons　 Contact','Bekijk het aanbod','Vorige demo','Volgende demo','Licht of donker thema','Naar de inhoud','Concept','Websitevoorbeeld','Vertel ons over je zaak.'],
en:['Web design for small businesses in Belgium','Your business.<br><em>Built for the web.</em>','Show customers what you do and make it easy to get in touch, from the first tap on their phone. Websites from €39.','Get a free concept ↗','Explore the designs ↓','Concept portfolio','Take a closer look.','Explore six fictional businesses. Open any design to try the full website.','Choose your starting point.','From a single page to a full site. Get a tailored quote before work begins.','From idea to launch.','Questions, answered.','What could your site look like?','Get a free concept ↗','Get a quote ↗','Choose Basic ↗','Choose Professional ↗','Choose Premium ↗','interactive demos','languages per demo','website packages','Open demo','Services　 About　 Contact','Explore services','Previous demo','Next demo','Light or dark theme','Skip to content','Concept','Website preview','Tell us about your business.'],
fr:['Création de sites pour indépendants en Belgique','Votre métier.<br><em>Votre site.</em>','Présentez vos services et facilitez la prise de contact, même sur mobile. Votre site à partir de 39 €.','Demander une maquette gratuite ↗','Voir les créations ↓','Portfolio de concepts','Entrez et explorez.','Découvrez six entreprises fictives. Ouvrez une maquette pour tester le site complet.','Quelle formule choisir ?','Une page ou un site complet ? Recevez un devis adapté avant le début du projet.','De l’idée au lancement.','Vos questions.','Et à quoi ressemblerait votre site ?','Demander une maquette gratuite ↗','Demander un devis ↗','Choisir Basic ↗','Choisir Professional ↗','Choisir Premium ↗','démos interactives','langues par démo','formules web','Ouvrir la démo','Services　 À propos　 Contact','Nos services','Démo précédente','Démo suivante','Thème clair ou sombre','Aller au contenu','Concept','Aperçu du site','Parlez-nous de votre activité.']
};
const labels={nl:['Tandartspraktijk','Loodgieter','Elektricien','Dakwerker','Schilder','Tuinaanleg'],en:['Dental practice','Plumbing','Electrical services','Roofing','Painting & decorating','Landscaping'],fr:['Cabinet dentaire','Plomberie','Électricité','Toiture','Peinture et décoration','Aménagement paysager']};
const projects=[...work.matchAll(/class="portfolio-item portfolio-link" href="\/(\w+)\/"[\s\S]*?src="([^"]+)"/g)].map(([,slug,img],i)=>{
 const data={};
 for(const lang of Object.keys(copy)){
  const url='/'+(lang==='nl'?'':lang+'/')+slug+'/';
  const page=read('dist'+url+'index.html');
  const title=page.match(/<h1[^>]*>(.*?)<\/h1>/s)[1].replace(/<[^>]+>/g,' ').trim();
  const brand=lang==='nl'?['Mondzorg','Van den Berg','Volt Elektro','Noord Dakwerken','Kleur & Co','Groenwerk'][i]:page.match(/<a class="brand".*?>(.*?)<i>/)[1].replaceAll('&amp;','&');
  data[lang]={url,title,brand,label:labels[lang][i]};
  // Keep the visitor's language when returning from a demo.
  fs.writeFileSync('dist'+url+'index.html',page.replace('</head>','<style>@media(prefers-reduced-motion:no-preference){@view-transition{navigation:auto}}</style></head>').replace('</body>','<script>try{localStorage.setItem("ff-lang",document.documentElement.lang.slice(0,2))}catch{}</script></body>'));
 }
 return {slug,img,data};
});
if(projects.length!==6)throw Error('Expected six projects');
const i18n=Object.fromEntries(Object.entries(copy).map(([lang,row])=>{
 if(row.length!==slots.length)throw Error(lang);
 return [lang,Object.fromEntries(slots.map((k,i)=>[k,row[i]]))];
}));
const el=(tag,k)=>'<'+tag+' data-i="'+k+'">'+i18n.nl[k]+'</'+tag+'>';
function mock(i,primary=false){
 const p=projects[i],d=p.data.nl;
 return '<a class="sample" data-project="'+i+'" href="'+d.url+'"><div class="shell"><div class="chrome"><span>● ● ●</span><small>'+el('span','preview')+'</small><b>↗</b></div><div class="screen"><div class="sheet"><div class="mast"><b data-brand>'+d.brand+'</b>'+el('span','demoNav')+'</div><div class="scene"><img src="'+p.img+'" alt="" referrerpolicy="no-referrer" decoding="async" '+(primary?'fetchpriority="high"':'loading="lazy"')+'><div><strong data-title>'+d.title+'</strong>'+el('small','more')+'</div></div><div class="minifoot"><b data-label>'+d.label+'</b><span>01 ── 03</span></div></div></div></div><div class="legend"><span data-label>'+d.label+'</span><small>'+el('span','demo')+' ↗</small></div></a>';
}
const rows={
 heroCta:['Vraag je gratis ontwerp aan ↗','Get your free design ↗','Demander une maquette gratuite ↗'],
 heroWork:['Bekijk voorbeelden ↓','View examples ↓','Voir les exemples ↓'],
 demo:['Bekijk concept','View concept','Voir le concept'],
 workTitle:['Zes sectoren, zes stijlen.','Six industries, six styles.','Six métiers, six univers.'],
 note:['* Fictieve conceptontwerpen ter inspiratie.','* Fictional concepts for inspiration.','* Concepts fictifs présentés à titre d’inspiration.'],
 pricesTitle:['Kies je websitepakket.','Choose your website package.','Choisissez votre formule.'],
 pricesIntro:['Al gekozen? Betaal je pakket eenmalig via Stripe. Je kunt ook eerst een gratis ontwerp aanvragen.','Ready to order? Pay once via Stripe. You can also request a free design first.','Déjà décidé ? Payez en une fois via Stripe. Vous pouvez aussi demander une maquette gratuite avant de choisir.'],
 buy:['Betaal via Stripe ↗','Pay with Stripe ↗','Payer via Stripe ↗'],
 included:['Inbegrepen','Included','Inclus'],
 standard:['Ontwerp, mobiele versie en basis-SEO','Design, mobile layout and basic SEO','Design, version mobile et SEO de base'],
 extra:['Optioneel · aparte offerte','Optional · quoted separately','En option · devis séparé'],
 extras:['Domein, hosting, teksten, fotografie en betaalde tools','Domain, hosting, copy, photography and paid tools','Domaine, hébergement, rédaction, photos et outils payants'],
 chatBar:['Extra optie · chatbot vanaf €19','Optional chatbot from €19','Chatbot en option dès 19 €'],
 hubTitle:['Hoe kunnen we je helpen?','How can we help?','Comment vous aider ?'],
 design:['Gratis ontwerp','Free design','Maquette gratuite'],
 call:['Kennismaking plannen','Book a call','Planifier un appel'],
 ask:['Vraag stellen','Ask a question','Poser une question'],
 designHelp:['Ontvang een eerste ontwerpidee voor je zaak. Je beslist daarna of je verder wilt.','Get a first design concept for your business. Decide afterwards if you want to proceed.','Découvrez une première maquette pour votre activité. Vous décidez ensuite si vous souhaitez continuer.'],
 askHelp:['Stel je vraag of vraag een offerte op maat aan.','Ask a question or request a custom quote.','Posez une question ou demandez un devis personnalisé.'],
 faq1a:['Nee. Een eerste ontwerp of kennismaking is gratis. Betaal via Stripe als je een pakket wilt bestellen. Voor maatwerk krijg je eerst een offerte.','No. Your first concept or call is free. Pay via Stripe when ordering a package. For custom work, you receive a quote first.','Non. La première maquette ou la prise de contact est gratuite. Payez via Stripe pour commander une formule. Pour un projet sur mesure, vous recevez un devis préalable.'],
 privacyLabel:['Gegevens en contact','Data and contact','Données et contact'],
 privacyText:['We gebruiken je gegevens om je aanvraag te behandelen. De formulieren gebruiken Web3Forms, met FormSubmit als alternatief voor ontwerp en afspraak. Stripe verwerkt betalingen. Vragen over je gegevens?','We use your details to respond to your request. Forms use Web3Forms, with FormSubmit as a fallback for designs and bookings. Stripe handles payments. Questions about your data?','Vos données servent à traiter votre demande. Les formulaires utilisent Web3Forms et, en secours pour les maquettes et rendez-vous, FormSubmit. Stripe traite les paiements. Une question sur vos données ?'],
};
['nl','en','fr'].forEach((lang,i)=>{for(const [k,v] of Object.entries(rows))i18n[lang][k]=v[i]});
const nav='<nav class="navlinks" id="ff-links">'+['#werk','#prijzen','/over-ons/'].map((url,i)=>'<a href="'+url+'" data-i="'+['navWork','navPrices','navAbout'][i]+'">'+['Portfolio','Prijzen','Over ons'][i]+'</a>').join('')+'<a class="btn" href="#gratis-concept" data-i="heroCta">'+rows.heroCta[0]+'</a></nav>';
h=h.replace(/<nav class="navlinks"[\s\S]*?<\/nav>/,nav);
const action='<a class="btn primary" href="#gratis-concept" data-i="heroCta">'+i18n.nl.heroCta+'</a>';
const visual=mock(5,true).split('<div class="legend">')[0].replace(/<a class="sample"[^>]*>/,'<div class="sample" data-project="5">').replace('<b>↗</b>','<b>⌁</b>').replace(el('small','more'),'');
const intro='<section class="wrap studio"><div class="aura"></div><div class="pitch"><div class="eyebrow">'+el('span','heroEyebrow')+'</div>'+el('h1','heroTitle')+el('p','heroText')+'<div class="actions">'+action+'<a href="#werk" data-i="heroWork">'+i18n.nl.heroWork+'</a></div></div><div class="stage" aria-hidden="true"><div class="device">'+visual+'<div class="phone"><b data-brand></b><img alt="" referrerpolicy="no-referrer" src="'+projects[5].img+'"><strong data-title></strong></div></div></div></div></section>';
function thumb(p,i){
 const d=p.data.nl;
 return '<a class="sample" data-project="'+i+'" href="'+d.url+'"><div class="shell"><div class="chrome" aria-hidden="true">● ● ●</div><div class="scene"><img src="'+p.img+'" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer"><div><b data-brand>'+d.brand+'</b><strong data-title>'+d.title+'</strong></div></div></div><div class="legend"><span data-label>'+d.label+'</span><small>'+el('span','demo')+' ↗</small></div></a>';
}
const gallery='<section class="section" id="werk"><div class="wrap"><div class="eyebrow">'+el('span','workEyebrow')+'</div>'+el('h2','workTitle')+'<div class="gallery">'+projects.map(thumb).join('')+'</div>'+el('p','note')+'</div></section>';
const steps=processBlock.replace('style="background:#101415"','id="process"').replace(/<h2 style="[^"]+"/,'<h2');
const icons=['M3 4h18v16H3z M3 9h18 M8 9v11','M7 2h10v20H7z M11 19h2','M4 20V4 M4 20h17 M7 15l5-5 3 3 6-7 M16 6h5v5'];
let icon=0;
const benefits=services.replace(/<div class="number">.*?<\/div>/g,()=>'<svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none"><path d="'+icons[icon++]+'"/></svg>').replace(/<p class="section-intro".*?<\/p>/,'');
const tierButtons=pay.match(/<button type="button" class="btn ff-pay-button".*?<\/button>/g);
let tier=0;
const cards=prices.split('<div class="detail-grid">')[0].replace(/<a class="btn[^>]*>.*?<\/a>/g,()=>tierButtons[tier++].replace(/data-pay-i18n="[^"]+">.*?<\/button>/,'data-i="buy">'+rows.buy[0]+'</button>')).replace(/ <small data-i="from">.*?<\/small>/g,'');
const matrix='<dl class="compare"><div><dt>'+el('span','included')+'</dt><dd>'+el('span','standard')+'</dd></div><div><dt>'+el('span','extra')+'</dt><dd>'+el('span','extras')+'</dd></div></dl>';
const addons='<details id="chatbot-services" class="addon"><summary>'+el('span','chatBar')+'</summary>'+chat.slice(chat.indexOf('<div class="chatbot-grid">'),chat.indexOf('<a class="btn chatbot-cta"'))+'</details>';
const offers=cards.replace('<div class="grid">','<div class="grid" id="payment-options">')+'<p class="ff-payment-error" id="ff-payment-error" role="alert" hidden></p>'+matrix+addons+'</div></section>';
const tabs=[['gratis-concept','design','designHelp',free],['afspraak','call','bookIntro',book],['contact','ask','askHelp',contact]];
const hub='<section class="section" id="aanvraag"><div class="wrap hub"><div class="hub-intro">'+el('h2','hubTitle')+'<a href="mailto:info@freelanceflow.eu">info@freelanceflow.eu ↗</a></div><div class="hub-body"><div role="tablist" aria-labelledby="hub-heading">'+tabs.map(([id,key],i)=>'<button type="button" role="tab" id="tab-'+id+'" aria-controls="'+id+'" aria-selected="'+(!i)+'" tabindex="'+(i?-1:0)+'" data-i="'+key+'">'+rows[key][0]+'</button>').join('')+'</div>'+tabs.map(([id,key,help,source],i)=>{
 const form=source.match(/<form\b[\s\S]*?<\/form>/)[0].replace(/<h3 data-i="freeFormTitle">.*?<\/p>/,'');
 return '<div role="tabpanel" tabindex="0" id="'+id+'" aria-labelledby="tab-'+id+'"'+(i?' hidden':'')+'><p data-i="'+help+'">'+(rows[help]?.[0]||'Kies je voorkeursmoment. We bevestigen je afspraak persoonlijk.')+'</p>'+form+'</div>';
}).join('')+'</div></div></section>';
const footerInfo='<a class="kbo" href="https://kbopub.economie.fgov.be/kbopub/zoeknummerform.html?nummer=1041158012">KBO 1041.158.012 ↗</a><details id="privacy"><summary>'+el('span','privacyLabel')+'</summary>'+el('p','privacyText')+' <a href="mailto:info@freelanceflow.eu">info@freelanceflow.eu</a></details>';
h=h.replace('</footer>',footerInfo+'</footer>').replaceAll('document.getElementById("web3formsSuccess")','form.parentNode.querySelector("[role=status]")').replaceAll('notice.id="web3formsSuccess"','notice.id="success-"+form.parentNode.id').replaceAll('document.getElementById("web3formsError")','form.parentNode.querySelector("[role=alert]")').replaceAll('notice.id="web3formsError"','notice.id="error-"+form.parentNode.id');
const about='dist/over-ons/index.html';
fs.writeFileSync(about,read(about).replace('</head>','<style>body main .cta{background:#c7f36b}body main .cta h2{color:#10170b}body main .cta p[data-i="aboutCtaText"]{color:#233215!important;opacity:1;font-size:1.04rem;line-height:1.6;font-weight:500}body main .cta a.btn{color:white;background:#10170b}</style></head>'));
const chatStyle=h.match(/<style id="chatbot-services-style">[\s\S]*?<\/style>/)[0];
h=h.replace(pay,'').replace(/<main[^>]*>[\s\S]*?<\/main>/,()=>'<main id="ff-main">'+intro+steps+gallery+benefits+offers+faq+hub.replace('<h2 ', '<h2 id="hub-heading" ')+'</main>');
h=h.replace('</head>',chatStyle+'</head>');
h=h.replace(/<script id="(?:ff-globe-js|freelanceflow-motion-script|freelanceflow-language-bridge)">[\s\S]*?<\/script>/g,'')
 .replace(/<script>\s*\(\(\)=>\{if\(window.matchMedia[\s\S]*?<\/script>/,'')
 .replace(/<style id="(?:freelanceflow-motion|ff-globe-css)">[\s\S]*?<\/style>/g,'')
 .replace('<header class="wrap nav">','<a class="skip" href="#ff-main" data-i="skip">Naar de inhoud</a><header class="wrap nav">')
 .replace('<button class="ff-menu"','<button class="mode" data-label-key="theme" type="button">◐</button><button class="ff-menu"')
 .replace('function setLanguage(lang)',()=> 'const ffProjects='+JSON.stringify(projects)+';const studioText='+JSON.stringify(i18n)+';for(const l in studioText)Object.assign(translations[l],studioText[l]);\nfunction setLanguage(lang)')
 .replace('setLanguage(initial);','const requested=new URLSearchParams(location.search).get("lang");if(["nl","en","fr"].includes(requested))initial=requested;setLanguage(initial);')
 .replace('function setLanguage(lang){','function setLanguage(lang){if(window.syncStudio)window.syncStudio(lang);')
 .replace("'Ik ben geïnteresseerd in een website zoals het '+p+'-concept. Graag ontvang ik meer informatie.'","({nl:'Ik wil graag een website zoals ',en:'I would like a website like ',fr:'Je souhaite un site comme '})[initial]+p+'.'")
 .replace('</head>','<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap"><link rel="stylesheet" href="/studio.css"><script defer src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script><script defer src="https://cdn.jsdelivr.net/npm/lenis@1.1.20/dist/lenis.min.js"></script><script defer src="/studio.js"></script></head>');
if(h.split('id="payment-options"').length!==2||!h.includes('const ffProjects='))throw Error('Incomplete build');
for(const ext of ['css','js']) fs.copyFileSync('studio.'+ext,'dist/studio.'+ext);
fs.writeFileSync(file,h);
