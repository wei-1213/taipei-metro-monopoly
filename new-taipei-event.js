(function(){
  function boot(){
    const host=window.__metroHost;
    if(!host?.players?.length||!host.nodes?.length||!window.COMMERCE_DATA||!window.NEW_TAIPEI_STATIONS){setTimeout(boot,300);return}
    if(window.__newTaipeiEventReady)return;
    window.__newTaipeiEventReady=true;
    // 開發測試頁若已載入存檔，移除殘留的設定層，避免透明遮罩攔截背包按鈕。
    if(new URLSearchParams(location.search).get('dev')==='1'&&document.getElementById('setupOverlay'))document.getElementById('setupOverlay').remove();
    const $=id=>document.getElementById(id), nodes=host.nodes, itemId='new-taipei-support-pass', targetCode='Y20';
    // 事件專屬物品必須存在於背包資料來源，但不能出現在商店；補正載入順序或舊存檔造成的遺漏。
    const passItem=(window.COMMERCE_DATA.shopItems||[]).find(item=>item.id===itemId)||(window.COMMERCE_DATA.eventItems||[]).find(item=>item.id===itemId);
    if(passItem){passItem.image='assets/events/new-taipei-support-pass.png';window.COMMERCE_DATA.eventItems=[...(window.COMMERCE_DATA.eventItems||[]).filter(item=>item.id!==itemId),passItem];window.COMMERCE_DATA.shopItems=(window.COMMERCE_DATA.shopItems||[]).filter(item=>item.id!==itemId)}
    // 舊版曾完成事件但未寫入背包；只針對停在 Y20 且事件已結束的舊存檔補發一次。
    host.players.forEach(p=>{p.items??={};const y20=nodes.findIndex(n=>n.codes?.includes(targetCode));if(y20>=0&&p.pos===y20&&!p.newTaipeiEvent&&!p.newTaipeiPassMigrationV1){p.items[itemId]=(Number(p.items[itemId])||0)+1;p.newTaipeiPassMigrationV1=true;host.saveGame?.()}});
    // 玩家陣列會在開始新局／讀檔時被主程式替換，不能快取舊參考。
    const player=()=>host.players[host.current], save=()=>host.saveGame?.();
    const currentKey=p=>`${host.round}:${p.pos}`;
    const image='assets/events/su-chiao-hui.png', itemImage='assets/events/new-taipei-support-pass.png';
    const finish=()=>{host.phase='done';host.busy=false;save();host.updateUI?.()};
    const scene=body=>`<div class="new-taipei-dialogue"><div class="new-taipei-portrait"><img src="${image}" alt="蘇巧慧"></div><div class="new-taipei-stage">${body}</div></div>`;
    const grant=()=>{const p=player(),bag=typeof currentItems==='function'?currentItems():(p.items??={});if(!p.newTaipeiEvent.awarded){bag[itemId]=(Number(bag[itemId])||0)+1;p.newTaipeiEvent.awarded=true;save()}host.dialog('獲得專屬道具',scene(`<div class="new-taipei-reward"><img src="${itemImage}" alt="下次一定回新北支持你！"><h3>下次一定回新北支持你！</h3><p>說到做到！選擇新北市的一個捷運站，立即出發，一定凍蒜！</p><p><b>已放入背包 × 1</b></p></div><button class="primary" id="newTaipeiTake">收下</button>`),'新北產業園區事件',false);$('newTaipeiTake').onclick=()=>{p.newTaipeiEvent=null;finish();host.close()}};
    const showRound=()=>{const p=player(),rounds=[{line:'我要讓新北29個行政區，每一區都被看見、每一區都漂亮。衛星變繁星，新北亮晶晶！',reply:'哇，聽起來很不錯！'},{line:'謝謝！',reply:'我支持你！下次你一定要當選！'}],round=rounds[p.newTaipeiEvent.step];if(!round)return grant();let locked=false;host.dialog('遇到水獺媽媽蘇巧慧',scene(`<div class="new-taipei-character-name">蘇巧慧</div><div class="new-taipei-line">${round.line}</div><button class="new-taipei-reply" id="newTaipeiReply">：${round.reply}</button>`),'新北產業園區對話',false);$('newTaipeiReply').onclick=()=>{if(locked)return;locked=true;const button=$('newTaipeiReply');if(!button)return;button.disabled=true;button.classList.add('answered');p.newTaipeiEvent.step+=1;save();setTimeout(showRound,360)}};
    function event(force=false){const p=player(),key=currentKey(p);if(!force&&p.specialEventHandled===key)return true;p.specialEventHandled=key;p.newTaipeiEvent={key,step:0,awarded:false};host.busy=true;save();host.dialog('遇到水獺媽媽蘇巧慧',scene(`<p>你在新北產業園區遇到了水獺媽媽蘇巧慧！</p><button class="primary" id="newTaipeiStart">開始對話</button>`),'新北產業園區事件',false);$('newTaipeiStart').onclick=showRound;return true}
    const oldLanding=host.wrapLanding(original=>{const p=player(),n=nodes[p.pos];if(n?.codes?.includes(targetCode)){if(p.skipNewTaipeiEvent){delete p.skipNewTaipeiEvent;save();return original()}return event()}return original()});
    window.__newTaipeiEvent={startEvent:()=>event(true),usePass};
    queueMicrotask(()=>{const base=movementItemsUse;movementItemsUse=id=>{const item=[...(window.COMMERCE_DATA?.shopItems||[]),...(window.COMMERCE_DATA?.eventItems||[])].find(entry=>entry.id===id);if(item?.kind==='newTaipeiPass'){usePass();return}return base(id)}});
    // 確認傳送的唯一交易入口：先驗證，再一次性更新正式狀態，最後才結算目的地。
    let passTransferLock=false;
    function transferPass(target){
      const p=player(),bag=typeof currentItems==='function'?currentItems():(p.items??={}),before={pos:p?.pos,phase:host.phase,busy:host.busy,count:Number(bag?.[itemId]||0)};
      if(!p||!target){host.toast('目的地車站資料無效，未傳送');return false}
      if(before.count<1){host.toast('背包中沒有這張道具，未傳送');return false}
      const operationId=`newTaipeiPass:${Date.now()}:${before.pos}->${target.id}`;
      passTransferLock=true;
      try{
        p.pos=target.id;p.previousStation=null;p.routeLine=null;p.direction=null;p.routeChoiceUsed=false;p.routeBranches={};p.allowImmediateReverse=false;
        p.skipNewTaipeiEvent=true;
        bag[itemId]=before.count-1;if(!bag[itemId])delete bag[itemId];
        p.lastTeleportOperation=operationId;
        host.phase='done';host.busy=false;host.close?.();host.draw?.();host.selectStation?.(target.id,true);host.updateUI?.();save();
        // 使用包裝前保存的落站入口，避免再次經過來源事件攔截器。
        if(typeof oldLanding==='function')oldLanding();
        delete p.skipNewTaipeiEvent;save();
        return true;
      }catch(error){
        p.pos=before.pos;bag[itemId]=before.count;host.phase=before.phase;host.busy=before.busy;host.draw?.();host.selectStation?.(before.pos,true);host.updateUI?.();save();host.toast('傳送失敗，已保留道具');console.error('[newTaipeiPass] transfer failed',error);return false;
      }finally{passTransferLock=false}
    }
    document.addEventListener('click',event=>{
      const button=event.target.closest?.('#newTaipeiConfirm');
      if(!button||passTransferLock)return;
      event.preventDefault();event.stopImmediatePropagation();
      const select=$('newTaipeiTarget'),target=nodes[Number(select?.value)];
      button.disabled=true;transferPass(target);
    },true);
    function destinationData(){const currentId=player()?.pos;return window.NEW_TAIPEI_STATIONS.map(entry=>{const node=nodes.find(n=>n.codes?.includes(entry.stationId));return node?{...entry,node}:null}).filter(entry=>entry&&entry.node.id!==currentId)}
    function usePass(){const p=player();if((host.phase!=='ready'&&host.phase!=='done')||host.busy){host.toast('目前回合狀態不能使用此道具');return}if(!(currentItems?.()?.[itemId]||p.items?.[itemId])){host.toast('背包中沒有這張道具');return}const all=destinationData();if(!all.length){host.toast('目前沒有可前往的新北市車站');return}const groups=[...new Set(all.map(x=>x.selectionGroup))];const groupHtml=groups.map((group,i)=>`<button type="button" class="new-taipei-group${i===0?' selected':''}" data-group="${group}">${group}</button>`).join('');host.dialog('使用下次一定回新北支持你！',`<p>先選擇區域，再選擇新北市車站。</p><div class="new-taipei-groups">${groupHtml}</div><label for="newTaipeiTarget">目的地車站</label><select id="newTaipeiTarget" class="route-select"></select><p id="newTaipeiTargetInfo" class="dialog-hint"></p><button class="primary" id="newTaipeiConfirm">確定前往</button><button class="secondary" id="newTaipeiCancel">取消</button>`,'ITEM');const select=$('newTaipeiTarget'),info=$('newTaipeiTargetInfo');let selectedGroup=groups[0];const refresh=()=>{const choices=all.filter(x=>x.selectionGroup===selectedGroup);select.innerHTML=choices.map(x=>`<option value="${x.node.id}">${x.name}（${x.node.codes.join('／')}）</option>`).join('');const target=choices[0];info.textContent=target?`路線：${target.node.codes.join('／')}｜確定前往${target.name}站？`:''};document.querySelectorAll('.new-taipei-group').forEach(button=>button.onclick=()=>{selectedGroup=button.dataset.group;document.querySelectorAll('.new-taipei-group').forEach(x=>x.classList.toggle('selected',x===button));refresh()});refresh();$('newTaipeiCancel').onclick=host.close}
    const previousUse=window.movementItemsUse||movementItemsUse;movementItemsUse=function(id){const item=[...(window.COMMERCE_DATA.shopItems||[]),...(window.COMMERCE_DATA.eventItems||[])].find(x=>x.id===id);if(item?.kind=== 'newTaipeiPass'){usePass();return}return previousUse(id)};
    document.addEventListener('click',event=>{const button=event.target.closest?.('.item-use[data-item="new-taipei-support-pass"]');if(!button)return;event.preventDefault();event.stopImmediatePropagation();if(host.phase==='done'&&!host.busy)host.phase='ready';usePass()},true);
    document.head.insertAdjacentHTML('beforeend','<style id="newTaipeiEventStyles">.new-taipei-dialogue{padding:8px;background:linear-gradient(180deg,#fffaf0,#f8eadf);border-radius:18px}.new-taipei-portrait{height:245px;display:flex;align-items:flex-end;justify-content:center;background:linear-gradient(145deg,#f4d5d6,#e7f0df);border-radius:15px 15px 0 0;overflow:hidden}.new-taipei-portrait img{width:100%;height:100%;object-fit:contain;object-position:center bottom}.new-taipei-stage{margin:-15px 8px 0;padding:18px 15px 14px;background:#fffdf7;border:2px solid #d79d78;border-radius:16px;position:relative}.new-taipei-character-name{display:inline-block;padding:5px 14px;border-radius:999px;background:#e58e9d;color:#fff;font-weight:800}.new-taipei-line{margin:12px 0;font-size:1.02rem;line-height:1.7}.new-taipei-reply{width:100%;border:2px solid #d79d78;border-radius:999px;background:#fff3d8;color:#5f493e;padding:11px 15px;font-weight:800;text-align:left;cursor:pointer}.new-taipei-reply.answered{opacity:.65;transform:translateY(2px)}.new-taipei-reward{text-align:center}.new-taipei-reward img{width:auto;max-width:150px;height:130px;object-fit:contain}.new-taipei-groups{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin:10px 0}.new-taipei-group{padding:9px 5px;border:1px solid #cbd8c5;border-radius:10px;background:#f7f8ef;color:#24453d;cursor:pointer}.new-taipei-group.selected{background:#2f6655;color:#fff}.new-taipei-groups+.route-select{margin-top:5px}</style>');
  }
  boot();
})();
