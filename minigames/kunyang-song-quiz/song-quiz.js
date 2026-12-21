(function(){
  'use strict';
  const CONFIG={station:'昆陽',seconds:20,reward:1500};
  let host,bank=[],installed=false,timer=null,active=false,session=0,practice=false;
  const $=id=>document.getElementById(id);
  const clearTimer=()=>{if(timer){clearInterval(timer);timer=null}};
  const escapeHtml=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function styles(){
    if($('kunyangSongQuizStyles'))return;
    document.head.insertAdjacentHTML('beforeend',`<style id="kunyangSongQuizStyles">
      .song-quiz-stage{display:grid;gap:14px;text-align:center;padding:8px 2px}.song-stage-light{height:9px;border-radius:99px;background:linear-gradient(90deg,#e6ad5d,#fff0a9,#e6ad5d);box-shadow:0 0 20px #ffe59a}.song-lyrics{white-space:pre-line;margin:0;padding:20px 16px;border-radius:18px;background:linear-gradient(145deg,#263f5c,#52749a);color:#fffdf4;font-size:1.12rem;line-height:1.8;box-shadow:inset 0 0 0 2px #9db1c5,0 5px 0 #d7dfce}.song-fields{display:grid;gap:10px;text-align:left}.song-field{display:grid;gap:5px}.song-field label{font-weight:800;color:#2f6655}.song-field input{width:100%;box-sizing:border-box;padding:11px;border:1px solid #cbd8c5;border-radius:10px;background:#fffdf4;color:#24453d;font:inherit}.song-countdown{color:#71827a}.song-countdown b{color:#c95743;font-size:1.35rem}.song-result{padding:14px;border-radius:14px;text-align:left;background:#fff0ec}.song-result.success{background:#eaf6e9}.song-result strong{display:block;text-align:center;font-size:1.35rem;margin-bottom:8px}.song-answer{display:flex;justify-content:space-between;border-top:1px solid #d9e2d1;padding-top:7px;margin-top:7px}
    </style>`);
    document.head.insertAdjacentHTML('beforeend', '<style id="kunyangSongQuizContrast">.song-lyrics{background:#24558a !important;color:#ffffff !important;border:0 !important;text-shadow:none !important;box-shadow:none !important;font-size:1.2rem !important;font-weight:700 !important;letter-spacing:0 !important;line-height:1.8 !important}</style>');
  }
  function render(body,closable){
    window.dialog('昆陽猜歌',body,'KUNYANG SONG QUIZ',closable);
    $('closeDialog')?.classList.toggle('hidden',!closable);
  }
  function finish(success,reason,question){
    clearTimer();window.SFX?.(success?'win':'lose');
    const p=host.players?.[host.current];
    if(p?.kunyangSongQuizState){p.kunyangSongQuizState.submitted=true;p.kunyangSongQuizState.settled=true;p.kunyangSongQuizState.active=false;p.kunyangSongQuizState.result=success?'success':'failure'}
    let settlement=null;
    if(success)settlement=host.grantReward?.(CONFIG.reward,'昆陽猜歌獎金')||{raw:CONFIG.reward,amount:CONFIG.reward,boosted:false};
    host.saveGame?.();
    const answer=`<div class="song-answer"><span>歌手</span><b>${escapeHtml(question.artist)}</b></div><div class="song-answer"><span>歌名</span><b>${escapeHtml(question.title)}</b></div>`;
    const money=success?`<p>基礎獎金 ${CONFIG.reward.toLocaleString()} 元<br>${settlement.boosted?'小福神加成後：':''}實際入帳 ${settlement.amount.toLocaleString()} 元</p>`:''; 
    render(`<div class="song-result ${success?'success':''}"><strong>${success?'這首你真的會！':'猜歌失敗'}</strong><p>${reason}</p>${answer}${money}</div><button class="primary" id="songQuizContinue">繼續</button>`,false);
    $('songQuizContinue').onclick=()=>{if(practice){active=false;host.busy=false;host.phase='ready';host.updateUI?.()}else{active=false;host.busy=false;host.phase='done';host.updateUI?.();host.saveGame?.()}host.close?.()};
  }
  function questionScreen(question){
    const deadline=Date.now()+CONFIG.seconds*1000,token=++session;
    const p=host.players?.[host.current];if(p?.kunyangSongQuizState){p.kunyangSongQuizState.questionId=question.id;p.kunyangSongQuizState.deadline=deadline}
    render(`<div class="song-quiz-stage"><div class="song-stage-light"></div><p class="song-lyrics">${escapeHtml(question.lyrics)}</p><div class="song-fields"><div class="song-field"><label for="songArtist">歌手</label><input id="songArtist" placeholder="請輸入歌手" autocomplete="off" spellcheck="false"></div><div class="song-field"><label for="songTitle">歌名</label><input id="songTitle" placeholder="請輸入歌名" autocomplete="off" spellcheck="false"></div></div><button class="primary" id="songSubmit">送出答案</button><div class="song-countdown">剩餘時間：<b id="songTime">${CONFIG.seconds}</b> 秒</div></div>`,false);
    const artist=$('songArtist'),title=$('songTitle');let composing=false,submitted=false;
    [artist,title].forEach(input=>{input.addEventListener('compositionstart',()=>composing=true);input.addEventListener('compositionend',()=>composing=false);input.addEventListener('keydown',event=>{if(event.key==='Enter'&&!composing){event.preventDefault();submit()}})});
    const submit=()=>{if(submitted||token!==session)return;submitted=true;clearTimer();if(Date.now()>deadline){finish(false,'時間到了，猜歌失敗！',question);return}const ac=artist.value===question.artist,tc=title.value===question.title;if(!ac||!tc){finish(false,ac||tc?'差一點！歌手和歌名都答對才算成功。':'歌手或歌名輸入錯誤，猜歌失敗！',question);return}finish(true,'歌手與歌名完全正確。',question)};
    let submitButton=$('songSubmit');if(!submitButton){submitButton=document.createElement('button');submitButton.id='songSubmit';submitButton.className='primary';submitButton.textContent='送出答案';$('dialogBody')?.append(submitButton)}submitButton.onclick=submit;artist.focus();
    timer=setInterval(()=>{const left=Math.max(0,deadline-Date.now());if($('songTime'))$('songTime').textContent=Math.ceil(left/1000);if(left<=0){clearTimer();submit()}},50);
  }
  function intro(isPractice){
    active=true;practice=isPractice;
    render(`<p><b>台北流行音樂中心：這首我會！</b></p><p>看到歌詞，你能認出是誰唱的、哪一首歌嗎？</p><p class="quiz-note">20 秒內填出中文歌手全名與中文歌名，兩欄完全正確獲得 1,500 元！</p><p class="quiz-note">請輸入繁體中文，不加空白或書名號。</p><button class="primary" id="songQuizStart">開始猜歌</button><button class="secondary" id="songQuizCancel">取消</button>`,true);
    $('songQuizStart').onclick=()=>{const question=bank[Math.floor(Math.random()*bank.length)];const p=host.players?.[host.current];if(p?.kunyangSongQuizState)p.kunyangSongQuizState.active=true;questionScreen(question)};
    $('songQuizCancel').onclick=()=>{clearTimer();active=false;if(!isPractice){host.phase='done';host.busy=false;host.updateUI?.();host.saveGame?.()}else{host.phase='ready';host.busy=false;host.updateUI?.()}host.close?.()};
  }
  function trigger(){
    const p=host.players?.[host.current],node=host.nodes?.[p?.pos];if(!p||p.bankrupt||active||node?.name!==CONFIG.station)return false;
    const key=`${host.round}:${host.current}:${p.pos}`;if(p.kunyangSongQuizHandled===key)return false;
    p.kunyangSongQuizHandled=key;p.kunyangSongQuizState={key,questionId:null,deadline:0,submitted:false,settled:false,active:true};host.phase='quiz';host.busy=true;host.saveGame?.();intro(false);return true;
  }
  function install(){
    if(installed||!host?.wrapLanding||!host.nodes?.length)return false;installed=true;styles();
    host.wrapLanding(original=>trigger()||original());
    window.__kunyangSongQuiz={config:CONFIG,startPractice:()=>{if(!active){host.phase='quiz';host.busy=true;intro(true)}},getState:()=>host.players?.[host.current]?.kunyangSongQuizState||null};
    return true;
  }
  function boot(){
    host=window.__metroHost;if(!host){setTimeout(boot,300);return}
    fetch('minigames/kunyang-song-quiz/song-data.json').then(r=>r.json()).then(data=>{bank=data.questions||[];let tries=0;const retry=()=>{if(install()||tries++>30)return;setTimeout(retry,300)};retry();});
  }
  window.addEventListener('beforeunload',clearTimer);boot();
})();
