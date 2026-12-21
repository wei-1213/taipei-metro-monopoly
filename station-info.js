window.STATION_INFO = (() => {
  const stamps = {
  "BR01": {
    "file": "BR/BR01_動物園.png",
    "description": "文湖線端點站，可搭乘貓空纜車上山品茗健行，亦可至臺北市立動物園拜訪動物明星。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "文湖線"
  },
  "BR02": {
    "file": "BR/BR02_木柵.png",
    "description": "本站往返動物園站的途中，體驗列車行經景美溪的河灣風情，遠眺以長頸鹿為造型的彩繪煙囪，為當地一大特色。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "文湖線"
  },
  "BR03": {
    "file": "BR/BR03_萬芳社區.png",
    "description": "「萬芳」得名於昔日「萬隆煤礦」及「芳川煤礦」兩礦場的開採。附近的「140高地公園」介於萬寧街與萬美街間的丘陵地，山頂視野遼闊。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "文湖線"
  },
  "BR04": {
    "file": "BR/BR04_萬芳醫院.png",
    "description": "「萬芳醫院」與本站站體共構，是臺北市第一家公辦民營市立醫院。「臺灣警察專科學校」也坐落於本站近處，培養我國執行各種警消勤務的警力。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "文湖線"
  },
  "BR05": {
    "file": "BR/BR05_辛亥.png",
    "description": "站旁的「辛亥隧道」是文山地區進出市區的要衝之一。出站後，順著階梯步道抵達「公務人員訓練處」，是臺北市政府培育公務員的重要單位。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "文湖線"
  },
  "BR06": {
    "file": "BR/BR06_麟光.png",
    "description": "上行列車穿過黑暗的「福州山隧道」，迎來灑在麟光站的陽光，附近有臺北市境內唯一的自然生態公園「富陽自然生態公園」。早期軍事彈藥庫遺址則保留了低海拔自然原始生態環境。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "文湖線"
  },
  "BR07": {
    "file": "BR/BR07_六張犁.png",
    "description": "列車轉彎進出本站，跨越車水馬龍的圓環路口，成為當地街景。附近知名購物中心及星級飯店，高聳建物則是顯著地標。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "文湖線"
  },
  "BR08": {
    "file": "BR/BR08_科技大樓.png",
    "description": "本站附近座落和平東路的科技大樓，是科技部及資策會的總部。而本站至六張犁站間，有一段軌道為接近九十度的轉彎，則是文湖線最具特色畫面之一。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "文湖線"
  },
  "BR09": {
    "file": "BR/BR09_大安.png",
    "description": "高架於馬路中央的站體，點綴出都會忙碌的特色。復興南路兩側木棉在春夏之交，火豔嬌紅的花朵總讓整條道路鮮活了起來。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "文湖線"
  },
  "BR10": {
    "file": "BR/BR10_忠孝復興.png",
    "description": "本站周邊百貨商店及餐館櫛比鱗次，東區地下街連接前後車站，逛街購物不畏晴雨寒暑，每日人潮熙來攘往，是臺北捷運最熱鬧的車站之一。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "文湖線"
  },
  "BR11": {
    "file": "BR/BR11_南京復興.png",
    "description": "商業辦公大樓及川流不息的交通，本站已成為商業區的交通樞紐，繁榮了周邊的經濟商圈。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "文湖線"
  },
  "BR12": {
    "file": "BR/BR12_中山國中.png",
    "description": "列車穿越在林立的大廈叢林，在這樣繁忙、倉促的建築與氛圍間，「榮星花園公園」自成一個綠草如茵、花團錦簇的小天地，使民眾能暫緩腳步、享受難得的悠閒。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "文湖線"
  },
  "BR13": {
    "file": "BR/BR13_松山機場.png",
    "description": "乘載著人們夢想的飛機劃過天際，在首都圈人來人往的「松山機場」，屹立著象徵旅行時代來臨的公共藝術「行李箱」。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "文湖線"
  },
  "BR14": {
    "file": "BR/BR14_大直.png",
    "description": "位於大直的「忠烈祠」，供奉為國犧牲的革命烈士與將士官兵。跨越基隆河的大直橋是北市首座釣竿式斜張橋，每年端午節，就會在橋下舉行精采絕倫的龍舟錦標賽。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "文湖線"
  },
  "BR15": {
    "file": "BR/BR15_劍南路.png",
    "description": "站外百貨公司的摩天輪，為臺北市知名地標之一。附近還有臺北市境內最古老的廟宇「劍潭古寺」;位於古寺旁的「劍南蝴蝶步道」，是長期研究蝴蝶生態的重要地點。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "文湖線"
  },
  "BR16": {
    "file": "BR/BR16_西湖.png",
    "description": "本站與傳統市場共構，走出捷運便可抵達「西湖市場」。轉乘公車可抵達內湖環山路「清代採石場」遺址，見證臺北建城的歷史。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "文湖線"
  },
  "BR17": {
    "file": "BR/BR17_港墘.png",
    "description": "港墘因其位於基隆河畔，昔日是船舶靠岸的碼頭故名。現今，大臺北地區的科技重鎮「內湖科技園區」就位於本站周邊，是3C企業總部及研發中心的群聚之地。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "文湖線"
  },
  "BR18": {
    "file": "BR/BR18_文德.png",
    "description": "又稱「內湖紅樓」的直轄市定古蹟內湖郭氏古宅位於文德路附近的山丘上。位於內湖路二段附近的「碧湖公園」，園中有座大埤湖，湖光粼粼。公園旁臺灣戲曲學院在「碧湖劇場」演出定目劇，展現傳統藝術之美。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "文湖線"
  },
  "BR19": {
    "file": "BR/BR19_內湖.png",
    "description": "「碧山巖開漳聖王廟」為在地漳州人信仰的主要廟宇，而今亦成為必訪的夜景勝地。若是白天造訪，一旁採龍骨意象形塑的「白石湖吊橋」可順著前往生態濕地及觀光草莓園。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "文湖線"
  },
  "BR20": {
    "file": "BR/BR20_大湖公園.png",
    "description": "站內之公共藝術「風箏－悠游天際」沿著扶梯而飛翔，當搭乘電扶梯上升時，使旅人能有與風箏悠游天際之感受；大湖公園的錦帶橋為紅白相間拱橋，造型優雅獨特，與湖面倒影相映成趣，是園內地標。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "文湖線"
  },
  "BR21": {
    "file": "BR/BR21_葫洲.png",
    "description": "本站站體設計意象為表達較靜態的都會景觀，簡潔明朗、色彩繽紛。此外，白鷺鷥山步道蜿蜒繞行又稱「五十彎步道」，是北市特色親山步道之一。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "文湖線"
  },
  "BR22": {
    "file": "BR/BR22_東湖.png",
    "description": "站旁具有歐式建築外觀的影城，為東湖地區的一大地標。五分吊橋是早期內湖地區運送煤礦的交通要道，其遺址為地方產業發展的歷史見證。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "文湖線"
  },
  "BR23": {
    "file": "BR/BR23_南港軟體園區.png",
    "description": "南港軟體工業園區為我國第一且規模最大的軟體產業育成中心，分為三期建設，目標發展成為「亞太軟體中心」。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "文湖線"
  },
  "BR24": {
    "file": "BR/BR24_南港展覽館.png",
    "description": "南港展覽館擁有上、下層展廳，為臺灣目前最大的展覽暨會議中心，也是臺灣第一座綠建築標章的展覽館。捷運站出入口造型如「巨蚌含珠」，為本站之特色地標。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "文湖線"
  },
  "R01": {
    "file": "R/R01_廣慈／奉天宮.png",
    "description": "廣慈博愛園區坐落福德街間，結合社會住宅、衛福大樓及綠地開放，交織出安老扶弱的溫暖意象。松山奉天宮始於清代同治年間，可見唐山客於虎山石洞焚香膜拜的歷史痕跡，值得留影紀念。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "淡水信義線"
  },
  "R02": {
    "file": "R/R02_象山.png",
    "description": "象山步道自然生物豐富，臺北樹蛙、各種蕨類以及鳥類等，猶如生態樂園，是接近淺山享受慢活的好地方。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "淡水信義線"
  },
  "R03": {
    "file": "R/R03_臺北101／世貿.png",
    "description": "TAIPEI 101為全球獨特的多節式超高層摩天大樓。外型上以節節攀升的高度呈現，象徵臺灣在新世紀中的全新視界！毗鄰的世貿大樓，國際貿易、會議、展覽在此薈萃，是臺灣經濟的核心之一。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "淡水信義線"
  },
  "R04": {
    "file": "R/R04_信義安和.png",
    "description": "臨江街觀光夜市庶民通稱通化夜市，規模雖小但美食平價多元。鄰近的文昌家具街，不論現代或古典、時尚或仿古，一條街呈現出多樣家具風情。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "淡水信義線"
  },
  "R05": {
    "file": "R/R05_大安.png",
    "description": "高架於馬路中央的站體，點綴出都會忙碌的特色。復興南路兩側木棉在春夏之交，火豔嬌紅的花朵總讓整條道路鮮活了起來。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "淡水信義線"
  },
  "R06": {
    "file": "R/R06_大安森林公園.png",
    "description": "本站採用玻璃帷幕搭建，下凹式公園與大安森林公園相連融合，營造都會休憩的空間。附近建國花市，花卉樹木繽紛多采！",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "淡水信義線"
  },
  "R07": {
    "file": "R/R07_東門.png",
    "description": "東門市場雖經改建轉型，仍保有傳統市場的型態。車站出口的永康街，小籠包、牛肉麵聞名全球。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "淡水信義線"
  },
  "R08": {
    "file": "R/R08_中正紀念堂.png",
    "description": "中正紀念堂氣度恢弘，大量使用藍、白色系，象徵自由、平等，遼闊的廣場常有鴿群駐足。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "淡水信義線"
  },
  "R09": {
    "file": "R/R09_臺大醫院.png",
    "description": "臺大醫院舊館是日治時代建物，入口大廳外觀華麗，大廳內空間高敞，氣派非凡，為直轄市定古蹟。毗鄰的二二八和平公園裡有臺灣歷史最久的博物館，更是民眾閒適散步的好去處。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "淡水信義線"
  },
  "R10": {
    "file": "R/R10_臺北車站.png",
    "description": "匯集捷運、高鐵、臺鐵及長途客運的臺北車站，為城市的交通樞紐，熙來攘往，車水馬龍，商業鼎盛。周邊還有知名百貨商場，更讓此站熱鬧非凡!",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "淡水信義線"
  },
  "R11": {
    "file": "R/R11_中山.png",
    "description": "臺北之家(光點臺北)前身是美國駐臺領事館，如今成為電影文化交流的場域。來到此站不僅可以感受到臺北都會百貨密集的時尚氛圍;百年桶店的手工木桶，則是商圈歷史發展的見證。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "淡水信義線"
  },
  "R12": {
    "file": "R/R12_雙連.png",
    "description": "逾百年歷史的雙連長老教會，對照歷史悠久的霞海城隍廟，可見此區宗教文化的多元與兼容性。鄰近的馬偕醫院是為紀念馬偕博士在臺行醫的偉大行誼。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "淡水信義線"
  },
  "R13": {
    "file": "R/R13_民權西路.png",
    "description": "本站附近是臺北市著名的婚紗街，沿路陽光飄灑在楓香綠蔭道上，映出玻璃櫥窗內閃耀的浪漫婚紗。而具有特殊玻璃屋頂的站體，也是當地的特色地標。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "淡水信義線"
  },
  "R14": {
    "file": "R/R14_圓山.png",
    "description": "遠處的圓山大飯店國際知名，傳遞著中國建築之美。鄰近的孔廟是一座閩南式建築，每年舉辦祭孔大典，吸引眾多的國內外賓客觀賞。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "淡水信義線"
  },
  "R15": {
    "file": "R/R15_劍潭.png",
    "description": "龍舟造型是臺北捷運系統的代表性，毗鄰的士林觀光夜市，更是國內、外旅客的必訪之地。極具歷史的保齡球館，早期為名流仕紳休閒社交場所而著稱，也傳承著保齡球運動的發展。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "淡水信義線"
  },
  "R16": {
    "file": "R/R16_士林.png",
    "description": "故宮博物院佇立於草木扶疏的環繞下，更顯其內斂而大氣。鄰近的士林官邸為先總統蔣公故居，環境清幽、建築雅緻，顯現出本站周邊富有歷史感的藝文氛圍。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "淡水信義線"
  },
  "R17": {
    "file": "R/R17_芝山.png",
    "description": "芝山文化生態綠園是我國第一座文化生態公園，而臺灣戲曲中心是傳承推廣戲曲藝術與傳統美學的重鎮。附近的天母棒球場，則記錄著棒球賽事的汗水與榮耀。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "淡水信義線"
  },
  "R18": {
    "file": "R/R18_明德.png",
    "description": "磺溪蜿蜒而下，鄰近則有榮華公園為孩子們開闢盡情歡樂的小天地。使館特區亦座落附近，門前的各國國旗飄揚，彰顯我們與各邦交國的深厚情誼。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "淡水信義線"
  },
  "R19": {
    "file": "R/R19_石牌.png",
    "description": "步出捷運站即可以看到清朝時期為防漢人與原住民衝突的界線石牌。循路前往行義公園可見攝影同好，紛紛架著長鏡頭，捕捉臺灣藍鵲美麗身影。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "淡水信義線"
  },
  "R20": {
    "file": "R/R20_唭哩岸.png",
    "description": "舊時利用唭哩岸石製作爐壁的打石文化，如今雖已不再開採，但已深入在地的文化風情中。大屯山系的軍艦岩雪白壯觀佇立於鬱鬱草木之上。慈生宮為本區重要的廟宇。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "淡水信義線"
  },
  "R21": {
    "file": "R/R21_奇岩.png",
    "description": "走進崇仰公園，景觀平臺前就是一片埤塘，各類特色水生植物生氣盎然地挺立池中。遠方丹鳳山巒的輪廓稜線，更可感受到質樸綠意。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "淡水信義線"
  },
  "R22": {
    "file": "R/R22_北投.png",
    "description": "步出由桁架及玻璃帷幕構成的站體，可以感受到現代科技建築手法，饒富特色。鄰近則有直轄市定古蹟周氏節孝坊。北投市場多家以古法製作的傳統紅茶店，更是在諸多美食中成為特色。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "淡水信義線"
  },
  "R22A": {
    "file": "R/R22A_新北投.png",
    "description": "新北投擁有得天獨厚的溫泉資源，其溫泉的歷史可追溯至日治時期，前身為北投溫泉公共浴場，而今已整修為北投溫泉博物館，開放來往遊客參觀、瞭解該地區的溫泉史。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "淡水信義線"
  },
  "R23": {
    "file": "R/R23_復興崗.png",
    "description": "本站是北投機廠的門戶，北投機廠為臺北捷運規模最大、等級最高之機廠，跟隨著公共藝術品小兵立大功，一起觀看軌道分明、交錯的穿插，感受臺北捷運的繁忙調度。國防大學政治作戰學院所在的復興崗，紅磚瓦的立柱體是鮮明的地標。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "淡水信義線"
  },
  "R24": {
    "file": "R/R24_忠義.png",
    "description": "二月份走訪忠義山親山步道，沿途石階落櫻繽紛、樹蔭蔽天，充滿浪漫幽谷之情。山上的國立臺北藝術大學，學風自由浪漫;山下的忠義廟，古意盎然，都讓此區擁有濃濃的藝文思古情懷。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "淡水信義線"
  },
  "R25": {
    "file": "R/R25_關渡.png",
    "description": "可以遠眺水鳥飛翔的關渡大橋，聯繫五股、八里及北投、淡水，紅色醒目，是當地重要地標。進入關渡，一定要來參訪有三百多年歷史的關渡宮，這是北臺灣最古老的媽祖廟，當地重要的信仰中心。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "淡水信義線"
  },
  "R26": {
    "file": "R/R26_竹圍.png",
    "description": "沿著淡水河畔的金色水岸自行車道經過竹圍碼頭，是本站最著名的景點，更是單車者愛好必騎路線之一。沿途除了欣賞河畔風光外，更可遠眺觀音山景。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "淡水信義線"
  },
  "R27": {
    "file": "R/R27_紅樹林.png",
    "description": "這裡擁有全世界珍貴的水筆仔生態，所以於民國75年成立自然保留區，走在木棧道上，可以近距離觀賞獨特的水筆仔，或是奇異造型的彈塗魚，還有橫著行走的招潮蟹。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "淡水信義線"
  },
  "R28": {
    "file": "R/R28_淡水.png",
    "description": "淡水情人橋畔觀賞落日彩霞，透過弧形橋身、水影波光、舢舨船搖曳，映出夕陽餘暉萬千風采！國定古蹟的淡水紅毛城，則可看到荷蘭人重建的歷史足跡，值得留影紀念。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "淡水信義線"
  },
  "G01": {
    "file": "G/G01_新店.png",
    "description": "碧潭因河面水色澄碧而得名，兩岸往來早年是以擺渡渡船為主，碧潭吊橋完工後，不僅成為聯繫中和、新店的重要橋樑，更成為新店地區知名景點。河上常見親子、友人或情侶踩著天鵝船悠遊其中。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "松山新店線"
  },
  "G02": {
    "file": "G/G02_新店區公所.png",
    "description": "捷運站旁的中華路是當地著名的楓香大道，上百株的楓香綠蔭成林。從本站步行至五峰國中站或直接從捷運七張站搭乘公車往山上走，則可看見大香山慈音巖宏偉的宮殿建築，也可沈浸於整山的清香幽渺。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "松山新店線"
  },
  "G03": {
    "file": "G/G03_七張.png",
    "description": "七張原名七張犁，清治時期以多少張犁計算耕地面積(一張犁為五甲地)，是先民拓墾歷程的見證。本站捷運共構大樓，亦為當地的重要地標。鄰近的原野公園則為社區鄰里的休憩場所。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "松山新店線"
  },
  "G03A": {
    "file": "G/G03A_小碧潭.png",
    "description": "本站月臺擁有像光廊一般的透亮明媚，自成一景。遠方的陽光橋畔，有豐富生態資源及多元活動設施。安康路上的毫芒雕刻博物館，展現出嘆為觀止的技藝，可以從捷運新店站搭乘公車前往。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "松山新店線"
  },
  "G04": {
    "file": "G/G04_大坪林.png",
    "description": "與捷運共構的聯合開發大樓，為一棟結構縝密的綠建築，並連接著環狀線與松山新店線。順著景美溪，對應保留傳統特色的當地望族故居劉氏文記堂，形成現代與傳統對照的時空氛圍。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "松山新店線"
  },
  "G05": {
    "file": "G/G05_景美.png",
    "description": "傳統農業以木梘接水灌溉，「景美」位於梘的最尾端，故稱「梘尾」(臺語)。仙跡岩傳說有呂洞賓曾留下足跡而得名，步道上木造的風雅涼亭，創造出視野悠長的視覺饗宴。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "松山新店線"
  },
  "G06": {
    "file": "G/G06_萬隆.png",
    "description": "步出本站可前往視野寬廣的景美運動公園、文山森林公園。超過百年歷史的義芳居古厝，保有傳統閩南風格的三合院建築，見證了早期臺北開拓的歷史。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "松山新店線"
  },
  "G07": {
    "file": "G/G07_公館.png",
    "description": "臺灣大學學風自由，兩側高聳的椰林大道更是蔚為特色。不遠處的自來水博物館，早期是臺北抽取原水、輸送淨水的重要基地，園區後方更是公館自行車道的起始站，且銜接河濱自行車道。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "松山新店線"
  },
  "G08": {
    "file": "G/G08_臺電大樓.png",
    "description": "佔地頗廣的客家文化主題公園，是一個客庄性質的市民公園，其中的敬字亭為客家先民敬惜字紙的象徵，非常具代表性。本站以臺電大樓命名，出站即可見這棟矗立穩健的建築。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "松山新店線"
  },
  "G09": {
    "file": "G/G09_古亭.png",
    "description": "藍天作底、大樹相襯的紀州庵，保有古色古香的日式建築風采，是臺北市第一個以文學為主題的藝文空間。車站旁的師範大學校園內四棟日治時期建築，都為當地帶來濃濃文藝氣息。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "松山新店線"
  },
  "G10": {
    "file": "G/G10_中正紀念堂.png",
    "description": "中正紀念堂氣度恢弘，大量使用藍、白色系，象徵自由、平等，遼闊的廣場常有鴿群駐足。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "松山新店線"
  },
  "G11": {
    "file": "G/G11_小南門.png",
    "description": "國立歷史博物館與毗鄰的植物園荷花池，是臺北人看展覽及散步的好去處，在此也常可見學生寫生作畫。不遠處的小南門，精緻典雅，常是攝影師鏡頭下的作品。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "松山新店線"
  },
  "G12": {
    "file": "G/G12_西門.png",
    "description": "西門町可說是新舊交融，不僅是年輕人逛街購物、看電影與約會的聖地，還有以國樂演奏為主場地的中山堂，及以藝文活動為主軸的西門紅樓。透過古建物與高樓大廈交雜出臺北的繁榮與歷史脈絡。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "松山新店線"
  },
  "G13": {
    "file": "G/G13_北門.png",
    "description": "紅灰相襯的北城門，屹立在車水馬龍的街道中，是世界僅存的閩南式碉堡城門。旁邊是臺北著名的相機街，而身後的臺北郵局為直轄市定古蹟，見證臺北近百年的絕代風華。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "松山新店線"
  },
  "G14": {
    "file": "G/G14_中山.png",
    "description": "臺北之家(光點臺北)前身是美國駐臺領事館，如今成為電影文化交流的場域。來到此站不僅可以感受到臺北都會百貨密集的時尚氛圍;百年桶店的手工木桶，則是商圈歷史發展的見證。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "松山新店線"
  },
  "G15": {
    "file": "G/G15_松江南京.png",
    "description": "四平陽光商圈，早期有著女人街之稱，流行商品琳琅滿目。相隔不遠還有展現袖珍藝術的博物館，及體驗造紙文化的紙博物館，可說是商業、文化薈萃之地。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "松山新店線"
  },
  "G16": {
    "file": "G/G16_南京復興.png",
    "description": "商業辦公大樓及川流不息的交通，本站已成為商業區的交通樞紐，繁榮了周邊的經濟商圈。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "松山新店線"
  },
  "G17": {
    "file": "G/G17_臺北小巨蛋.png",
    "description": "時常舉辦大型活動的臺北小巨蛋，是城市的大舞臺，為民眾帶來許多寓教於樂的文化及體育活動，鄰近的臺北田徑場更是一座舉辦國際賽事的重要場地。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "松山新店線"
  },
  "G18": {
    "file": "G/G18_南京三民.png",
    "description": "滿足鐵道迷的臺北機廠鐵道博物館，館內擁有歷代不同時期的鐵道車廂，其步行5分鐘則有館藏豐富的臺北偶戲館，可說是歷史與藝文的結集。遠方更有連結南港汐止的交通要道—麥帥一橋，與基隆河相映成景。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "松山新店線"
  },
  "G19": {
    "file": "G/G19_松山.png",
    "description": "饒河夜市為臺北著名的觀光夜市，胡椒餅及藥燉排骨是最著名的特色小吃。毗鄰的松山慈祐宮，距今已有兩百多年歷史，更是當地人的信仰中心。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "松山新店線"
  },
  "O01": {
    "file": "O/O01_南勢角.png",
    "description": "清乾隆二十年創建的烘爐地，是著名發達求財的廟宇，除擁有兩百多年歷史外，還有座全臺最大土地公像。華新街因緬甸華僑群聚，每年都舉辦傳統的潑水儀式為民眾祈福。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "中和新蘆線"
  },
  "O02": {
    "file": "O/O02_景安.png",
    "description": "著名的中和圓通寺，採純佛教式建築風格，仿唐式造型中帶有日式風味。最具特色的則是入口山門內擺放的彌勒佛像，笑臉迎接遠道之賓客，是謂悅爾眾心。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "中和新蘆線"
  },
  "O03": {
    "file": "O/O03_永安市場.png",
    "description": "八二三紀念公園占地11公頃，園內動植物生態多元、設施豐富，有雙和之肺的美名。與公園比鄰的國立臺灣圖書館是國內空間規模最大之國立圖書館。鄰近的永安市場，為當地傳統市場。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "中和新蘆線"
  },
  "O04": {
    "file": "O/O04_頂溪.png",
    "description": "永和網溪別墅現今是臺灣本土藝術家楊三郎美術館，館前映入眼簾是楊三郎先生坐姿作畫銅像，神情專注。豆漿、燒餅及油條是永和代表性的傳統美食，更深深吸引著中外大眾的味蕾。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "中和新蘆線"
  },
  "O05": {
    "file": "O/O05_古亭.png",
    "description": "藍天作底、大樹相襯的紀州庵，保有古色古香的日式建築風采，是臺北市第一個以文學為主題的藝文空間。車站旁的師範大學校園內四棟日治時期建築，都為當地帶來濃濃文藝氣息。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "中和新蘆線"
  },
  "O06": {
    "file": "O/O06_東門.png",
    "description": "東門市場雖經改建轉型，仍保有傳統市場的型態。車站出口的永康街，小籠包、牛肉麵聞名全球。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "中和新蘆線"
  },
  "O07": {
    "file": "O/O07_忠孝新生.png",
    "description": "本站周邊除臺北科大外，還有著名3C數位賣場「光華數位新天地」，及玉、石、文物展售場「建國假日玉市」。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "中和新蘆線"
  },
  "O08": {
    "file": "O/O08_松江南京.png",
    "description": "四平陽光商圈，早期有著女人街之稱，流行商品琳琅滿目。相隔不遠還有展現袖珍藝術的博物館，及體驗造紙文化的紙博物館，可說是商業、文化薈萃之地。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "中和新蘆線"
  },
  "O09": {
    "file": "O/O09_行天宮.png",
    "description": "行天宮又稱恩主公廟，是北臺灣信眾最多的廟宇之一；位於廟旁的地下街，為著名的命理街。除了前來敬神收驚的善男信女外，還有冀望解惑、批命的中、外民眾慕名而來。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "中和新蘆線"
  },
  "O10": {
    "file": "O/O10_中山國小.png",
    "description": "在人聲鼎沸的晴光商圈周邊，有著歷史悠久的真光堂，往花博公園的方向走去，還有閩南式建築的林安泰古厝，其隨月樓設計精緻典雅，為地方增添多元的建築風格。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "中和新蘆線"
  },
  "O11": {
    "file": "O/O11_民權西路.png",
    "description": "本站附近是臺北市著名的婚紗街，沿路陽光飄灑在楓香綠蔭道上，映出玻璃櫥窗內閃耀的浪漫婚紗。而具有特殊玻璃屋頂的站體，也是當地的特色地標。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "中和新蘆線"
  },
  "O12": {
    "file": "O/O12_大橋頭.png",
    "description": "早期淡水港開港後，大稻埕成為臺北城的物資集散中心。唐山帆船的仿真船現為碼頭新地標，於碼頭展示。遊客沿著迪化街仍可以一窺街上風華絕代的古式樓房樣貌與手工技藝店鋪。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "中和新蘆線"
  },
  "O13": {
    "file": "O/O13_臺北橋.png",
    "description": "本站軌道側琺瑯板上的臺北橋舊照，記錄了大橋的歷史。臺北橋的前身追溯自清領及日治時期的木橋，後重建為鐵橋，「鐵橋夕照」是當時臺北八景之一。附近的忠孝碼頭是新北市政府水上巴士的停泊站之一。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "中和新蘆線"
  },
  "O14": {
    "file": "O/O14_菜寮.png",
    "description": "緊鄰本站的中山藝術公園，除了有藝術家的大型藝術品「鼎藝三重」、「律動三重」點綴之外，在不遠處還有三重綜合運動館，供民眾休閒運動，為三重注入清新的活力。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "中和新蘆線"
  },
  "O15": {
    "file": "O/O15_三重.png",
    "description": "位於三重站的幸福水漾公園，規劃許多幸福甜蜜、色彩豐富的裝置藝術，夜間還可在此觀賞新北大橋的燈光美景，是情侶與親子必攻的熱門夢幻景點之一。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "中和新蘆線"
  },
  "O16": {
    "file": "O/O16_先嗇宮.png",
    "description": "直轄市定古蹟三重先嗇宮原名「五穀先帝廟」又名「五谷王廟」，先民以農為業，奉祀可保佑收成與傳說擁有醫病神力的神農大帝。已有超過二百多年的歷史，為三重區最古老的廟宇。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "中和新蘆線"
  },
  "O17": {
    "file": "O/O17_頭前庄.png",
    "description": "新莊境內列為古蹟的廟宇眾多，而位於頭前庄站附近的保元宮「弄過火」儀式已被文化局列入新北市重要資產之一，也是當地重要的民俗活動。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "中和新蘆線"
  },
  "O18": {
    "file": "O/O18_新莊.png",
    "description": "有三百多年歷史的老街，是臺灣發展史的縮影，古蹟廟宇、百年老店林立。中正路的老字號鐘鼓廠，為世界著名打擊樂團之指定用鼓。新莊體育場多項國際賽事在此競技，運動公園佔地廣大，花木扶疏。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "中和新蘆線"
  },
  "O19": {
    "file": "O/O19_輔大.png",
    "description": "追求真、善、美、聖的輔仁大學，為天主教會在我國設立的第一所大學。校園美景處處可見，尤其是大型無柱仿羅馬競技場建築的中美堂，為重要景點之一。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "中和新蘆線"
  },
  "O20": {
    "file": "O/O20_丹鳳.png",
    "description": "丹鳳取自「雙鳳朝牡丹」之句，新莊十八份坑山及白袍嶺即是傳說中「雙鳳」，而牡丹心山頭，穩坐雙鳳之中，故早期新莊有諺「天下第一山、雙鳳朝牡丹」。青年公園為當地自然生態保育公園。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "中和新蘆線"
  },
  "O21": {
    "file": "O/O21_迴龍.png",
    "description": "本站相傳原為一處龍穴，故名迴龍。樂生療養院舊院區被指定為文化景觀與歷史建築，並獲行政院遴選為臺灣世界文化遺產潛力點之一。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "中和新蘆線"
  },
  "O50": {
    "file": "O/O50_三重國小.png",
    "description": "本站以飛越花圃作為車站設計主題，表達白鷺鷥飛越一片花海再度展翅高飛景象。三重國小是有百年歷史的地方小學，而在地著名的三和夜市，有許多老字號小吃，是最大特色。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "中和新蘆線"
  },
  "O51": {
    "file": "O/O51_三和國中.png",
    "description": "因收留許多貓咪而有貓廟之稱的義天宮，吸引許多愛貓者前去探貓。附近的永盛公園除了許多藝術造景外，每當花季來臨，還能享受落英繽紛的春之饗宴。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "中和新蘆線"
  },
  "O52": {
    "file": "O/O52_徐匯中學.png",
    "description": "本站以飛行中的白鷺鷥為出入口的裝置意象，饒富意涵。隔壁歷史悠久的徐匯中學則為天主教學校。鄰近的碧華布街，是各式布匹的批發中心。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "中和新蘆線"
  },
  "O53": {
    "file": "O/O53_三民高中.png",
    "description": "有一百多年歷史的湧蓮寺為當地主要的活動與生活重心。附近除了商圈林立外，亦為傳統美食重鎮，也有多家販賣切仔麵的店家。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "中和新蘆線"
  },
  "O54": {
    "file": "O/O54_蘆洲.png",
    "description": "蘆洲因長滿蘆葦的沙洲地命名。站內的公共藝術舞之羽，展現了光影變化的美感。站外的微風運河，則常見水上風帆活動。遠方的蘆洲李宅，則為閩南建築的國定古蹟。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "中和新蘆線"
  },
  "BL01": {
    "file": "BL/BL01_頂埔.png",
    "description": "出站即到精密製造電子、電腦產業為主力的高科技園區，不遠處還有俗稱土城祖師廟的永福岩，建立於日治時期，主祀清水祖師，是地區的信仰中心。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "板南線"
  },
  "BL02": {
    "file": "BL/BL02_永寧.png",
    "description": "土城承天禪寺是賞桐花最佳旅遊景點之一。新北市政府每年四、五月舉辦土城桐花節，即是在本站安排接駁車接送民眾。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "板南線"
  },
  "BL03": {
    "file": "BL/BL03_土城.png",
    "description": "始於日治時期的土城國小，百年來孕育了無數英才。土城市民農園，提供市民承租，民眾除可親自體驗農作樂趣，部分收成也回饋弱勢團體。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "板南線"
  },
  "BL04": {
    "file": "BL/BL04_海山.png",
    "description": "本站公共藝術「牧場」，提供民眾可在此小憩。除此之外，附近的公館溝觀光步道，也是民眾賞櫻、休閒的最佳去處。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "板南線"
  },
  "BL05": {
    "file": "BL/BL05_亞東醫院.png",
    "description": "亞東醫院為新北市重要的醫學中心。本站出入口為打造板橋之意象，以「橋」的形式設計拱橋外觀；一旁的湳仔溝自行車道，全程綠意盎然，讓人感到清新愜意。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "板南線"
  },
  "BL06": {
    "file": "BL/BL06_府中.png",
    "description": "板橋林本源園邸，是現今僅存最完整的園林建築。位於板橋國小大門內庭院的「枋橋建學碑」是日治時代表彰板橋林家在此興建公學校校舍，對板橋地區教學的貢獻，已列為直轄市定古蹟。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "板南線"
  },
  "BL07": {
    "file": "BL/BL07_板橋.png",
    "description": "匯集捷運、高鐵、臺鐵及客運的板橋站，除新北市政府進駐於此外，林立百貨公司亦吸引購物人潮。由本站可轉乘公車至板橋435藝文特區，享受藝術的公共空間。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "板南線"
  },
  "BL08": {
    "file": "BL/BL08_新埔.png",
    "description": "位在本站旁板橋民生高架橋下的板橋花市是新北市大型的花卉市場。新埔市場，每日提供各式蔬果熟食，是當地居民重要生活市集。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "板南線"
  },
  "BL09": {
    "file": "BL/BL09_江子翠.png",
    "description": "本站附近的音樂公園，除了有特殊的琴鍵廣場外，還有親水噴泉廣場、音樂雕塑等設施。華江碼頭是新北市水上巴士的停泊站之一。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "板南線"
  },
  "BL10": {
    "file": "BL/BL10_龍山寺.png",
    "description": "艋舺龍山寺為國定古蹟，附近的華西街夜市是國際知名的觀光夜市。西昌街青草巷傳來濃濃青草藥香味，艋舺開墾之初，民間治療多仰賴廟籤至青草巷抓藥，現代則成為自然養生的飲品。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "板南線"
  },
  "BL11": {
    "file": "BL/BL11_西門.png",
    "description": "西門町可說是新舊交融，不僅是年輕人逛街購物、看電影與約會的聖地，還有以國樂演奏為主場地的中山堂，及以藝文活動為主軸的西門紅樓。透過古建物與高樓大廈交雜出臺北的繁榮與歷史脈絡。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "板南線"
  },
  "BL12": {
    "file": "BL/BL12_臺北車站.png",
    "description": "匯集捷運、高鐵、臺鐵及長途客運的臺北車站，為城市的交通樞紐，熙來攘往，車水馬龍，商業鼎盛。周邊還有知名百貨商場，更讓此站熱鬧非凡!",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "板南線"
  },
  "BL13": {
    "file": "BL/BL13_善導寺.png",
    "description": "善導寺在日據時期，原名淨土宗臺北開教院。附近的華山1914文化創意產業園區，前身為「臺北酒廠」，留有許多歷史悠久的廠區及建物。轉型為文創園區後，吸引許多文創產業在此進駐，別有一番藝文風情。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "板南線"
  },
  "BL14": {
    "file": "BL/BL14_忠孝新生.png",
    "description": "本站周邊除臺北科大外，還有著名3C數位賣場「光華數位新天地」，及玉、石、文物展售場「建國假日玉市」。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "板南線"
  },
  "BL15": {
    "file": "BL/BL15_忠孝復興.png",
    "description": "本站周邊百貨商店及餐館櫛比鱗次，東區地下街連接前後車站，逛街購物不畏晴雨寒暑，每日人潮熙來攘往，是臺北捷運最熱鬧的車站之一。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "板南線"
  },
  "BL16": {
    "file": "BL/BL16_忠孝敦化.png",
    "description": "樟樹成蔭鑲嵌許多現代公共藝術的敦化南路，是臺北市著名街景，也是情侶約會、逛街血拼的聚集地，感受都市繁華與公共藝術的交錯。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "板南線"
  },
  "BL17": {
    "file": "BL/BL17_國父紀念館.png",
    "description": "國父紀念館飛簷式建築，以及定時國軍儀隊交接儀式，吸引中外遊客的目光與讚嘆。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "板南線"
  },
  "BL18": {
    "file": "BL/BL18_市政府.png",
    "description": "本站建於臺北市政府附近，且與長途客運轉運站以及百貨商場連通，形成人車交錯的現代都會景觀。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "板南線"
  },
  "BL19": {
    "file": "BL/BL19_永春.png",
    "description": "永春陂初為福建永春人開墾而得名，頗具盛名的永春市場於虎林街上，街道兩旁和中央攤商聚集，各式食材應有盡有，尤至傍晚，人聲鼎沸，熱鬧非凡。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "板南線"
  },
  "BL20": {
    "file": "BL/BL20_後山埤.png",
    "description": "本站鄰近臺北最大的成衣批發市場五分埔，商圈內有超過上千家的服飾商店，批發零售齊聚選購。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "板南線"
  },
  "BL21": {
    "file": "BL/BL21_昆陽.png",
    "description": "本站的公共藝術「旋」，是以多組烤漆不銹鋼板製成旋轉木馬剪影鑲嵌於玻璃窗中。聯合開發大樓興建前，站在南港機廠附近天橋上，捕捉電聨車自地下隧道現身的瞬間，則是軌道迷津津樂道的精彩畫面!",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "板南線"
  },
  "BL22": {
    "file": "BL/BL22_南港.png",
    "description": "本站規劃為捷運、高鐵、臺鐵交會，肩負地區繁榮的重任。此外，多功能性的「極限運動訓練中心」，使民眾能觀賞競技比賽並實際體驗多種運動。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "板南線"
  },
  "BL23": {
    "file": "BL/BL23_南港展覽館.png",
    "description": "南港展覽館擁有上、下層展廳，為臺灣目前最大的展覽暨會議中心，也是臺灣第一座綠建築標章的展覽館。捷運站出入口造型如「巨蚌含珠」，為本站之特色地標。",
    "source": "https://www.metro.taipei/cp.aspx?n=A4C600A215B0B481",
    "line": "板南線"
  },
  "Y07": {
    "file": "Y/Y07_大坪林.png",
    "description": "劉氏文記堂記載著家族熱心地方公益，與當地發展具重大貢獻，為大坪林堂族，意義非凡",
    "source": "https://www.dorts.ntpc.gov.tw/documentary/articleInfo/5v7m99KemB8a",
    "line": "環狀線"
  },
  "Y08": {
    "file": "Y/Y08_十四張.png",
    "description": "本站結合環狀線與安坑輕軌交會景色，串連並拉近與安坑的距雞",
    "source": "https://www.dorts.ntpc.gov.tw/documentary/articleInfo/5v7m99KemB8a",
    "line": "環狀線"
  },
  "Y09": {
    "file": "Y/Y09_秀朗橋.png",
    "description": "秀朗橋為連接中和與新店之間的橋標，横跨新店溪，是連接多點的交通要道",
    "source": "https://www.dorts.ntpc.gov.tw/documentary/articleInfo/5v7m99KemB8a",
    "line": "環狀線"
  },
  "Y10": {
    "file": "Y/Y10_景平.png",
    "description": "站體與建築共構，是環狀線最高站體，凌駕於地面能欣賞無數美景",
    "source": "https://www.dorts.ntpc.gov.tw/documentary/articleInfo/5v7m99KemB8a",
    "line": "環狀線"
  },
  "Y11": {
    "file": "Y/Y11_景安.png",
    "description": "著名的圓通寺，建廟將近百年，坐落在山林之間環境清幽，左右兩側有大象及石獅子守護神",
    "source": "https://www.dorts.ntpc.gov.tw/documentary/articleInfo/5v7m99KemB8a",
    "line": "環狀線"
  },
  "Y12": {
    "file": "Y/Y12_中和.png",
    "description": "鄰近特色主題恐龍園區，不僅是親子好去處還能觀賞捷運穿核過城市的景象",
    "source": "https://www.dorts.ntpc.gov.tw/documentary/articleInfo/5v7m99KemB8a",
    "line": "環狀線"
  },
  "Y13": {
    "file": "Y/Y13_橋和.png",
    "description": "車站周邊的員山公園及遠雄左岸橋，親子一同騎乘腳踏車與遊憩的好地方",
    "source": "https://www.dorts.ntpc.gov.tw/documentary/articleInfo/5v7m99KemB8a",
    "line": "環狀線"
  },
  "Y14": {
    "file": "Y/Y14_中原.png",
    "description": "地上五層疊式月台車站，利用中原溝沿線公有地開關人行步道，不僅有效提高便利性還保有安全性",
    "source": "https://www.dorts.ntpc.gov.tw/documentary/articleInfo/5v7m99KemB8a",
    "line": "環狀線"
  },
  "Y15": {
    "file": "Y/Y15_板新.png",
    "description": "被列為古蹟的板橋放送所，曾是板橋區的電台廣播發射設施，如今綠化己成為民眾休憩空間",
    "source": "https://www.dorts.ntpc.gov.tw/documentary/articleInfo/5v7m99KemB8a",
    "line": "環狀線"
  },
  "Y16": {
    "file": "Y/Y16_板橋.png",
    "description": "新北市三鐵共構的板橋站，是城市的交通椻紐，引領周邊繁華熱鬧、商業鼎盛",
    "source": "https://www.dorts.ntpc.gov.tw/documentary/articleInfo/5v7m99KemB8a",
    "line": "環狀線"
  },
  "Y17": {
    "file": "Y/Y17_新埔民生.png",
    "description": "鄰近擁有充滿藝術氣息的新北市藝文中心，提供圖書資訊，推廣社會教育及活動展演",
    "source": "https://www.dorts.ntpc.gov.tw/documentary/articleInfo/5v7m99KemB8a",
    "line": "環狀線"
  },
  "Y18": {
    "file": "Y/Y18_頭前庄.png",
    "description": "新月橋為全台雙跨距最長的鋼拱橋，晚上的七彩燈光秀更是充滿視覺餐宴",
    "source": "https://www.dorts.ntpc.gov.tw/documentary/articleInfo/5v7m99KemB8a",
    "line": "環狀線"
  },
  "Y19": {
    "file": "Y/Y19_幸福.png",
    "description": "中港大排建構了線意盎然的親水河廊，閒情逸致散步在其中能感受滿滿的幸福",
    "source": "https://www.dorts.ntpc.gov.tw/documentary/articleInfo/5v7m99KemB8a",
    "line": "環狀線"
  },
  "Y20": {
    "file": "Y/Y20_新北產業園區.png",
    "description": "站體與機場捷運交會，以飛機意象作為連結國際的匯聚地",
    "source": "https://www.dorts.ntpc.gov.tw/documentary/articleInfo/5v7m99KemB8a",
    "line": "環狀線"
  }
};
  const TYPES = {
    property: { label: '一般土地', icon: '🏠', cls: 'property' },
    facility: { label: '大型設施地', icon: '🏢', cls: 'facility' },
    hospital: { label: '醫院', icon: '🏥', cls: 'hospital' },
    prison:   { label: '監獄', icon: '🔒', cls: 'prison' },
    chance:   { label: '機會命運', icon: '❓', cls: 'chance' },
    minigame: { label: '遊戲格', icon: '🎮', cls: 'minigame' },
    event:    { label: '事件格', icon: '⭐', cls: 'event' },
    shop:     { label: '商店', icon: '🛍️', cls: 'shop' },
  };
  const MINIGAME_STATIONS = ['公館', '劍潭', '昆陽', '動物園', '大橋頭', '臺北小巨蛋'];
  const EVENT_STATIONS = ['新北產業園區', '關渡', '市政府', '中和', '內湖', '板橋'];

  function typeOf(name) {
    const base = window.EVENT_DATA?.getStationType?.(name) || 'property';
    if (base === 'prison' || base === 'hospital') return base;
    if (MINIGAME_STATIONS.includes(name) || base === 'minigame') return 'minigame';
    if (base === 'chance') return 'chance';
    const cd = window.COMMERCE_DATA || {};
    if (cd.facilities?.[name] || cd.specialFacilities?.[name]) return 'facility';
    if (cd.shopStations?.includes(name)) return 'shop';
    if (base === 'airport' || EVENT_STATIONS.includes(name) || window.SPECIAL_EVENTS?.stations?.[name]) return 'event';
    return 'property';
  }


  function decorate(node) {
    const art = document.getElementById('stationArt');
    const desc = document.getElementById('stationDesc');
    const typeEl = document.getElementById('stationType');
    const t = TYPES[typeOf(node.name)];
    typeEl.className = 'station-type type-' + t.cls;
    typeEl.innerHTML = '<i aria-hidden="true">' + t.icon + '</i>' + t.label;
    const code = node.codes.find(code => stamps[code]);
    art.classList.toggle('has-stamp', !!code);
    if (!code) return;
    const img = new Image();
    img.className = 'stamp-img';
    art.replaceChildren(img);
    const stamp = stamps[code];
    img.src = 'assets/stamps/metro/' + stamp.file;
    img.alt = code + ' ' + node.name + ' ' + stamp.line + '紀念章';
    const source = document.createElement('a');
    source.href = stamp.source;
    source.className = 'stamp-source';
    source.target = '_blank';
    source.rel = 'noopener';
    source.textContent = '資料來源';
    desc.replaceChildren(stamp.description, source);
  }
  return { decorate, typeOf, TYPES };
})();
