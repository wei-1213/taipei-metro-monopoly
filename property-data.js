/* 基本地產平衡資料：調整價格、租金與升級費用時只改這裡。 */
window.PROPERTY_DATA={
 version:1,
 startingCash:20000,
 gameRules:{defaultRounds:12,roundOptions:[4,12,48,0],salary:2000,saveVersion:2},
 specialStations:['動物園','土城','臺大醫院','萬芳醫院','亞東醫院','古亭','大橋頭','龍山寺','行天宮','先嗇宮','廣慈/奉天宮','南港軟體園區','劍南路','雙連','復興崗','芝山','丹鳳','中原','大坪林','六張犁','葫洲','松山機場','關渡','市政府','中和','板橋','公館','劍潭','昆陽','臺北小巨蛋','內湖','新北產業園區'],
 houseLevels:[{houseCost:0,rentMultiplier:1},{houseCost:500,rentMultiplier:2},{houseCost:800,rentMultiplier:3},{houseCost:1200,rentMultiplier:5}],
 // 2026-12-20 調漲：地價＝路線底價＋地段加成＋轉乘站加成；過路費約為地價的 55%，最低 $800。全部取到百位數。
 lineTiers:{BR:{price:1700},R:{price:1800},G:{price:1700},O:{price:1600},BL:{price:1900},Y:{price:1500}},
 // 地段：與臺北車站的棋盤距離（越靠市中心越貴）
 cityCenter:{x:1918,y:2762},
 districtBonus:[{within:600,bonus:400},{within:1200,bonus:200},{within:1800,bonus:0},{within:Infinity,bonus:-100}],
 transferBonus:200,
 rentRate:.55,
 minRent:800,
 stationOverrides:{},
 round100(value){return Math.round(value/100)*100},
 get(node){const code=node.codes.find(value=>/^[A-Z]+/.test(value))||'R';const line=code.match(/^[A-Z]+/)[0];const tier=this.lineTiers[line]||this.lineTiers.R;const override=this.stationOverrides[node.id]||this.stationOverrides[node.name]||{};if(this.specialStations.includes(node.name))return{id:node.id,name:node.name,line,price:0,rent:0,upgradeCosts:[]};const distance=Math.hypot((node.x??this.cityCenter.x)-this.cityCenter.x,(node.y??this.cityCenter.y)-this.cityCenter.y);const district=this.districtBonus.find(item=>distance<=item.within)?.bonus||0;const transfer=new Set(node.codes.map(value=>(value.match(/^[A-Z]+/)||[''])[0])).size>1?this.transferBonus:0;const price=this.round100(tier.price+district+transfer);const rent=Math.max(this.minRent,this.round100(price*this.rentRate));return{id:node.id,name:node.name,line,price:override.price??price,rent:override.rent??rent,upgradeCosts:override.upgradeCosts??this.houseLevels.slice(1).map(level=>level.houseCost)}}
};
