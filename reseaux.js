// Réseaux sociaux : affichage en bas du site et réglage par l’administrateur
(function(){
const LISTE=[['whatsapp','WhatsApp','#1f9d55','W','Numéro (ex. 24162098889) ou lien'],['facebook','Facebook','#1877f2','f','Lien de votre page'],['instagram','Instagram','#c13584','In','Lien de votre compte'],['tiktok','TikTok','#333','Tk','Lien de votre compte'],['youtube','YouTube','#d62020','Yt','Lien de votre chaîne'],['snapchat','Snapchat','#b59b00','Sc','Lien de votre compte'],['telegram','Telegram','#229ed9','Tg','Lien t.me/...'],['x','X (Twitter)','#444','X','Lien de votre compte'],['linkedin','LinkedIn','#0a66c2','Li','Lien de votre page']];
const PUBLIES=window.RESEAUX||{whatsapp:'24162098889'},BASE=JSON.stringify(PUBLIES),CLE='tchop-dabord-reseaux';
let brouillon=JSON.parse(BASE);
try{const s=JSON.parse(localStorage.getItem(CLE));if(s&&s.base===BASE)brouillon=s.liste;}catch(e){}
window.reseauxAPublier=()=>brouillon;
function lien(cle,v){v=String(v||'').trim();if(!v)return'';if(cle==='whatsapp'&&/^\+?[\d\s.-]+$/.test(v))return'https://wa.me/'+v.replace(/\D/g,'');if(!/^[a-z]+:/i.test(v))v='https://'+v;try{const u=new URL(v);return/^https?:$/.test(u.protocol)&&u.hostname.includes('.')?u.href:'';}catch(e){return'';}}

const pied=document.querySelector('footer');
const actifs=LISTE.filter(r=>lien(r[0],PUBLIES[r[0]]));
if(pied&&actifs.length){
const bloc=document.createElement('div');bloc.className='reseaux';bloc.setAttribute('role','navigation');bloc.setAttribute('aria-label','Nos réseaux sociaux');
bloc.innerHTML='<h3>Suivez-nous</h3><ul></ul>';
actifs.forEach(([cle,nom,couleur,sigle])=>{const li=document.createElement('li'),a=document.createElement('a'),i=document.createElement('i');a.href=lien(cle,PUBLIES[cle]);a.target='_blank';a.rel='noopener';i.textContent=sigle;i.style.background=couleur;a.append(i,nom);li.append(a);bloc.querySelector('ul').append(li);});
pied.append(bloc);}

const avant=document.querySelector('.admin-content .publish-box');
if(avant){
const f=document.createElement('form');f.className='product-editor';f.noValidate=true;
f.innerHTML='<div class="editor-head"><h2>Réseaux sociaux</h2></div><p>Laissez vide pour masquer un réseau.</p>'+LISTE.map(([cle,nom,,,aide])=>`<label>${nom}<input name="${cle}" maxlength="200" placeholder="${aide}"></label>`).join('')+'<div class="admin-error" role="status"></div><button class="btn orange full" type="submit">Enregistrer les réseaux</button>';
LISTE.forEach(([cle])=>f.elements[cle].value=brouillon[cle]||'');
f.onsubmit=e=>{e.preventDefault();const d={},msg=f.querySelector('.admin-error');
for(const [cle,nom] of LISTE){const v=f.elements[cle].value.trim();if(!v)continue;if(!lien(cle,v)){msg.textContent='Lien non valide pour '+nom+'.';return;}d[cle]=v;}
try{localStorage.setItem(CLE,JSON.stringify({base:BASE,liste:d}));brouillon=d;msg.textContent='Enregistré. Téléchargez produits.js ci-dessous et remplacez-le sur GitHub pour publier.';}catch(err){msg.textContent='Mémoire du navigateur pleine.';}};
avant.before(f);}
})();

// Musique du site : déposer musique.mp3 à côté de index.html
(function(){
const son=new Audio('musique.mp3');son.loop=true;son.volume=.3;son.preload='auto';
const lire=k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},noter=(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}};
const b=document.createElement('button');b.type='button';b.style.cssText='position:fixed;left:14px;bottom:14px;z-index:101;width:46px;height:46px;border:0;border-radius:50%;background:#ff7900;color:#111;font-size:20px;box-shadow:0 6px 18px #0008;cursor:pointer';
let coupee=lire('musiqueCoupee')==='1';
function etat(){const joue=!son.paused;b.textContent=joue?'🔊':'🔇';b.setAttribute('aria-label',joue?'Couper la musique':'Lancer la musique');}
function jouer(){if(!coupee&&son.paused)son.play().then(etat,function(){});}
son.addEventListener('loadedmetadata',function(){const t=Number(lire('musiqueTemps'));if(t>0&&t<son.duration)son.currentTime=t;});
son.addEventListener('error',function(){b.remove();});
son.addEventListener('play',etat);son.addEventListener('pause',etat);
b.onclick=function(){if(son.paused){coupee=false;noter('musiqueCoupee','0');jouer();}else{coupee=true;noter('musiqueCoupee','1');son.pause();}};
['pointerup','touchend','click','keydown'].forEach(n=>document.addEventListener(n,function(e){if(!b.contains(e.target))jouer();},true));
addEventListener('pagehide',function(){noter('musiqueTemps',son.currentTime);son.pause();});
addEventListener('pageshow',function(e){if(e.persisted)jouer();});
etat();document.body.append(b);jouer();
})();
