const $ = selector => document.querySelector(selector);
const root = document.documentElement;
const countries = $('#country');
const channels = {Claude:null, ChatGPT:null, Grok:null, WhatsApp:null};
const navigation = ['trade','futures','exchange','assets','profile',null,'https://register.niaraglobal.com/','https://sme.niaraglobal.com/','https://wallet.niaraglobal.com/','docs','contact'];
const icons = {Claude:'✳',ChatGPT:'◎',Grok:'𝕏',WhatsApp:'☎'};
const assets = 'USDT USDC EURC EURCV BRS BRLA XAUt PAXG Ethereum Solana Base Tempo Hyperliquid Robinhood'.split(' ');
const colors = ['#35bc9c','#569de5','#71a9f3','#dd727a','#84b987','#e1cc60','#efc66c','#e4ad68','#9e9ee1','#ac81ed','#587dff','#eaa4a2','#83d4c2','#cbec6f'];
let language='en', step=0;
try { const saved=localStorage.getItem('niara-language'); if(Object.hasOwn(COPY,saved)) language=saved; } catch {}
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
let paused = motionPreference.matches;
function el(tag,text,cls) {
  const node=document.createElement(tag);node.textContent=text;if(cls) node.className=cls;return node;
}
function link(label,path) {
  const a=el('a',label);a.href=new URL(path,'https://niaraglobal.com/');return a;
}
function renderNav(t) {
  const labels=t.nav.split(','), nav=$('#nav');nav.replaceChildren();
  navigation.slice(0,9).forEach((path,i)=>{
    if(path){nav.append(link(labels[i],path));return;}
    const menu=el('details','');menu.className='about';menu.append(el('summary',labels[i]));
    const panel=el('div','');panel.append(link(labels[9],'docs'),link(labels[10],'contact'));menu.append(panel);nav.append(menu);
  });
  $('#hamb').ariaLabel=t.nav.split(',').join(' · ');
}
document.addEventListener('click',event=>{
  const about=$('.about');if(about&&!about.contains(event.target))about.open=false;
  if(!event.target.closest('header')){$('#nav').classList.remove('open');$('#hamb').setAttribute('aria-expanded',false);}
});
$('#hamb').onclick=()=>$('#hamb').setAttribute('aria-expanded',$('#nav').classList.toggle('open'));
function renderLesson() {
  const t=COPY[language], list=$('#steps');list.replaceChildren();
  for(let i=0;i<3;i++){
    const b=el('button',t['step'+i]);b.setAttribute('aria-pressed',step===i);
    b.onclick=()=>{step=i;renderLesson();list.children[i].focus();};list.append(b);
  }
  $('#startIcon').textContent=['▤','“?”','◇'][step];$('#endIcon').textContent=['◇','✳','✓'][step];
  $('#lessonTitle').textContent=t['head'+step];$('#lessonText').textContent=t['text'+step];
}
function showChannel(name) {
  $('#infoTitle').textContent='ORB · '+name;$('#infoText').textContent=COPY[language].pending;
  $('#close').ariaLabel=({en:'Close',pt:'Fechar',es:'Cerrar',fr:'Fermer',de:'Schließen',hi:'बंद करें',ja:'閉じる',zh:'关闭'})[language];
  $('#info').showModal();
}
$('#close').onclick=()=>$('#info').close();
for(const [name,url] of Object.entries(channels)) {
  const b=el(url?'a':'button','','channel');b.dataset.app=name;
  if(url)b.href=url;else b.onclick=()=>showChannel(name);
  const mark=el('span',icons[name],'mark');mark.ariaHidden='true';b.append(mark,name);$('#channels').append(b);
}
assets.forEach((asset,i)=>{
  const chip=el('span','','coin'), dot=el('i','');dot.style.setProperty('--ink',colors[i]);
  chip.append(dot,asset);$('#coins').append(chip);
});
let loopWidth=0, position=0, last=0;
const tape=$('.tape');
function renderTicker() {
  const t=COPY[language], names=new Intl.DisplayNames([language],{type:'region'}), collator=new Intl.Collator(language);
  const rows=window.NIARA_MARKETS.map(([region,exchange,index])=>[names.of(region),exchange,index]);
  rows.sort((a,b)=>collator.compare(a[0],b[0])||collator.compare(a[1],b[1])||collator.compare(a[2],b[2]));
  const entries=[['₮','USDT'],['∿','VIX'],['Au',t.gold],['Ag',t.silver],['₿','Bitcoin'],['Ξ','Ethereum'],['≋','Solana'],...rows.map(([region,exchange,index])=>[region,exchange+' · '+index])];
  const group=el('div','','ribbon');
  for(const [prefix,name] of entries){const item=el('span','','tick');item.append(el('i',prefix),name);group.append(item);}
  const copy=group.cloneNode(true);copy.ariaHidden='true';$('#track').replaceChildren(group,copy);
  loopWidth=group.offsetWidth;position=0;tape.scrollLeft=0;
}
function tick(time) {
  if(!paused&&!document.hidden&&!tape.matches(':hover,:focus-within')&&loopWidth){
    position=(position+Math.min(time-last,80)*.031)%loopWidth;tape.scrollLeft=position;
  } else position=tape.scrollLeft;
  last=time;requestAnimationFrame(tick);
}
function updateMotion(){
  root.dataset.paused=String(paused);const b=$('#motion');
  b.setAttribute('aria-pressed',paused);b.ariaLabel=b.title=COPY[language][paused?'resume':'pause'];b.textContent=paused?'▷':'Ⅱ';
}
$('#motion').onclick=()=>{paused=!paused;updateMotion();};
motionPreference.addEventListener('change',e=>{paused=e.matches;updateMotion();});
function render() {
  const t=COPY[language];root.lang=language;countries.value=language;
  document.querySelectorAll('[data-t]').forEach(n=>n.textContent=t[n.dataset.t]);
  renderNav(t);renderLesson();renderTicker();updateMotion();
}
countries.onchange=()=>{language=countries.value;try{localStorage.setItem('niara-language',language);}catch{}render();};
render();requestAnimationFrame(tick);
