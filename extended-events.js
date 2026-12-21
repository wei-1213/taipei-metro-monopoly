(function () {
  function boot() {
    const host = window.__metroHost;
    if (!host || !host.players?.length || !host.nodes?.length || !window.COMMERCE_DATA) { setTimeout(boot, 300); return; }
    if (window.__extendedEventsReady) return;
    window.__extendedEventsReady = true;
    const $ = id => document.getElementById(id), players = new Proxy({}, { get(_, prop) { const list = host.players || []; const value = list[prop]; return typeof value === 'function' ? value.bind(list) : value; }, set(_, prop, value) { host.players[prop] = value; return true; } }), nodes = host.nodes;
    const images = window.SPECIAL_EVENTS?.images || {};
    const station = { guandu:'\u95dc\u6e21', city:'\u5e02\u653f\u5e9c', zhonghe:'\u4e2d\u548c', nanruan:'\u5357\u6e2f\u8edf\u9ad4\u5712\u5340', neihu:'\u5167\u6e56', ticket:'\u81fa\u5317\u5c0f\u5de8\u86cb', banqiao:nodes.find(n => n.codes?.includes('BL07'))?.id ?? nodes.find(n => n.name === '\u677f\u6a4b')?.id };
    const eventItems = window.COMMERCE_DATA.shopItems.filter(i => i.obtainable === 'event');
    if (eventItems.length) { window.COMMERCE_DATA.eventItems = [...(window.COMMERCE_DATA.eventItems || []), ...eventItems]; window.COMMERCE_DATA.shopItems = window.COMMERCE_DATA.shopItems.filter(i => i.obtainable !== 'event'); }
    const eventGoodnight = window.COMMERCE_DATA.shopItems.find(i => i.id === 'goodnight-card');
    if (eventGoodnight) { window.COMMERCE_DATA.eventItems = [...(window.COMMERCE_DATA.eventItems || []), eventGoodnight]; window.COMMERCE_DATA.shopItems = window.COMMERCE_DATA.shopItems.filter(i => i.id !== 'goodnight-card'); }
    const player = () => players[host.current], save = () => host.saveGame?.(), key = p => `${host.round}:${p.pos}`;
    players.forEach(p => { p.stuckTurns ??= 0; p.goodnightTurns ??= 0; p.items ??= {}; if (!p.startCardsGranted) { p.items['teleport-card'] = (p.items['teleport-card'] || 0) + 3; p.startCardsGranted = true; } });
    const art = (path, alt) => `<img class="special-event-image" src="${path}" alt="${alt}">`;
    const finish = () => { host.phase = 'done'; host.busy = false; save(); host.updateUI?.(); };
    const mark = p => { p.specialEventHandled = key(p); save(); };

    const previousApply = applyEventEffect;
    applyEventEffect = function (effect) {
      if (effect?.kind === 'overtime') {
        const p = player(), target = nodes.find(n => n.name === station.nanruan);
        if (target) { p.pos = target.id; p.previousStation = null; p.routeLine = null; p.direction = null; p.routeChoiceUsed = false; p.routeBranches = {}; p.allowImmediateReverse = false; p.__overtimePending = true; host.draw?.(); host.selectStation?.(target.id, true); host.updateUI?.(); save(); return '\u76f4\u63a5\u79fb\u52d5\u5230 ' + target.name; }
      }
      return previousApply(effect);
    };

    function rally() {
      const p = player(); if (p.specialEventHandled === key(p)) return true; mark(p);
      if (p.kind === 'benben' || p.kind === 'baobao') {
        const r = host.grantReward?.(2000, '\u95dc\u6e21\u9020\u52e2\u734e\u91d1') || { raw: 2000, amount: 2000, boosted: false };
        host.dialog('\u524d\u65b9\u6b63\u5728\u5927\u9020\u52e2！', `${art(images.rallyDrones || images.rally, '\u95dc\u6e21\u9020\u52e2')}<p>\u4f60\u5728\u95dc\u6e21\u9047\u5230\u6c88\u4f2f\u6d0b\u5927\u9020\u52e2，\u73fe\u5834\u4eba\u6f6e\u6eff\u6eff……</p><p><b>\u81ea\u5df1\u4eba！\u4e00\u8d77\u4e0a\u53f0！</b></p><p>\u6d3b\u52d5\u734e\u91d1：$ ${r.amount.toLocaleString()}${r.boosted ? '（\u5c0f\u798f\u795e\u5df2\u52a0\u6210）' : ''}</p><button class="primary" id="rallyDone">\u77e5\u9053\u4e86</button>`, '\u95dc\u6e21\u4e8b\u4ef6', false);
      } else { p.stuckTurns = Math.max(Number(p.stuckTurns) || 0, 1); save(); host.dialog('\u524d\u65b9\u6b63\u5728\u5927\u9020\u52e2！', `${art(images.rallyCrowd || images.rally, '\u95dc\u6e21\u9020\u52e2')}<p>\u4f60\u5728\u95dc\u6e21\u9047\u5230\u6c88\u4f2f\u6d0b\u5927\u9020\u52e2，\u73fe\u5834\u4eba\u6f6e\u6eff\u6eff……</p><p><b>\u4eba\u592a\u591a\u4e86，\u4f60\u88ab\u56f0\u5728\u4eba\u7fa4\u88e1。</b></p><p>\u63a5\u4e0b\u4f86\u81ea\u5df1\u7684 1 \u500b\u56de\u5408\u7121\u6cd5\u79fb\u52d5。</p><button class="primary" id="rallyDone">\u77e5\u9053\u4e86</button>`, '\u95dc\u6e21\u4e8b\u4ef6', false); }
      $('rallyDone').onclick = () => { finish(); host.close(); }; return true;
    }
    function goodnight() {
      const p = player(); if (p.specialEventHandled === key(p)) return true; mark(p); p.items['goodnight-card'] = (p.items['goodnight-card'] || 0) + 1; save();
      host.dialog('蔣萬安，講晚安', `${art(images.goodnight, '\u665a\u5b89\u795d\u798f\u5361')}<p>\u4f60\u4f86\u5230\u5e02\u653f\u5e9c，\u7372\u5f97\u4e00\u4efd\u7279\u5225\u7684\u795d\u798f——\u8523\u5e02\u9577\u8ddf\u4f60\u8b1b\u665a\u5b89。</p><p><b>\u5df2\u653e\u5165\u80cc\u5305：\u8523\u5e02\u9577\u8ddf\u4f60\u8b1b\u665a\u5b89 × 1</b></p><button class="primary" id="goodnightDone">\u6536\u4e0b\u9053\u5177</button>`, '\u5e02\u653f\u5e9c\u4e8b\u4ef6', false); $('goodnightDone').onclick = () => { finish(); host.close(); }; return true;
    }
    function christmas() {
      const p = player(), currentKey = key(p), pending = p.christmasEvent?.key === currentKey;
      if (p.specialEventHandled === currentKey && !pending) return true;
      if (!pending) { mark(p); p.christmasEvent = { key: currentKey, rewardId: null, settled: false }; }
      const allItems = [...(window.COMMERCE_DATA.shopItems || []), ...(window.COMMERCE_DATA.eventItems || [])];
      const pool = (window.COMMERCE_DATA.christmasGiftPool || []).map(id => allItems.find(item => item.id === id)).filter(Boolean);
      const showReward = () => {
        const item = allItems.find(entry => entry.id === p.christmasEvent.rewardId);
        if (!item) { host.toast('\u8036\u8a95\u57ce\u79ae\u7269\u6c60\u6c92\u6709\u53ef\u7528\u7269\u54c1'); finish(); return; }
        host.dialog('\u65b0\u5317\u6b61\u6a02\u8036\u8a95\u57ce', `${art(images.christmas,'\u65b0\u5317\u6b61\u6a02\u8036\u8a95\u57ce')}<div class="christmas-reward"><div class="christmas-gift-opened">✦</div><h3>\u4f60\u62c6\u5230\u4e86：${item.name}</h3><img src="${item.image || 'assets/items/teleport-card.svg'}" alt="${item.name}"><p>${item.description || ''}</p><p class="dialog-hint">\u5df2\u653e\u5165\u80cc\u5305<br>\u63a5\u4e0b\u4f86\u81ea\u5df1\u7684 2 \u500b\u56de\u5408\u539f\u5730\u505c\u7559</p></div><button class="primary" id="christmasTake">\u6536\u4e0b\u79ae\u7269，\u7e7c\u7e8c\u585e\u8eca</button>`, '\u677f\u6a4b\u4e8b\u4ef6', false);
        $('christmasTake').onclick = () => { p.christmasEvent = null; finish(); host.close(); };
      };
      const settle = () => {
        if (!p.christmasEvent.rewardId) {
          if (!pool.length) { host.toast('\u8036\u8a95\u57ce\u79ae\u7269\u6c60\u6c92\u6709\u53ef\u62bd\u53d6\u7269\u54c1'); finish(); return; }
          p.christmasEvent.rewardId = pool[Math.floor(Math.random() * pool.length)].id;
          const item = allItems.find(entry => entry.id === p.christmasEvent.rewardId);
          p.items ??= {};
          p.items[p.christmasEvent.rewardId] = (Number(p.items[p.christmasEvent.rewardId]) || 0) + 1;
          p.christmasTrafficTurns = Math.max(Number(p.christmasTrafficTurns) || 0, 2);
          p.christmasEvent.settled = true;
          save();
        }
        showReward();
      };
      if (p.christmasEvent.rewardId) { showReward(); return true; }
      host.busy = true;
      host.dialog('\u65b0\u5317\u6b61\u6a02\u8036\u8a95\u57ce', `${art(images.christmas,'\u65b0\u5317\u6b61\u6a02\u8036\u8a95\u57ce')}<p>\u6b61\u8fce\u4f86\u5230\u65b0\u5317\u6b61\u6a02\u8036\u8a95\u57ce\uff01\u9583\u4eae\u7684\u71c8\u98fe\u3001\u71b1\u9b27\u7684\u4eba\u6f6e\uff0c\u9084\u6709\u4e00\u4efd\u9001\u7d66\u4f60\u7684\u8056\u8a95\u79ae\u7269\u3002\u4e0d\u904e\u2026\u2026\u4eba\u4e5f\u592a\u591a\u4e86\u5427\uff0c\u51fa\u4e0d\u53bb\u4e86\uff01</p><p><b>\u7372\u5f97\u96a8\u6a5f\u5361\u7247\u6216\u9053\u5177\u4e00\u500b\uff0c\u63a5\u4e0b\u4f86\u81ea\u5df1\u7684\u5169\u500b\u56de\u5408\u539f\u5730\u505c\u7559\u3002</b></p><button class="primary" id="openChristmasGift">\u62c6\u958b\u8056\u8a95\u79ae\u7269</button>`, '\u677f\u6a4b\u4e8b\u4ef6', false);
      $('openChristmasGift').onclick = () => { const button = $('openChristmasGift'); if (!button) return; button.disabled = true; host.dialog('\u6253\u958b\u8056\u8a95\u79ae\u7269', `<div class="christmas-gift-animation"><div class="gift-box"><i></i><b></b></div><p>\u79ae\u7269\u958b\u555f\u4e2d\u2026\u2026</p></div>`, '\u677f\u6a4b\u4e8b\u4ef6', false); setTimeout(settle, 700); };
      return true;
    }
    function kaoyu() {
      const p = player(), itemId = 'ocean-current-ribbon';
      const resume = p.kaoyuEvent?.key === key(p);
      if (p.specialEventHandled === key(p) && !resume) return true;
      if (!resume) { mark(p); p.kaoyuEvent = { key: key(p), step: 0, awarded: false }; }
      const rounds = [
        { line: '\u53f0\u5317\u9806\u8d77\u4f86', reply: '：\u7f8e\u611f\u5c31\u6703\u81ea\u7136\u4f86' },
        { line: '\u628a\u5361\u4f4f\u7684\u90fd\u89e3\u958b', reply: '：\u53f0\u5317' },
        { line: '\u53f0\u5317', reply: '：\u53f0\u5317\uff5e' }
      ];
      const scene = body => `<div class="kaoyu-otome-scene"><div class="kaoyu-portrait-wrap">${art(images.kaoyu, '\u9ad8\u5609\u745c')}<span class="kaoyu-sparkle sparkle-one">✦</span><span class="kaoyu-sparkle sparkle-two">✦</span></div><div class="kaoyu-stage-panel">${body}</div></div>`;
      const grant = () => {
        if (!p.kaoyuEvent.awarded) { p.items[itemId] = (Number(p.items[itemId]) || 0) + 1; p.kaoyuEvent.awarded = true; save(); }
        host.dialog('\u7372\u5f97\u7d00\u5ff5\u9053\u5177', scene(`<div class="kaoyu-item-reward"><img src="${images.oceanRibbon}" alt="\u6d0b\u6d41\u98c4\u5e36\uff08\uff1f\uff09"><h3>\u7372\u5f97：\u6d0b\u6d41\u98c4\u5e36\uff08\uff1f\uff09</h3><p>\u4e00\u689d\u6d0b\u6d41\u98c4\u5e36\uff08\uff1f\uff09\u53f0\u5317\u9806\u8d77\u4f86</p></div><button class="primary" id="kaoyuTake">\u6536\u4e0b</button>`), '\u5167\u6e56\u4e8b\u4ef6', false);
        $('kaoyuTake').onclick = () => { p.kaoyuEvent = null; finish(); host.close(); };
      };
      const showRound = () => {
        const round = rounds[p.kaoyuEvent.step];
        if (!round) return grant();
        let answered = false;
        host.dialog('\u9047\u5230\u6e2f\u6e56\u9ad8\u5609\u745c', scene(`<div class="kaoyu-dialogue"><b>\u9ad8\u5609\u745c</b><p>${round.line}</p></div><button class="kaoyu-reply" id="kaoyuReply">${round.reply}</button>`), '\u5167\u6e56\u5c0d\u8a71', false);
        $('kaoyuReply').onclick = () => { if (answered) return; answered = true; const button = $('kaoyuReply'); if (!button) return; button.disabled = true; button.classList.add('answered'); save(); setTimeout(() => { p.kaoyuEvent.step += 1; save(); showRound(); }, 420); };
      };
      const start = () => showRound();
      if (p.kaoyuEvent.awarded) grant();
      else if (p.kaoyuEvent.step > 0) showRound();
      else { host.dialog('\u9047\u5230\u6e2f\u6e56\u9ad8\u5609\u745c', scene('<p>\u4f60\u5728\u5167\u6e56\u9047\u5230\u4e86\u6e2f\u6e56\u7acb\u59d4\u9ad8\u5609\u745c\uff01</p><button class="primary" id="kaoyuStart">\u958b\u59cb\u5c0d\u8a71</button>'), '\u5167\u6e56\u4e8b\u4ef6', false); $('kaoyuStart').onclick = start; }
      return true;
    }
    function maze() {
      const p = player(); if (p.specialEventHandled === key(p)) return true; mark(p);
      host.dialog('\u4f60\u9032\u5165\u4e86\u4e2d\u6c38\u548c\u516b\u5366\u9663', `${art(images.maze, '\u4e2d\u6c38\u548c\u516b\u5366\u9663')}<p>\u4e2d\u548c、\u6c38\u548c，\u8def\u540d\u597d\u50cf\u90fd\u770b\u904e，\u8f49\u4e86\u5e7e\u500b\u5f4e\u537b\u4e0d\u77e5\u9053\u81ea\u5df1\u5728\u54ea\u88e1……\u606d\u559c，\u4f60\u8ff7\u8def\u4e86。</p><button class="primary" id="mazeStart">\u958b\u59cb\u7e5e\u5708</button>`, '\u4e2d\u548c\u4e8b\u4ef6', false);
      $('mazeStart').onclick = () => { const choices = nodes.filter(n => n.id !== p.pos), target = choices[Math.floor(Math.random() * choices.length)]; if (!target) { finish(); host.close(); return; } p.pos = target.id; p.previousStation = null; p.routeLine = null; p.direction = null; p.routeChoiceUsed = false; p.routeBranches = {}; p.allowImmediateReverse = false; host.dialog('\u8ff7\u8def\u7d50\u679c', `<div class="maze-arrival"><span class="maze-spinner">↻</span></div><p>\u7e5e\u4e86\u5e7e\u5708\u5f8c，\u4f60\u62b5\u9054\u4e86 <b>${target.name}</b>。</p><p class="dialog-hint">\u50b3\u9001\u4e0d\u89f8\u767c\u76ee\u7684\u5730\u4e8b\u4ef6、\u79df\u91d1\u6216\u8cfc\u5730；\u4e0b\u4e00\u56de\u5408\u53ef\u91cd\u65b0\u9078\u65b9\u5411。</p><button class="primary" id="mazeDone">\u77e5\u9053\u4e86</button>`, '\u4e2d\u548c\u4e8b\u4ef6', false); host.draw?.(); host.selectStation?.(target.id, true); host.updateUI?.(); save(); $('mazeDone').onclick = () => { finish(); host.close(); }; }; return true;
    }
    window.__metroExtendedLanding = () => { const n = nodes[player().pos]?.name; if (n === '\u677f\u6a4b') return christmas(); /* 板南線、環狀線兩個板橋格都是耶誕城事件 */ if (n === station.guandu) return rally(); if (n === station.city) return goodnight(); if (n === station.zhonghe) return maze(); if (n === station.neihu) return kaoyu(); return false; };
    host.wrapLanding(original => window.__metroExtendedLanding() || original());
    if (window.specialStationBadge && !window.__chanceFateBadgeReady) {
      const baseBadge = window.specialStationBadge;
      window.specialStationBadge = node => baseBadge(node).replaceAll('>機會<', '>機會／命運<').replaceAll('>命運<', '>機會／命運<');
      window.__chanceFateBadgeReady = true;
      host.draw?.();
    }
    const originalSpecialTest = window.__specialEventsTest;
    if (originalSpecialTest?.trigger) window.__specialEventsTest.trigger = name => {
      const p = player(), target = nodes.find(n => n.name === name);
      if (!target) return false;
      p.pos = target.id; p.specialEventHandled = null; p.bankrupt = false;
      host.phase = 'done'; host.busy = false; host.draw?.(); host.selectStation?.(target.id, true); host.updateUI?.(); save();
      return originalSpecialTest.trigger(name);
    };
    window.__metroSpecialEvents = { triggerWork: () => window.__specialEventsTest?.trigger?.(station.nanruan) };
    if (new URLSearchParams(location.search).get('dev') === '1') setTimeout(() => {
      const aside = $('devTeleport');
      if (!aside || $('extendedDevStation')) return;
      const select = document.createElement('select'); select.id = 'extendedDevStation'; select.className = 'route-select';
      [station.guandu, station.city, station.zhonghe, station.nanruan, station.neihu, station.ticket, '\u677f\u6a4b', '劍潭'].forEach(name => { const option = document.createElement('option'); option.value = name; option.textContent = name; select.append(option); });
      const button = document.createElement('button'); button.id = 'extendedDevTrigger'; button.className = 'secondary'; button.textContent = '觸發選定站點事件';
      button.onclick = () => { if (host.busy || (host.phase !== 'ready' && host.phase !== 'done')) { host.toast('請先完成目前事件'); return; } window.__specialEventsTest.trigger(select.value); };
      aside.append(select, button);
    }, 3900);
    const overtimeObserver = new MutationObserver(() => { const p = player(), b = $('eventDone'); if (!p?.__overtimePending || !b || b.dataset.overtimeBound) return; b.dataset.overtimeBound = '1'; b.onclick = () => { p.__overtimePending = false; save(); host.close(); setTimeout(() => window.__metroSpecialEvents.triggerWork(), 0); }; });
    overtimeObserver.observe(document.body, { subtree: true, childList: true, characterData: true });
    const previousItemUse = movementItemsUse;
    movementItemsUse = function (id) {
      const item = [...(window.COMMERCE_DATA.shopItems || []), ...(window.COMMERCE_DATA.eventItems || [])].find(i => i.id === id);
      if (item?.kind === 'teleport') { previousItemUse(id); const confirm = $('confirmTeleport'); if (confirm) { const originalConfirm = confirm.onclick; confirm.onclick = () => { host.phase = 'done'; host.busy = false; originalConfirm?.(); }; } return; }
      if (item?.kind !== 'goodnight') return previousItemUse(id);
      const p = player(), targets = players.filter((q, i) => i !== host.current && !q.bankrupt);
      if (host.phase !== 'ready' || host.busy) { host.toast('\u53ea\u80fd\u5728\u81ea\u5df1\u7684\u56de\u5408\u958b\u59cb、\u64f2\u9ab0\u524d\u4f7f\u7528'); return; }
      if (!targets.length) { host.toast('\u6c92\u6709\u5408\u6cd5\u5c0d\u624b\uff0c\u9053\u5177\u672a\u6d88\u8017'); return; }
      host.dialog('\u8523\u5e02\u9577\u8ddf\u4f60\u8b1b\u665a\u5b89', `<p>\u9078\u64c7\u4e00\u540d\u5c0d\u624b\uff0c\u8b93\u4ed6\u4e0b\u4e00\u500b\u81ea\u5df1\u7684\u56de\u5408\u539f\u5730\u4f11\u606f。</p><select id="goodnightTarget" class="route-select">${targets.map(q => `<option value="${players.indexOf(q)}">${q.name}</option>`).join('')}</select><button class="primary" id="confirmGoodnight">\u78ba\u8a8d\u4f7f\u7528</button><button class="secondary" id="cancelGoodnight">\u53d6\u6d88</button>`, 'ITEM', true);
      $('cancelGoodnight').onclick = host.close;
      $('confirmGoodnight').onclick = () => { const target = players[Number($('goodnightTarget').value)]; if (!target || !currentItems()[id]) return; const existing = Math.max(Number(target.stuckTurns) || 0, Number(target.jailTurns) || 0, Number(target.hospitalTurns) || 0, Number(target.hotelTurns) || 0, Number(target.goodnightTurns) || 0); consumeItem(id); if (!existing) target.goodnightTurns = 1; save(); host.close(); host.toast(existing ? '\u65e2\u6709\u505c\u7559\u72c0\u614b，\u4fdd\u7559\u539f\u72c0\u614b\u4e14\u4e0d\u53e6\u5916\u7d2f\u52a0' : `${target.name}\u4e0b\u4e00\u500b\u81ea\u5df1\u7684\u56de\u5408\u539f\u5730\u505c\u6b62`); };
    };
    function showBagExtended() { const p = player(), owned = p.items || {}, all = [...(window.COMMERCE_DATA.shopItems || []), ...(window.COMMERCE_DATA.eventItems || [])]; const render = (title, list) => { const available = list.filter(i => Number(owned[i.id] || 0) > 0); return available.length ? `${title ? `<h3 class="bag-section-title">${title}</h3>` : ''}${available.map(i => `<article class="bag-item"><img src="${i.image || 'assets/items/teleport-card.svg'}" alt="${i.name}"><div><b>${i.name}</b><small>${i.description || ''}</small><span>\u6578\u91cf ${owned[i.id]}</span></div><button class="primary item-use" data-item="${i.id}">\u4f7f\u7528</button></article>`).join('')}` : ''; }; const content = render('', all); host.dialog('\u80cc\u5305', `<p>${p.name}\u7684\u9053\u5177</p>${content || '<p class="dialog-hint">\u76ee\u524d\u6c92\u6709\u53ef\u4f7f\u7528\u7684\u9053\u5177。</p>'}`, 'BAG', true); document.querySelectorAll('.item-use').forEach(b => b.onclick = () => movementItemsUse(b.dataset.item)); }
    const originalShowBagExtended = showBagExtended;
    showBagExtended = () => { originalShowBagExtended(); document.querySelectorAll('.item-use[data-item="ocean-current-ribbon"]').forEach(button => button.remove()); const milkButton=document.querySelector('.item-use[data-item="fresh-milk"]'); const milkUsed=host.players?.[host.current]?.milkStepMultiplier; if(milkButton && (host.phase!=='ready'||milkUsed)){milkButton.disabled=true;milkButton.textContent=milkUsed?'本回合已使用':'不可使用';milkButton.title=milkUsed?'本回合只能使用一個鮮奶':'只能在自己的回合、擲骰前使用';} };
    window.showBag = showBagExtended;
    if ($('bag')) { $('bag').onclick = showBagExtended; $('bag').addEventListener('click', event => { event.preventDefault(); event.stopImmediatePropagation(); showBagExtended(); }, true); }
    document.head.insertAdjacentHTML('beforeend', '<style id="extendedEventStyles">.bag-list{display:grid;gap:8px}.bag-section-title{margin:12px 0 4px;color:#2f6655}.bag-item{display:grid;grid-template-columns:56px 1fr;gap:10px;align-items:center;padding:9px;border:1px solid #d9e2d1;border-radius:12px;background:#fffdf4}.bag-item img{width:56px;height:48px;object-fit:contain}.bag-item small,.bag-item span{display:block;color:#71827a;margin-top:3px}.maze-arrival{text-align:center}.maze-spinner{display:inline-grid;place-items:center;width:78px;height:78px;border-radius:50%;background:#d9ead3;color:#4c806d;font-size:54px;animation:mazeSpin 1.2s ease-in-out infinite}@keyframes mazeSpin{50%{transform:rotate(180deg) scale(.85)}100%{transform:rotate(360deg)}}</style>');
  }
  boot();
})();
