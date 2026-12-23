/* Дала Блок — раздел «Учимся говорить» (для малышей, которые ещё не говорят) */
(function(){
const D=window.DALA;if(!D)return;
const $=id=>document.getElementById(id);
const ZMAP={"z_a":[0.2,1.36],"z_u":[1.81,1.6],"z_o":[3.66,0.95],"z_i":[4.86,1.5],"z_m":[6.61,1.23],"z_mama1":[8.09,1.15],"z_papa1":[9.49,1],"z_baba":[10.74,0.97],"z_kuku":[11.96,0.56],"z_gav":[12.772,0.68],"z_bum":[13.702,1.14],"z_fly":[15.092,1.35],"z_krya":[16.692,0.6],"z_be":[17.542,0.89],"z_mu":[18.682,1.46],"z_myau":[20.392,0.58],"z_kva":[21.222,0.7],"z_igo":[22.172,0.75],"z_kuka":[23.172,1.12],"z_bibi":[24.542,0.51],"z_tutu":[25.302,1.39],"z_tik":[26.942,0.62],"z_kap":[27.812,0.78],"z_lop":[28.842,0.56],"z_mama":[29.653,0.59],"z_papa":[30.493,0.57],"z_dai":[31.313,0.66],"z_pit":[32.223,0.52],"z_kush":[32.993,0.64],"z_spat":[33.883,0.72],"z_gul":[34.853,0.84],"z_igrat":[35.943,0.8],"z_esche":[36.993,0.75],"z_da":[37.993,0.5],"z_net":[38.743,0.63],"z_gorsh":[39.623,0.87],"z_poka":[40.743,0.85],"z_hlop":[41.843,0.79],"z_top":[42.883,0.59],"z_prig":[43.723,0.69],"z_fuu":[44.663,1.94],"z_tsh":[46.853,0.88],"z_chmok":[47.983,0.65],"z_ruch":[48.883,1.05],"z_big":[50.183,1.46],"z_small":[51.893,1.06],"z_kakya":[53.205,0.89],"z_your":[54.345,0.73],"z_hear":[55.325,2.18],"z_wow":[57.755,1.74],"z_popb":[59.745,1.01],"z_who":[61.005,1.13],"z_rest":[62.385,1.98],"z_pair":[64.615,1.73],"z_qbig":[66.595,0.95],"z_qsmall":[67.795,1.05],"z_q_cow":[69.097,1.04],"z_q_dog":[70.387,1.09],"z_q_cat":[71.727,1.03],"z_q_sheep":[73.007,1.16],"z_q_horse":[74.417,1.21],"z_q_rooster":[75.877,1.15],"z_q_duck":[77.277,1.17],"z_q_frog":[78.697,1.13],"z_q_car":[80.077,1.08],"z_q_train":[81.407,1.22],"z_q_plane":[82.877,1.17],"z_q_drum":[84.297,1.03],"z_q_clock":[85.577,0.97],"z_q_ball":[86.797,1]};
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const IMG=n=>'img/'+n+'.webp';

/* ---------- styles ---------- */
const css=document.createElement('style');css.textContent=`
#talk,#tact,#tpar{background:url(bg.jpg) center bottom/cover no-repeat!important}
#talk::before,#tact::before,#tpar::before{background:linear-gradient(180deg,rgba(5,8,30,.5),rgba(5,8,30,.15))}
#talk,#tact{padding-bottom:calc(env(safe-area-inset-bottom) + clamp(84px,15vh,156px))}
#tkGrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(8px,1.6vh,16px);width:min(92vw,640px,68vh)}
.tk{border:0;border-radius:24px;aspect-ratio:1;cursor:pointer;color:#fff;font:900 clamp(13px,2.1vh,20px)/1.05 Rubik,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:6px;box-shadow:0 6px 0 rgba(0,0,0,.35),inset 0 -5px 0 rgba(0,0,0,.15);text-shadow:0 2px 0 rgba(0,0,0,.3)}
.tk:active{transform:translateY(4px)}
.tk img{width:72%;height:66%;object-fit:contain;filter:drop-shadow(0 5px 5px rgba(0,0,0,.3));pointer-events:none}
.tk img.face{object-fit:cover}
#tkRow{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
#tkRow .big-btn{min-width:0;padding:12px 18px;font-size:clamp(15px,2.2vh,20px)}
#tact{justify-content:flex-start}
#tTop{width:min(94vw,760px);display:flex;align-items:center;gap:12px;flex:none}
#tTop .ib{flex:none;width:52px;height:52px}
#tTop .ib svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
#tProg{display:flex;gap:7px;flex:1;justify-content:center;flex-wrap:wrap}
#tProg i{width:13px;height:13px;border-radius:50%;background:rgba(255,255,255,.3)}#tProg i.on{background:#ffd54a}
#tArea{flex:1;width:min(94vw,760px);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(8px,2vh,20px);position:relative;min-height:0;touch-action:manipulation}
.tBig{position:relative;width:min(80vw,46vh);aspect-ratio:1;border-radius:50%;display:grid;place-items:center;cursor:pointer;transition:box-shadow .3s}
.tBig>img{position:absolute;inset:3%;width:94%;height:94%;object-fit:contain;filter:drop-shadow(0 12px 12px rgba(0,0,0,.4));pointer-events:none}
.tBig.wait{box-shadow:0 0 0 8px #ffd54a,0 0 50px 8px rgba(255,213,74,.55);animation:tw8 1.3s ease-in-out infinite}
@keyframes tw8{50%{box-shadow:0 0 0 16px rgba(255,213,74,.55),0 0 70px 20px rgba(255,213,74,.4)}}
.tBig.talk>img{animation:ttalk .45s ease-in-out infinite}@keyframes ttalk{50%{transform:scale(1.07) translateY(-2%)}}
.tBig.yes>img{animation:tyes .7s ease-in-out 2}@keyframes tyes{30%{transform:translateY(-12%) rotate(-5deg)}70%{transform:translateY(-4%) rotate(5deg)}}
.mouth{position:relative;overflow:hidden;border-radius:50%;background:#ffe9c9}
.mouth img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 100%;opacity:0;transform:scale(1.28);transform-origin:50% 72%}
.mouth img.on{opacity:1}
.tBig .mouth{width:94%;height:94%}
.mouth.small{position:absolute;right:-8%;bottom:-4%;width:40%;height:40%;border:5px solid #fff;box-shadow:0 6px 12px rgba(0,0,0,.35)}
.tWord{font:900 clamp(34px,6.4vh,64px)/1 Rubik,sans-serif;color:#fff;text-shadow:0 4px 0 rgba(0,0,0,.35);letter-spacing:2px;text-align:center}
.tCtl{display:flex;gap:14px;align-items:center;justify-content:center;flex:none}
.tCtl button{border:0;border-radius:22px;height:64px;min-width:64px;padding:0 18px;cursor:pointer;color:#fff;font:900 clamp(15px,2.2vh,20px) Rubik,sans-serif;display:flex;align-items:center;gap:8px;box-shadow:0 6px 0 rgba(0,0,0,.35)}
.tCtl svg{width:30px;height:30px;fill:none;stroke:currentColor;stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}
.tCtl .ok{background:#2ec27e}.tCtl .rp{background:#3d8bff}.tCtl .nx{background:#7a5cff}
.tCh{display:flex;flex-wrap:wrap;gap:clamp(12px,3vw,26px);justify-content:center}
.tCh button{border:0;width:clamp(128px,min(40vw,29vh),230px);aspect-ratio:1;border-radius:32px;background:rgba(255,255,255,.92);cursor:pointer;display:grid;place-items:center;box-shadow:0 8px 0 rgba(0,0,0,.3);transition:transform .2s,opacity .3s}
.tCh button img{width:84%;height:84%;object-fit:contain;pointer-events:none}
.tCh button.glow{box-shadow:0 0 0 8px #ffd54a,0 0 40px #ffd54a;animation:hintg 1s ease-in-out infinite}
.tCh button.dim{opacity:.35}.tCh button.yes{animation:tyes .7s ease-in-out 2;box-shadow:0 0 0 8px #3ddc84}
.tCh.size button{background:none;box-shadow:none}.tCh.size{align-items:flex-end}.tCh.size button.sm{width:clamp(70px,15vh,110px)}.tCh.size button.bg{width:clamp(190px,min(54vw,38vh),320px)}
.tSample{width:clamp(120px,24vh,200px);aspect-ratio:1;border-radius:32px;background:#ffd54a;display:grid;place-items:center;box-shadow:0 8px 0 rgba(0,0,0,.3)}.tSample img{width:84%;height:84%;object-fit:contain}
.bub{position:absolute;border:0;border-radius:50%;padding:0;cursor:pointer;background:radial-gradient(circle at 32% 28%,rgba(255,255,255,.95),rgba(255,255,255,.25) 22%,rgba(120,210,255,.28) 55%,rgba(210,150,255,.55) 100%);box-shadow:inset 0 0 18px rgba(255,255,255,.7);display:grid;place-items:center;animation:bubf 5s ease-in-out infinite}
.bub img{width:62%;height:62%;object-fit:contain;pointer-events:none;opacity:.95}
@keyframes bubf{50%{transform:translate(8px,-18px)}}
.bub.pop{animation:bubp .3s forwards}@keyframes bubp{to{transform:scale(1.5);opacity:0}}
.gift img.sh{animation:gsh .5s ease-in-out infinite}@keyframes gsh{25%{transform:rotate(-5deg)}75%{transform:rotate(5deg)}}
.bal{width:min(60vw,50vh);height:min(60vh,56vh);display:grid;place-items:center}
.bal img{height:100%;object-fit:contain;transform:scale(.35);transform-origin:50% 60%;transition:transform .15s linear;filter:drop-shadow(0 12px 12px rgba(0,0,0,.35));pointer-events:none}
.bal img.fly{transition:transform 2.4s ease-in;transform:translateY(-120vh) scale(1)!important}
#tWant{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(8px,1.8vw,14px);width:min(94vw,600px)}
@media (min-width:700px){#tWant{grid-template-columns:repeat(4,minmax(0,1fr));width:min(94vw,720px)}}
#tWant button{border:0;border-radius:22px;aspect-ratio:1;max-height:21vh;width:100%;background:#fff;color:#2a1b5e;font:900 clamp(13px,2vh,20px) Rubik,sans-serif;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:6px;box-shadow:0 6px 0 rgba(0,0,0,.3)}
#tWant img,#tWant svg{height:66%;width:80%;object-fit:contain;pointer-events:none}
#tWant button.yes{box-shadow:0 0 0 6px #ffd54a;transform:scale(1.07)}
#tpar{justify-content:flex-start}
#tpBox{width:min(92vw,680px);background:rgba(255,255,255,.96);color:#23204a;border-radius:26px;padding:20px clamp(16px,3vw,30px);font:500 16px/1.5 Rubik,system-ui,sans-serif;text-align:left}
#tpBox h3{margin:18px 0 6px;font-size:19px;font-weight:900;color:#5a35c8}#tpBox h3:first-child{margin-top:0}
#tpBox p{margin:6px 0}#tpBox ul{margin:6px 0;padding-left:20px}#tpBox li{margin:4px 0}
#tpBox .note{background:#fff1c9;border-radius:16px;padding:12px 14px}
#tpBox .src{font-size:13px;color:#5d5a80}
.seg{display:flex;gap:8px;flex-wrap:wrap}.seg button{border:0;border-radius:14px;padding:12px 16px;font:800 15px Rubik,sans-serif;background:#e7e3fb;color:#3a2a8a;cursor:pointer}.seg button.on{background:#7a5cff;color:#fff}
.chips{display:flex;flex-wrap:wrap;gap:6px}.chips span{background:#dff7e8;color:#125c36;border-radius:12px;padding:5px 10px;font-weight:700;font-size:14px}
#tRest{position:fixed;inset:0;z-index:41;display:none;flex-direction:column;align-items:center;justify-content:center;gap:18px;background:rgba(10,12,50,.92)}
#tRest.on{display:flex}#tRest img{height:46vh;object-fit:contain}#tRest h2{margin:0;color:#ffd54a;font:900 clamp(26px,5vh,42px) Rubik,sans-serif}
#tRest small{color:#cfd3ff;font:600 15px Rubik,sans-serif}
#tRest .lk{background:none;border:0;color:#cfd3ff;font:600 15px Rubik,sans-serif;text-decoration:underline;padding:12px;cursor:pointer}
@media (prefers-reduced-motion:reduce){.tBig.wait,.bub{animation:none}}
`;document.head.appendChild(css);

/* ---------- html ---------- */
const ICO={back:'<path d="M15 5l-7 7 7 7"/>',ok:'<path d="M4 13l5 5L20 6"/>',rp:'<path d="M4 12a8 8 0 1 0 3-6.2M4 4v5h5"/>',nx:'<path d="M9 5l7 7-7 7"/>',
 mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'};
const svg=k=>'<svg viewBox="0 0 24 24">'+ICO[k]+'</svg>';
const GAMES=[
 ['mouth','Ротик','m_a','#ff7aa8,#d6336c','face'],['sound','Кто как говорит','cow','#7be07b,#2e9e4f'],['gest','Делай как я','g_clap','#ffb347,#f06b00'],
 ['voice','Волшебный голос','balloon','#c07bff,#6a35d6'],['peek','Ку-ку!','gift','#5ec8ff,#2a6fdb'],['bub','Пузыри','k_mark','#4fd8d0,#148f98'],
 ['where','Где?','bear','#ffd166,#e08a00'],['pair','Такая же','car','#ff8f6b,#d6452d'],['size','Большой — маленький','ball','#8fa8ff,#3f57d6']];
const box=document.createElement('div');box.innerHTML=`
<div id="talk" class="scr"><h2>Учимся говорить</h2>
 <div id="tkGrid">${GAMES.map(g=>`<button class="tk" data-t="${g[0]}" style="background:linear-gradient(160deg,${g[3]})"><img class="${g[4]||''}" src="${IMG(g[2])}" alt="">${g[1]}</button>`).join('')}</div>
 <div id="tkRow"><button class="big-btn alt" id="tkWant">Я хочу…</button><button class="big-btn" id="tkMic"></button><button class="big-btn" id="tkPar" style="background:#fff">Родителям</button><button class="big-btn ghost" id="tkBack">Назад</button></div></div>
<div id="tact" class="scr"><div id="tTop"><button class="ib" id="tHome" aria-label="Назад">${svg('back')}</button><div id="tProg"></div><button class="ib" id="tMic" aria-label="Микрофон">${svg('mic')}</button></div><div id="tArea"></div></div>
<div id="tpar" class="scr"><div id="tpBox"></div><button class="big-btn" id="tpBack">Готово</button></div>
<div id="tRest"><img src="${IMG('g_bye')}" alt=""><h2>Пора отдохнуть!</h2><small>Позанимались — теперь поиграйте вместе без экрана</small><button class="big-btn" id="tRestOk">Пока-пока!</button><button class="lk" id="tRestMore">Ещё 5 минут</button></div>`;
while(box.firstElementChild)document.body.insertBefore(box.firstElementChild,$('dock'));
const mb=document.createElement('button');mb.className='big-btn';mb.id='goTalk';mb.style.cssText='background:#ffd54a;color:#3a2200';mb.textContent='Учимся говорить';
$('goLearn').parentNode.insertBefore(mb,$('goLearn'));

/* ---------- data ---------- */
let tp={ok:{},days:{},sp:0,done:0,limit:10,mic:false};
try{Object.assign(tp,JSON.parse(D.lsGet('dalaTalk')||'{}')||{})}catch(e){}
const save=()=>D.lsSet('dalaTalk',JSON.stringify(tp));
const day=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};

/* mouth shapes: m closed, a, o, u, i */
const MOUTH=[['a','А-А-А','a'],['u','У-У-У','u'],['o','О-О-О','o'],['i','И-И-И','i'],['m','М-М-М','m'],['mama1','МА-МА','mama'],['papa1','ПА-ПА','mama'],['baba','БА-БА','mama']];
const SND=[['cow','mu','МУ-У','mu'],['car','bibi','БИ-БИ','mimi'],['dog','gav','ГАВ-ГАВ','aa'],['train','tutu','ТУ-ТУ','iu'],['cat','myau','МЯУ','mau'],['drum','bum','БУМ-БУМ','mumu'],['sheep','be','БЕ-Е','ma'],['duck','krya','КРЯ-КРЯ','ia'],['frog','kva','КВА-КВА','ua'],['clock','tik','ТИК-ТАК','ia'],['rain','kap','КАП-КАП','amam'],['plane','fly','У-У-У','u'],['horse','igo','И-ГО-ГО','ioo'],['rooster','kuka','КУ-КА-РЕ-КУ','uaiu']];
const GEST=[['g_bye','poka','ПОКА-ПОКА'],['g_clap','hlop','ХЛОП-ХЛОП'],['g_stomp','top','ТОП-ТОП'],['g_jump','prig','ПРЫГ-СКОК'],['g_blow','fuu','ФУ-У-У'],['g_shh','tsh','ТШ-Ш-Ш'],['g_kiss','chmok','ЧМОК'],['g_give','ruch','ДАЙ РУЧКУ']];
const WHERE=['cow','dog','cat','sheep','horse','rooster','duck','frog','car','train','plane','drum','clock','ball'];
const SAY={};SND.forEach(s=>SAY[s[0]]=s[1]);
const WANT=[['mom','mama','МАМА'],['dad','papa','ПАПА'],['drink','pit','ПИТЬ'],['eat','kush','КУШАТЬ'],['g_give','dai','ДАЙ'],['#plus','esche','ЕЩЁ'],['bear','igrat','ИГРАТЬ'],['slide','gul','ГУЛЯТЬ'],['potty','gorsh','ГОРШОК'],['sleep','spat','СПАТЬ'],['#yes','da','ДА'],['#no','net','НЕТ']];
const SV={'#plus':'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#ff9f1c"/><path d="M50 26v48M26 50h48" stroke="#fff" stroke-width="13" stroke-linecap="round"/></svg>','#yes':'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#2ec27e"/><path d="M28 52l16 16 29-34" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></svg>','#no':'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#ff4d5e"/><path d="M33 33l34 34M67 33L33 67" stroke="#fff" stroke-width="12" stroke-linecap="round"/></svg>'};
const LABEL={};MOUTH.forEach(m=>LABEL[m[0]]=m[1]);SND.forEach(m=>LABEL[m[1]]=m[2]);GEST.forEach(m=>LABEL[m[1]]=m[2]);

/* ---------- voice playback ---------- */
let ZB=null,zl=null,src=null,speakEnd=0;
function loadZ(){if(ZB)return Promise.resolve(ZB);if(zl)return zl;const ac=D.audio();if(!ac)return Promise.resolve(null);
  zl=fetch('snd/talk.m4a').then(r=>r.arrayBuffer()).then(b=>new Promise((res,rej)=>{const p=ac.decodeAudioData(b,res,rej);if(p&&p.catch)p.catch(rej)})).then(d=>ZB=d).catch(()=>{zl=null;return null});return zl}
/* говорит слово, возвращает промис на конец звука */
async function say(k){await loadZ();const m=ZMAP['z_'+k],ac=D.audio();if(!ZB||!m||!ac)return wait(900);
  hush();const s=ac.createBufferSource(),g=ac.createGain();s.buffer=ZB;g.gain.value=1.5;s.connect(g);g.connect(D.master());s.start(0,m[0],m[1]);src=s;speakEnd=Date.now()+m[1]*1000+250;await wait(m[1]*1000)}
function hush(){try{if(src)src.stop()}catch(e){}src=null}
function cheer(big){D.play(rnd(['v_molodec','v_ura','v_super','v_tymolodec','v_klass']),{vol:.9});speakEnd=Date.now()+1500;if(big)D.confetti()}

/* ---------- microphone: only loudness is measured, nothing is recorded or sent ---------- */
let stream=null,an=null,buf=null,floor=.01,loud=0,micSrc=null;
async function micOn(){if(!tp.mic||stream)return !!stream;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return false;
  try{const s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});const ac=D.audio();
    if(!T){s.getTracks().forEach(t=>t.stop());return false}
    stream=s;micSrc=ac.createMediaStreamSource(s);an=ac.createAnalyser();an.fftSize=1024;buf=new Uint8Array(an.fftSize);micSrc.connect(an);floor=.01;loud=0;return true}
  catch(e){tp.mic=false;save();drawMic();D.toast('Микрофон не разрешён — можно играть и без него');return false}}
