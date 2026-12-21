// 展示影片用的自動播放模式：只在網址加上 ?demo=1 時啟動，不影響正常遊戲。
// 播放前會先備份原本的存檔（metro-board-v1），播完自動還原。
(function () {
  const params = new URLSearchParams(location.search);
  if (params.get('demo') !== '1') return;

  const KEY = 'metro-board-v1', BACKUP = 'metro-demo-backup';
  // ?demo=1&only=5 只播事件段；only=1,5 播一般土地和事件。0＝開場與規則、1～6＝各段、7＝結尾與排行榜
  const ONLY = params.get('only') ? params.get('only').split(',').map(Number).filter(n => n >= 0 && n <= 7) : null;
  try {
    if (localStorage.getItem(BACKUP) === null) localStorage.setItem(BACKUP, localStorage.getItem(KEY) ?? '__none__');
    localStorage.removeItem(KEY);
    localStorage.setItem('metro-theme', 'pastel');
  } catch {}

  // 錄影配使用者配音時，如果展示比舊版慢了（lagMs），就把之後較長的等待稍微縮短追回來（每次最多縮 35%）
  let lagMs = 0;
  const takeLag = ms => { if (lagMs <= 0 || ms < 300) return 0; const k = Math.min(lagMs, ms * 0.35); lagMs -= k; return k; };
  const sleep = ms => new Promise(r => setTimeout(r, ms - takeLag(ms)));
  const g = name => window.eval(name); // 讀取 app.js 的全域 let 變數
  const timeline = [];
  let t0 = 0;
  const stamp = label => { const s = ((performance.now() - t0) / 1000).toFixed(1); timeline.push(`${s}s ${label}`); console.log('[demo]', s + 's', label); };

  // ---------- 畫面元件：字幕、過場、資訊面板 ----------
  const css = `
  #demoSub{position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:100005;max-width:min(1180px,86vw);padding:14px 30px;border-radius:18px;background:rgba(24,36,52,.84);color:#fff;font:800 clamp(20px,2vw,32px)/1.45 "Noto Sans TC","Microsoft JhengHei",system-ui;text-align:center;letter-spacing:.02em;white-space:pre-line;box-shadow:0 10px 30px #0004;transition:opacity .25s;pointer-events:none}
  #demoSub:empty{opacity:0}
  #demoCard{position:fixed;inset:0;z-index:100002;display:grid;place-items:center;background:radial-gradient(circle at 50% 40%,#fff8ea 0,#ffe6ef 45%,#dff1ff 100%);opacity:0;pointer-events:none;transition:opacity .22s}
  #demoCard.on{opacity:1}
  #demoCard .wrap{display:flex;align-items:center;gap:34px;transform:scale(.92);transition:transform .35s cubic-bezier(.2,1.4,.4,1)}
  #demoCard.on .wrap{transform:scale(1)}
  #demoCard .num{width:150px;height:150px;border-radius:50%;display:grid;place-items:center;background:var(--c,#e3007f);color:#fff;font:900 92px/1 "Arial Black",system-ui;box-shadow:0 12px 0 #0002,0 20px 40px #0003}
  #demoCard .ttl{font:900 clamp(56px,6vw,96px)/1.1 "Noto Sans TC","Microsoft JhengHei",system-ui;color:#2f3a4a}
  #demoCard .ttl small{display:block;margin-top:12px;font-size:.36em;font-weight:700;color:#6b7686}
  #demoCover{position:fixed;inset:0;z-index:100001;display:grid;place-items:center;background:#bfe0ff;opacity:0;pointer-events:none;transition:opacity .5s}
  #demoCover.on{opacity:1}
  #demoCover img{max-width:100vw;max-height:100vh;object-fit:contain}
  #demoPanel{position:fixed;left:50%;top:46%;transform:translate(-50%,-50%) scale(.96);z-index:99999;min-width:min(760px,80vw);max-width:86vw;padding:34px 46px;border-radius:28px;background:#fffdf7;border:4px solid #f0d9a8;box-shadow:0 14px 0 #e9cf9a,0 30px 70px #0004;opacity:0;pointer-events:none;transition:opacity .3s,transform .3s;font-family:"Noto Sans TC","Microsoft JhengHei",system-ui;color:#2f3a4a}
  #demoPanel.on{opacity:1;transform:translate(-50%,-50%) scale(1)}
  #demoPanel h2{margin:0 0 18px;font-size:40px;font-weight:900;color:#c2185b}
  #demoPanel ol,#demoPanel ul{margin:0;padding-left:1.4em;font-size:27px;font-weight:700;line-height:1.75}
  #demoPanel li{opacity:0;transform:translateX(-10px);transition:all .35s}
  #demoPanel li.on{opacity:1;transform:none}
  #demoPanel .chars{display:flex;gap:34px;justify-content:center}
  #demoPanel .chars figure{margin:0;text-align:center;font-size:28px;font-weight:900}
  #demoPanel .chars img{height:210px;display:block;margin:0 auto 8px;filter:drop-shadow(0 8px 6px #0002)}
  #demoPanel .grid{display:grid;grid-template-columns:repeat(3,auto);gap:10px 34px;font-size:26px;font-weight:800}
  #demoPanel .grid span b{color:#7a52b8}
  #demoStart{position:fixed;inset:0;z-index:100003;display:grid;place-items:center;background:#1d2b3acc;font-family:"Noto Sans TC","Microsoft JhengHei",system-ui}
  #demoStart div{background:#fffdf7;border-radius:24px;padding:34px 44px;text-align:center;max-width:640px;color:#2f3a4a}
  #demoStart h2{margin:0 0 10px;font-size:34px}
  #demoStart p{font-size:18px;line-height:1.7;margin:8px 0}
  #demoStart button{margin-top:16px;font:900 26px system-ui;padding:14px 40px;border:0;border-radius:16px;background:#e3007f;color:#fff;cursor:pointer}
  #overlay.demo-hold{visibility:hidden!important}
  #zooRaceCountdown,#bridgeCountdown,#butterflyCountdown{display:none!important}
  body.demo-walk #dice,body.demo-walk #toast,body.demo-walk .dice-stage{visibility:hidden!important}
  .demo-hl{outline:5px solid #ff4f9a!important;outline-offset:4px;border-radius:14px;transition:outline .2s}
  `;
  document.head.insertAdjacentHTML('beforeend', `<style id="demoStyles">${css}</style>`);

  let sub, card, cover, panel;
  function buildUI() {
    document.body.insertAdjacentHTML('beforeend', `<div id="demoSub"></div><div id="demoCard"><div class="wrap"><div class="num"></div><div class="ttl"></div></div></div><div id="demoCover"><img src="assets/cover-v2.png" alt="北捷大富翁"></div><div id="demoPanel"></div>`);
    sub = document.getElementById('demoSub'); card = document.getElementById('demoCard'); cover = document.getElementById('demoCover'); panel = document.getElementById('demoPanel');
  }
  // 字幕太長會變兩行：在最接近中間的逗號／分號／冒號後面先換行
  const wrapSub = text => {
    if (!text || text.length <= 20 || text.includes('\n')) return text || '';
    let best = -1;
    for (let k = 0; k < text.length - 2; k++) if ('，；：'.includes(text[k]) && (best < 0 || Math.abs(k - text.length / 2) < Math.abs(best - text.length / 2))) best = k;
    return best > 3 ? text.slice(0, best + 1) + '\n' + text.slice(best + 1) : text;
  };
  const say = text => { sub.textContent = wrapSub(text); if (text) { stamp('字幕：' + text); window.__demoVoice?.(text); } };
  async function section(num, title, small, color) {
    card.querySelector('.num').textContent = num;
    card.querySelector('.num').style.setProperty('--c', color);
    card.querySelector('.ttl').innerHTML = `${title}<small>${small}</small>`;
    say(''); stamp(`過場 ${num} ${title}`); window.__demoVoice?.('sec:' + num);
    card.classList.add('on'); await sleep(1050); card.classList.remove('on'); await sleep(250);
  }
  async function showPanel(html, steps = 0, stepMs = 0) {
    panel.innerHTML = html; panel.classList.add('on'); await sleep(250);
    const lis = [...panel.querySelectorAll('li')];
    for (const li of lis) { li.classList.add('on'); if (stepMs) await sleep(stepMs); }
  }
  const hidePanel = async () => { panel.classList.remove('on'); await sleep(300); };

  // ---------- 遊戲操作 ----------
  const $ = id => document.getElementById(id);
  const node = name => g('nodes').find(n => n.name === name);
  const overlayOpen = () => !$('overlay').classList.contains('hidden');
  const click = id => { const el = $(id); if (el) el.click(); return !!el; };
  const clickPrimary = () => { const b = [...document.querySelectorAll('#dialogBody button.primary')].find(x => x.offsetParent && !x.disabled); if (b) b.click(); return !!b; };
  async function waitFor(fn, ms = 6000) { const end = performance.now() + ms; while (performance.now() < end) { if (fn()) return true; await sleep(80); } return false; }
  function reset() { window.eval('busy=false;phase="done";remaining=0'); }
  function closeDialog() { $('overlay').classList.add('hidden'); reset(); }
  function focusOn(name, z) { const n = node(name); if (!n) return; window.eval('setFollow(false)'); window.centerAt(n.x, n.y, z ?? Math.max(g('zoom'), .95)); }
  function place(i, name) {
    const n = node(name);
    window.eval(`current=${i};busy=false;phase="ready";remaining=0`);
    const p = g('players')[i];
    Object.assign(p, { pos: n.id, bankrupt: false, routeLine: null, direction: null, previousStation: null, routeChoiceUsed: false, routeBranches: {}, jailTurns: 0, hospitalTurns: 0, hotelTurns: 0, stuckTurns: 0 });
    window.eval('draw();updateUI()'); window.selectStation(n.id); focusOn(name);
  }
  async function land(i, name, wait = 1300) {
    place(i, name); window.eval('phase="done"');
    window.processLanding();
    await waitFor(overlayOpen, 8000); await sleep(wait);
  }
  // 擲骰走路：prefer 依序是遇到選路時要選的下一站
  async function walk(i, from, steps, prefer = [], pause = 0) {
    place(i, from); window.eval('setFollow(true)');
    // pause：抵達後先把視窗藏一下，讓觀眾看到角色停在站上
    if (pause) $('overlay').classList.add('demo-hold');
    g('players')[i].nextSteps = steps;
    await sleep(pause ? 150 : 500);
    // 走過去的示範：跳過擲骰動畫（骰子轉動 65ms×9 直接略過，骰子與「擲出幾點」提示先藏起來）
    const realTimeout = window.setTimeout;
    if (pause) { document.body.classList.add('demo-walk'); window.setTimeout = (fn, ms, ...a) => realTimeout(fn, ms === 65 ? 0 : ms, ...a); }
    $('roll').click();
    if (pause) realTimeout(() => { window.setTimeout = realTimeout; }, 80);
    let k = 0;
    const end = performance.now() + 15000;
    while (performance.now() < end) {
      const opts = [...document.querySelectorAll('[data-move-option]')].filter(x => x.offsetParent);
      if (opts.length) {
        await sleep(650);
        const want = prefer[k++];
        (opts.find(b => want && b.textContent.includes(want)) || opts[0]).click();
      }
      if (!g('busy') && g('phase') !== 'moving' && ![...document.querySelectorAll('[data-move-option]')].some(x => x.offsetParent)) break;
      await sleep(100);
    }
    await waitFor(overlayOpen, 4000);
    window.setTimeout = realTimeout;
    if (pause) { await sleep(pause); $('overlay').classList.remove('demo-hold'); document.body.classList.remove('demo-walk'); }
  }
  // 從隔壁站走一步到目標站，先看到角色走過去、停在站上，再跳出視窗
  async function arrive(i, target, from, wait = 900) {
    await walk(i, from, 1, [target], 900);
    if (g('nodes')[g('players')[i].pos]?.name !== target) { closeDialog(); await land(i, target, wait); return; }
    await sleep(wait);
  }
  // 小遊戲開始的 3、2、1 倒數：按下開始後建立的第一個計時器就是倒數，讓它瞬間跑完
  function skipCountdown(startId) {
    const realInterval = window.setInterval;
    window.setInterval = (fn, ms, ...a) => { window.setInterval = realInterval; return realInterval(fn, 1, ...a); };
    click(startId);
    setTimeout(() => { window.setInterval = realInterval; }, 60);
  }
  async function typeInto(id, text, delay = 140) {
    const el = $(id); if (!el) return; el.focus(); el.value = '';
    for (const ch of text) { el.value += ch; el.dispatchEvent(new Event('input', { bubbles: true })); await sleep(delay); }
  }

  // 抓小巨蛋驗證碼畫在 canvas 上的字
  let captcha = [];
  const origFill = CanvasRenderingContext2D.prototype.fillText;
  CanvasRenderingContext2D.prototype.fillText = function (text, ...rest) { if (this.canvas?.id === 'ticketCaptchaImage') captcha.push(text); return origFill.call(this, text, ...rest); };

  // ---------- 劇本 ----------
  async function startGame() {
    await waitFor(() => [...document.querySelectorAll('button')].some(b => b.textContent.includes('4 人')), 10000);
    [...document.querySelectorAll('button')].find(b => b.textContent.includes('4 人')).click(); await sleep(200);
    [...document.querySelectorAll('button')].find(b => b.textContent.includes('12 回合'))?.click(); await sleep(200);
    [...document.querySelectorAll('button')].find(b => b.textContent.trim() === '開始遊戲').click();
    await waitFor(() => g('players')?.length === 4, 5000); await sleep(800);
    closeDialog();
  }

  async function opening() {
    cover.classList.add('on');
    say('北捷大富翁：把台北捷運 120 個車站，變成一張大富翁棋盤');
    await sleep(5500);
    cover.classList.remove('on'); await sleep(400);
  }

  async function rules() {
    window.overview?.();
    say('先來看遊戲規則');
    await showPanel(`<h2>遊戲規則</h2><ol>
      <li>2～4 人輪流，每人起始現金 $20,000</li>
      <li>擲骰 1～6，沿真實捷運路線一站一站前進</li>
      <li>轉乘站、分岔站可以自己選路</li>
      <li>停下的格子觸發效果：買地、收租、事件、小遊戲</li>
      <li>每回合全員領薪水 $2,000</li>
      <li>回合結束時，總資產最多的人獲勝</li></ol>`, 0, 1500);
    await sleep(2300);
    await hidePanel();
  }

  async function mainScreen() {
    window.overview?.();
    say('棋盤就是真實北捷路網：6 條路線、120 個車站，轉乘站合併成一格');
    await sleep(4200);
    focusOn('劍潭', .72);
    say('格子用捷運路線色，地圖上還有基隆河、淡水河、摩天輪等城市地景');
    await sleep(3000);
    await showPanel(`<h2>四位角色</h2><div class="chars">
      <figure><img src="assets/characters/standing/benben-standing-v1.png">奔奔</figure>
      <figure><img src="assets/characters/standing/baobao-standing-v1.png">抱抱</figure>
      <figure><img src="assets/characters/standing/jamie-standing-v1.png">捷米</figure>
      <figure><img src="assets/characters/standing/bear-standing-v1.png">熊讚</figure></div>`);
    say('四位角色：奔奔、抱抱、捷米、熊讚');
    await sleep(3000);
    await hidePanel();
    const players = document.querySelector('.players'); players?.classList.add('demo-hl');
    say('左邊是悠遊卡風格的玩家卡，顯示現金和擁有幾格土地');
    await sleep(3000);
    players?.classList.remove('demo-hl');
    const n = node('淡水'); window.selectStation(n.id); focusOn('淡水', 1.1);
    const info = document.querySelector('.station-card, #stationCard, .info'); info?.classList.add('demo-hl');
    say('點任何車站，都能看到北捷官方紀念章和車站介紹');
    await sleep(3200);
    info?.classList.remove('demo-hl');
  }

  async function seg1() {
    await section('1', '一般土地', '購買・蓋房子・過路費', '#e3007f');
    say('擲骰前進，停在沒人買的一般土地，就可以買下來');
    await walk(0, '民權西路', 1, ['中山國小']);
    await sleep(1600); clickPrimary(); await sleep(1000);
    say('再次停在自己的土地可以蓋房子，最多蓋 3 間');
    for (let k = 0; k < 3; k++) { await land(0, '中山國小', 900); clickPrimary(); await sleep(650); }
    focusOn('中山國小', 1.5); await sleep(300);
    place(0, '民權西路'); focusOn('中山國小', 1.5);
    say('奔奔的中山國小，已經蓋滿 3 間房子');
    await sleep(1800);
    say('其他玩家踩到，就要付過路費；房子越多，過路費越貴');
    await walk(1, '民權西路', 1, ['中山國小']);
    await sleep(2600); clickPrimary(); await sleep(500); closeDialog();
  }

  async function seg2() {
    await section('2', '大型設施', '旅館・購物中心・AI 園區・遮陽傘', '#f08300');
    g('players')[0].money = 60000; window.eval('updateUI()');
    // 蓋一種、看它蓋在地上的樣子；旅館和購物中心再讓別人踩上去轉輪盤
    const build = async (station, type, text, away) => {
      say(text);
      await land(0, station, 900);
      document.querySelector(`.facility-choice[data-type="${type}"]`)?.click(); await sleep(1100);
      click('confirmFacilityBuild'); await sleep(600); closeDialog();
      place(0, away); focusOn(station, 1.5); await sleep(1600);
    };
    say('大型設施地有虛線框，可以選一種設施來蓋');
    await sleep(1200);
    await build('府中', 'hotel', '旅館：別人入住要付住宿費，還會被困 2～5 回合', '板橋');
    say('別人住進旅館，轉輪盤決定被困幾回合');
    await land(1, '府中', 3300); closeDialog();
    await build('忠孝新生', 'shoppingCenter', '購物中心：消費金額再乘上隨機 1～5 倍', '善導寺');
    say('別人來購物中心，轉輪盤決定消費倍率');
    await land(1, '忠孝新生', 3300); closeDialog();
    await build('中山', 'aiPark', 'AI 園區：要施工 5 回合，完工後固定收入', '北門');
    await build('南京三民', 'sunshade', '遮陽傘：花 $7,400，但什麼效果都沒有', '松山');
    say('還有兩個特殊設施：新北投溫泉會館，每回合自動收入');
    await land(0, '新北投', 1600); clickPrimary(); await sleep(700); closeDialog();
    say('小碧潭湖中女神池，每回合送一個隨機道具');
    await land(0, '小碧潭', 1600); clickPrimary(); await sleep(700); closeDialog();
  }
  async function seg3() {
    await section('3', '商店・醫院・監獄・機場', '道具也在這裡介紹', '#008659');
    say('5 個商店站可以買道具：遙控骰子、免租卡、城市飛行卡、老鼠、鮮奶…');
    await arrive(2, '西門', '北門', 600); click('openStationShop'); await sleep(1300);
    { const box = document.querySelector('#overlay .dialog'); for (let k = 0; k < 24; k++) { if (box) box.scrollTop += 22; await sleep(100); } }
    await sleep(500); closeDialog();
    say('停在醫院：住院休息 1 回合');
    await arrive(2, '臺大醫院', '中正紀念堂', 1500); closeDialog();
    say('停在土城：入獄 2 回合');
    await arrive(2, '土城', '海山', 1500); closeDialog();
    say('松山機場：強制付 $3,000，飛到任何一站');
    await arrive(2, '松山機場', '中山國中', 1300);
    const sel = $('airportTarget'); if (sel) { sel.value = String(node('淡水').id); sel.dispatchEvent(new Event('change', { bubbles: true })); }
    await sleep(500); click('airportFly'); await sleep(1800); closeDialog();
  }

  async function seg4() {
    await section('4', '機會命運', '9 個站、46 張卡', '#d39a1e');
    const ED = window.EVENT_DATA, orig = ED.getCard;
    const force = id => { ED.getCard = function () { return this.cards.find(c => c.id === id) || orig.apply(this, arguments); }; };
    say('停在機會命運站就抽一張卡，有的加錢、有的扣錢');
    force('life-metro-trivia');
    await arrive(3, '雙連', '中山', 4200);
    ED.getCard = orig;
    clickPrimary(); await sleep(300); closeDialog();
    say('有的卡還會把你傳送到別的車站');
    force('go-luzhou');
    await arrive(2, '雙連', '民權西路', 4200);
    ED.getCard = orig;
    clickPrimary(); await sleep(300); closeDialog();
    focusOn('蘆洲', 1.2);
    await sleep(1800);
  }
  async function seg5() {
    await section('5', '事件', '12 個車站專屬事件', '#8a68c4');
    await showPanel(`<h2>事件格</h2><div class="grid">
      <span>南港軟體園區</span><span>龍山寺</span><span>行天宮</span>
      <span>先嗇宮</span><span>廣慈/奉天宮</span><span>劍南路</span>
      <span>關渡</span><span>市政府</span><span>中和</span>
      <span>內湖</span><span>板橋</span><span>新北產業園區</span></div>`);
    say('12 個車站有專屬事件，每一站都不一樣');
    await sleep(2600); await hidePanel();
    const list = [
      ['龍山寺', '龍山寺、行天宮：捐香油錢拜三拜', 0],
      ['先嗇宮', '先嗇宮、廣慈：小福神附身，3 回合獎金 ×1.5', 0],
      ['關渡', '關渡：遇到大造勢', 1],
      ['市政府', '市政府：拿到讓對手停一回合的道具', 0],
      ['中和', '中和：迷失在中永和八卦陣，隨機傳送', 0],
      ['板橋', '板橋：新北歡樂耶誕城，拆聖誕禮物', 0],
    ];
    // 南港軟體園區：兩個選項都示範
    say('南港軟體園區：上班如坐牢，你決定？');
    await land(0, '南港軟體園區', 1700);
    say('選「上班」：接下來 3 回合，要在時間內打字打卡才領薪水');
    click('chooseWork'); await sleep(500); reset();
    window.eval('phase="ready"'); $('roll').click();
    await waitFor(() => $('workInput'), 3000); await sleep(400);
    const phrase = ($('dialogBody').innerText.match(/[A-Z][A-Z ]{3,}[A-Z]/) || ['HELLO BOSS'])[0];
    await typeInto('workInput', phrase, 70); await sleep(300); click('submitWork'); await sleep(1500);
    g('players')[0].workTurns = 0; closeDialog();
    say('選「坐牢」：直接被送進土城監獄');
    await land(1, '南港軟體園區', 900); click('chooseJail'); await sleep(400); closeDialog();
    focusOn('土城', 1.2); await sleep(1600);
    for (const [name, text, who] of list) {
      say(text);
      await land(who, name, 1550);
      if (name === '板橋') { click('openChristmasGift'); await sleep(1500); }
      closeDialog();
    }
    // 最後兩個：特殊人物，完整對話到拿到道具
    say('我們有時候會在車站遇到一些特殊人物');
    await sleep(1600);
    say('內湖：遇到高嘉瑜，聊完拿到「洋流飄帶（？）」');
    await land(3, '內湖', 1200);
    click('kaoyuStart'); await sleep(1000);
    for (let k = 0; k < 3; k++) { click('kaoyuReply'); await sleep(1000); }
    await sleep(1800); click('kaoyuTake'); await sleep(300); closeDialog();
    say('新北產業園區：遇到蘇巧慧，聊完拿到一張卡片');
    await land(0, '新北產業園區', 1200);
    click('newTaipeiStart'); await sleep(1100);
    click('newTaipeiReply'); await sleep(1100);
    click('newTaipeiReply'); await sleep(800);
    say('「下次一定回新北支持你！」可以選新北任一站立刻出發');
    await sleep(2600); click('newTaipeiTake'); await sleep(300); closeDialog();
  }

  async function seg6() {
    await section('6', '小遊戲', '7 款站點小遊戲', '#2f9e66');
    // 公館
    say('公館：知識快問快答，每題限時 10 秒');
    await land(0, '公館', 900); click('quizStart'); await sleep(1500);
    [...document.querySelectorAll('#dialogBody button')].find(b => /^A\./.test(b.textContent.trim()))?.click();
    await sleep(1600); closeDialog();
    // 劍南路
    say('劍南路：10 秒內抓蝴蝶，金色蝴蝶分數最高');
    const bf = window.SPECIAL_EVENTS?.butterfly, secs = bf?.seconds;
    if (bf) bf.seconds = 1.5;
    await land(2, '劍南路', 400); skipCountdown('startButterfly');
    const end = performance.now() + 9000;
    while (performance.now() < end && !$('butterflyDone')) {
      const b = document.querySelector('.butterfly-target');
      if (b) { b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); b.click(); }
      await sleep(150);
    }
    if (bf) bf.seconds = secs;
    await sleep(700); click('butterflyDone'); await sleep(200);
    document.querySelectorAll('.butterfly-target').forEach(x => x.remove());
    closeDialog();
    // 劍潭
    say('劍潭：夜市美食估價王，猜猜看多少錢');
    await land(1, '劍潭', 800); click('jiantanStart'); await sleep(900);
    const txt = $('dialogBody').textContent; const price = txt.includes('雞腿') ? '100' : '60';
    await typeInto('jiantanPrice', price, 260); await sleep(400); click('jiantanSubmit'); await sleep(1600); clickPrimary(); await sleep(200); closeDialog();
    // 昆陽
    say('昆陽：看歌詞，猜出歌手和歌名');
    await land(2, '昆陽', 800);
    let song = null;
    try { song = (await fetch('minigames/kunyang-song-quiz/song-data.json').then(r => r.json())).questions; } catch {}
    { const realRandom = Math.random, k = song ? song.findIndex(q => q.artist === '徐佳瑩') : 1; Math.random = () => (Math.max(0, k) + .5) / (song?.length || 10); click('songQuizStart'); Math.random = realRandom; }
    await sleep(900);
    try {
      const data = { questions: song || [] };
      const body = $('dialogBody').textContent.replace(/\s/g, '');
      const q = data.questions.find(x => body.includes(x.lyrics.replace(/\s/g, '').slice(0, 8))) || data.questions[0];
      await typeInto('songArtist', q.artist, 160); await typeInto('songTitle', q.title, 160);
    } catch {}
    await sleep(300); click('songSubmit'); await sleep(1500); clickPrimary(); await sleep(200); closeDialog();
    // 動物園
    say('動物園：押一隻動物賽跑，熊讚還能自己下場跑');
    await land(3, '動物園', 1200);
    const pick = [...document.querySelectorAll('#dialogBody button')].find(b => b.textContent.includes('衝衝龜'));
    pick?.click(); await sleep(500);
    // 只在展示時把賽跑動畫加速（原本固定 10 秒）
    const realNow = performance.now.bind(performance), realRaf = window.requestAnimationFrame.bind(window), base = realNow(), K = 6;
    performance.now = () => base + (realNow() - base) * K;
    window.requestAnimationFrame = cb => realRaf(ts => cb(base + (ts - base) * K));
    skipCountdown('zooStart');
    const endZoo = realNow() + 12000; while (!$('zooContinue') && realNow() < endZoo) await sleep(80);
    performance.now = realNow; window.requestAnimationFrame = realRaf; await sleep(900); click('zooContinue'); await sleep(200); closeDialog();
    // 大橋頭
    say('大橋頭：和角頭格鬥，J 出拳、K 出腳、L 防禦');
    await land(0, '大橋頭', 800); skipCountdown('bridgeStart'); await sleep(250);
    { const realDate = Date.now, d0 = realDate(); Date.now = () => d0 + (realDate() - d0) * 4;
      let k = 0; const end = performance.now() + 10000; while (!$('bridgeDone') && performance.now() < end) { const b = $(k++ % 3 === 2 ? 'bridgePunch' : 'bridgeKick'); if (b && !b.disabled) b.click(); await sleep(60); }
      Date.now = realDate; await sleep(900); click('bridgeDone'); await sleep(200); }
    closeDialog();
    // 小巨蛋
    say('臺北小巨蛋：5 秒內輸入驗證碼搶演唱會門票');
    captcha = [];
    await land(1, '臺北小巨蛋', 700); click('startTicket'); await sleep(700);
    await typeInto('ticketCaptchaInput', captcha.join(''), 170);
    const terms = $('ticketTerms'); if (terms && !terms.checked) terms.click();
    await sleep(300); click('submitTicket'); await sleep(1500); click('ticketDone'); await sleep(200); closeDialog();
  }

  // 結尾：填滿棋盤，看起來像已經玩了很多回合
  function fillBoard() {
    const nodes = g('nodes'), ps = g('players'), state = g('propertyState');
    const owners = [0, 1, 2, 3];
    let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    nodes.forEach(n => {
      const info = window.propertyInfo(n.id);
      if (!info || info.price <= 0) return;
      if (rnd() < .08) return; // 留幾格空地
      const owner = owners[Math.floor(rnd() * 4)];
      state[n.id] = { owner, houses: Math.min(3, Math.floor(rnd() * 4.2)) };
    });
    const fac = g('facilityState');
    const types = ['hotel', 'shoppingCenter', 'aiPark', 'sunshade', 'hotel', 'shoppingCenter'];
    (window.COMMERCE_DATA?.facilityStations || Object.keys(window.COMMERCE_DATA?.facilities || {})).forEach((name, k) => {
      const type = types[k % types.length];
      fac[name] = { owner: k % 4, level: 1 + (k % 3), type, constructed: true, constructionRemaining: 0, lastTurnKey: null, lastIncomeTurnKey: null };
    });
    fac['新北投'] = { owner: 2, level: 3, specialType: 'hotSpring', purchaseCount: 0 };
    fac['小碧潭'] = { owner: 1, level: 1, specialType: 'goddessPool', purchaseCount: 1 };
    const money = [38600, 27400, 45200, 19800];
    ps.forEach((p, i) => { p.money = money[i]; });
    window.eval('round=12;draw();updateUI();refreshPropertyUI();decorateFacilities?.()');
  }

  async function ending() {
    say('就這樣一回合一回合玩下去……');
    fillBoard(); window.overview?.();
    await sleep(1800);
    say('整張北捷路網，幾乎每一站都有人買下、蓋滿房子');
    { const c = window.PROPERTY_DATA?.cityCenter || { x: 1918, y: 2762 }; window.centerAt(c.x + 100, c.y - 250, .58); }
    await sleep(2200);
    { const n = node('大安'); window.centerAt(n.x + 200, n.y - 100, .58); }
    await sleep(2000);
    window.showSettlement();
    say('最後結算總資產，錢最多的人，就是北捷大富翁！');
    await sleep(4800);
    closeDialog();
    cover.classList.add('on'); say('北捷大富翁　謝謝觀看');
    await sleep(3000);
  }

  async function run() {
    buildUI();
    cover.classList.add('on');
    await startGame();
    await window.__demoBeforeT0?.(); // 錄影配使用者配音時，在這裡等配音對齊
    t0 = performance.now(); stamp('開始');
    const parts = [[opening, rules, mainScreen], [seg1], [seg2], [seg3], [seg4], [seg5], [seg6], [ending]];
    const chosen = ONLY || [0, 1, 2, 3, 4, 5, 6, 7];
    if (!chosen.includes(0)) { window.overview?.(); cover.classList.remove('on'); await sleep(700); }
    for (const k of chosen) for (const fn of parts[k] || []) await fn();
    if (ONLY && !chosen.includes(7)) { say(''); await sleep(1200); }
    stamp('結束');
    window.__demoTimeline = timeline;
    try { const b = localStorage.getItem(BACKUP); if (b !== null) { if (b === '__none__') localStorage.removeItem(KEY); else localStorage.setItem(KEY, b); localStorage.removeItem(BACKUP); } } catch {}
  }

  window.__demo = { run, walk, arrive, land, place, seg1, seg2, seg3, seg4, seg5, seg6, ending, opening, rules, mainScreen, startGame, buildUI, fillBoard, say, timeline };

  function showStart() {
    const names = ['開場與規則', '一般土地', '大型設施', '商店・醫院・監獄・機場', '機會命運', '事件', '小遊戲', '結尾與排行榜'];
    const what = ONLY ? '只播：' + ONLY.map(k => names[k]).filter(Boolean).join('、') : '約 3 分鐘自動播完';
    document.body.insertAdjacentHTML('beforeend', `<div id="demoStart"><div><h2>北捷大富翁｜展示影片模式</h2><p>1. 按 F11 讓瀏覽器全螢幕</p><p>2. 開始錄影（Win + Alt + R，或剪取工具的錄製）</p><p>3. 按下面的按鈕，${what}</p><button id="demoGo">▶ 開始播放</button></div></div>`);
    document.getElementById('demoGo').onclick = () => { document.getElementById('demoStart').remove(); run(); };
  }
  if (params.get('auto') === '1' && params.get('rec') !== '1') window.addEventListener('load', () => setTimeout(run, 800));
  // ?demo=1&rec=1：錄影模式（scripts/record-video.mjs 使用）。錄下這個分頁的畫面，配音依字幕時間播放並一起錄進去
  if (params.get('rec') === '1') {
    window.__demoRecord = async (voiceBase = 'http://localhost:4180') => {
      document.getElementById('demoStart')?.remove();
      const lines = await fetch(voiceBase + '/voice/lines.json').then(r => r.json());
      const ctx = new AudioContext({ sampleRate: 48000 }), dest = ctx.createMediaStreamDestination();
      { const hum = ctx.createOscillator(), g0 = ctx.createGain(); hum.frequency.value = 30; g0.gain.value = 0.0004; hum.connect(g0); g0.connect(dest); hum.start(); } // 幾乎聽不到的底噪，讓沒有配音的時段也持續錄到音軌
      const buffers = {};
      await Promise.all(lines.map(async l => { buffers[l.sub] = await ctx.decodeAudioData(await fetch(`${voiceBase}/voice/${String(l.id).padStart(3, '0')}.wav`).then(r => r.arrayBuffer())); }));
      let playing = null;
      // voice=user：改用使用者自己配音的影片音軌，從第 0 秒一路播到結束，中途不剪接、不跳轉。
      // 只在開頭對齊一次：配音檔播到 lead 秒時才開始跑展示（舊影片是在錄影 0.6 秒後開始跑，而配音檔比舊影片早 1.9 秒）。
      // 每句字幕和舊時間軸（/voice/old-timeline.json）的差距只記錄下來，不做修正。
      let userMedia = null;
      if (params.get('voice') === 'user') {
        const old = await fetch(voiceBase + '/voice/old-timeline.json').then(r => r.json()); // [[秒數, 標記], ...]
        const media = userMedia = new Audio(voiceBase + '/uservoice'); media.preload = 'auto'; media.crossOrigin = 'anonymous';
        await new Promise(r => { media.oncanplaythrough = r; media.onerror = r; setTimeout(r, 20000); });
        const srcNode = ctx.createMediaElementSource(media); srcNode.connect(dest); srcNode.connect(ctx.destination);
        const seen = {}; window.__voiceLog = [];
        window.__demoVoice = key => {
          const mark = key.startsWith('sec:') ? '過場 ' + key.slice(4) : '字幕：' + key;
          const n = seen[mark] = (seen[mark] || 0) + 1;
          const hit = old.filter(([, m]) => m === mark || (key.startsWith('sec:') && m.startsWith(mark + ' ')))[n - 1];
          if (!hit) return;
          const lag = (performance.now() - t0) / 1000 - hit[0];
          lagMs = Math.max(0, lag * 1000); // 落後多少就追多少（領先時不等，只記錄）
          window.__voiceLog.push([mark.slice(0, 14), +lag.toFixed(2)]);
        };
      } else
      window.__demoVoice = key => {
        const buf = buffers[key]; if (!buf) return;
        if (playing) { const p = playing; p.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.05); setTimeout(() => { try { p.src.stop(); } catch {} }, 300); }
        const src = ctx.createBufferSource(), gain = ctx.createGain(); src.buffer = buf; gain.gain.value = 1.15;
        src.connect(gain); gain.connect(dest); gain.connect(ctx.destination); src.start();
        playing = { src, gain }; src.onended = () => { if (playing?.src === src) playing = null; };
      };
      const screen = await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: 30, width: 1920, height: 1080 }, audio: false, preferCurrentTab: true, selfBrowserSurface: 'include' });
      window.__recReady = true; while (!window.__recGo) await sleep(100); // 讓錄影程式先把視窗補回 1920×1080
      const stream = new MediaStream([...screen.getVideoTracks(), ...dest.stream.getAudioTracks()]);
      const type = (params.get('fmt') === 'mp4' ? ['video/mp4;codecs=avc1.640028,mp4a.40.2'] : []).concat(['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm']).find(t => MediaRecorder.isTypeSupported(t));
      const rec = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 8e6, audioBitsPerSecond: 160e3 });
      const chunks = []; rec.ondataavailable = e => e.data.size && chunks.push(e.data);
      const stopped = new Promise(r => rec.onstop = r);
      // 配音開頭比展示早幾秒：這段先蓋上封面，不讓設定畫面露出來
      let leadCover = null;
      if (userMedia) { document.body.insertAdjacentHTML('beforeend', '<div id="recLeadCover" style="position:fixed;inset:0;z-index:100002;display:grid;place-items:center;background:#bfe0ff"><img src="assets/cover-v2.png" alt="" style="max-width:100vw;max-height:100vh;object-fit:contain"></div>'); leadCover = document.getElementById('recLeadCover'); await sleep(300); }
      let runP;
      if (userMedia) {
        // 先在封面底下把遊戲準備好（開局設定時間每次不同），停在第一句字幕前；
        // 開始錄影 → 等 vdelay 秒 → 配音從 0 秒開始播 → 配音播到 sync 秒時放行第一句字幕。這樣配音和字幕的相對位置每次都一樣
        const sync = Number(params.get('sync') || 1.25), delay = Number(params.get('vdelay') || 0);
        let release, atGate; const gate = new Promise(r => release = r), reached = new Promise(r => atGate = r);
        window.__demoBeforeT0 = () => { atGate(); return gate; };
        runP = run(); await reached;
        rec.start(1000);
        if (delay > 0) await sleep(delay * 1000); // 影片開頭先留 delay 秒（只有封面、沒有配音）
        userMedia.currentTime = 0; await userMedia.play();
        while (userMedia.currentTime < sync) await sleep(2);
        if (leadCover) setTimeout(() => leadCover.remove(), 300);
        release();
      } else { rec.start(1000); await sleep(600); }
      const tA = performance.now(), cA = ctx.currentTime;
      await (runP || run());
      if (userMedia) { while (!userMedia.ended && userMedia.currentTime < userMedia.duration - 0.05) await sleep(100); await sleep(300); } // 配音整段播完才停
      else await sleep(1500);
      rec.stop(); await stopped; screen.getTracks().forEach(t => t.stop());
      const blob = new Blob(chunks, { type });
      await new Promise((ok, bad) => { const x = new XMLHttpRequest(); x.open('POST', voiceBase + '/upload?ext=' + (type.includes('mp4') ? 'mp4' : 'webm')); x.onload = ok; x.onerror = bad; x.send(blob); });
      return { type, bytes: blob.size, timeline: window.__demoTimeline, voiceLog: window.__voiceLog, wallSec: (performance.now() - tA) / 1000, audioSec: ctx.currentTime - cA, ctxState: ctx.state, viewport: innerWidth + 'x' + innerHeight };
    };
  }
  else window.addEventListener('load', () => setTimeout(showStart, 600));
})();
