const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('dist/index.html','utf8'),js=fs.readFileSync('dist/studio.js','utf8');
new vm.Script(js);
for(const [,attrs,body] of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)){
 if(!attrs.includes('json'))new vm.Script(body);
}
for(const id of ['chatbot-services-style','payment-options','contactForm','ff-links','faq','gratis-concept','prijzen','werk'])assert.equal(html.split('id="'+id+'"').length,2,id);
assert.equal(html.match(/<form /g).length,3);
assert.equal(html.match(/data-project="/g).length,7);
for(const [,id] of html.matchAll(/href="#([\w-]+)"/g))assert.ok(html.includes('id="'+id+'"'),id);
const ctx={};
vm.runInNewContext(html.slice(html.indexOf('const translations='),html.indexOf('function setLanguage(lang)'))+';this.projects=ffProjects;this.dict=translations;',ctx);
vm.runInNewContext(js.slice(js.indexOf('function render('),js.indexOf('function words(')),ctx);
assert.equal(ctx.projects.length,6);
for(const [i,p] of ctx.projects.entries()){
 const nodes={},link={dataset:{},setAttribute(k,v){this[k]=v},querySelector(k){return nodes[k]??={getAttribute(){return null}}},querySelectorAll(k){return [this.querySelector(k)]}};
 for(const lang of ['en','fr','nl','en']){
  ctx.render(link,i,lang);
  assert.equal(link.href,'/'+(lang==='nl'?'':lang+'/')+p.slug+'/');
  const page=fs.readFileSync('dist'+link.href+'index.html','utf8');
  assert.ok(page.includes('<html lang="'+lang),link.href);
  assert.ok(page.includes(nodes['[data-title]'].textContent));
  assert.ok(link['aria-label'].includes(nodes['[data-label]'].textContent));
  if(lang!=='nl')assert.notEqual(nodes['[data-title]'].textContent,p.data.nl.title);
  assert.ok(ctx.dict[lang].heroTitle.includes('<em>'));
 }
}
console.log('PASS: 18 localized demo pages, 24 preview renders, scripts, fragments and three forms.');

assert.deepEqual([...html.matchAll(/<section\b[^>]*>/g)].map(m=>m[0].match(/id="([^"]+)"/)?.[1]||'hero'),['hero','process','werk','diensten','prijzen','faq','aanvraag']);
assert.equal((html.match(/role="tab"/g)||[]).length,3);
assert.equal((html.match(/role="tabpanel"/g)||[]).length,3);
assert.deepEqual([...html.matchAll(/data-package="([^"]+)"/g)].map(m=>m[1]),['basic','professional','premium']);
assert.ok(html.indexOf('data-package="premium"')<html.indexOf('<footer'));
assert.ok(html.includes('KBO 1041.158.012'));
assert.ok(fs.readFileSync('dist/over-ons/index.html','utf8').includes('color:#233215!important'));
console.log('PASS: navigation, pricing, section order, tabs, KBO and About contrast rule.');