function micOff(){if(stream)stream.getTracks().forEach(t=>t.stop());try{micSrc&&micSrc.disconnect()}catch(e){}stream=an=micSrc=null}
/* громкость 0..1 голоса ребёнка (пока игра сама молчит) */
function level(){if(!an||Date.now()<speakEnd)return 0;an.getByteTimeDomainData(buf);let s=0;for(let i=0;i<buf.length;i++){const v=(buf[i]-128)/128;s+=v*v}const r=Math.sqrt(s/buf.length);
  const th=Math.max(.025,floor*3);if(r<th)floor=floor*.95+r*.05;return r>th?Math.min(1,(r-th)*7+.15):0}
function heard(){const l=level();loud=l>0?loud+1:Math.max(0,loud-1);if(loud>=3){loud=0;return true}return false}
function drawMic(){$('tkMic').textContent=tp.mic?'Микрофон: вкл':'Микрофон: выкл';$('tkMic').style.background=tp.mic?'#3ddc84':'#fff';$('tMic').style.opacity=tp.mic?1:.45}
async function toggleMic(){tp.mic=!tp.mic;save();drawMic();if(tp.mic){if(T){if(await micOn())D.toast('Я слушаю голос малыша')}else D.toast('Игра будет слышать голос малыша')}else{micOff();D.toast('Микрофон выключен')}}

