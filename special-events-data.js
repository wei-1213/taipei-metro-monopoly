window.SPECIAL_EVENTS={
  version:1,
  images:{work:'assets/events/v2/work-office.svg',temple:'assets/events/v2/temple-incense.svg',fortune:'assets/events/v2/fortune-deity.svg',butterfly:'assets/events/butterfly-garden-v2.png',overtime:'assets/events/v2/overtime-message.svg',rally:'assets/events/rally-crowd.svg',rallyDrones:'assets/events/guandu-rally-drones.jpg',rallyCrowd:'assets/events/guandu-rally-crowd.jpg',goodnight:'assets/events/goodnight-card.png',maze:'assets/events/v2/zhonghe-maze.svg',kaoyu:'assets/events/kao-chia-yu.jpg',oceanRibbon:'assets/events/ocean-current-ribbon.png',christmas:'assets/events/banqiao-christmasland.jpg',mouse:'assets/events/mouse.png',suChiaoHui:'assets/events/su-chiao-hui.png'},
  stations:{
    '南港軟體園區':{kind:'work'},'龍山寺':{kind:'temple'},'行天宮':{kind:'temple'},'關渡':{kind:'rally'},'市政府':{kind:'goodnight'},'中和':{kind:'maze'},
    '先嗇宮':{kind:'fortune'},'廣慈/奉天宮':{kind:'fortune'},'劍南路':{kind:'butterfly'},'劍潭':{kind:'jiantanFoodPrice'},'臺北小巨蛋':{kind:'ticketCaptcha'},'新北產業園區':{kind:'suChiaoHui'}
  },
  work:{turns:3,seconds:20,salary:2000,phrases:['HELLO BOSS','PLEASE CHECK THE DATA','I WANT TO GO HOME']},
  temple:{fee:2000,bows:3},
  fortune:{turns:3,multiplier:1.5},
  butterfly:{seconds:10,normalPoints:5,goldenPoints:20,rewardPerPoint:20,goldenChance:.18,spawnCount:5},
  ticketCaptcha:{seconds:5,reward:1500,codes:['A7bK2','mQ8R4z','T5nX9','cD6Pq','Z3vLm']}
};
