(function(){
  'use strict';
  const CONFIG={
    stationCode:'BR01',
    stationName:'動物園',
    reward:1500,
    raceSeconds:10,
    animals:[
      {id:'panda',name:'慢慢熊',species:'貓熊',description:'看起來想先吃點東西。',image:'assets/events/zoo-panda-placeholder.png'},
      {id:'flamingo',name:'優雅紅鶴',species:'紅鶴',description:'跑得快不快另說，姿勢一定要美。',image:'assets/events/zoo-flamingo-placeholder.png'},
      {id:'turtle',name:'衝衝龜',species:'烏龜',description:'今天不打算慢慢來。',image:'assets/events/zoo-turtle-placeholder.png'},
      {id:'rabbit',name:'自信兔',species:'兔子',description:'覺得自己已經贏了。',image:'assets/events/zoo-rabbit-placeholder.png'}
    ]
  };
  let host,installed=false,active=false,practice=false,paused=false,raf=0,state=null,hiddenAt=0;
  const $=id=>document.getElementById(id);
  const player=()=>host.players[host.current];
  const save=()=>host.saveGame?.();
  const close=()=>host.close?.();
  function styles(){
    if($('zooRaceStyles'))return;
    document.head.insertAdjacentHTML('beforeend',`<style id="zooRaceStyles">
      .zoo-intro{text-align:center}.zoo-animal-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:9px;margin:12px 0}.zoo-animal-card{border:2px solid #dce4d1;border-radius:14px;background:#fffdf4;padding:8px;text-align:center;cursor:pointer}.zoo-animal-card.selected{border-color:#e18a59;background:#fff0dd;box-shadow:0 3px 0 #efc49f}.zoo-animal-card img{width:100%;height:92px;object-fit:contain;display:block}.zoo-animal-card b,.zoo-animal-card small{display:block}.zoo-animal-card small{font-size:11px;color:#75816d;line-height:1.45}.zoo-power{border:1px solid #e7bd82;border-radius:12px;background:#fff4df;padding:10px;margin:12px 0}.zoo-race{background:linear-gradient(#cfe6d1 0 42%,#87b477 43%);border-radius:16px;padding:12px;color:#25473b;overflow:hidden}.zoo-race-head{display:flex;justify-content:space-between;align-items:center;font-weight:800}.zoo-race-count{text-align:center;font-size:2rem;font-weight:900;color:#fffdf4;text-shadow:0 2px #527b58;min-height:42px}.zoo-track{position:relative;background:#e8d5ae;border:3px solid #b78355;border-radius:12px;padding:7px 8px 9px;margin:5px 0 10px;overflow:hidden}.zoo-track:after{content:"終點";position:absolute;right:6px;top:0;bottom:0;display:flex;align-items:center;padding:0 4px;background:repeating-linear-gradient(45deg,#fff 0 6px,#263e3a 6px 12px);writing-mode:vertical-rl;font-size:10px;font-weight:900;color:#fff}.zoo-lane{height:54px;position:relative;border-bottom:2px dashed #c49c6c}.zoo-lane:last-child{border-bottom:0}.zoo-lane-label{position:absolute;left:2px;top:2px;z-index:2;font-size:10px;background:#fffdf4d9;border-radius:7px;padding:2px 5px}.zoo-racer{position:absolute;left:0;top:10px;width:60px;height:40px;object-fit:contain;transition:left .12s linear;z-index:1}.zoo-support{outline:3px solid #ef9a5e;outline-offset:2px;border-radius:8px}.zoo-result{text-align:center}.zoo-result-list{display:grid;gap:6px;margin:12px 0;text-align:left}.zoo-result-row{display:flex;justify-content:space-between;padding:8px 10px;border-radius:9px;background:#f3f5e9}.zoo-result-row.champion{background:#fff0c8;font-weight:900}.zoo-winner{font-size:1.35rem;font-weight:900;color:#b7663f}.zoo-pause{text-align:center;padding:16px}.zoo-substitute{font-size:.78rem;color:#8a806f;margin:8px 0}
      @media(max-width:520px){.zoo-animal-card img{height:74px}.zoo-lane{height:48px}.zoo-racer{height:36px;width:52px}}
    </style>`);
  }
  function render(body,eyebrow='動物園賽跑大會'){host.dialog('動物園賽跑大會',body,eyebrow,false)}
  function rewardText(r){return r.boosted?`基礎獎金 $ ${r.raw.toLocaleString()} × 小福神 1.5＝實際入帳 $ ${r.amount.toLocaleString()}`:`實際獲得 $ ${r.amount.toLocaleString()}`}
  function grant(){if(practice)return{raw:CONFIG.reward,amount:0,boosted:false};return host.grantReward?.(CONFIG.reward,'動物園賽跑獎金')||{raw:CONFIG.reward,amount:CONFIG.reward,boosted:false}}
  function endTurn(){active=false;host.busy=false;host.phase=practice?'ready':'done';host.updateUI?.();save();close()}
  function intro(){
    const p=player(),isBear=p?.kind==='bear';
    const cards=CONFIG.animals.map(a=>`<button type="button" class="zoo-animal-card" data-zoo-animal="${a.id}"><img src="${a.image}" alt="${a.species}"><b>${a.name}</b><small>${a.description}</small></button>`).join('');
    render(`<div class="zoo-intro"><p><b>支持的動物獲得第一名，可獲得 $ ${CONFIG.reward.toLocaleString()}！</b></p></div><div class="zoo-animal-grid">${cards}</div>${isBear?'<div class="zoo-power"><b>熊讚自己下去跑</b><br><small>不用猜了，我自己跑。保證冠軍！</small><button class="primary" id="zooBearRun">熊讚自己下去跑</button></div>':''}<button class="primary" id="zooStart" disabled>就決定是你了！</button><button class="secondary" id="zooQuit">離開</button>`);
    document.querySelector('.zoo-power b')?.replaceChildren(document.createTextNode('熊讚自己下去跑（熊讚專屬能力）'));
    let selected=null;
    document.querySelectorAll('[data-zoo-animal]').forEach(btn=>btn.onclick=()=>{selected=btn.dataset.zooAnimal;document.querySelectorAll('[data-zoo-animal]').forEach(x=>x.classList.toggle('selected',x===btn));$('zooStart').disabled=false});
    $('zooStart').onclick=()=>{if(selected)startRace(selected)};
    $('zooQuit').onclick=()=>{active=false;host.busy=false;host.phase=practice?'ready':'done';host.updateUI?.();close()};
    if($('zooBearRun'))$('zooBearRun').onclick=()=>bearRun();
  }
  function seeded(seed){let x=seed>>>0;return()=>{x=(x*1664525+1013904223)>>>0;return x/4294967296}}
  function makeRace(selected){
    const seed=(Date.now()^Math.floor(Math.random()*0xffffffff))>>>0,r=seeded(seed),order=CONFIG.animals.map((_,i)=>i);
    for(let i=order.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
    const champion=order[0],finishTimes={};order.forEach((idx,rank)=>{finishTimes[idx]=7300+rank*520+Math.floor(r()*260)});
    return{mode:'race',selected,seed,ranking:order,finishTimes,startedAt:0,elapsed:0,settled:false};
  }
  function raceMarkup(){return `<div class="zoo-race"><div class="zoo-race-head"><b>動物園賽跑大會</b><span>支持：${CONFIG.animals.find(a=>a.id===state.selected).name}</span></div><div id="zooRaceCountdown" class="zoo-race-count">3</div><div id="zooTracks" class="zoo-track">${CONFIG.animals.map((a,i)=>`<div class="zoo-lane"><span class="zoo-lane-label">${a.name}</span><img id="zooRacer${i}" class="zoo-racer ${a.id===state.selected?'zoo-support':''}" src="${a.image}" alt="${a.species}"></div>`).join('')}</div><p id="zooRaceLog" style="text-align:center;margin:5px 0;">準備起跑</p></div>`}
  function startRace(selected){
    state=makeRace(selected);state.mode='race';state.startedAt=0;state.elapsed=0;state.settled=false;player().zooRaceState={...state,active:true};save();render(raceMarkup());
    let count=3;const countdown=setInterval(()=>{if(paused)return;count--;if($('zooRaceCountdown'))$('zooRaceCountdown').textContent=count>0?count:'開始！';if(count<=0){clearInterval(countdown);state.startedAt=performance.now();animate()}},700);
  }
  function animate(now){if(!active||!state||state.settled)return;if(paused){raf=requestAnimationFrame(animate);return}const elapsed=Math.max(0,now-state.startedAt);state.elapsed=elapsed;let finished=0;CONFIG.animals.forEach((a,i)=>{const progress=Math.min(100,elapsed/state.finishTimes[i]*100);const el=$('zooRacer'+i);if(el)el.style.left=`calc(${progress}% - ${Math.min(50,progress*.5)}px)`;if(progress>=100)finished++});if($('zooRaceLog')&&elapsed>2400)$('zooRaceLog').textContent=elapsed%3600<1800?'衝啊！跑道上的名次正在變化……':'最後衝刺！';if(finished===CONFIG.animals.length){finishRace();return}raf=requestAnimationFrame(animate)}
  function clearAnimation(){if(raf){cancelAnimationFrame(raf);raf=0}}
  function finishRace(){clearAnimation();if(!state||state.settled)return;state.settled=true;state.active=false;const p=player(),winner=CONFIG.animals[state.ranking[0]],picked=CONFIG.animals.find(a=>a.id===state.selected),win=winner.id===picked.id,r=win?grant():{raw:CONFIG.reward,amount:0,boosted:false};window.SFX?.(win?'win':'lose');if(!practice){p.zooRaceState={...state,settled:true,active:false,rewardAmount:r.amount};save()}const list=state.ranking.map((idx,rank)=>`<div class="zoo-result-row ${rank===0?'champion':''}"><span>${rank+1}. ${CONFIG.animals[idx].name}</span><span>${rank===0?'冠軍':''}</span></div>`).join('');render(`<div class="zoo-result"><div class="zoo-winner">${win?'你眼光真好！支持的動物獲得冠軍！':'牠盡力了，下次再來！'}</div><p>冠軍：<b>${winner.name}</b><br>你支持：<b>${picked.name}</b>（第 ${state.ranking.indexOf(CONFIG.animals.findIndex(a=>a.id===picked.id))+1} 名）</p><div class="zoo-result-list">${list}</div><p>${win?(practice?'練習模式，不影響主遊戲':rewardText(r)):'沒有獎金'}</p></div><button class="primary" id="zooContinue">繼續</button>`);$('zooContinue').onclick=endTurn}
  function bearRun(){if(!player()||player().kind!=='bear'||state?.settled)return;state={mode:'bear',settled:true};const r=grant();if(!practice){player().zooRaceState={mode:'bear',settled:true,rewardAmount:r.amount};save()}render(`<div class="zoo-result"><img src="assets/characters/standing/bear-standing-v1.png" alt="熊讚" style="width:180px;height:180px;object-fit:contain"><div class="zoo-winner">熊讚親自出馬，冠軍當然是我！</div><p>${practice?'練習模式，不影響主遊戲':rewardText(r)}</p></div><button class="primary" id="zooContinue">繼續</button>`);$('zooContinue').onclick=endTurn}
  function pauseRace(){if(!active||!state||state.settled||paused)return;paused=true;hiddenAt=performance.now();clearAnimation();render(`<div class="zoo-pause"><p>比賽已暫停，回到頁面後可以繼續。</p><button class="primary" id="zooResume">繼續比賽</button><button class="secondary" id="zooGiveUp">放棄</button></div>`);$('zooResume').onclick=()=>{paused=false;const lost=performance.now()-hiddenAt;state.startedAt+=lost;render(raceMarkup());animate(performance.now())};$('zooGiveUp').onclick=()=>{clearAnimation();endTurn()}}
  function trigger(){const p=player(),node=host.nodes[p.pos],isZoo=node?.codes?.includes(CONFIG.stationCode);if(!p||p.bankrupt||active||!isZoo)return false;const key=`${host.round}:${node.id}`;if(p.zooRaceHandled===key)return false;p.zooRaceHandled=key;p.zooRaceState=null;active=true;practice=false;host.phase='minigame';host.busy=true;save();intro();return true}
  function install(){if(installed||!host?.wrapLanding)return false;installed=true;styles();host.wrapLanding(original=>trigger()||original());const devEvent=$('extendedDevStation');if(devEvent&&!Array.from(devEvent.options).some(option=>option.value==='動物園'))devEvent.append(new Option('動物園','動物園'));if(window.specialStationBadge&&!window.__zooBadgeReady){const originalBadge=window.specialStationBadge;window.specialStationBadge=function(node){if(node?.codes?.includes(CONFIG.stationCode))return '<g class="special-badge event-badge" transform="translate(32 -56)"><rect width="30" height="25" rx="7" fill="#78a86f" stroke="#fffbed" stroke-width="2"/><text x="15" y="18" text-anchor="middle" font-size="17" font-weight="900" fill="#fffbed">跑</text><text x="15" y="-2" text-anchor="middle" font-size="10" font-weight="800" fill="#4a6d4b" stroke="#fffbed" stroke-width="3" paint-order="stroke">賽跑</text></g>';return originalBadge(node)};window.__zooBadgeReady=true;host.draw?.()}window.__zooRace={config:CONFIG,startPractice:()=>{if(active)return;state=null;active=true;practice=true;host.phase='minigame';host.busy=true;intro()}};document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseRace()});window.addEventListener('blur',pauseRace);return true}
  document.addEventListener('click',event=>{if(event.target.closest?.('#zooBearRun'))state=null},true);
  function boot(){host=window.__metroHost;if(!host){setTimeout(boot,300);return}let tries=0;const retry=()=>{if(install()){window.__zooRaceTest={trigger:(name)=>{if(name!==CONFIG.stationName||active)return false;const p=player(),node=host.nodes.find(item=>item.name===CONFIG.stationName);if(!p||!node||p.bankrupt)return false;p.pos=node.id;host.phase='done';host.busy=false;return trigger()}};return}if(tries++>30)return;setTimeout(retry,300)};retry()}
  setTimeout(function(){const devEvent=$('extendedDevStation');if(devEvent&&!Array.from(devEvent.options).some(option=>option.value==='動物園'))devEvent.append(new Option('動物園','動物園'))},5000);
  // app.js 在初始化完成後會重建一次 processLanding，於最後再補掛，確保正式擲骰落站也能觸發。

  window.addEventListener('beforeunload',clearAnimation);boot();
})();