/* ---------- flow ---------- */
let T=null;          /* текущее занятие; у каждого свой объект-жетон */
let act0=0,used=0,lastPlay=0;
const alive=t=>T===t&&$('tact').classList.contains('on');
function dock(kid,text){D.dock([kid],'<b>'+({safia:'Сафия',alina:'Алина',mark:'Марк'})[kid]+':</b> '+text)}
function prog(n,k){$('tProg').innerHTML=Array.from({length:n},(_,i)=>'<i class="'+(i<k?'on':'')+'"></i>').join('')}
function openTalk(){stopAct();D.hideAll();$('talk').classList.add('on');drawMic();D.dock(['safia','alina','mark'],'Поговорим вместе?');loadZ()}
function stopAct(){if(T){tick();T.off&&T.off()}T=null;hush();micOff();D.quiet(false);$('tact').classList.remove('on')}
function tick(){if(!act0)return;const now=Date.now(),s=Math.min(120,(now-act0)/1000);act0=document.hidden?0:now;used+=s;lastPlay=now;tp.days[day()]=Math.round((tp.days[day()]||0)+s);const ks=Object.keys(tp.days).sort();while(ks.length>60)delete tp.days[ks.shift()];save()}
document.addEventListener('visibilitychange',()=>{if(!T)return;if(document.hidden){tick();act0=0;micOff()}else{act0=Date.now();if(T.mic)micOn()}});
function tired(){tick();if(!tp.limit||used<tp.limit*60)return false;stopAct();D.hideAll();$('talk').classList.add('on');$('tRest').classList.add('on');D.dock([],'');say('rest');return true}
async function begin(g){stopAct();D.hideAll();$('tact').classList.add('on');D.quiet(true);if(Date.now()-lastPlay>30*60000)used=0;act0=Date.now();
  const t=T={g,mic:['mouth','sound','gest','voice','bub'].includes(g)};$('tArea').innerHTML='';$('tProg').innerHTML='';$('tMic').style.display=t.mic?'':'none';await loadZ();if(!alive(t))return;if(t.mic)micOn();
  RUN[g](t).catch(e=>{if(alive(t))throw e})}

