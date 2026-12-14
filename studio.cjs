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
const action='<a class="btn primary" href="#gratis-concept" data-i="heroCta">'+i18n.nl.heroCta+'</a>';
const intro='<section class="wrap studio"><div class="aura"></div><div class="pitch"><div class="eyebrow">'+el('span','heroEyebrow')+'</div>'+el('h1','heroTitle')+el('p','heroText')+'<div class="actions">'+action+'<a href="#werk" data-i="heroWork">'+i18n.nl.heroWork+'</a></div></div><div class="stage"><div class="device">'+mock(5,true)+'</div><div class="controls"><button type="button" data-label-key="prev">←</button><span aria-live="polite">06 / 06</span><button type="button" data-label-key="next">→</button></div></div></section><div class="wrap figures">'+[6,3,3].map((n,i)=>'<div><b data-count="'+n+'">'+n+'</b>'+el('span','stats'+(i+1))+'</div>').join('')+'</div>';
const gallery=work.slice(0,work.indexOf('<div class="portfolio-grid">'))+'<div class="gallery">'+projects.map((p,i)=>mock(i)).join('')+'</div></div></section>';
const chatStyle=h.match(/<style id="chatbot-services-style">[\s\S]*?<\/style>/)[0];
h=h.replace(pay,'').replace(/<main[^>]*>[\s\S]*?<\/main>/,()=>'<main id="ff-main">'+intro+gallery+prices+processBlock.replace('style="background:#101415"','id="process"')+services+chat+faq+cta.replace('href="#contact"','href="#gratis-concept"')+free+book+pay+contact+'</main>');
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
