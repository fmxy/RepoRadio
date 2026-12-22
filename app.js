'use strict';
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const svg = (body, box='0 0 24 24', fill='none') => '<svg aria-hidden="true" viewBox="'+box+'" fill="'+fill+'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>';
const icon = name => svg(icons[name],undefined,['Play','Pause'].includes(name)?'currentColor':'none');
const mark = svg('<path stroke-width="3.3" d="M2 14v4M7.5 9v14M13 4v24M18.5 8v16M24 12v8M29.5 10v12M35 14v4"/>','0 0 37 32');
const logos = [
  svg('<path stroke="none" fill="currentColor" d="M6 3h7v26H6zm13 0h7v26h-7z"/>','0 0 32 32'),
  svg('<path stroke="none" fill="currentColor" d="M18 1.6c.8-1 2.4-.5 2.3.8l-.6 12.4H31c1 0 1.4 1.2.8 2L15.6 34.6c-.8.9-2.2.2-2.1-.9l.8-12.6H3c-1.1 0-1.6-1.2-.9-2Z"/>','0 0 34 36'),
  svg('<circle cx="20" cy="20" r="3.7" fill="currentColor" stroke="none"/>'+[0,60,120].map(a=>'<ellipse cx="20" cy="20" rx="19" ry="7.5" transform="rotate('+a+' 20 20)"/>').join(''),'0 0 40 40'),
  svg('<g stroke-width="3"><circle cx="6" cy="25" r="4"/><circle cx="23" cy="25" r="4"/><circle cx="40" cy="8" r="4"/><circle cx="40" cy="25" r="4"/><circle cx="57" cy="8" r="4"/><path d="M10 25h9m8 0h9m8-17h9M27 25c6 0 3-17 9-17"/></g>','0 0 63 33'),
  mark,
  svg('<path stroke-width="2.6" d="M8 3Q-3 17 8 31M34 3Q45 17 34 31"/><path fill="currentColor" stroke="none" d="M20 30C4 27 20 15 13 9q6 2 6 8C24 10 18 7 20 2q10 8 5 18 4-2 4-7c6 8 2 16-6 17 4-5 0-7-1-11-1 5-6 7-2 11Z"/>','0 0 42 34'),
  svg('<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M38 5v30l-9 4L11 25l-6 5-4-2v-3l7-5-7-6v-3l4-2 6 5L29 1Zm-9 6L17 20l12 9Z"/><path stroke-width="4" d="M5 12l9 8-9 8"/>','0 0 40 40'),
  svg('<path stroke-width="1.5" d="M2 3l37 10-27 27Z M7 21.5 20.5 8l5 18.5Z M4.5 12.25l9.25 2.5L11.25 5.5 M29.75 10.5 23 17.25l9.25 2.5 M9.5 30.75 16.25 24l2.5 9.25"/>','0 0 42 42'),
  svg('<path stroke-width="4.3" d="M34 10a17 17 0 1 0 0 20"/><path fill="currentColor" stroke="none" d="M16 11 31 20 16 29Z"/>','0 0 40 40'),
  svg('<path stroke-width="3.1" d="M4 20v-9a7 7 0 0 1 7-7h18a7 7 0 0 1 7 7v14a7 7 0 0 1-7 7H17L7 38v-6M11 17v3m6-8v13m6-11v9m6-6v3"/>','0 0 40 41')
];
const github=svg('<path fill="currentColor" stroke="none" d="M12 .7a11.5 11.5 0 0 0-3.63 22.42c.58.1.79-.25.79-.55v-2.14c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.27-1.68-1.27-1.68-1.04-.72.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.19-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.15c0 .31.21.66.79.55A11.5 11.5 0 0 0 12 .7Z"/>');
$('.mark').innerHTML=mark;
$$('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)));
const pref=(key,value)=>{
  try {
    if(value===undefined)return JSON.parse(localStorage.getItem('rr:'+key));
    localStorage.setItem('rr:'+key,JSON.stringify(value));
  }catch{return null}
};
const saved=new Set(pref('saved')||[]);
const audio=new Audio(), trial=new Audio();
audio.preload='metadata';
let current=0, featured=0, savedOnly=false, shuffle=false, repeat=false;
let preview=-1, hoverTimer, noticeTimer, suspended=false, warned=false;
let showing=-1, lastCue=-1, speed=1, hoverEnabled=pref('playOnHover')===true;
const n=episodes.length;
const time=seconds=>Math.floor(seconds/60)+':'+String(Math.floor(seconds%60)).padStart(2,'0');
const length=i=>time(Math.round(episodes[i].length));
const art=(i,inside='')=>'<span class="art a'+i+'" style="--image:url('+episodes[i].cover+')">'+logos[i]+inside+'</span>';
const copy=(i,sub=episodes[i].repo)=>'<span class="copy"><strong>'+episodes[i].name+'</strong><small>'+sub+'</small></span>';
const playing=()=>!audio.paused||suspended;
const label=(el,str)=>{el.title=str;el.setAttribute('aria-label',str)};
const rootTheme=document.documentElement.dataset;
function renderTheme(){
  const light=rootTheme.theme==='light';
  $('#theme').innerHTML=icon(light?'Moon':'Sun');
  label($('#theme'),light?'Switch to dark mode':'Switch to light mode');
  $('meta[name="theme-color"]').content=light?'#fafafa':'#0b0b0c';
}
$('#theme').onclick=()=>{
  rootTheme.theme=rootTheme.theme==='light'?'dark':'light';
  try { localStorage.setItem('rr:theme',rootTheme.theme) } catch {}
  renderTheme();
};
renderTheme();
function notice(str){
  $('#notice').textContent=str;
  clearTimeout(noticeTimer);
  noticeTimer=setTimeout(()=>$('#notice').textContent='',3500);
}
function keeper(el,i){
  el.innerHTML=icon('Bookmark');
  label(el,(saved.has(i)?'Unsave ':'Save ')+episodes[i].name);
  el.setAttribute('aria-pressed',saved.has(i));
  el.classList.toggle('filled',saved.has(i));
  el.onclick=()=>toggleSaved(i);
}
function toggleSaved(i){
  if(saved.has(i))saved.delete(i);else saved.add(i);
  pref('saved',[...saved]);
  if(savedOnly) library();
  sync();
  notice(saved.has(i)?'Saved to your library':'Removed from saved');
}
function feature(i){
  featured=(i+n)%n;
  const e=episodes[featured];
  $('#hero').style.setProperty('--hue',e.hue+'deg');
  $('h1').innerHTML=e.title;
  $('#featureRepo').innerHTML=github+e.repo;
  $('#featureRepo').href='https://github.com/'+e.repo;
  $('#featureTime').textContent=length(featured);
  $('#dots').replaceChildren();
  episodes.forEach((v,j)=>{
    const dot=document.createElement('button');
    label(dot,'Feature '+v.name);dot.classList.toggle('on',j===featured);
    dot.onclick=()=>feature(j);$('#dots').append(dot);
  });
  sync();
}
function library(){
  stopPreview();
  const q=$('#query').value.toLowerCase().trim();
  $('#clear').hidden=!q;$('kbd').hidden=!!q;
  $('#hero').hidden=savedOnly||!!q;
  $('#home').classList.toggle('active',!savedOnly);
  $('#saved').classList.toggle('active',savedOnly);
  $('#heading').textContent=q?'Search results':savedOnly?'Saved episodes':'All episodes';
  const root=$('#cards');root.replaceChildren();
  episodes.forEach((e,i)=>{
    if((savedOnly&&!saved.has(i))||![e.name,e.repo,e.title.replace('<br>',' '),e.label].join(' ').toLowerCase().includes(q))return;
    const card=document.createElement('article');
    card.className='card';card.dataset.id=i;
    card.style.setProperty('--lit',e.lit);
    const stamp='<span class="stamp">'+length(i)+'</span><span class="badge"><i></i><i></i><i></i><i></i></span>';
    card.innerHTML='<button class="open">'+art(i,stamp)+copy(i)+'</button><button class="playCover"></button><button class="quick round"></button>';
    const open=card.querySelector('.open');
    label(open,'Open '+e.name+' transcript and code');
    open.onclick=()=>details(i);
    card.querySelector('.playCover').onclick=()=>toggle(i);
    card.onpointerenter=event=>{
      if(event.pointerType!=='mouse'||!hoverEnabled||$('#detail').open)return;
      clearTimeout(hoverTimer);
      hoverTimer=setTimeout(()=>previewTrack(i),450);
    };
    card.onpointerleave=()=>stopPreview();
    root.append(card);
  });
  if(!root.children.length)root.innerHTML='<p class="empty">'+(q?'No matching episodes. Try a project name.':'Bookmark an episode to save it here.')+'</p>';
  sync();
}
function sync(){
  const running=playing();
  const action=i=>i===current&&running?'Pause':'Play';
  $('#play').innerHTML=icon(action(current));
  label($('#play'),action(current));
  $('#listen').innerHTML=icon(action(featured))+action(featured)+' episode';
  keeper($('#keep'),featured);keeper($('#save'),current);
  const i=preview<0?current:preview;
  $('#track').innerHTML=art(i)+copy(i,preview<0?episodes[i].repo:'Preview · '+episodes[i].repo);
  $('#duration').textContent=length(i);
  $$('.card').forEach(el=>{
    const j=Number(el.dataset.id);
    const p=el.querySelector('.playCover');p.innerHTML=icon(action(j));
    label(p,action(j)+' '+episodes[j].name);
    keeper(el.querySelector('.quick'),j);
    el.classList.toggle('playing',running&&j===current&&preview<0);
    el.classList.toggle('preview',j===preview);
  });
  if(showing>=0)$('#dialogPlay').innerHTML=icon(action(showing))+action(showing)+' episode';
  progress();
}
function put(el,x){el.style.setProperty('--p',100*x+'%')}
function progress(){
  const sample=preview>=0, player=sample?trial:audio;
  const l=episodes[sample?preview:current].length;
  $('#elapsed').textContent=time(player.currentTime);
  const pos=$('#position');pos.max=l;pos.value=player.currentTime;put(pos,pos.value/l);
  updateCues();
}
function start(){
  audio.playbackRate=speed;
  audio.play().catch(err=>{if(err.name!=='AbortError')notice('Playback blocked. Click Play to try again.')});
}
function stopPreview(resume=true){
  clearTimeout(hoverTimer);
  if(preview<0)return;
  preview=-1;trial.pause();
  const restart=suspended;suspended=false;
  if(resume&&restart)start();
  sync();
}
async function previewTrack(i){
  if(!hoverEnabled||preview===i||document.hidden||$('#detail').open||i===current&&playing())return;
  stopPreview();
  preview=i;suspended=!audio.paused;
  if(suspended)audio.pause();
  trial.src=episodes[i].file;trial.volume=audio.volume*.72;trial.muted=audio.muted;
  trial.playbackRate=speed;
  try{
    await trial.play();
    if(preview!==i)return;
    sync();
  }catch(err){
    if(preview!==i)return;
    stopPreview();
    if(!warned&&err.name==='NotAllowedError'){notice('Click anywhere to enable hover sound');warned=true}
  }
}
function select(i,at=0){
  stopPreview(false);
  if(current!==i){current=i;audio.src=episodes[i].file}
  audio.currentTime=at;start();sync();
}
function toggle(i){
  clearTimeout(hoverTimer);
  if(preview===i){select(i,trial.currentTime);return}
  stopPreview();
  if(current!==i)select(i);
  else if(audio.paused)start();else audio.pause();
}
function advance(delta,automatic=false){
  stopPreview(false);
  const next=automatic&&repeat?current:shuffle?(current+1+Math.floor(Math.random()*(n-1)))%n:(current+delta+n)%n;
  select(next);
  if(showing>=0)details(next);
}
function details(i){
  const at=preview===i?trial.currentTime:null;
  stopPreview(at===null);
  if(at!==null)select(i,at);
  const e=episodes[i];
  showing=i;lastCue=-1;
  $('#episode').innerHTML='<h2 id="dialogTitle">'+e.title.replace('<br>',' ')+'</h2><div class="row"><button id="dialogPlay" class="primary"></button><a target="_blank" rel="noopener" href="https://github.com/'+e.repo+'">'+github+e.repo+icon('ArrowUpRight')+'</a></div><div class="columns"><div class="script"></div><div class="example"><small>'+e.label+'</small><pre></pre><a target="_blank" rel="noopener" href="'+e.source+'">Source reference '+icon('ArrowUpRight')+'</a></div></div>';
  e.cues.forEach(([t,speaker,line])=>{
    const b=document.createElement('button'),small=document.createElement('small');
    small.textContent=time(t)+'  ·  '+speaker;
    b.append(small,line);b.onclick=()=>select(i,t);$('.script').append(b);
  });
  e.code.split('\n').forEach(line=>{const el=document.createElement('span');el.textContent=line||' ';$('.example pre').append(el)});
  $('#dialogPlay').onclick=()=>toggle(i);
  if(!$('#detail').open)$('#detail').showModal();
  sync();
}
function updateCues(){
  if(showing<0)return;
  const e=episodes[showing];
  const cue=Math.max(0,e.cues.findLastIndex(([t])=>t<=(current===showing?audio.currentTime:0)));
  if(cue===lastCue)return;
  lastCue=cue;
  const line=e.lines.findLast(([k])=>k<=cue)[1];
  $$('.example pre span').forEach((el,j)=>el.classList.toggle('current',j===line));
  $$('.script button').forEach((b,j)=>{
    b.classList.toggle('current',cue===j);
    if(j===cue){
      const parent=b.parentElement;
      parent.scrollTop+=b.getBoundingClientRect().top-parent.getBoundingClientRect().top-parent.clientHeight*.28;
    }
  });
}
function volume(){
  const muted=audio.muted||audio.volume===0;
  $('#mute').innerHTML=icon(muted?'VolumeX':'Volume2');label($('#mute'),muted?'Unmute':'Mute');
  $('#volume').value=muted?0:audio.volume;put($('#volume'),$('#volume').value);
  trial.volume=audio.volume*.72;trial.muted=audio.muted;
}
function view(list){
  $('#cards').classList.toggle('list',list);pref('list',list);
  $('#grid').setAttribute('aria-pressed',!list);$('#list').setAttribute('aria-pressed',list);
}
function tab(only){savedOnly=only;$('#query').value='';library()}
$('#brand').onclick=$('#home').onclick=()=>tab(false);
$('#saved').onclick=()=>tab(true);
$('#query').oninput=library;
$('#clear').onclick=()=>{$('#query').value='';library();$('#query').focus()};
$('#list').onclick=()=>view(true);$('#grid').onclick=()=>view(false);
$('#hover').setAttribute('aria-checked',hoverEnabled);
$('#hover').onclick=()=>{
  stopPreview();hoverEnabled=!hoverEnabled;pref('playOnHover',hoverEnabled);
  $('#hover').setAttribute('aria-checked',hoverEnabled);
};
$('#back').onclick=()=>feature(featured-1);$('#next').onclick=()=>feature(featured+1);
$('#listen').onclick=()=>toggle(featured);
$('#play').onclick=()=>toggle(preview>=0?preview:current);
$('#prev').onclick=()=>advance(-1);$('#skip').onclick=()=>advance(1);
$('#repeat').onclick=()=>$('#repeat').setAttribute('aria-pressed',repeat=!repeat);
$('#shuffle').onclick=()=>$('#shuffle').setAttribute('aria-pressed',shuffle=!shuffle);
$('#position').oninput=e=>{const t=+e.target.value;stopPreview();audio.currentTime=t;progress()};
$('#speed').onclick=()=>{
  const rates=[1,1.25,1.5,1.75,2,.75];
  speed=rates[(rates.indexOf(speed)+1)%rates.length];audio.playbackRate=speed;$('#speed').textContent=speed+'×';
};
$('#mute').onclick=()=>{if(!audio.volume){audio.volume=.8;audio.muted=false}else audio.muted=!audio.muted;volume()};
$('#volume').oninput=e=>{audio.muted=false;audio.volume=+e.target.value;volume()};
$('#track').onclick=$('#read').onclick=()=>details(current);
$('#close').onclick=()=>$('#detail').close();
$('#detail').onclose=()=>{showing=-1};
$('#detail').onclick=e=>{if(e.target===$('#detail')&&!e.target.matches(':hover'))e.target.close()};
audio.onplay=audio.onpause=sync;
audio.ontimeupdate=trial.ontimeupdate=progress;
trial.onended=()=>stopPreview();
audio.onended=()=>advance(1,true);
audio.onerror=()=>notice('Audio unavailable. Check the audio folder.');
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopPreview()});
document.addEventListener('keydown',e=>{
  if(e.target.matches('input')||e.ctrlKey||e.altKey||e.metaKey)return;
  if(e.key==='/'&&showing<0){e.preventDefault();$('#query').focus()}
  if(e.code==='Space'&&!e.target.matches('button,a')){e.preventDefault();toggle(showing>=0?showing:preview>=0?preview:current)}
});
$$('button[aria-label]').forEach(el=>el.title=el.getAttribute('aria-label'));
audio.src=episodes[0].file;audio.volume=.8;volume();view(!!pref('list'));library();feature(0);