/* рот Сафии: показывает артикуляцию, пока звучит слово */
function mouthEl(small){const d=document.createElement('div');d.className='mouth'+(small?' small':'');d.innerHTML=['m','a','o','u','i','ha'].map(k=>'<img data-m="'+k+'" src="'+IMG('m_'+k)+'" alt="">').join('');shape(d,'m');return d}
function shape(d,k){d.querySelectorAll('img').forEach(i=>i.classList.toggle('on',i.dataset.m===k))}
async function mouthSay(d,seq,k){const p=say(k),dur=(ZMAP['z_'+k]||[0,1])[1]*1000,n=seq.length;let i=0;shape(d,seq[0]);const iv=setInterval(()=>{i++;if(i<n)shape(d,seq[i])},Math.max(110,dur*.92/n));await p;clearInterval(iv);shape(d,'m')}

/* Один «ход»: образец 2 раза → «Теперь ты!» → пауза → ещё образец → пауза → тепло завершаем. Ошибок нет. */
function ctl(t){const c=document.createElement('div');c.className='tCtl';c.innerHTML='<button class="rp" aria-label="Повторить">'+svg('rp')+'</button><button class="ok">'+svg('ok')+'Повторил!</button><button class="nx" aria-label="Дальше">'+svg('nx')+'</button>';
  c.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!t.sig)return;t.sig(b.className)});return c}
