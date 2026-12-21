(function () {
  function boot() {
    const host = window.__metroHost;
    if (!host || !host.players?.length || !host.nodes?.length || !window.COMMERCE_DATA) {
      setTimeout(boot, 250);
      return;
    }
    if (window.__rodentReady) return;
    window.__rodentReady = true;

    const $ = id => document.getElementById(id);
    const mouseItem = () => window.COMMERCE_DATA.shopItems.find(item => item.id === 'mouse');
    let traps = [];
    let pending = null;
    let placing = false;
    let selection = null;

    // 舊存檔沒有初始老鼠欄位時，做一次安全遷移；已標記的玩家不會重複取得。
    let initialMouseMigrated = false;
    host.players.forEach(player => {
      player.items ??= {};
      if (!player.initialMouseGranted) {
        player.items.mouse = (Number(player.items.mouse) || 0) + 1;
        // 初始背包：老鼠＋遙控骰子＋鮮奶（只在第一次發，已發過的舊存檔不再補）
        player.items['step-control'] = (Number(player.items['step-control']) || 0) + 1;
        player.items['fresh-milk'] = (Number(player.items['fresh-milk']) || 0) + 1;
        player.initialMouseGranted = true;
        initialMouseMigrated = true;
      }
    });
    if (initialMouseMigrated) host.saveGame?.();

    function normalize(list) {
      return (Array.isArray(list) ? list : []).filter(trap => trap && Number.isInteger(trap.stationId) && host.nodes[trap.stationId]).map(trap => ({
        id: String(trap.id || `mouse-${trap.stationId}-${Math.random().toString(36).slice(2)}`),
        stationId: trap.stationId,
        placedBy: Number.isInteger(trap.placedBy) ? trap.placedBy : null
      }));
    }
    function save() { host.saveGame?.(); }
    function owned(player) { return Number(player?.items?.mouse || 0); }
    function currentPlayer() { return host.players[host.current]; }
    function stationOf(id) { return host.nodes[id]; }
    function hasTrap(id) { return traps.some(trap => trap.stationId === id); }
    function occupied(id) { return host.players.some(player => !player.bankrupt && player.pos === id); }

    function serialize() { return { mouseTraps: traps, mousePending: pending }; }
    window.__rodentSerialize = serialize;
    window.__rodentRestore = (list, savedPending) => {
      traps = normalize(list);
      pending = savedPending || null;
      decorate();
    };
    window.__rodentReset = () => {
      traps = [];
      pending = null;
      decorate();
    };

    function pointVisible(node) {
      const board = $('board'), map = $('map'), viewport = $('viewport');
      if (!board || !map || !viewport || !node) return false;
      const matrix = map.getScreenCTM?.();
      if (!matrix) return false;
      const point = new DOMPoint(node.x, node.y).matrixTransform(matrix);
      const rect = board.getBoundingClientRect();
      const viewportRect = viewport.getBoundingClientRect();
      const left = Math.max(rect.left, viewportRect.left) + 12;
      const right = Math.min(rect.right, viewportRect.right) - 88;
      const top = Math.max(rect.top, viewportRect.top) + 94;
      const bottom = Math.min(rect.bottom, viewportRect.bottom) - 136;
      return point.x >= left && point.x <= right && point.y >= top && point.y <= bottom;
    }

    function decorate() {
      document.querySelectorAll('.mouse-trap-marker').forEach(marker => marker.remove());
      traps.forEach(trap => {
        const station = $(`station-${trap.stationId}`);
        if (!station) return;
        const marker = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        marker.setAttribute('class', 'mouse-trap-marker');
        marker.setAttribute('pointer-events', 'none');
        marker.innerHTML = `<image href="assets/events/mouse.png" x="-42" y="-84" width="84" height="84" preserveAspectRatio="xMidYMax meet"/>`;
        station.append(marker);
      });
      document.querySelectorAll('.mouse-placeable').forEach(station => station.classList.remove('mouse-placeable'));
      if (!placing) return;
      host.nodes.forEach(node => {
        if (pointVisible(node) && !hasTrap(node.id) && !occupied(node.id)) $(`station-${node.id}`)?.classList.add('mouse-placeable');
      });
    }

    function stopPlacement() {
      placing = false;
      selection = null;
      host.busy = false;
      document.querySelector('#mousePlacementHint')?.remove();
      decorate();
      host.updateUI?.();
    }

    function showPlacementHint() {
      let hint = $('mousePlacementHint');
      if (!hint) {
        hint = document.createElement('div');
        hint.id = 'mousePlacementHint';
        hint.innerHTML = '<b>放置老鼠</b><span>選擇視野中的一個車站放置老鼠</span><button type="button">取消</button>';
        $('board')?.append(hint);
        hint.querySelector('button').onclick = stopPlacement;
      }
    }

    function beginPlacement() {
      const player = currentPlayer();
      if (!player || !owned(player)) return;
      placing = true;
      selection = null;
      host.busy = true;
      host.close?.();
      showPlacementHint();
      decorate();
      host.toast?.('請選擇視野中的一個車站放置老鼠');
    }
    window.__rodentStartPlacement = beginPlacement;

    function confirmSelection(id) {
      const player = currentPlayer(), node = stationOf(id);
      if (!player || !node || !pointVisible(node) || hasTrap(id) || occupied(id) || !owned(player)) {
        host.toast?.('這個車站現在不能放置老鼠');
        return;
      }
      player.items.mouse--;
      if (!player.items.mouse) delete player.items.mouse;
      traps.push({ id: `mouse-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, stationId: id, placedBy: host.current });
      save();
      host.close?.();
      stopPlacement();
      host.draw?.();
      host.updateUI?.();
      host.toast?.(`老鼠已放在 ${node.name}`);
    }

    function chooseStation(id) {
      if (!placing) return;
      const node = stationOf(id);
      if (!node || !pointVisible(node) || hasTrap(id) || occupied(id)) {
        host.toast?.('只能選擇視野內、沒有玩家且沒有老鼠的車站');
        return;
      }
      selection = id;
      const item = mouseItem();
      host.dialog('放置老鼠', `<img class="special-event-image mouse-card-image" src="${item.image}" alt="老鼠"><p>要把老鼠放在 <b>${node.name}</b> 嗎？</p><p class="dialog-hint">確認時會再次檢查車站是否仍在視野內。</p><button class="primary" id="confirmMousePlacement">確認放置</button><button class="secondary" id="cancelMousePlacement">取消選擇</button>`, '道具使用', false);
      $('confirmMousePlacement').onclick = () => confirmSelection(selection);
      $('cancelMousePlacement').onclick = () => { selection = null; host.close?.(); showPlacementHint(); decorate(); };
    }

    document.addEventListener('click', event => {
      if (event.target.closest?.('#startGame')) {
        setTimeout(() => {
          host.players.forEach(player => {
            player.items ??= {};
            if (!player.initialMouseGranted) {
              player.items.mouse = (Number(player.items.mouse) || 0) + 1;
              // 初始背包：老鼠＋遙控骰子＋鮮奶（只在第一次發，已發過的舊存檔不再補）
              player.items['step-control'] = (Number(player.items['step-control']) || 0) + 1;
              player.items['fresh-milk'] = (Number(player.items['fresh-milk']) || 0) + 1;
              player.initialMouseGranted = true;
            }
          });
          save();
        }, 0);
        return;
      }
      const itemButton = event.target.closest?.('.item-use[data-item="mouse"]');
      if (itemButton) {
        event.preventDefault();
        event.stopImmediatePropagation();
        beginPlacement();
        return;
      }
      if (event.target.closest?.('#confirmTeleport, #airportFly')) {
        const player = currentPlayer();
        if (player) player.mouseSkipLanding = true;
      }
      if (event.target.closest?.('#devMove')) {
        setTimeout(() => host.land?.(), 0);
        return;
      }
      if (!placing) return;
      const station = event.target.closest?.('.station');
      if (!station) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      chooseStation(Number(station.id.replace('station-', '')));
    }, true);

    $('viewport')?.addEventListener('pointerup', () => { if (placing) setTimeout(decorate, 0); });
    $('viewport')?.addEventListener('wheel', () => { if (placing) setTimeout(decorate, 0); }, { passive: true });

    function showBite() {
      const player = currentPlayer();
      pending = { playerIndex: host.current, stationId: player.pos, stage: 'hospital-choice' };
      save();
      host.busy = true;
      host.dialog('啊！被老鼠咬到了！', `<img class="special-event-image mouse-card-image" src="assets/events/mouse.png" alt="可愛老鼠"><p>路邊突然竄出一隻老鼠，你還來不及反應，就被咬了一口。先去醫院看看吧！</p><p><b>請選擇要前往的醫院：</b></p><div class="mouse-hospital-options">${['臺大醫院','萬芳醫院','亞東醫院'].map(name => `<button class="route-option mouse-hospital" data-hospital="${name}"><span><b>${name}</b><small>住院 1 回合</small></span><span>前往</span></button>`).join('')}</div>`, '老鼠事件', false);
      document.querySelectorAll('.mouse-hospital').forEach(button => { button.onclick = () => sendToHospital(button.dataset.hospital); });
    }

    // 核心落站流程與開發測試的直接移動都共用這個入口，避免老鼠被其他事件層跳過。
    window.__rodentBeforeLanding = () => {
      const player = currentPlayer();
      if (!player || player.bankrupt || player.mouseSkipLanding) return false;
      const trap = traps.find(item => item.stationId === player.pos);
      if (!trap) return false;
      traps = traps.filter(item => item.id !== trap.id);
      showBite();
      return true;
    };

    function sendToHospital(name) {
      const player = currentPlayer(), target = host.nodes.find(node => node.name === name);
      if (!player || !target) return;
      player.pos = target.id;
      player.previousStation = null;
      player.routeLine = null;
      player.direction = null;
      player.routeChoiceUsed = false;
      player.routeBranches = {};
      player.allowImmediateReverse = false;
      player.hospitalTurns = Math.max(Number(player.hospitalTurns) || 0, 1);
      pending = null;
      host.phase = 'done';
      host.busy = false;
      host.draw?.();
      host.selectStation?.(target.id, true);
      host.updateUI?.();
      save();
      host.dialog('已送往醫院', `<img class="special-event-image mouse-card-image" src="assets/events/mouse.png" alt="老鼠事件"><p>${player.name}已前往 <b>${name}</b>。</p><p>下一個自己的回合住院休息 1 回合，不會再次觸發目的地事件。</p><button class="primary" id="mouseHospitalDone">知道了</button>`, '醫院', false);
      $('mouseHospitalDone').onclick = host.close;
    }

    const installLandingHook = () => host.wrapLanding(original => {
      if (window.__rodentBeforeLanding?.()) return true;
      const player = currentPlayer();
      if (player?.mouseSkipLanding) {
        delete player.mouseSkipLanding;
        save();
        return original();
      }
      const trap = traps.find(item => item.stationId === player?.pos);
      if (!trap || !player || player.bankrupt) return original();
      traps = traps.filter(item => item.id !== trap.id);
      showBite();
      return true;
    });
    installLandingHook();

    host.wrapDraw(() => decorate());

    const saved = JSON.parse(localStorage.getItem('metro-board-v1') || 'null');
    traps = normalize(saved?.gameState?.mouseTraps);
    pending = saved?.gameState?.mousePending || null;
    decorate();
    if (pending && pending.stage === 'hospital-choice' && pending.playerIndex === host.current) setTimeout(showBite, 100);
  }
  boot();
})();
