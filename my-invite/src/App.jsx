// Shekhar & Bindu wedding invite - poora code ek file mein (src/App.jsx)
// Zaroorat: npm install three@0.128.0  |  audio: public/audio/ishq_hai.mp3, shank_naad.mp3
import { StrictMode, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/* ===== 1. CSS ===== */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Yatra+One&family=Tiro+Devanagari+Hindi:ital@0;1&display=swap');
:root{--maroon:#3a0710;--red:#8d1127;--gold:#f2c45a;--cream:#fff3da;--saffron:#ff8c1a}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:'Tiro Devanagari Hindi','Noto Serif Devanagari',Georgia,serif;color:var(--cream);background:var(--maroon);line-height:1.7;overflow-x:hidden}
body.locked{overflow:hidden;height:100vh}
h1,h2,h3{font-family:'Yatra One','Tiro Devanagari Hindi',Georgia,serif;font-weight:400;line-height:1.35;color:var(--gold)}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
#sky{position:fixed;inset:0;background:radial-gradient(ellipse at 50% 35%,#9c1b2c 0%,#4b0917 45%,#1c0308 100%)}
#gl{position:fixed;inset:0;width:100vw;height:100vh;display:block}
.bar{position:fixed;top:12px;right:12px;z-index:20;display:flex;gap:8px}
.bar button{font:inherit;font-size:14px;padding:6px 14px;border-radius:99px;border:1px solid var(--gold);background:rgba(40,4,10,.75);color:var(--cream);cursor:pointer}
#gate{position:fixed;inset:0;z-index:30;perspective:1400px}
.door{position:absolute;top:0;bottom:0;width:50.2%;background:repeating-radial-gradient(circle at 50% 50%,transparent 0 26px,rgba(242,196,90,.13) 27px 29px),linear-gradient(100deg,#4a0713,#8d1127 55%,#57091a);border:6px double var(--gold);transition:transform 2.2s cubic-bezier(.7,0,.25,1),opacity .6s 1.7s}
.door.l{left:0;transform-origin:left}.door.r{right:0;transform-origin:right}
.gatebox{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(92vw,420px);text-align:center;background:rgba(36,3,9,.93);border:2px solid var(--gold);border-radius:220px 220px 18px 18px;padding:30px 20px 16px;max-height:96vh;overflow:auto;box-shadow:0 0 70px rgba(242,196,90,.3);transition:opacity .5s,transform .5s}
.om{font-size:46px;color:var(--saffron);text-shadow:0 0 22px var(--saffron)}
.gatebox h2{font-size:clamp(30px,8vw,40px)}
.cta{margin-top:16px;font:inherit;font-size:18px;padding:11px 30px;border-radius:99px;border:0;background:linear-gradient(90deg,#f2c45a,#ff9d2e);color:#3a0710;cursor:pointer;animation:pulse 1.8s infinite}
@keyframes pulse{50%{box-shadow:0 0 0 12px rgba(242,196,90,0);transform:scale(1.04)}0%,100%{box-shadow:0 0 0 0 rgba(242,196,90,.6)}}
#gate.open .l{transform:rotateY(-105deg);opacity:0}#gate.open .r{transform:rotateY(105deg);opacity:0}
#gate.open .gatebox{opacity:0;transform:translate(-50%,-50%) scale(1.15);pointer-events:none}
#gate.gone{display:none}
.couple{display:block;margin:4px auto;height:min(32vh,250px);max-width:100%}
.bob{animation:bob 2.6s ease-in-out infinite}.bob.late{animation-delay:-1.3s}
@keyframes bob{50%{transform:translateY(-4px)}}
.heart{transform-origin:150px 46px;animation:beat 1.2s ease-in-out infinite}
@keyframes beat{50%{transform:scale(1.25)}}
main{position:relative;z-index:5}
section{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:70px 16px;text-align:center}
.card{width:min(100%,620px);background:linear-gradient(180deg,rgba(58,7,16,.86),rgba(34,3,9,.9));border:1px solid rgba(242,196,90,.6);outline:1px solid rgba(242,196,90,.3);outline-offset:5px;border-radius:22px;padding:28px 20px;backdrop-filter:blur(3px);opacity:0;transform:translateY(50px) rotateX(14deg);transition:opacity .9s,transform .9s}
.card.in{opacity:1;transform:none}
.hero{justify-content:flex-end;padding-bottom:5vh}
.hero .card{background:rgba(40,4,10,.72)}
.hero h1{font-size:clamp(38px,11vw,68px);text-shadow:0 0 24px rgba(242,196,90,.45)}
h2{font-size:clamp(28px,7vw,40px);margin-bottom:12px}
h3{font-size:24px}
.shlok{color:#ffd9a0;font-size:15px}
.count{display:flex;gap:8px;justify-content:center;margin-top:12px}
.count div{min-width:66px;border:1px solid var(--gold);border-radius:12px;padding:6px 4px;font-size:12px}
.count b{display:block;font-size:24px;color:var(--gold);font-variant-numeric:tabular-nums}
.pair{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px;margin:16px 0}
.person{border:1px solid rgba(242,196,90,.4);border-radius:140px 140px 14px 14px;padding:30px 10px 16px;font-size:15px}
.ev{margin:16px 0;padding:14px 10px;border-radius:14px;background:rgba(242,196,90,.09);border:1px solid rgba(242,196,90,.3)}
.ev small{display:block;color:#ffd9a0;font-size:14px}
.note{margin-top:8px;font-size:15px;color:var(--saffron)}
a.btn{display:inline-block;margin:14px 4px 0;padding:8px 22px;border-radius:99px;border:1px solid var(--gold);color:var(--gold);text-decoration:none}
.fam h3{margin-top:20px;font-size:20px}
.fam li{list-style:none;font-size:15px}
h1,.card>h2{background:linear-gradient(100deg,#d99a2b 20%,#fff6d0 40%,#f2c45a 55%,#d99a2b 80%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:shine 4s linear infinite;text-shadow:none!important}
@keyframes shine{from{background-position:120% 0}to{background-position:-130% 0}}
.card{position:relative;box-shadow:0 30px 60px rgba(0,0,0,.55),inset 0 0 40px rgba(242,196,90,.08)}
@media (min-width:900px){.hero{justify-content:center;align-items:flex-start;padding-left:5vw}.hero .card{width:min(40vw,520px)}}
`;
document.head.appendChild(Object.assign(document.createElement('style'), { textContent: CSS }));
document.title = 'शेखर संग बिन्दु — शुभ विवाह';

/* ===== 2. TEXT / NAAM (yahan se badlo) ===== */
// Saara text yahin se badlo (hi = Hindi, en = English)
const T = {
hi:{ganesh:"॥ श्री गणेशाय नमः ॥",couple:"शेखर संग बिन्दु",date:"रविवार, 28 फरवरी 2027",open:"निमंत्रण खोलें",soundHint:"शंख ध्वनि के लिए आवाज़ चालू रखें",pick:"🎵 प्रीव्यू : गाना + शंख की MP3 चुनें",
jai:"॥ जय माता बहादुर कलारिन ॥",ashirwad:"आशीर्वाद समारोह : सोमवार, 1 मार्च 2027",scroll:"⌄ नीचे स्क्रॉल करें",
shlok:"मंगलं भगवान विष्णुः, मंगलं गरुड़ध्वजः।<br>मंगलं पुण्डरीकाक्षः, मंगलाय तनो हरिः॥",dear:"आत्मीय स्वजन",
intro:"परमपिता परमेश्वर की असीम कृपा, पूर्वजों के आशीर्वाद एवं कुलदेवी-देवताओं की कृपा से अभिसिंचित मंडप में उत्सव की मधुर अनुगूंज तले…",
groom:"चि. शेखर",groomInfo:"सुपौत्र : स्व. मिलन सिंह सिन्हा<br>सुपुत्र : श्री भगवती प्रसाद सिन्हा<br>गोत्र : नेवरा<br>वार्ड नं. 20, खैरागढ़",
bride:"सौ.कां. बिन्दु",brideInfo:"सुपौत्री : श्री नारद राम गजेन्द्र<br>सुपुत्री : श्री विष्णु गजेन्द्र<br>पालक/नाना : झाड़ूराम सिन्हा<br>गोत्र : हाथी<br>सिकोला बस्ती, धमधा रोड, दुर्ग",
invite:"के परिणयोत्सव की मधुर बेला में नवयुगल आपके आत्मीय शुभाशीष के आकांक्षी हैं। हमारा स्नेह भरा आमंत्रण स्वीकार कर हमें अनुगृहीत करें। हमें प्रतीक्षा होगी आपके आगमन की…",
rituals:"शगुन की बेलाएँ",tip:"टीप : बारात दोपहर 2 बजे दुर्ग के लिए प्रस्थान करेगी।",venueT:"विवाह स्थल",venue:"निज निवास, मेन रोड, चर्च के सामने, खैरागढ़",map:"📍 नक्शा देखें",
recT:"आशीर्वाद समारोह एवं स्नेहभोज",rec:"सोमवार, 01 मार्च 2027<br>रात्रि 8 बजे से आपके आगमन तक<br>श्री राम मंदिर, बर्फानी धाम, खैरागढ़",
kids:"नन्हें कदमों की आहट संग, हम सबकी है पुकार<br>हमारे शेखर चाचू की शादी में पधारें आप सपरिवार<br><b>विहान, अवि, पार्थ, आर्यवीर</b>",
vineet:"॥ विनीत ॥",parents:"श्रीमती पद्मनी सिन्हा (माँ)<br>भगवती प्रसाद सिन्हा (पापा)",sender:"प्रेषक : भगवती प्रसाद सिन्हा (शिक्षक)<br>वार्ड नं. 20, खैरागढ़, जिला – के.सी.जी. (छ.ग.)",bye:"सिन्हा परिवार का स्नेहिल आमंत्रण",
units:["दिन","घंटे","मिनट","सेकंड"],
events:[["फाल्गुन कृष्ण पक्ष षष्ठी","शुक्रवार, 26 फरवरी 2027","🌿 चुलमाटी, मंडपाच्छादन"],["फाल्गुन कृष्ण पक्ष सप्तमी","शनिवार, 27 फरवरी 2027","🪔 तेल, मायन, चिकट"],["फाल्गुन कृष्ण पक्ष अष्टमी","रविवार, 28 फरवरी 2027","🐎 बारात प्रस्थान एवं पाणिग्रहण"]],
family:[["॥ विशेष आशीर्वाद ॥",["श्रीमती प्रेमबती बाई (दादी)","श्री रेवाराम–हेमीन बाई (दादा–दादी)","श्रीमती सरस्वती सिन्हा (बड़ी माँ)"]],
["॥ दर्शनाभिलाषी ॥",["श्री हेमंत कुमार–विशाखा (बड़े पापा–बड़ी माँ)","श्री कुंजलाल–भुवनेश्वरी (बड़े पापा–बड़ी माँ)","श्रीमती विमला सिन्हा (बुआ)","श्रीमती गीता–रमेश सारंग (बुआ–फूफा)","टुमन, सोहन, डोमेन्द्र (चाचा)","श्री जोहित–टेमिन सिन्हा (जीजा–दीदी)","श्री धर्मेन्द्र–श्रद्धा सिन्हा (जीजा–दीदी)","श्री रामस्वरूप–हेलन (जीजा–दीदी)","श्री धर्मेन्द्र–राखी (जीजा–दीदी)","तिलक, गिरीश, नागेन्द्र (बड़े पापा)"]],
["॥ स्वागतोत्सुक ॥",["श्री रुपेश कुमार–तारणी (भैया–भाभी)","श्री धर्मेन्द्र कुमार–नुपूर (भैया–भाभी)","श्री पंकज कुमार–खोमेश्वरी (भैया–भाभी)","श्री गीतेश कुमार–संतोषी (भैया–भाभी)","ईशिका (बहन), आयुष, राधिका"]],
["॥ ननिहाल पक्ष ॥",["श्री गजाधर प्रसाद–केसरबाई (नाना–नानी)","श्री भूपेन्द्र कुमार–किरण सिन्हा (मामा–मामी)","श्री महेन्द्र कुमार–नीतू सिन्हा (मौसा–मौसी)","श्री हेमंत–रेखा जैन (मौसा–मौसी)"]],
["॥ स्वर्गाशीष ॥",["स्व. मिलन सिंह सिन्हा (दादा जी)","स्व. गिरवर सिन्हा (बड़े पापा)"]]]},
en:{ganesh:"॥ Shri Ganeshaya Namah ॥",couple:"Shekhar weds Bindu",date:"Sunday, 28 February 2027",open:"Open Invitation",soundHint:"Keep sound on to hear the shankh",pick:"🎵 Preview : choose song + shankh MP3",
jai:"॥ Jai Mata Bahadur Kalarin ॥",ashirwad:"Reception : Monday, 1 March 2027",scroll:"⌄ Scroll down",
shlok:"Mangalam Bhagwan Vishnu, Mangalam Garudadhwajah,<br>Mangalam Pundarikakshah, Mangalaya Tano Harih",dear:"Dear Family & Friends",
intro:"By the grace of the Almighty, the blessings of our ancestors and our family deities, in a mandap filled with the sweet sounds of celebration…",
groom:"Chi. Shekhar",groomInfo:"Grandson of Late Milan Singh Sinha<br>Son of Shri Bhagwati Prasad Sinha<br>Gotra : Nevra<br>Ward No. 20, Khairagarh",
bride:"Sau. Kan. Bindu",brideInfo:"Granddaughter of Shri Narad Ram Gajendra<br>Daughter of Shri Vishnu Gajendra<br>Guardian / Nana : Jhaduram Sinha<br>Gotra : Hathi<br>Sikola Basti, Dhamdha Road, Durg",
invite:"The couple seek your warm blessings as they are joined in marriage. Please accept our loving invitation. We look forward to welcoming you…",
rituals:"Wedding Ceremonies",tip:"Note : The baraat leaves for Durg at 2 PM.",venueT:"Wedding Venue",venue:"Our residence, Main Road, opposite the Church, Khairagarh",map:"📍 View map",
recT:"Reception & Dinner",rec:"Monday, 01 March 2027<br>8 PM onwards<br>Shri Ram Mandir, Barfani Dham, Khairagarh",
kids:"With little footsteps we call to you,<br>Come to our Shekhar chachu's wedding, with your family too!<br><b>Vihaan, Avi, Parth, Aryaveer</b>",
vineet:"With Regards",parents:"Smt. Padmani Sinha (Mother)<br>Bhagwati Prasad Sinha (Father)",sender:"From : Bhagwati Prasad Sinha (Teacher)<br>Ward No. 20, Khairagarh, Dist. KCG (C.G.)",bye:"A warm invitation from the Sinha family",
units:["Days","Hours","Mins","Secs"],
events:[["Phalguna Krishna Paksha Shashthi","Friday, 26 February 2027","🌿 Chulmati & Mandapachhadan"],["Phalguna Krishna Paksha Saptami","Saturday, 27 February 2027","🪔 Tel, Mayan & Chikat"],["Phalguna Krishna Paksha Ashtami","Sunday, 28 February 2027","🐎 Baraat Departure & Panigrahan"]],
family:[["Special Blessings",["Smt. Premabati Bai (Dadi)","Shri Revaram & Hemin Bai (Dada–Dadi)","Smt. Saraswati Sinha (Badi Maa)"]],
["Eagerly Awaiting You",["Shri Hemant Kumar & Vishakha (Bade Papa–Badi Maa)","Shri Kunjlal & Bhuvneshwari (Bade Papa–Badi Maa)","Smt. Vimla Sinha (Bua)","Smt. Geeta & Ramesh Sarang (Bua–Fufa)","Tuman, Sohan, Domendra (Chacha)","Shri Johit & Temin Sinha (Jija–Didi)","Shri Dharmendra & Shraddha Sinha (Jija–Didi)","Shri Ramswaroop & Helan (Jija–Didi)","Shri Dharmendra & Rakhi (Jija–Didi)","Tilak, Girish, Nagendra (Bade Papa)"]],
["To Welcome You",["Shri Rupesh Kumar & Tarni (Bhaiya–Bhabhi)","Shri Dharmendra Kumar & Nupur (Bhaiya–Bhabhi)","Shri Pankaj Kumar & Khomeshwari (Bhaiya–Bhabhi)","Shri Geetesh Kumar & Santoshi (Bhaiya–Bhabhi)","Ishika (Sister), Ayush, Radhika"]],
["Maternal Family",["Shri Gajadhar Prasad & Kesarbai (Nana–Nani)","Shri Bhupendra Kumar & Kiran Sinha (Mama–Mami)","Shri Mahendra Kumar & Neetu Sinha (Mausa–Mausi)","Shri Hemant & Rekha Jain (Mausa–Mausi)"]],
["Blessings from Heaven",["Late Milan Singh Sinha (Dada Ji)","Late Girvar Sinha (Bade Papa)"]]]}
};

/* ===== 3. SOUND ===== */
// Shankh -> phir gana (loop). Files: public/audio/shankh.mp3 aur public/audio/song.mp3
const SONG_DELAY = 5600; // shankh ke kitne ms baad gana shuru ho

function createSound() {
  const load = (name) => {
    const a = new Audio(`${import.meta.env.BASE_URL}audio/${name}.mp3`);
    a.preload = 'auto';
    return a;
  };
  const conch = load('shank_naad');
  const song = load('ishq_hai');
  song.loop = true;

  let on = true, opened = false, songDue = false, timer = 0;

  const playSong = () => song.play().catch(() => {});
  const pauseAll = () => { conch.pause(); song.pause(); };
  const resume = () => { if (on && opened && songDue) playSong(); };
  const onVisibility = () => (document.hidden ? pauseAll() : resume());

  return {
    mount() { document.addEventListener('visibilitychange', onVisibility); },
    dispose() {
      document.removeEventListener('visibilitychange', onVisibility);
      clearTimeout(timer);
      pauseAll();
    },
    // Button tap ke andar hi call hona chahiye, warna phone sound block karta hai
    open() {
      opened = true;
      if (on) conch.play().catch(() => {});
      song.muted = true;
      song.play()
        .then(() => { if (!songDue) { song.pause(); song.currentTime = 0; } song.muted = false; })
        .catch(() => { song.muted = false; });
      timer = setTimeout(() => {
        songDue = true;
        conch.pause(); // shankh lamba ho to yahan band
        song.muted = false;
        if (on && !document.hidden) playSong();
      }, SONG_DELAY);
    },
    setOn(value) {
      on = value;
      if (value) resume(); else pauseAll();
    },
  };
}

/* ===== 4. 3D SCENE ===== */
// 3D mandap, phool, mahal, chaand, aatishbazi
function createScene(canvas) {
let opened=false,openAt=0,raf=0;
const R=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
R.setPixelRatio(Math.min(devicePixelRatio,1.7));
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(46,1,.1,160);
scene.fog=new THREE.FogExp2(0x2a040c,.022);
scene.add(new THREE.AmbientLight(0xffd9b0,.55));
const sun=new THREE.DirectionalLight(0xffe2b8,.75);sun.position.set(4,9,7);scene.add(sun);
const fireL=new THREE.PointLight(0xff8a2a,1.6,12);fireL.position.set(0,1.2,0);scene.add(fireL);
const mat=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.55,metalness:.1},o));
const gold=mat(0xe8b33c,{metalness:.65,roughness:.3,emissive:0x3a2200}),red=mat(0xa3132c),green=mat(0x2f7d32,{side:THREE.DoubleSide});
const world=new THREE.Group();scene.add(world);
const add=(geo,m,x=0,y=0,z=0,p=world)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);p.add(o);return o};
const V=(x,y)=>new THREE.Vector2(x,y);
// platform
add(new THREE.CylinderGeometry(4.6,4.9,.35,8),red,0,-.18);
add(new THREE.CylinderGeometry(5.1,5.4,.3,8),mat(0x5c0a18),0,-.5);
const rim=add(new THREE.TorusGeometry(4.6,.06,8,8),gold,0,.02);rim.rotation.set(Math.PI/2,0,Math.PI/8);
rim.rotation.z=0;
// kalash
const pot=new THREE.LatheGeometry([V(0,0),V(.16,0),V(.3,.14),V(.33,.3),V(.24,.45),V(.13,.52),V(.2,.62),V(0,.62)],24);
function kalash(x,y,z,s=1){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);world.add(g);
  add(pot,gold,0,0,0,g);
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2,l=add(new THREE.SphereGeometry(.1,8,8),green,Math.cos(a)*.18,.66,Math.sin(a)*.18,g);l.scale.set(2,.18,.7);l.rotation.set(0,-a,.45)}
  add(new THREE.SphereGeometry(.14,16,16),mat(0x8a4b22),0,.76,0,g);}
// pillars
const P=[[-2.7,-2.7],[2.7,-2.7],[2.7,2.7],[-2.7,2.7]];
P.forEach(([x,z])=>{
  add(new THREE.CylinderGeometry(.17,.21,4.2,16),red,x,2.1,z);
  [.15,.55,2.1,3.65,4.1].forEach(y=>add(new THREE.TorusGeometry(.22,.06,8,24),gold,x,y,z).rotation.x=Math.PI/2);
  kalash(x*1.36,0,z*1.36,1.15);
});
// canopy
const roof=add(new THREE.ConeGeometry(4.25,1.7,4,1,true),mat(0xc0182f,{side:THREE.DoubleSide,emissive:0x2a0008}),0,5.15);roof.rotation.y=Math.PI/4;
for(let i=0;i<4;i++){const a=i*Math.PI/2,b=add(new THREE.BoxGeometry(6,.28,.16),gold,Math.sin(a)*2.85,4.28,Math.cos(a)*2.85);b.rotation.y=a}
kalash(0,5.95,0,1.2);
// marigold garlands (instanced)
const pts=[];
const cat=(a,b,sag,n)=>{for(let i=0;i<=n;i++){const t=i/n;pts.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-Math.sin(Math.PI*t)*sag,a[2]+(b[2]-a[2])*t,i%4<2?0:1])}};
P.forEach(([x,z],i)=>{const [X,Z]=P[(i+1)%4];
  cat([x,4.15,z],[(x+X)/2,4.15,(z+Z)/2],.6,24);cat([(x+X)/2,4.15,(z+Z)/2],[X,4.15,Z],.6,24);
  [.25,.75].forEach(t=>{const px=x+(X-x)*t,pz=z+(Z-z)*t;cat([px,3.75,pz],[px,2.95,pz],0,6)});
  for(let k=0;k<64;k++)pts.push([x+Math.cos(k*.55)*.24,.4+k*.056,z+Math.sin(k*.55)*.24,k%6<3?0:2]);
});
const flower=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.11,1),mat(0xffffff,{roughness:.85,flatShading:true,emissive:0x351500}),pts.length);
const d=new THREE.Object3D(),col=new THREE.Color();
pts.forEach(([x,y,z,c],i)=>{d.position.set(x,y,z);d.rotation.set(i,i*2,0);d.updateMatrix();flower.setMatrixAt(i,d.matrix);flower.setColorAt(i,col.set([0xff8a00,0xffc400,0xfff4e0][c]))});world.add(flower);
// mango-leaf toran
const leaf=new THREE.SphereGeometry(.14,8,8);
P.forEach(([x,z],i)=>{const [X,Z]=P[(i+1)%4];for(let k=1;k<18;k++){const l=add(leaf,green,x+(X-x)*k/18,3.98,z+(Z-z)*k/18);l.scale.set(.55,1.7,.16);l.rotation.y=i*Math.PI/2}});
// flame sprites
const fc=document.createElement('canvas');fc.width=fc.height=64;const fx=fc.getContext('2d'),gr=fx.createRadialGradient(32,38,2,32,32,30);
gr.addColorStop(0,'rgba(255,255,220,1)');gr.addColorStop(.3,'rgba(255,190,60,.9)');gr.addColorStop(1,'rgba(255,80,0,0)');fx.fillStyle=gr;fx.fillRect(0,0,64,64);
const flameTex=new THREE.CanvasTexture(fc),flames=[];
const flame=(x,y,z,s,p=world)=>{const f=new THREE.Sprite(new THREE.SpriteMaterial({map:flameTex,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));f.position.set(x,y,z);f.userData={s,y};p.add(f);flames.push(f)};
// diyas
const diya=new THREE.LatheGeometry([V(0,0),V(.1,0),V(.24,.12),V(.2,.13),V(.09,.05),V(0,.05)],20),clay=mat(0xb5561f,{side:THREE.DoubleSide});
for(let i=0;i<20;i++){const a=i/20*Math.PI*2+.15,x=Math.cos(a)*4.15,z=Math.sin(a)*4.15;add(diya,clay,x,0,z);flame(x,.28,z,.36)}
// havan kund
add(new THREE.CylinderGeometry(.62,.42,.4,4),mat(0x9a4a22),0,.2).rotation.y=Math.PI/4;
for(let i=0;i<14;i++)flame((Math.random()-.5)*.42,.5+Math.random()*.4,(Math.random()-.5)*.42,.35+Math.random()*.4);
// lotuses
const petalGeo=new THREE.SphereGeometry(.2,10,8);
function lotus(x,z,s){const g=new THREE.Group();g.position.set(x,.08,z);g.scale.setScalar(s);world.add(g);
  [[10,.34,.5,0xe8457a],[7,.2,1.05,0xff8fb0]].forEach(([n,r,tilt,c])=>{const m=mat(c,{emissive:0x300010});for(let i=0;i<n;i++){const h=new THREE.Group();h.rotation.y=i/n*Math.PI*2;g.add(h);const p=add(petalGeo,m,r,.07+tilt*.1,0,h);p.scale.set(1.5,.25,.65);p.rotation.z=tilt}});
  add(new THREE.SphereGeometry(.13,10,10),gold,0,.14,0,g)}
lotus(1.7,1.7,1);lotus(-1.7,1.7,1);lotus(1.7,-1.7,1);lotus(-1.7,-1.7,1);
// stars
const sp=[];for(let i=0;i<350;i++)sp.push((Math.random()-.5)*60,Math.random()*30-4,(Math.random()-.5)*60);
const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.Float32BufferAttribute(sp,3));
scene.add(new THREE.Points(sg,new THREE.PointsMaterial({color:0xffd98a,size:.09,transparent:true,opacity:.7})));
// falling petals
const COUNT=520,pg=new THREE.CircleGeometry(.11,10),pa=pg.attributes.position;
for(let i=0;i<pa.count;i++){const x=pa.getX(i),y=pa.getY(i);pa.setXY(i,x*.72,y);pa.setZ(i,(x*x+y*y)*2.2)}pg.computeVertexNormals();
const petals=new THREE.InstancedMesh(pg,mat(0xffffff,{side:THREE.DoubleSide,emissive:0x2a0a05}),COUNT);petals.frustumCulled=false;scene.add(petals);
const rnd=(a,b)=>a+Math.random()*(b-a);
const fall=Array.from({length:COUNT},(_,i)=>{petals.setColorAt(i,col.set([0xd9143a,0xff5c7a,0xff9400,0xffc21a,0xfff1dc][i%5]));
  return{x:rnd(-9,9),y:rnd(-1,11),z:rnd(-8,9),v:rnd(.35,.9),p:rnd(0,9),vx:0,vy:0,vz:0,extra:i>=360}});
const burst=n=>fall.slice(COUNT-n).forEach(q=>{q.x=rnd(-.5,.5);q.y=rnd(1,2);q.z=rnd(2,4);q.vx=rnd(-4,4);q.vy=rnd(1,6);q.vz=rnd(-2,3)});
const onTap=e=>{if(opened&&!e.target.closest('a,button'))burst(60)};addEventListener('pointerdown',onTap);
/* ---- backdrop: palace, moon, fairy lights, lanterns, fireworks, rangoli ---- */
const cv=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t};
let seed=7;const sr=()=>(seed=seed*16807%2147483647)/2147483647;
const glowTex=cv(64,64,x=>{const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.6)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64)});
const dome=(x,cx,y,r)=>{x.beginPath();x.moveTo(cx-r,y);x.bezierCurveTo(cx-r*1.35,y-r*.9,cx-r*.25,y-r*1.1,cx,y-r*1.75);x.bezierCurveTo(cx+r*.25,y-r*1.1,cx+r*1.35,y-r*.9,cx+r,y);x.closePath();x.fill();x.stroke();x.fillRect(cx-1.5,y-r*2.15,3,r*.45)};
const arch=(x,cx,y,w,h)=>{x.beginPath();x.moveTo(cx-w/2,y);x.lineTo(cx-w/2,y-h*.6);x.quadraticCurveTo(cx-w/2,y-h*.85,cx,y-h);x.quadraticCurveTo(cx+w/2,y-h*.85,cx+w/2,y-h*.6);x.lineTo(cx+w/2,y);x.closePath()};
const palace=cv(2048,512,(x,W,H)=>{
  const layer=(fill,edge,base,hmin,hvar,lit)=>{let px=0;x.lineWidth=2;
    while(px<W){let w=90+sr()*130|0;if(W-px-w<90)w=W-px;const h=hmin+sr()*hvar,top=base-h;
      x.fillStyle=fill;x.strokeStyle=edge;x.fillRect(px,top,w,H-top);x.strokeRect(px+1,top,w-2,H);
      for(let i=px+8;i<px+w-8;i+=16)dome(x,i,top,5);
      dome(x,px+w/2,top-6,w*(.16+sr()*.12));
      [px+12,px+w-12].forEach(cx=>{x.fillStyle=fill;x.fillRect(cx-9,top-34,4,34);x.fillRect(cx+5,top-34,4,34);dome(x,cx,top-32,12)});
      for(let ry=top+52;ry<H-8;ry+=54)for(let cx=px+22;cx<px+w-16;cx+=30){if(sr()>lit)continue;
        const g=x.createLinearGradient(0,ry-34,0,ry);g.addColorStop(0,'#ffe29a');g.addColorStop(1,'#ff8a1f');x.shadowColor='#ffa52e';x.shadowBlur=12;x.fillStyle=g;arch(x,cx,ry,16,30);x.fill();x.shadowBlur=0;x.strokeStyle=edge;x.stroke()}
      px+=w}};
  layer('#5a1630','rgba(255,196,110,.35)',320,60,100,.35);
  layer('#2b0614','rgba(255,200,100,.65)',430,40,90,.6);
});
palace.wrapS=THREE.RepeatWrapping;palace.repeat.set(-4,1);
add(new THREE.CylinderGeometry(40,40,15,64,1,true),new THREE.MeshBasicMaterial({map:palace,transparent:true,side:THREE.BackSide,fog:false,depthWrite:false}),0,6.6,0,scene).renderOrder=-2;
const sprite=(tex,color,x,y,z,s,op=1,p=scene)=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,color,transparent:true,opacity:op,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));m.position.set(x,y,z);m.scale.set(s,s,1);p.add(m);return m};
const moonTex=cv(256,256,x=>{const g=x.createRadialGradient(110,105,10,128,128,70);g.addColorStop(0,'#fffdf0');g.addColorStop(1,'#f3d9a0');x.shadowColor='#ffe2a8';x.shadowBlur=50;x.fillStyle=g;x.beginPath();x.arc(128,128,68,0,7);x.fill();x.shadowBlur=0;x.fillStyle='rgba(190,150,90,.22)';[[105,110,16],[150,140,22],[140,96,9],[112,158,11]].forEach(([a,b,r])=>{x.beginPath();x.arc(a,b,r,0,7);x.fill()})});
sprite(moonTex,0xffffff,-15,17,-34,9);
// floor with glowing rangoli
const rangoli=cv(1024,1024,x=>{x.translate(512,512);
  const ring=(n,r,w,h,c)=>{x.strokeStyle=c;x.lineWidth=5;for(let i=0;i<n;i++){x.save();x.rotate(i/n*Math.PI*2);x.beginPath();x.moveTo(0,-r);x.quadraticCurveTo(w,-r-h/2,0,-r-h);x.quadraticCurveTo(-w,-r-h/2,0,-r);x.stroke();x.fillStyle=c;x.beginPath();x.arc(0,-r-h-14,6,0,7);x.fill();x.restore()}};
  ring(8,30,40,90,'#ff5c7a');ring(16,130,34,90,'#ffc21a');ring(24,250,30,80,'#ff8c1a');ring(36,370,26,90,'#f2c45a');
  [125,240,358,495].forEach(r=>{x.strokeStyle='#ffd98a';x.lineWidth=3;x.beginPath();x.arc(0,0,r,0,7);x.stroke()})});
const flat=(r,op,y)=>{const m=add(new THREE.PlaneGeometry(r*2,r*2),new THREE.MeshBasicMaterial({map:rangoli,transparent:true,opacity:op,depthWrite:false,blending:THREE.AdditiveBlending}),0,y,0,scene);m.rotation.x=-Math.PI/2;return m};
add(new THREE.CircleGeometry(40,64),mat(0x1e040b,{metalness:.55,roughness:.35}),0,-.66,0,scene).rotation.x=-Math.PI/2;
const floorR=flat(11,.5,-.63),topR=flat(3.9,.55,.012);
// rotating halo mandala behind the mandap
const halo=sprite(rangoli,0xffb545,0,4,0,15,.13);
// fairy light strings on poles
const bulbs=[],bays=[];
for(let i=0;i<12;i++){const a=i/12*Math.PI*2,b=(i+1)/12*Math.PI*2,r=9.5,A=[Math.cos(a)*r,Math.sin(a)*r],B=[Math.cos(b)*r,Math.sin(b)*r];
  const bay=new THREE.Group();scene.add(bay);bays.push({bay,a:(i+.5)/12*Math.PI*2});
  add(new THREE.CylinderGeometry(.03,.04,6.4,8),gold,A[0],2.55,A[1],bay);sprite(glowTex,0xffb347,A[0],5.85,A[1],1.1,1,bay);
  for(let k=1;k<16;k++){const u=k/16;bulbs.push(sprite(glowTex,[0xffd27a,0xff7a9c,0xffa030,0xfff2c8][k%4],A[0]+(B[0]-A[0])*u,5.7-Math.sin(Math.PI*u)*1.2,A[1]+(B[1]-A[1])*u,.42,1,bay))}}
// banana leaves at the corners (kele ke patte)
const bl=new THREE.SphereGeometry(.5,12,8);
P.forEach(([x,z])=>{for(let k=0;k<5;k++){const h=new THREE.Group();h.position.set(x*1.18,0,z*1.18);h.rotation.y=k*1.26+x;world.add(h);
  const l=add(bl,mat(k%2?0x3f9142:0x2c7a35,{roughness:.45}),.38,1.1+k*.16,0,h);l.scale.set(.42,1.7,.09);l.rotation.z=-.5}});
// sky lanterns
const lanterns=Array.from({length:30},()=>{const g=new THREE.Group(),a=sr()*7,r=11+sr()*18;g.position.set(Math.cos(a)*r,sr()*20,Math.sin(a)*r);scene.add(g);
  add(new THREE.CylinderGeometry(.24,.17,.55,10,1,true),new THREE.MeshBasicMaterial({color:0xffa23a,side:THREE.DoubleSide}),0,0,0,g);
  sprite(glowTex,0xff8a1f,0,0,0,1.9,.75,g);g.userData={v:.25+sr()*.45,p:sr()*7};return g});
// fireworks
const FN=110,works=Array.from({length:5},(_,i)=>{const g=new THREE.BufferGeometry(),pos=new Float32Array(FN*3),vel=new Float32Array(FN*3);g.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const m=new THREE.PointsMaterial({map:glowTex,size:.75,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false,opacity:0});
  const pts=new THREE.Points(g,m);pts.frustumCulled=false;scene.add(pts);return{g,m,pos,vel,age:9,wait:i*.9+.3}});
const boom=w=>{const a=cam.position,back=Math.atan2(-a.x,-a.z)+rnd(-.6,.6),x=Math.sin(back)*24,z=Math.cos(back)*24,y=rnd(8,15);
  w.m.color.set([0xffc94a,0xff5c8a,0xff8c1a,0x8ff0ff,0xfff2d0][Math.random()*5|0]);
  for(let i=0;i<FN;i++){const u=rnd(-1,1),th=rnd(0,7),q=Math.sqrt(1-u*u),v=rnd(2.5,6);w.pos.set([x,y,z],i*3);w.vel.set([q*Math.cos(th)*v,u*v,q*Math.sin(th)*v],i*3)}w.age=0};
const backdrop=(t,dt)=>{
  /* hide the light bays between the camera and the mandap */
  const ca=Math.atan2(cam.position.z,cam.position.x);bays.forEach(b=>b.bay.visible=Math.cos(b.a-ca)<.35);
  floorR.rotation.z=t*.05;topR.rotation.z=-t*.12;halo.material.rotation=t*.08;
  bulbs.forEach((b,i)=>b.material.opacity=.55+.45*Math.sin(t*3+i*1.7));
  lanterns.forEach(g=>{g.position.y+=g.userData.v*dt;g.position.x+=Math.sin(t*.4+g.userData.p)*dt*.3;if(g.position.y>22)g.position.y=-1});
  if(still)return;
  works.forEach(w=>{w.age+=dt;w.wait-=dt;if(opened&&w.wait<0){boom(w);w.wait=rnd(3,6)}
    const k=Math.pow(.3,dt);for(let i=0;i<FN*3;i+=3){w.vel[i]*=k;w.vel[i+1]=w.vel[i+1]*k-1.4*dt;w.vel[i+2]*=k;w.pos[i]+=w.vel[i]*dt;w.pos[i+1]+=w.vel[i+1]*dt;w.pos[i+2]+=w.vel[i+2]*dt}
    w.m.opacity=Math.max(0,1-w.age/2.4);w.g.attributes.position.needsUpdate=true});
};
let W,H;const size=()=>{W=innerWidth;H=innerHeight;R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix()};size();addEventListener('resize',size);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let last=performance.now(),sc=0;
function frame(now){
  const dt=Math.min(.05,(now-last)/1000);last=now;const t=still?0:now/1000;
  const max=document.documentElement.scrollHeight-H;sc+=((max>0?scrollY/max:0)-sc)*.06;
  const narrow=Math.max(1,.95/cam.aspect);
  const intro=opened?Math.min(1,(now-openAt)/3500):0,e=1-Math.pow(1-intro,3);
  const ang=Math.sin(t*.12)*.3+sc*Math.PI*2,dist=(13.2+(1-e)*8-Math.sin(sc*Math.PI)*2)*Math.min(narrow,1.65);
  cam.position.set(Math.sin(ang)*dist,4.2+Math.sin(sc*Math.PI*3)*1.3,Math.cos(ang)*dist);
  const top=Math.max(0,1-sc*5),wide=W>=900;
  cam.lookAt(0,wide?2.9:2.9-top*1.65,0);
  if(wide)cam.setViewOffset(W,H,-W*.21*top,0,W,H);else cam.clearViewOffset();
  flames.forEach((f,i)=>{const k=1+Math.sin(t*11+i*7)*.14+Math.sin(t*23+i)*.08;f.scale.set(f.userData.s*k,f.userData.s*k*1.5,1);f.position.y=f.userData.y+Math.sin(t*7+i)*.025});
  fireL.intensity=1.5+Math.sin(t*13)*.25;
  fall.forEach((q,i)=>{if(!still){q.y+=(q.vy-q.v)*dt;q.x+=(q.vx+Math.sin(t+q.p)*.35)*dt;q.z+=q.vz*dt;const k=Math.pow(.15,dt);q.vx*=k;q.vy*=k;q.vz*=k;
      if(q.y<-1){q.y=rnd(8,11);q.x=rnd(-9,9);q.z=rnd(-8,9)}}
    d.position.set(q.x,q.y,q.z);d.rotation.set(t*q.v*2+q.p,q.p+t*.7,Math.sin(t+q.p));d.updateMatrix();petals.setMatrixAt(i,d.matrix)});
  petals.instanceMatrix.needsUpdate=true;
  backdrop(t,dt);R.render(scene,cam);raf=requestAnimationFrame(frame);
}
raf=requestAnimationFrame(frame);

return {
  open(){opened=true;openAt=performance.now();burst(160)},
  dispose(){
    cancelAnimationFrame(raf);removeEventListener('pointerdown',onTap);removeEventListener('resize',size);
    scene.traverse(o=>{o.geometry&&o.geometry.dispose();const m=o.material;if(m){m.map&&m.map.dispose();m.dispose()}});
    R.dispose();
  }
};
}

/* ===== 5. COMPONENTS ===== */
// content.js ke <br> / <b> wale text ke liye (sirf apna fixed text, user input nahi)
function Html({ as: Tag = 'p', children, ...props }) {
  return <Tag {...props} dangerouslySetInnerHTML={{ __html: children }} />;
}

// Scroll par 3D entry + mouse par tilt
function Card({ className = '', children }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.05 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const tilt = (e) => {
    if (!matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = 0.5 - (e.clientY - r.top) / r.height;
    ref.current.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${y * 4}deg)`;
  };

  return (
    <div
      ref={ref}
      className={`card ${className} ${seen ? 'in' : ''}`}
      onPointerMove={tilt}
      onPointerLeave={() => { ref.current.style.transform = ''; }}
    >
      {children}
    </div>
  );
}

const WEDDING = new Date('2027-02-28T00:00:00+05:30').getTime();

function Countdown({ units }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const s = Math.max(0, Math.floor((WEDDING - now) / 1000));
  const values = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];

  return (
    <div className="count">
      {values.map((v, i) => (
        <div key={units[i]}><b>{String(v).padStart(2, '0')}</b>{units[i]}</div>
      ))}
    </div>
  );
}

function Couple() {
  return (
<svg className="couple" viewBox="55 15 215 232" role="img" aria-label="दूल्हा दुल्हन">
<path className="heart" d="M150 62c-22-14-18-34-5-31q4 1 5 6q1-5 5-6c13-3 17 17-5 31z" fill="#ff5c7a"/>
<g className="bob">
<path d="M82 196h15v34H82zM103 196h15v34h-15z" fill="#fff3da"/>
<path d="M97 230q-4 8-22 5q3-8 22-5zM103 230q4 8 22 5q-3-8-22-5z" fill="#c8891f"/>
<path d="M76 118q24-14 48 0l10 84q-34 12-68 0z" fill="#f7e2b0" stroke="#c8891f" strokeWidth="2"/>
<path d="M100 118v88" stroke="#c8891f" strokeWidth="2"/>
<g fill="#8d1127">
<circle cx="100" cy="166" r="3"/>
<circle cx="100" cy="180" r="3"/>
<circle cx="100" cy="194" r="3"/>
</g>
<path d="M76 119l-12 62 13 4 9-46zM124 119l14 50-12 6-10-38z" fill="#eed394"/>
<circle cx="70" cy="187" r="7" fill="#f4bf93"/>
<path d="M80 118l-6 84h13l5-82z" fill="#b3142f"/>
<circle cx="100" cy="89" r="27" fill="#f4bf93"/>
<path d="M85 90q5 -6 10 0M105 90q5 -6 10 0" stroke="#3a1a10" strokeWidth="2.6" fill="none" strokeLinecap="round"/>
<circle cx="85" cy="99" r="5" fill="#ff7b7b" opacity=".55"/>
<circle cx="115" cy="99" r="5" fill="#ff7b7b" opacity=".55"/>
<path d="M92 101q8 9 16 0" stroke="#9c2b23" strokeWidth="2.6" fill="none" strokeLinecap="round"/>
<path d="M71 80q-2-38 29-38t29 38q-29-14-58 0z" fill="#b3142f"/>
<path d="M72 74q28-15 56 0M76 62q22-12 46-2" stroke="#ffd36b" strokeWidth="4" fill="none"/>
<path d="M100 56q-14-24 4-34q8 18-4 34z" fill="#fff3da"/>
<circle cx="100" cy="60" r="7" fill="#ffd36b" stroke="#c8891f" strokeWidth="2"/>
<circle cx="76.0" cy="119.0" r="4.6" fill="#ff8c1a"/>
<circle cx="79.4" cy="128.3" r="4.6" fill="#ffc21a"/>
<circle cx="82.9" cy="137.2" r="4.6" fill="#fff4e0"/>
<circle cx="86.3" cy="145.2" r="4.6" fill="#ff8c1a"/>
<circle cx="89.7" cy="151.8" r="4.6" fill="#ffc21a"/>
<circle cx="93.1" cy="156.8" r="4.6" fill="#fff4e0"/>
<circle cx="96.6" cy="159.9" r="4.6" fill="#ff8c1a"/>
<circle cx="100.0" cy="161.0" r="4.6" fill="#ffc21a"/>
<circle cx="103.4" cy="159.9" r="4.6" fill="#fff4e0"/>
<circle cx="106.9" cy="156.8" r="4.6" fill="#ff8c1a"/>
<circle cx="110.3" cy="151.8" r="4.6" fill="#ffc21a"/>
<circle cx="113.7" cy="145.2" r="4.6" fill="#fff4e0"/>
<circle cx="117.1" cy="137.2" r="4.6" fill="#ff8c1a"/>
<circle cx="120.6" cy="128.3" r="4.6" fill="#ffc21a"/>
<circle cx="124.0" cy="119.0" r="4.6" fill="#fff4e0"/>
</g>
<g className="bob late">
<path d="M200 46q-48 4-44 62l-12 80q22 8 34-6l-2-70h48l-2 70q12 14 34 6l-12-80q4-58-44-62z" fill="#d6213f" stroke="#ffd36b" strokeWidth="2.5"/>
<path d="M178 152h44l34 78q-56 16-112 0z" fill="#b3142f"/>
<path d="M148 222q52 14 104 0" stroke="#ffd36b" strokeWidth="7" fill="none"/>
<g fill="#ffd36b">
<circle cx="174" cy="200" r="3"/>
<circle cx="200" cy="206" r="3"/>
<circle cx="226" cy="200" r="3"/>
<circle cx="188" cy="178" r="3"/>
<circle cx="212" cy="178" r="3"/>
</g>
<path d="M178 118q22-12 44 0l-2 36h-40z" fill="#8d1127"/>
<path d="M179 122l-10 40 26 14 4-9-17-12 7-25zM221 122l10 40-26 14-4-9 17-12-7-25z" fill="#f4bf93"/>
<path d="M184 164l10 6M216 164l-10 6" stroke="#ffd36b" strokeWidth="7"/>
<circle cx="200" cy="88" r="31" fill="#2a1310"/>
<circle cx="200" cy="91" r="27" fill="#f4bf93"/>
<path d="M185 92q5 -6 10 0M205 92q5 -6 10 0" stroke="#3a1a10" strokeWidth="2.6" fill="none" strokeLinecap="round"/>
<circle cx="185" cy="101" r="5" fill="#ff7b7b" opacity=".55"/>
<circle cx="215" cy="101" r="5" fill="#ff7b7b" opacity=".55"/>
<path d="M192 103q8 9 16 0" stroke="#9c2b23" strokeWidth="2.6" fill="none" strokeLinecap="round"/>
<path d="M172 82q4-22 28-20q24-2 28 20q-18-3-28-16q-10 13-28 16z" fill="#2a1310"/>
<path d="M168 92q-6-42 32-44q38 2 32 44q-2-32-32-34q-30 2-32 34z" fill="#d6213f" stroke="#ffd36b" strokeWidth="2.5"/>
<path d="M200 57v12" stroke="#ffd36b" strokeWidth="2"/>
<circle cx="200" cy="72" r="4.5" fill="#ffd36b"/>
<circle cx="200" cy="81" r="2.6" fill="#c0102c"/>
<circle cx="206" cy="99" r="4" fill="none" stroke="#ffd36b" strokeWidth="1.6"/>
<g fill="#ffd36b">
<circle cx="173" cy="103" r="5"/>
<circle cx="227" cy="103" r="5"/>
</g>
<circle cx="176.0" cy="120.0" r="4.6" fill="#ff8c1a"/>
<circle cx="179.4" cy="129.3" r="4.6" fill="#ffc21a"/>
<circle cx="182.9" cy="138.2" r="4.6" fill="#fff4e0"/>
<circle cx="186.3" cy="146.2" r="4.6" fill="#ff8c1a"/>
<circle cx="189.7" cy="152.8" r="4.6" fill="#ffc21a"/>
<circle cx="193.1" cy="157.8" r="4.6" fill="#fff4e0"/>
<circle cx="196.6" cy="160.9" r="4.6" fill="#ff8c1a"/>
<circle cx="200.0" cy="162.0" r="4.6" fill="#ffc21a"/>
<circle cx="203.4" cy="160.9" r="4.6" fill="#fff4e0"/>
<circle cx="206.9" cy="157.8" r="4.6" fill="#ff8c1a"/>
<circle cx="210.3" cy="152.8" r="4.6" fill="#ffc21a"/>
<circle cx="213.7" cy="146.2" r="4.6" fill="#fff4e0"/>
<circle cx="217.1" cy="138.2" r="4.6" fill="#ff8c1a"/>
<circle cx="220.6" cy="129.3" r="4.6" fill="#ffc21a"/>
<circle cx="224.0" cy="120.0" r="4.6" fill="#fff4e0"/>
</g>
</svg>
  );
}

function Gate({ t, opened, onOpen }) {
  return (
    <div id="gate" className={opened ? 'open' : ''}>
      <div className="door l" />
      <div className="door r" />
      <div className="gatebox">
        <p>{t.ganesh}</p>
        <Couple />
        <h2>{t.couple}</h2>
        <p>{t.date}</p>
        <button className="cta" onClick={onOpen}>{t.open}</button>
        <p style={{ fontSize: 13, opacity: 0.8, marginTop: 10 }}>{t.soundHint}</p>
      </div>
    </div>
  );
}

const VENUE_MAP = 'https://maps.app.goo.gl/aidiLDXV56U3w7N8A';
const RECEPTION_MAP = 'https://maps.app.goo.gl/ZN4XFGNmnD7Pmmz76';

const MapLink = ({ href, label }) => (
  <a className="btn" href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);

function Sections({ t }) {
  return (
    <main>
      <section className="hero">
        <Card>
          <p className="shlok">{t.jai}</p>
          <h1>{t.couple}</h1>
          <p style={{ fontSize: 19 }}>{t.date}</p>
          <p>{t.ashirwad}</p>
          <Countdown units={t.units} />
          <p style={{ marginTop: 8, fontSize: 13, opacity: 0.8 }}>{t.scroll}</p>
        </Card>
      </section>

      <section>
        <Card>
          <Html className="shlok">{t.shlok}</Html>
          <h2 style={{ marginTop: 14 }}>{t.dear}</h2>
          <p>{t.intro}</p>
          <div className="pair">
            <div className="person"><h3>{t.groom}</h3><Html>{t.groomInfo}</Html></div>
            <div className="person"><h3>{t.bride}</h3><Html>{t.brideInfo}</Html></div>
          </div>
          <p>{t.invite}</p>
        </Card>
      </section>

      <section>
        <Card>
          <h2>{t.rituals}</h2>
          {t.events.map(([tithi, date, name]) => (
            <div className="ev" key={date}><small>{tithi}</small><small>{date}</small><h3>{name}</h3></div>
          ))}
          <p className="note">{t.tip}</p>
          <h3 style={{ marginTop: 18 }}>{t.venueT}</h3>
          <p>{t.venue}</p>
          <MapLink href={VENUE_MAP} label={t.map} />
        </Card>
      </section>

      <section>
        <Card>
          <h2>{t.recT}</h2>
          <Html>{t.rec}</Html>
          <MapLink href={RECEPTION_MAP} label={t.map} />
        </Card>
      </section>

      <section>
        <Card className="fam">
          {t.family.map(([heading, names], i) => (
            <div key={i}>
              <h3>{heading}</h3>
              <ul>{names.map((n) => <li key={n}>{n}</li>)}</ul>
            </div>
          ))}
        </Card>
      </section>

      <section>
        <Card>
          <Html>{t.kids}</Html>
          <h2 style={{ marginTop: 20 }}>{t.vineet}</h2>
          <Html>{t.parents}</Html>
          <Html style={{ marginTop: 14, fontSize: 15 }}>{t.sender}</Html>
          <a className="btn" href="tel:+919425565966">📞 9425565966</a>
          <h3 style={{ marginTop: 20 }}>{t.bye}</h3>
        </Card>
      </section>
    </main>
  );
}

/* ===== 6. APP ===== */
export default function App() {
  const [lang, setLang] = useState('hi');
  const [soundOn, setSoundOn] = useState(true);
  const [opened, setOpened] = useState(false);
  const [gone, setGone] = useState(false);
  const canvas = useRef(null);
  const scene = useRef(null);
  const sound = useRef(null);
  const t = T[lang];

  useEffect(() => {
    sound.current = createSound();
    sound.current.mount();
    try {
      scene.current = createScene(canvas.current);
    } catch (e) {
      console.warn('3D not available', e);
    }
    return () => {
      sound.current.dispose();
      scene.current?.dispose();
    };
  }, []);

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  useEffect(() => { document.body.classList.toggle('locked', !opened); }, [opened]);

  const open = () => {
    if (opened) return;
    setOpened(true);
    sound.current.open();
    scene.current?.open();
    setTimeout(() => setGone(true), 2400);
  };

  const toggleSound = () => {
    sound.current.setOn(!soundOn);
    setSoundOn(!soundOn);
  };

  return (
    <>
      <div id="sky" />
      <canvas id="gl" ref={canvas} />
      <div className="bar">
        <button onClick={() => setLang(lang === 'hi' ? 'en' : 'hi')}>{lang === 'hi' ? 'English' : 'हिन्दी'}</button>
        <button onClick={toggleSound} aria-pressed={soundOn} aria-label="sound">{soundOn ? '🔊' : '🔇'}</button>
      </div>
      {!gone && <Gate t={t} opened={opened} onOpen={open} />}
      <Sections t={t} />
    </>
  );
}