function listen(t,ms){return new Promise(res=>{let iv,to;const end=v=>{clearInterval(iv);clearTimeout(to);t.sig=null;res(v)};t.sig=end;loud=0;iv=setInterval(()=>{if(!alive(t))return end('stop');if(heard())end('voice')},60);to=setTimeout(()=>end('time'),ms)})}
async function turn(t,big,model,key,kid,prompt){
  let r='time';
  for(let k=0;k<3&&r!=='ok'&&r!=='voice'&&r!=='nx';k++){
    big.classList.remove('wait');big.classList.add('talk');dock(kid,k?'Послушай ещё разок':'Слушай и смотри');
    await model();if(!alive(t))return;if(k===0){await wait(700);if(!alive(t))return;await model();if(!alive(t))return}
    big.classList.remove('talk');await wait(250);if(k===0){await say(prompt||'your');if(!alive(t))return}
    big.classList.add('wait');dock(kid,'Теперь ты!');
    r=await listen(t,k===0?7000:6000);if(r==='stop'||!alive(t))return;if(r==='rp')k=Math.min(k,0)}
  big.classList.remove('wait');
  if(r==='ok'){tp.ok[key]=(tp.ok[key]||0)+1;save()}
  if(r==='ok'||r==='voice'){big.classList.add('yes');dock(kid,r==='ok'?'Ура! Получилось!':'Я тебя слышу!');if(r==='voice'){await say(rnd(['hear','wow']));D.confetti()}else cheer(true);await wait(1500)}
  else if(r==='time'){dock(kid,'Умница, что слушаешь!');await model();await wait(700)}
  big.classList.remove('yes')}

