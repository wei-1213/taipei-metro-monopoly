// 北捷大富翁音效：全部用 Web Audio 即時合成，不需要音效檔。
// window.SFX(name, ...args)：start（開始遊戲）、roll（骰子滾動）、land（骰子落定）、walk（走一站的腳步）、arrive（抵達）、
// gain（拿到錢）、buy（買地、蓋房、蓋設施、買道具）、pay（付過路費等扣錢）、card（機會命運）、event（事件格／遊戲格）、
// win / lose（小遊戲勝負）、hospital、jail、finale（結束排名）、correct / wrong（問答）、tick（最後 3 秒倒數）、hit（格鬥）。
// 抵達類型、住院入獄、倒數、排名由本檔自動偵測；勝負、答題、打擊由各小遊戲呼叫。
// 音效開關沿用 app.js 的 sound 變數；預設開啟（展示模式預設關閉），選擇會記在 localStorage 'metro-sound'。
(function () {
  const KEY = 'metro-sound';
  const demo = new URLSearchParams(location.search).get('demo') === '1';
  let pref = null; try { pref = localStorage.getItem(KEY); } catch {}
  sound = demo ? false : pref !== 'off';
  const btn = document.getElementById('sound');
  const label = () => { if (!btn) return; btn.textContent = sound ? '♫ 音效開' : '♫ 音效關'; btn.setAttribute('aria-label', sound ? '關閉音效' : '開啟音效'); };
  label();
  if (btn) btn.onclick = () => { sound = !sound; try { localStorage.setItem(KEY, sound ? 'on' : 'off'); } catch {} label(); if (sound) play('arrive'); };

  let ctx = null, master = null, noiseBuf = null;
  function init() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return true; }
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14; comp.ratio.value = 4;
      master = ctx.createGain(); master.gain.value = 1;
      master.connect(comp); comp.connect(ctx.destination);
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 0.3, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      return true;
    } catch { return false; }
  }
  // 瀏覽器要先有使用者操作才能出聲：第一次點擊時就先準備好。
  addEventListener('pointerdown', () => { if (sound) init(); }, { capture: true });

  function tone(freq, start, dur, { type = 'sine', vol = 0.3, to = null, attack = 0.005 } = {}) {
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + start;
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.02);
  }
  function noise(start, dur, { freq = 2000, q = 1, vol = 0.3, type = 'bandpass' } = {}) {
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(), t = ctx.currentTime + start;
    s.buffer = noiseBuf; f.type = type; f.frequency.value = freq; f.Q.value = q;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.003); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + dur + 0.02);
  }

  const sounds = {
    // 骰子在桌上滾：短促的木頭碰撞聲，每次音高略不同
    roll(i = 0) { const f = 1700 + Math.random() * 900; noise(0, 0.05, { freq: f, q: 1.5, vol: 1.6 }); tone(f / 3, 0, 0.05, { type: 'triangle', vol: 0.6 }); },
    // 骰子落定：一記較重的「咚」加清脆的「叩」
    land() { tone(220, 0, 0.18, { type: 'triangle', vol: 0.9, to: 140 }); noise(0, 0.08, { freq: 1300, q: 1.5, vol: 0.8 }); tone(880, 0.06, 0.14, { vol: 0.35 }); },
    // 走一站：左右兩步輕快的腳步聲（一站動畫 0.65 秒），比其他音效小一點
    walk() { [0, 0.3].forEach((s, k) => { noise(s, 0.06, { freq: k ? 900 : 750, q: 2.5, vol: 0.24, type: 'bandpass' }); tone(k ? 170 : 150, s, 0.07, { type: 'sine', vol: 0.16, to: 90 }); }); },
    // 抵達：上揚的兩音「叮咚」
    arrive() { tone(784, 0, 0.18, { type: 'triangle', vol: 0.3 }); tone(1175, 0.11, 0.3, { type: 'triangle', vol: 0.3 }); },
    // 拿到錢：金幣「叮鈴」
    gain() { tone(1319, 0, 0.12, { type: 'square', vol: 0.11 }); tone(1976, 0.07, 0.35, { type: 'square', vol: 0.11 }); tone(1976, 0.07, 0.35, { vol: 0.26 }); },
    // 購買成功（買地、蓋房、蓋設施、買道具）：輕快上揚的三連音加一點閃亮尾音
    buy() { [659, 880, 1319].forEach((f, k) => tone(f, k * 0.065, 0.16, { type: 'triangle', vol: 0.3 })); tone(2637, 0.2, 0.3, { vol: 0.09 }); },
    // 開始遊戲：像列車進站的四音上行旋律
    start() { [523, 659, 784, 1047].forEach((f, k) => tone(f, k * 0.11, k === 3 ? 0.45 : 0.16, { type: 'triangle', vol: 0.25 })); tone(1568, 0.33, 0.45, { vol: 0.07 }); },
    // 付錢：往下滑的兩音
    pay() { tone(523, 0, 0.14, { type: 'triangle', vol: 0.3 }); tone(392, 0.1, 0.24, { type: 'triangle', vol: 0.3, to: 330 }); },
    // 機會命運：翻牌的「唰」＋輕輕一聲「啪」
    card() { noise(0, 0.22, { freq: 1200, q: 0.8, vol: 0.5, type: 'highpass' }); noise(0.18, 0.05, { freq: 2500, q: 2, vol: 0.6 }); tone(1047, 0.2, 0.15, { type: 'triangle', vol: 0.18 }); },
    // 進入事件格：亮晶晶的「叮～」上行
    event() { [1047, 1319, 1568, 2093].forEach((f, k) => tone(f, k * 0.06, 0.5, { vol: 0.14 })); },
    // 小遊戲成功：短短的勝利號角
    win() { [784, 1047, 1319].forEach((f, k) => tone(f, k * 0.09, 0.14, { type: 'square', vol: 0.09 })); tone(1568, 0.27, 0.5, { type: 'square', vol: 0.09 }); tone(1568, 0.27, 0.5, { type: 'triangle', vol: 0.22 }); },
    // 小遊戲失敗：洩氣的「噗嗚～」
    lose() { tone(392, 0, 0.22, { type: 'triangle', vol: 0.24, to: 370 }); tone(311, 0.2, 0.5, { type: 'triangle', vol: 0.24, to: 196 }); },
    // 送醫院：救護車「嗚咿」兩聲，短而可愛
    hospital() { [0, 0.24].forEach(s => { tone(960, s, 0.12, { type: 'triangle', vol: 0.24 }); tone(770, s + 0.12, 0.12, { type: 'triangle', vol: 0.24 }); }); },
    // 進監獄：鐵門「鏘」一聲
    jail() { noise(0, 0.05, { freq: 3000, q: 1, vol: 0.5, type: 'highpass' }); [415, 1103, 1661].forEach(f => tone(f, 0, 0.6, { vol: f < 500 ? 0.22 : 0.1 })); tone(110, 0, 0.18, { type: 'triangle', vol: 0.4, to: 70 }); },
    // 遊戲結束排名：比開場長一點的慶祝旋律
    finale() { [[523, 0], [659, 0.12], [784, 0.24], [1047, 0.36], [784, 0.6], [1047, 0.72]].forEach(([f, s], k) => tone(f, s, k === 5 ? 0.9 : 0.2, { type: 'triangle', vol: 0.22 })); tone(1568, 0.72, 0.9, { vol: 0.08 }); tone(2093, 0.84, 0.8, { vol: 0.06 }); },
    // 問答答對／答錯
    correct() { tone(988, 0, 0.1, { vol: 0.28 }); tone(1319, 0.08, 0.25, { vol: 0.28 }); },
    wrong() { tone(165, 0, 0.28, { type: 'square', vol: 0.18 }); tone(156, 0, 0.28, { type: 'triangle', vol: 0.7 }); },
    // 最後 3 秒倒數「滴」，最後一秒音高高一點
    tick(last) { tone(last ? 1568 : 1175, 0, 0.09, { type: 'triangle', vol: 0.75 }); },
    // 格鬥打擊：命中是悶悶的「啪」，被防禦是較輕的「叩」；會很頻繁，所以比其他音效小
    hit(blocked) { if (blocked) { noise(0, 0.05, { freq: 2400, q: 3, vol: 0.6 }); return; } noise(0, 0.08, { freq: 600, q: 0.8, vol: 0.8, type: 'lowpass' }); tone(140, 0, 0.1, { type: 'triangle', vol: 0.5, to: 60 }); },
  };
  let lastAt = {}, hushMoneyUntil = 0, holdMoneyUntil = 0;
  function play(name, ...args) {
    if (!sound || !sounds[name] || !init()) return;
    if (window.__sfxDebug) window.__sfxDebug.push(name); // 測試用：設成陣列就會記錄播放了哪些音效
    const now = performance.now(); if (!['roll', 'hit', 'tick'].includes(name) && now - (lastAt[name] || 0) < 120) return; lastAt[name] = now;
    // 小遊戲勝負音效之後的 2 秒內，不再疊加拿錢／付錢聲
    if (name === 'win' || name === 'lose') hushMoneyUntil = now + 2000;
    if (name === 'finale') hushMoneyUntil = now + 4000; // 結算時的最後一次發薪不要蓋過結束旋律
    if (name === 'arrive') { const extra = arrivalExtra(); if (extra) { holdMoneyUntil = now + 650; setTimeout(() => play(extra), 350); } }
    try { sounds[name](...args); } catch {}
  }
  window.SFX = play;

  // 抵達時依車站類型，稍後補一個音效：機會命運翻牌、事件格／小遊戲格叮～（醫院、監獄由下方狀態偵測）
  // 站名在抵達當下就決定，因為機會卡可能馬上把玩家傳送走；期間的金錢音效延後，排在這個音效之後。
  const MINIGAME_STATIONS = ['公館', '劍潭', '昆陽', '動物園', '大橋頭', '臺北小巨蛋'];
  const EVENT_STATIONS = ['新北產業園區', '關渡', '市政府', '中和', '內湖', '板橋', '松山機場'];
  function arrivalExtra() {
    try {
      const name = nodes[players[current].pos].name, type = window.EVENT_DATA?.getStationType?.(name);
      if (type === 'chance') return 'card';
      if (MINIGAME_STATIONS.includes(name) || EVENT_STATIONS.includes(name) || window.SPECIAL_EVENTS?.stations?.[name]) return 'event';
    } catch {}
    return null;
  }

  // 最後 3 秒倒數：各限時小遊戲的秒數欄位
  const TIMER_IDS = ['quizTime', 'songTime', 'workTime', 'ticketTime', 'butterflyTime'];
  const lastShown = {};
  setInterval(() => {
    for (const id of TIMER_IDS) {
      const el = document.getElementById(id), v = el && el.offsetParent !== null ? parseInt(el.textContent, 10) : NaN;
      if (v !== lastShown[id] && v >= 1 && v <= 3) play('tick', v === 1);
      lastShown[id] = v;
    }
  }, 100);

  // 遊戲結束排名視窗
  let lastEyebrow = '';
  setInterval(() => {
    const el = document.getElementById('dialogEyebrow'), overlay = document.getElementById('overlay');
    const now = el && overlay && !overlay.classList.contains('hidden') ? el.textContent : '';
    if (now === 'FINAL RANKING' && lastEyebrow !== now) play('finale');
    lastEyebrow = now;
  }, 200);

  // 金錢變化音效：比對每位玩家的現金，增加放「叮鈴」、減少放付錢聲。
  // 錢變少、但同時多了土地／房子／設施等級／道具，就是「買東西」，放購買音效。
  // 開新局或讀檔（玩家名單改變）時只更新基準，不出聲。
  let base = null, assets = null, stays = null, roster = '', rebase = false;
  window.SFX.rebase = () => { rebase = true; };
  function assetScore(i) {
    let s = 0;
    try { for (const st of Object.values(typeof propertyState === 'object' && propertyState || {})) if (st && st.owner === i) s += 1 + (Number(st.houses) || 0); } catch {}
    try { for (const st of Object.values(typeof facilityState === 'object' && facilityState || {})) if (st && st.owner === i) s += 1 + (Number(st.level) || 0); } catch {}
    try { for (const n of Object.values(players[i].items || {})) s += Number(n) || 0; } catch {}
    return s;
  }
  setInterval(() => {
    if (typeof players === 'undefined' || !Array.isArray(players)) return;
    const key = players.map(p => p.name).join('|') + '#' + players.length;
    if (performance.now() < holdMoneyUntil) return; // 先讓抵達音效播完，金錢變化留到下一次比對
    const cash = players.map(p => p.money), owned = players.map((_, i) => assetScore(i));
    const stay = players.map(p => [Number(p.hospitalTurns) || 0, Number(p.jailTurns) || 0]);
    if (!base || key !== roster || rebase) { base = cash; assets = owned; stays = stay; roster = key; rebase = false; return; }
    // 住院／入獄：回合數從 0 變成大於 0
    if (stay.some((s, i) => s[1] > 0 && !(stays[i]?.[1] > 0))) play('jail');
    else if (stay.some((s, i) => s[0] > 0 && !(stays[i]?.[0] > 0))) play('hospital');
    stays = stay;
    let up = false, down = false, bought = false;
    cash.forEach((c, i) => { if (c > base[i]) up = true; else if (c < base[i]) { down = true; if (owned[i] > assets[i]) bought = true; } });
    base = cash; assets = owned;
    if (performance.now() < hushMoneyUntil) return;
    if (bought) play('buy'); else if (up && !down) play('gain'); else if (down) play('pay');
  }, 150);
})();
