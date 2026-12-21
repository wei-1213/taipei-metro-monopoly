// 大型設施圖由粉嫩主題（theme-metro.js）依種類與主人顏色現場畫出，不需要圖檔。
// 這裡只放透明的 1×1 小圖，後面接 #facility:名稱 當標籤，主題靠標籤判斷要畫哪一種。
var FAC=name=>'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7#facility:'+name;
window.COMMERCE_DATA={
 version:2,
 shopStations:['西門','木柵','永安市場','忠孝復興','石牌'],
 shopItems:[
  {id:'step-control',image:'assets/items/step-control.svg',name:'遙控骰子',price:1200,description:'用遙控器控制骰子，下次擲骰可指定 1–6 點。',kind:'stepControl'},
  {id:'rent-shield',image:'assets/items/rent-shield.svg',name:'免租一次',price:1800,description:'下一次踩到他人土地時免除租金。',kind:'rentShield'},
  {id:'toll-card',image:'assets/items/toll-card.svg',name:'收取服務費',price:1600,description:'選一名其他玩家，收取 $1,000。',kind:'targetMoney',amount:1000},
  {id:'reverse-card',image:'assets/items/reverse-card.svg',name:'迴轉卡',price:1000,description:'回合開始、擲骰前使用，沿剛才走來的路反向前進。',kind:'reverse'},
  {id:'teleport-card',name:'城市飛行卡',price:2500,description:'選擇任一車站直接前往，並觸發該站效果。',kind:'teleport',category:'item',image:'assets/items/teleport-card.svg'},
  {id:'goodnight-card',name:'蔣市長跟你講晚安',price:0,description:'自己的回合開始、擲骰前使用。選一名對手，使對手下一個自己的回合原地停止。',kind:'goodnight',category:'item',image:'assets/events/goodnight-card.png'},
  {id:'ocean-current-ribbon',name:'洋流飄帶（？）',price:0,description:'一條洋流飄帶（？）台北順起來',kind:'keepsake',category:'item',image:'assets/events/ocean-current-ribbon.png',obtainable:'event'},
  {id:'mouse',name:'老鼠',price:1500,description:'玩家踩到老鼠時，會被老鼠咬到，住院一回合！',kind:'mouse',category:'item',image:'assets/events/mouse.png'},
  {id:'fresh-milk',name:'鮮奶',price:1000,description:'生生喝鮮奶，本回合骰子步數×2。',kind:'milk',category:'item',image:'assets/events/fresh-milk.png'},
 ],
 eventItems:[
  {id:'new-taipei-support-pass',name:'下次一定回新北支持你！',price:0,description:'說到做到！選擇新北市的一個捷運站，立即出發，一定凍蒜！',kind:'newTaipeiPass',category:'item',image:'assets/events/new-taipei-support-pass.png',obtainable:'event'}
 ],
 facilities:{
  '府中':{buildCost:3000,upgradeCosts:[3000,5000],baseFees:[1000,1500,2000]},
  '忠孝新生':{buildCost:3000,upgradeCosts:[3000,5000],baseFees:[1000,1500,2000]},
  '中山':{buildCost:3000,upgradeCosts:[3000,5000],baseFees:[1000,1500,2000]},
  '南京三民':{buildCost:3000,upgradeCosts:[3000,5000],baseFees:[1000,1500,2000]},
  '新莊':{buildCost:3000,upgradeCosts:[3000,5000],baseFees:[1000,1500,2000]},
  '景平':{buildCost:3000,upgradeCosts:[3000,5000],baseFees:[1000,1500,2000]},
  '竹圍':{buildCost:3000,upgradeCosts:[3000,5000],baseFees:[1000,1500,2000]},
  '蘆洲':{buildCost:3000,upgradeCosts:[3000,5000],baseFees:[1000,1500,2000]},
  '信義安和':{buildCost:3000,upgradeCosts:[3000,5000],baseFees:[1000,1500,2000]},
  '新店區公所':{buildCost:3000,upgradeCosts:[3000,5000],baseFees:[1000,1500,2000]}
 },
 christmasGiftPool:['step-control','rent-shield','toll-card','reverse-card','teleport-card','ocean-current-ribbon','mouse','fresh-milk'],
 facilityTypes:{
  hotel:{name:'旅館',buildCost:3000,upgradeCosts:[3000,5000],baseFees:[1000,1500,2000],description:'提供住宿的旅館',images:[FAC('hotel-level-1'),FAC('hotel-level-2'),FAC('hotel-level-3')]},
  shoppingCenter:{name:'購物中心',buildCost:3000,upgradeCosts:[3000,5000],baseFees:[1500,2000,3000],description:'提供購物的場所',images:[FAC('shopping-center-level-1'),FAC('shopping-center-level-2'),FAC('shopping-center-level-3')]},
  aiPark:{name:'AI 園區',buildCost:5000,baseFees:[1000,2000,3000],description:'要建很久很久的園區',images:[FAC('ai-park-level-1'),FAC('ai-park-level-2'),FAC('ai-park-level-3')],constructionImage:FAC('ai-park-construction'),constructionTurns:5,upgradeCosts:[3000,5000],fixedIncome:true},
  sunshade:{name:'遮陽傘',buildCost:7400,baseFees:[0,0,0],images:['assets/facilities/sunshade.png'],description:'一把價格不斐的遮陽傘',noEffect:true,noUpgrade:true}
 },
 specialFacilities:{
  '新北投':{type:'hotSpring',name:'溫泉會館',buildCost:5000,upgradeCosts:[3000,5000],incomeByLevel:[1000,2000,3000],images:[FAC('hot-spring-level-1'),FAC('hot-spring-level-2'),FAC('hot-spring-level-3')]},
  '小碧潭':{type:'goddessPool',name:'湖中女神池',buildCost:5000,images:[FAC('goddess-pool')]}
 },
 hotelTurns:[2,3,4,5],
 shoppingMultiplier:[1,2,3,4,5]
};