/* мало слов, много повторов: 3 цели на занятие, каждая звучит в 3 раундах */
async function repeats(t,targets,rounds,draw){const n=targets.length*rounds;let k=0;prog(n,0);
  for(let r=0;r<rounds;r++)for(const x of targets){await draw(x);if(!alive(t))return;prog(n,++k);if(tired())return;await wait(400);if(!alive(t))return}
  tp.done++;save();await finish(t)}
async function finish(t){D.sticker();await wait(3000);if(alive(t)){openTalk()}}
const three=(L,p)=>[0,1,2].map(i=>L[(p+i)%L.length]);
const block=n=>Math.floor((tp[n]||0)/2)*3;      /* одни и те же 3 слова два занятия подряд, потом новые */
function stage(t,inner,word){const A=$('tArea');A.innerHTML='';const b=document.createElement('div');b.className='tBig';b.appendChild(inner);A.appendChild(b);const w=document.createElement('div');w.className='tWord';w.textContent=word;A.appendChild(w);A.appendChild(ctl(t));return b}
const pic=n=>{const i=new Image();i.src=IMG(n);i.alt='';return i};

const RUN={
 async mouth(t){const T3=three(MOUTH,block('nMouth'));tp.nMouth=(tp.nMouth||0)+1;
  await repeats(t,T3,3,async x=>{const m=mouthEl(),b=stage(t,m,x[1]);const seq=x[2]==='mama'?['m','a','m','a']:x[2]==='m'?['m']:['m',x[2],x[2],x[2],x[2]];b.onclick=()=>{if(t.sig)t.sig('rp')};await turn(t,b,()=>mouthSay(m,seq,x[0]),x[0],'safia')})},
 async sound(t){const T3=three(SND,block('nSound'));tp.nSound=(tp.nSound||0)+1;
  await repeats(t,T3,3,async x=>{const b=stage(t,pic(x[0]),x[2]);const m=mouthEl(true);b.appendChild(m);b.onclick=()=>{if(t.sig)t.sig('rp')};await turn(t,b,()=>mouthSay(m,x[3].split(''),x[1]),x[1],'alina')})},
 async gest(t){const T3=three(GEST,block('nGest'));tp.nGest=(tp.nGest||0)+1;
  await repeats(t,T3,3,async x=>{const b=stage(t,pic(x[0]),x[2]);b.onclick=()=>{if(t.sig)t.sig('rp')};await turn(t,b,()=>say(x[1]),x[1],'mark','kakya')})},
 /* голос (или пальчик) надувает шарик */
 async voice(t){prog(3,0);for(let r=0;r<3;r++){const A=$('tArea');A.innerHTML='<div class="bal"></div><div class="tWord"></div>';const im=pic('balloon');A.firstChild.appendChild(im);let v=0,hold=false;
   const dn=()=>{hold=true},up=()=>{hold=false};A.firstChild.onpointerdown=dn;A.firstChild.onpointerup=A.firstChild.onpointercancel=A.firstChild.onpointerleave=up;
   dock('mark',tp.mic?'Скажи «А-а-а!» — шарик растёт!':'Нажми и держи — шарик растёт!');A.lastChild.textContent='А-А-А';await say('a');if(!alive(t))return;
   let last=Date.now();while(v<1){await wait(60);if(!alive(t))return;const l=level();if(l>0)last=Date.now();if(l>0||hold){v=Math.min(1,v+(hold?.012:.014+.02*l));if(hold)last=Date.now()}
     im.style.transform='scale('+(.35+.65*v)+')';if(Date.now()-last>8000){last=Date.now();await say(rnd(['a','u','o']));if(!alive(t))return}}
   im.classList.add('fly');D.play('sparkle1',{vol:.8});cheer(true);await wait(2600);if(!alive(t))return;prog(3,r+1);if(tired())return}
  await finish(t)},
 async peek(t){const L=mix(SND.map(s=>s[0])).slice(0,6);prog(6,0);for(let r=0;r<6;r++){const g=pic('gift');g.className='sh';const b=document.createElement('div');b.className='tBig gift';b.appendChild(g);const A=$('tArea');A.innerHTML='';A.appendChild(b);const w=document.createElement('div');w.className='tWord';A.appendChild(w);
   dock('alina','Кто там? Нажми!');await say('who');if(!alive(t))return;
   await new Promise(res=>{b.onclick=res;const iv=setInterval(()=>{if(!alive(t)){clearInterval(iv);res()}},300);b.addEventListener('click',()=>clearInterval(iv))});if(!alive(t))return;b.onclick=null;
   D.play('pop'+(1+r%7),{vol:.8});b.innerHTML='';b.appendChild(pic(L[r]));b.classList.add('yes');w.textContent='КУ-КУ!';await say('kuku');if(!alive(t))return;await wait(700);b.classList.remove('yes');b.classList.add('talk');w.textContent=LABEL[SAY[L[r]]];await say(SAY[L[r]]);if(!alive(t))return;await wait(900);await say(SAY[L[r]]);b.classList.remove('talk');if(!alive(t))return;await wait(1300);if(!alive(t))return;prog(6,r+1);if(tired())return}
  await finish(t)},
 async bub(t){const A=$('tArea');A.innerHTML='';const N=12;let left=N,k=0;prog(N,0);dock('mark',tp.mic?'Лопай пальчиком или голосом!':'Лопай пузыри!');await say('popb');if(!alive(t))return;const W=A.clientWidth,H=A.clientHeight,s=Math.max(84,Math.min(150,Math.min(W/3.4,H/4.4)));const cols=Math.max(3,Math.floor(W/(s*1.12))),rows=Math.ceil(N/cols);
  const names=mix(SND.map(x=>x[0]));for(let i=0;i<N;i++){const b=document.createElement('button');b.className='bub';b.setAttribute('aria-label','пузырь');const z=s*(.82+Math.random()*.18);b.style.cssText='width:'+z+'px;height:'+z+'px;left:'+((i%cols+.5)*W/cols-z/2)+'px;top:'+((Math.floor(i/cols)+.5)*H/rows-z/2)+'px;animation-delay:-'+(Math.random()*5).toFixed(1)+'s';if(i%3===0){b.appendChild(pic(names[i%names.length]));b.dataset.k=SAY[names[i%names.length]]}A.appendChild(b)}
  await new Promise(res=>{const pop=b=>{if(!b||b.classList.contains('pop'))return;b.classList.add('pop');setTimeout(()=>b.remove(),300);D.play('pop'+(1+Math.floor(Math.random()*7)),{vol:.8});k++;left--;prog(N,k);if(b.dataset.k)say(b.dataset.k);else if(Date.now()>speakEnd)say('lop');if(left<=0){clearInterval(iv);setTimeout(res,1400)}};
   A.onpointerdown=e=>pop(e.target.closest('.bub'));const iv=setInterval(()=>{if(!alive(t)){clearInterval(iv);A.onpointerdown=null;return res()}if(heard())pop(A.querySelector('.bub:not(.pop)'))},70)});
  A.onpointerdown=null;if(!alive(t))return;cheer(true);await wait(1500);if(!alive(t)||tired())return;await finish(t)},
 /* понимание слов: 2 картинки, потом 3; ошибка = мягкая подсказка */
 async where(t){const order=mix(WHERE).slice(0,8);await choose(t,8,'mark',r=>{const x=order[r];return{list:mix([x,...mix(WHERE.filter(y=>y!==x)).slice(0,r<4?1:2)]),good:x,ask:'q_'+x,after:SAY[x]}})},
 async pair(t){const all=[...WHERE,'bear','balloon','apple','strawberry','drink','gift'];const order=mix(all).slice(0,6);await choose(t,6,'alina',r=>{const x=order[r];return{sample:x,list:mix([x,...mix(all.filter(y=>y!==x)).slice(0,r<3?1:2)]),good:x,ask:'pair',after:SAY[x]}})},
 async size(t){const all=['bear','ball','car','apple','cow','drum','duck','gift'];const order=mix(all).slice(0,6);await choose(t,6,'safia',r=>{const big=Math.random()<.5;return{size:true,list:mix(['bg','sm']),pic:order[r],good:big?'bg':'sm',ask:big?'qbig':'qsmall',after:big?'big':'small'}})}
};
async function choose(t,n,kid,mk){prog(n,0);for(let r=0;r<n;r++){const q=mk(r),A=$('tArea');A.innerHTML='';if(q.sample){const s=document.createElement('div');s.className='tSample';s.appendChild(pic(q.sample));A.appendChild(s)}
  const c=document.createElement('div');c.className='tCh'+(q.size?' size':'');q.list.forEach(x=>{const b=document.createElement('button');b.dataset.x=x;b.setAttribute('aria-label',x);if(q.size)b.className=x;b.appendChild(pic(q.size?q.pic:x));c.appendChild(b)});A.appendChild(c);
  const good=c.querySelector('[data-x="'+q.good+'"]');let re;const ask=()=>{clearTimeout(re);re=setTimeout(()=>{if(!alive(t))return;good.classList.add('glow');say(q.ask);ask()},9000)};
  dock(kid,q.sample?'Найди такую же!':'Слушай и покажи!');say(q.ask);ask();
  const ok=await new Promise(res=>{c.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b===good)return res(true);b.classList.add('dim');good.classList.add('glow');dock(kid,'Вот здесь!');say(q.ask);ask()};const iv=setInterval(()=>{if(!alive(t)){clearInterval(iv);res(false)}if(!c.isConnected)clearInterval(iv)},300)});
  clearTimeout(re);c.onclick=null;if(!ok||!alive(t))return;good.classList.remove('glow');good.classList.add('yes');D.play('sparkle'+(1+r%4),{vol:.7});prog(n,r+1);
  if(q.after){await say(q.after);if(!alive(t))return;await wait(350)}cheer(false);await wait(1500);if(!alive(t)||tired())return}
 await finish(t)}

