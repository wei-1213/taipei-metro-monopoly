(function(){
  'use strict';
  const CONFIG={questionCount:3,secondsPerQuestion:10,pointsPerCorrect:100,rewardPerCorrect:1000,maxReward:3000,station:'公館'};
  let bank=[],timerId=null,deadline=0,session=0,state=null,installed=false,practiceButton=null,mainContinuation=null;
  const host=window.__metroHost;
  const q=id=>document.getElementById(id);
  const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  if(!document.getElementById('gongguanQuizStyles')){document.head.insertAdjacentHTML('beforeend',`<style id="gongguanQuizStyles">
    .quiz-head{display:flex;justify-content:space-between;align-items:center;font-weight:700;margin-bottom:8px}.quiz-head b{color:#d96b3b;font-size:1.25rem}.quiz-head b.urgent{color:#b52b38}.quiz-timebar{height:7px;background:#e9e3d5;border-radius:8px;overflow:hidden;margin-bottom:14px}.quiz-timebar i{display:block;height:100%;width:100%;background:#3c7968;transition:width .1s linear}.quiz-category{font-size:.8rem;color:#7b806d;letter-spacing:.08em}.quiz-question{font-size:1.18rem;line-height:1.55;margin:8px 0 14px}.quiz-options{display:grid;gap:9px}.quiz-option{width:100%;text-align:left;border:1px solid #d8dcca;background:#fffdf6;border-radius:12px;padding:11px 13px;color:#26483f;cursor:pointer;font:inherit;transition:.15s}.quiz-option:hover:not(:disabled),.quiz-option:focus-visible{border-color:#3c7968;background:#edf6ef;transform:translateY(-1px)}.quiz-option:disabled{cursor:default;opacity:.8}.quiz-option.quiz-correct{background:#dff3df;border-color:#4d9b5e;color:#1f6b34;font-weight:700}.quiz-option.quiz-wrong{background:#fde5e1;border-color:#d66a5c;color:#9c3026}.quiz-feedback{margin-top:14px;padding:10px 12px;border-radius:10px;background:#f6f1e7}.quiz-feedback.is-correct{background:#eaf6e9}.quiz-feedback.is-wrong{background:#fff0ec}.quiz-feedback p{margin:5px 0}.quiz-feedback small{line-height:1.5}.quiz-abandon{margin-top:12px}.quiz-result{text-align:center}.quiz-result strong{display:block;font-size:3rem;color:#2e6b5b;line-height:1.1}.quiz-result-label{font-weight:700}.quiz-reward{font-size:1.1rem}.quiz-reward.practice{color:#7b806d;font-size:.95rem}.quiz-note{color:#777d70;font-size:.9rem;line-height:1.5}
  </style>`)}
  function shuffle(list){const copy=[...list];for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}return copy}
  function clearTimer(){if(timerId!==null){clearInterval(timerId);timerId=null}}
  function restoreHostAfterPractice(){if(window.__gongguanQuizOriginalPhase!==undefined){host.phase=window.__gongguanQuizOriginalPhase;host.busy=window.__gongguanQuizOriginalBusy;delete window.__gongguanQuizOriginalPhase;delete window.__gongguanQuizOriginalBusy}host.updateUI?.()}
  function closeQuiz(){clearTimer();session++;state=null;window.__gongguanQuizActive=false;restoreHostAfterPractice();document.getElementById('overlay')?.classList.add('hidden')}
  function render(html,closable){window.dialog('公館｜知識快問快答',html,'GONGGUAN QUIZ',closable);q('closeDialog')?.classList.toggle('hidden',!closable)}
  function intro(mode){
    const isPractice=mode==='practice';
    render(`<p><b>單人限時挑戰</b></p><p>總共 ${CONFIG.questionCount} 題，每題有 ${CONFIG.secondsPerQuestion} 秒作答時間，每答對一題可獲得 $${CONFIG.rewardPerCorrect.toLocaleString()}，最高 $${CONFIG.maxReward.toLocaleString()}。</p>${isPractice?'<p class="quiz-note">練習模式不影響主遊戲，可隨時放棄。</p>':''}<button class="primary" id="quizStart">開始挑戰</button>${isPractice?'<button class="secondary" id="quizBack">返回遊戲</button>':''}`,isPractice);
    q('quizStart').onclick=()=>start(mode);
    if(q('quizBack'))q('quizBack').onclick=()=>{const continuation=!isPractice?mainContinuation:null;mainContinuation=null;closeQuiz();continuation?.()};
  }
  function prepareQuestions(){return shuffle(bank).slice(0,CONFIG.questionCount).map(item=>{const pairs=item.options.map((text,index)=>({text,index}));const options=shuffle(pairs);return {...item,options,answer:options.findIndex(option=>option.index===item.answer)}})}
  function start(mode){
    if(!bank.length){host.toast?.('題庫尚未載入，請稍候再試');return}
    clearTimer();session++;state={mode,questions:prepareQuestions(),index:0,score:0,correct:0,locked:false,answered:false};window.__gongguanQuizActive=true;
    if(mode==='main'){window.__gongguanQuizOriginalPhase=host.phase;window.__gongguanQuizOriginalBusy=host.busy;host.phase='quiz';host.busy=true;host.updateUI?.()}
    showQuestion();
  }
  function showQuestion(){
    clearTimer();if(!state||state.index>=state.questions.length){finish();return}state.locked=false;state.answered=false;const item=state.questions[state.index],token=session;
    render(`<div class="quiz-head"><span>第 ${state.index+1} / ${state.questions.length} 題</span><b id="quizTime">${CONFIG.secondsPerQuestion}</b></div><div class="quiz-timebar"><i id="quizTimebar"></i></div><p class="quiz-category">${item.category}</p><h3 class="quiz-question">${item.question}</h3><div class="quiz-options">${item.options.map((option,index)=>`<button class="quiz-option" data-quiz-option="${index}">${String.fromCharCode(65+index)}. ${option.text}</button>`).join('')}</div>${state.mode==='practice'?'<button class="secondary quiz-abandon" id="quizAbandon">放棄挑戰</button>':''}`,false);
    document.querySelectorAll('[data-quiz-option]').forEach(button=>button.onclick=()=>answer(Number(button.dataset.quizOption),token));
    if(q('quizAbandon'))q('quizAbandon').onclick=()=>{if(state&&!state.answered){state.locked=true;clearTimer();finish(true)}};
    deadline=Date.now()+CONFIG.secondsPerQuestion*1000;
    timerId=setInterval(()=>{if(!state||token!==session){clearTimer();return}const left=Math.max(0,deadline-Date.now()),seconds=Math.ceil(left/1000);if(q('quizTime'))q('quizTime').textContent=String(seconds);if(q('quizTimebar'))q('quizTimebar').style.width=(left/(CONFIG.secondsPerQuestion*1000)*100)+'%';if(seconds<=3)q('quizTime')?.classList.add('urgent');if(left<=0){clearTimer();answer(null,token)}},100);
  }
  function answer(choice,token){
    if(token!==session||!state||state.locked||state.answered)return;state.locked=true;state.answered=true;clearTimer();const item=state.questions[state.index],isCorrect=choice===item.answer;if(isCorrect){state.correct++;state.score+=CONFIG.pointsPerCorrect}window.SFX?.(isCorrect?'correct':'wrong');document.querySelectorAll('[data-quiz-option]').forEach((button,index)=>{button.disabled=true;button.classList.toggle('quiz-correct',index===item.answer);button.classList.toggle('quiz-wrong',choice===index&&index!==item.answer)});const result=choice===null?'時間到！':isCorrect?'答對了！':'答錯了';q('dialogBody').insertAdjacentHTML('beforeend',`<div class="quiz-feedback ${isCorrect?'is-correct':'is-wrong'}"><b>${result}</b><p>正確答案：${item.options[item.answer].text}</p><small>${item.explanation}</small></div><button class="primary" id="quizNext">${state.index+1===state.questions.length?'查看結果':'下一題'}</button>`);q('quizNext').onclick=()=>{state.index++;showQuestion()};
  }
  function finish(abandoned=false){
    clearTimer();if(!state)return;const finishedState=state;if(!abandoned)window.SFX?.(finishedState.correct>0?'win':'lose');state=null;let reward=0;if(!abandoned&&finishedState.mode==='main'){reward=Math.min(finishedState.correct*CONFIG.rewardPerCorrect,CONFIG.maxReward);const player=host.players?.[host.current];if(player){const settled=host.grantReward?host.grantReward(reward,'公館問答獎金'):{amount:reward};reward=settled.amount;host.updateUI?.();host.saveGame?.()}}
    const practice=finishedState.mode==='practice';window.__gongguanQuizActive=false;if(practice)restoreHostAfterPractice();else{host.busy=false;host.phase='done';host.updateUI?.();host.saveGame?.()}
    render(`<div class="quiz-result"><p class="quiz-result-label">${abandoned?'挑戰已放棄':'挑戰完成'}</p><span>答對</span><strong>${finishedState.correct}<small> / ${finishedState.questions.length}</small></strong><span>題</span>${practice?'<p class="quiz-reward practice">練習模式不影響主遊戲</p>':`<p class="quiz-reward">本次獲得 <b>$ ${reward.toLocaleString()}</b></p>`}</div>${practice?'<button class="primary" id="quizRetry">再次挑戰</button>':''}<button class="${practice?'secondary':'primary'}" id="quizReturn">${practice?'返回遊戲':'返回主遊戲'}</button>`,practice);
    if(q('quizRetry'))q('quizRetry').onclick=()=>start(finishedState.mode);q('quizReturn').onclick=()=>{const continuation=!practice?mainContinuation:null;mainContinuation=null;closeQuiz();if(continuation)continuation();else if(!practice){host.phase='done';host.busy=false;host.updateUI?.()}};
  }
  function triggerMain(continuation){if(!host.players?.[host.current]||host.players[host.current].bankrupt)return false;const player=host.players[host.current],key=`${host.round}:${host.current}:${player.pos}`;if(player.gongguanQuizHandled===key)return false;player.gongguanQuizHandled=key;mainContinuation=continuation;intro('main');return true}
  function install(){if(installed||!host?.wrapLanding||!host.nodes?.length)return false;installed=true;host.wrapLanding(originalLanding=>{const player=host.players?.[host.current],name=player&&host.nodes[player.pos]?.name;if(name===CONFIG.station&&!window.__gongguanQuizActive){if(triggerMain(originalLanding))return true}return originalLanding()});practiceButton=document.createElement('button');practiceButton.id='gongguanQuizPractice';practiceButton.textContent='公館問答';practiceButton.title='獨立練習公館知識快問快答';practiceButton.onclick=()=>intro('practice');document.querySelector('.header-actions')?.insertBefore(practiceButton,document.querySelector('#help'));window.__gongguanQuiz={config:CONFIG,startPractice:()=>intro('practice'),getState:()=>state};return true}
  function load(){fetch('minigames/gongguan-quiz/quiz-data.json').then(response=>response.json()).then(data=>{bank=Array.isArray(data.questions)?data.questions:[];let tries=0;const retry=()=>{if(install()||tries++>30)return;setTimeout(retry,300)};retry()}).catch(()=>host.toast?.('公館問答題庫載入失敗'))}
  window.addEventListener('beforeunload',clearTimer);load();
})();