/* доска просьб: нажал — планшет сказал слово за малыша */
function openWant(){stopAct();D.hideAll();$('tact').classList.add('on');D.quiet(true);act0=0;T={g:'want'};$('tMic').style.display='none';$('tProg').innerHTML='<span style="font:900 clamp(20px,3vh,28px) Rubik,sans-serif;color:#ffd54a">Я хочу…</span>';
  $('tArea').innerHTML='<div id="tWant">'+WANT.map(w=>'<button data-k="'+w[1]+'">'+(SV[w[0]]||'<img src="'+IMG(w[0])+'" alt="">')+w[2]+'</button>').join('')+'</div>';dock('safia','Покажи, что ты хочешь!');loadZ();
  $('tWant').onclick=e=>{const b=e.target.closest('button');if(!b)return;document.querySelectorAll('#tWant .yes').forEach(x=>x.classList.remove('yes'));b.classList.add('yes');say(b.dataset.k);setTimeout(()=>b.classList.remove('yes'),1500)}}

/* ---------- страница для родителей ---------- */
function openPar(){stopAct();D.hideAll();$('tpar').classList.add('on');D.dock([],'');
  const ok=Object.entries(tp.ok).sort((a,b)=>b[1]-a[1]),days=Object.keys(tp.days).filter(k=>tp.days[k]>30),td=Math.round((tp.days[day()]||0)/60);
  $('tpBox').innerHTML=`<h3>Как заниматься</h3>
<ul><li><b>Садитесь рядом.</b> Малыши учатся речи у людей: экран даёт образец, а говорите и радуетесь вы.</li>
<li><b>Ждите.</b> После «Теперь ты!» молчите и смотрите на ребёнка 5–7 секунд. Не подсказывайте сразу.</li>
<li><b>Радуйтесь любой попытке:</b> звуку, жесту, взгляду, «му» вместо «корова». Нажимайте «Повторил!» — это награда.</li>
<li><b>Не требуйте</b> «скажи!», не ругайте за молчание. Просто скажите слово сами ещё раз.</li>
<li><b>Переносите в жизнь.</b> Сказали «кап-кап» в игре — скажите у крана. Те же слова весь день.</li></ul>
<h3>С чего начать</h3><p>«Делай как я» и «Ку-ку!» → «Ротик» и «Кто как говорит» → «Где?». Игра даёт три слова и повторяет их два занятия подряд, потом берёт новые.</p>
<p><b>«Я хочу…»</b> — доска просьб. Малыш показывает картинку, планшет говорит слово, вы повторяете его и выполняете просьбу. По исследованиям, такие картинки не мешают речи.</p>
<h3>Длительность занятия</h3><div class="seg" id="tpLim">${[5,10,15,0].map(m=>`<button data-m="${m}" class="${tp.limit===m?'on':''}">${m?m+' минут':'без таймера'}</button>`).join('')}</div>
<h3>Микрофон</h3><p>С микрофоном шарик растёт, а пузыри лопаются от голоса. Игра измеряет только громкость: голос не записывается и никуда не отправляется.</p>
<h3>Наши успехи</h3><p>Сегодня: ${td} мин. Дней занятий: ${days.length}.</p>${ok.length?'<div class="chips">'+ok.map(([k,n])=>'<span>'+(LABEL[k]||k)+' × '+n+'</span>').join('')+'</div><p class="src">Этот список удобно показать логопеду.</p>':'<p>Нажимайте «Повторил!», и здесь появится список звуков и слов.</p>'}
<h3>Важно</h3><div class="note">Игра не заменяет специалиста. Если в 3 года ребёнок не говорит, врачи советуют не ждать: проверить слух у сурдолога и показать ребёнка логопеду и детскому врачу.</div>
<p class="src">На чём основано: Hanen Centre (пауза и ожидание), исследование VAULT (мало слов — много повторов), приложение BabbleBooster (образец, попытка, награда от родителя), Millar и др., 2006 (картинки для общения), рекомендации российских логопедов по запуску речи.</p>`;
  $('tpLim').onclick=e=>{const b=e.target.closest('button');if(!b)return;tp.limit=+b.dataset.m;save();openPar()};$('tpar').scrollTop=0}

/* ---------- buttons ---------- */
const on=(id,f)=>$(id).addEventListener('click',()=>{D.sfx('click');f()});
on('goTalk',openTalk);on('tkBack',()=>D.menu());on('tkWant',openWant);on('tkPar',openPar);on('tpBack',openTalk);on('tHome',openTalk);on('tkMic',toggleMic);on('tMic',toggleMic);
on('tRestOk',()=>{$('tRest').classList.remove('on');D.menu()});on('tRestMore',()=>{used=Math.max(0,tp.limit*60-300);$('tRest').classList.remove('on');openTalk()});
$('tkGrid').addEventListener('click',e=>{const b=e.target.closest('.tk');if(!b)return;D.sfx('click');begin(b.dataset.t)});
drawMic();
})();
