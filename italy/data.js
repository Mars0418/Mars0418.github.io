const SOURCES = {
  rome: ['Turismo Roma · 罗马市旅游局', 'https://www.turismoroma.it/en'],
  romeFood: ['Turismo Roma · 餐饮资料', 'https://www.turismoroma.it/en/tag/food-wine'],
  colosseum: ['罗马斗兽场考古公园 · 参观信息', 'https://colosseo.it/en/opening-times-and-tickets/'],
  pantheon: ['Turismo Roma · 万神庙', 'https://www.turismoroma.it/en/places/pantheon'],
  trevi: ['Turismo Roma · 特雷维喷泉', 'https://www.turismoroma.it/en/places/trevi-fountain'],
  vatican: ['梵蒂冈博物馆', 'https://www.museivaticani.va/content/museivaticani/en.html'],
  peter: ['圣彼得大教堂', 'https://www.basilicasanpietro.va/en'],
  florence: ['Italia.it · 佛罗伦萨', 'https://www.italia.it/en/tuscany/florence'],
  accademia: ['佛罗伦萨学院美术馆', 'https://www.galleriaaccademiafirenze.it/en/'],
  duomoFlorence: ['Opera del Duomo · 佛罗伦萨教堂建筑群', 'https://duomo.firenze.it/en/home'],
  medici: ['美第奇-里卡尔迪宫', 'https://www.palazzomediciriccardi.it/en/'],
  cross: ['圣十字教堂', 'https://www.santacroceopera.it/en/'],
  uffizi: ['乌菲兹美术馆', 'https://www.uffizi.it/en/the-uffizi'],
  bologna: ['Bologna Welcome · 博洛尼亚旅游局', 'https://www.bolognawelcome.com/en'],
  towers: ['Bologna Welcome · 双塔周边及开放通告', 'https://www.bolognawelcome.com/en/press-news/press-news-asinelli-tower-closing'],
  bolognaFood: ['Bologna Welcome · 博洛尼亚吃什么', 'https://www.bolognawelcome.com/en/blog/what-to-eat-in-bologna'],
  porticoes: ['UNESCO · 博洛尼亚拱廊', 'https://whc.unesco.org/en/list/1650/'],
  university: ['博洛尼亚大学', 'https://www.unibo.it/en'],
  milan: ['Italia.it · 米兰', 'https://www.italia.it/en/lombardy/milan'],
  foodItaly: ['Italia.it · 意大利饮食文化', 'https://www.italia.it/en/italy/food-and-wine'],
  restaurantsRome: ['Turismo Roma · 罗马餐饮资料', 'https://www.turismoroma.it/en/tag/food-wine'],
  restaurantsFlorence: ['Feel Florence · 佛罗伦萨餐饮资料', 'https://www.feelflorence.it/en/food-and-wine'],
  restaurantsBologna: ['Bologna Welcome · 博洛尼亚餐饮资料', 'https://www.bolognawelcome.com/en/blog/what-to-eat-in-bologna'],
  restaurantsMilan: ['YesMilano · 米兰餐饮资料', 'https://www.yesmilano.it/en/see-and-do/food'],
  wikimedia: ['Wikimedia Commons · 食物图片', 'https://commons.wikimedia.org/wiki/Category:Food_of_Italy'],
  castle: ['米兰斯福尔扎城堡', 'https://www.milanocastello.it/en'],
  duomoMilan: ['米兰大教堂', 'https://www.duomomilano.it/en/'],
  scala: ['斯卡拉歌剧院博物馆', 'https://www.museoscala.org/en/index.html'],
  novecento: ['二十世纪博物馆', 'https://www.museodelnovecento.org/it/'],
  adi: ['ADI · 设计博物馆', 'https://www.adi-design.org/adi-design-museum.html'],
  climate: ['Open-Meteo · 历史天气资料', 'https://open-meteo.com/en/docs/historical-weather-api'],
  forecast: ['Open-Meteo · 预报接口', 'https://open-meteo.com/en/docs'],
  earth: ['Natural Earth · 地理边界数据', 'https://www.naturalearthdata.com/'],
  osm: ['OpenStreetMap · 地图数据', 'https://www.openstreetmap.org/copyright'],
};

const CITIES = [
  {id:'rome', name:'罗马', local:'Roma', coord:[41.894,12.492], stay:'1.20—1.24 · 4 晚', date:'01.20 — 01.24', day:21, climate:[3.3,11.4], hotel:'Eurostars Roma Aeterna', label:'古罗马遗迹与巴洛克街巷', desc:'从斗兽场的拱券走到万神庙的穹顶，再到特雷维喷泉和西班牙阶梯。几天里可以对照古罗马、文艺复兴与巴洛克时期留下的空间。', source:'rome', model:'colosseum', clothing:'早晚穿保暖内层和挡风外套。古罗马广场有碎石和石板路，选抓地力好的步行鞋。'},
  {id:'vatican', name:'梵蒂冈', local:'Città del Vaticano', coord:[41.904,12.454], stay:'1.22 日访 · 住罗马', date:'01.22', day:22, climate:[3.3,11.4], hotel:'当晚返回罗马酒店', label:'博物馆与圣彼得广场', desc:'在梵蒂冈博物馆看壁画与馆藏，随后到圣彼得大教堂观察穹顶、广场和环抱式柱廊。两处分别组织入场。', source:'vatican', model:'basilica', clothing:'安检排队时会在户外等候。进教堂要遮住肩膀和膝盖，建议穿保暖长裤。'},
  {id:'florence', name:'佛罗伦萨', local:'Firenze', coord:[43.773,11.256], stay:'1.24—1.26 · 2 晚', date:'01.24 — 01.26', day:24, climate:[1.5,9.0], hotel:'Hilton Florence Metropole Hotel', label:'文艺复兴与阿尔诺河', desc:'从《大卫》与乌菲兹的绘画出发，在洗礼堂、领主广场和老桥之间看雕塑、宗教建筑与街道如何连成一体。', source:'florence', model:'florence', clothing:'沿河和早晨体感更凉。建议羊毛衫或抓绒加外层，馆内便于脱下外套。'},
  {id:'bologna', name:'博洛尼亚', local:'Bologna', coord:[44.496,11.346], stay:'1.26—1.27 · 1 晚', date:'01.26 — 01.27', day:26, climate:[0.1,8.1], hotel:'UNA Hotels San Vitale Bologna', label:'拱廊、双塔与大学城', desc:'从大学区走到马焦雷广场，在赭红色建筑之间体验连续的拱廊。双塔按团程看周边。', source:'bologna', model:'towers', clothing:'清晨可能接近冰点，带围巾和手套。雨天走拱廊时留意湿滑的石砖。'},
  {id:'milan', name:'米兰', local:'Milano', coord:[45.467,9.185], stay:'1.27—1.29 · 2 晚', date:'01.27 — 01.29', day:27, climate:[-1.4,7.1], hotel:'Hotel Da Vinci', label:'哥特建筑、艺术与设计', desc:'从城堡与哥特大教堂，走到二十世纪博物馆和 ADI 设计博物馆。早晚较冷，广场和公园适合带挡风层。', source:'milan', model:'gothic', clothing:'五站中历史气温最低。优先带羽绒服、围巾和手套，室内参观时再减层。'},
];

const POIS = [
  ['colosseum','rome','罗马斗兽场','Colosseo',41.8902,12.4922,'古迹','colosseum','colosseum','rome','从外墙的环形拱券看竞技场如何组织观众进出。','和古罗马广场、凯旋门一起看。团队入场时间以预约为准，提前对照考古公园的安检及证件要求。'],
  ['forum','rome','古罗马广场','Foro Romano',41.8925,12.4853,'古迹','forum','colosseum',null,'古罗马政治、宗教和公共生活的核心遗址。','跟团先认古道、柱廊和神庙基座。石板路与坡道较多，雨后走慢一些。'],
  ['constantine','rome','君士坦丁凯旋门','Arco di Costantino',41.8898,12.4906,'古迹','arch','colosseum',null,'斗兽场旁的三拱凯旋门，可以近看浮雕与不同年代的石刻。','按团程在周边看外观。它和斗兽场在同一片步行区域。'],
  ['musei','vatican','梵蒂冈博物馆','Musei Vaticani',41.9065,12.4536,'美术馆','museum','vatican',null,'馆藏由多组宫殿和长廊串联，西斯廷礼拜堂是重要看点。','按团体路线游览，提前核对入馆和礼拜堂规定。西斯廷礼拜堂禁止拍摄。'],
  ['peter','vatican','圣彼得大教堂','Basilica di San Pietro',41.9022,12.4539,'教堂','basilica','peter','vatican','教堂穹顶与广场柱廊共同塑造了梵蒂冈的轮廓。','与博物馆分别统筹入场。给安检留时间，遮住肩膀和膝盖。登顶安排等团方确认。'],
  ['angelo','rome','圣天使城堡','Castel Sant’Angelo',41.9031,12.4663,'古迹','roundcastle','rome',null,'从哈德良陵墓演变为堡垒，圆形主体紧靠台伯河。','团程为城堡与桥周边游览，入内安排请以领队通知为准。'],
  ['angelbridge','rome','圣天使桥','Ponte Sant’Angelo',41.9018,12.4666,'街区','bridge','rome',null,'桥上雕塑和台伯河两岸视野构成一条接近城堡的步行轴线。','在约定集合点前留时间过桥。拍摄时给其他行人让路。'],
  ['pantheon','rome','万神庙','Pantheon',41.8986,12.4769,'古迹','pantheon','pantheon','pantheon','柱廊后是圆形大厅，穹顶中央的圆孔让自然光落入室内。','可留意内外的空间反差。开放和宗教活动时间以场馆当日公告为准。'],
  ['trevi','rome','特雷维喷泉','Fontana di Trevi',41.9009,12.4833,'街区','fountain','trevi','trevi','巴洛克喷泉借宫殿立面组成层叠的水景。','现场根据客流控制近距离参观。开放方式和可能的费用出发前查官方，不提前假定。'],
  ['spanish','rome','西班牙阶梯','Scalinata di Trinità dei Monti',41.9060,12.4828,'街区','steps','rome',null,'宽阔台阶连接西班牙广场与山上的教堂。','按现场规定通行，不在阶梯上坐卧或停留用餐。'],
  ['accademia','florence','佛罗伦萨学院美术馆','Galleria dell’Accademia',43.7768,11.2583,'美术馆','david','accademia',null,'以米开朗琪罗的《大卫》著称，也可观察未完成的《囚徒》。','先跟着团体讲解找雕塑大厅，再看作品比例及凿刻痕迹。入场时段由团方统筹。'],
  ['baptistery','florence','圣约翰洗礼堂','Battistero di San Giovanni',43.7731,11.2545,'教堂','octagon','duomoFlorence',null,'八角形平面与深浅大理石拼纹是最易辨认的特征。','在大教堂广场可一起观察钟楼与洗礼堂。留意修复开放范围及团方安排。'],
  ['vecchio','florence','维琪奥宫','Palazzo Vecchio',43.7694,11.2562,'古迹','palazzo','florence',null,'领主广场边的政务宫殿，以高塔和带垛口的立面著称。','入内范围待确认。可在领主广场对照宫殿、雕像和露天柱廊。'],
  ['ponte','florence','维琪奥桥','Ponte Vecchio',43.7680,11.2531,'街区','ponte','florence','ponte','阿尔诺河上的老桥，两侧店铺像一条架在河上的街。','桥面可能拥挤，合照可选附近河岸。遵守团体集合时间。'],
  ['medici','florence','美第奇府邸（参考定位）','Palazzo Medici Riccardi',43.7752,11.2558,'古迹','palace','medici',null,'以美第奇-里卡尔迪宫作为地图参考，便于认识家族宫殿类型。','行程尚未确定具体场馆。此点位以里卡尔迪宫为参考。'],
  ['fi-duomo','florence','圣母百花大教堂','Santa Maria del Fiore',43.7731,11.2560,'教堂','florence','duomoFlorence','florence','布鲁内莱斯基设计的砖红穹顶与乔托钟楼构成这座城市最知名的天际线。','团程侧重建筑外观与街区。登穹顶另有预约要求，是否开放给本团以通知为准。'],
  ['signoria','florence','领主广场','Piazza della Signoria',43.7697,11.2559,'街区','square','florence',null,'维琪奥宫、凉廊与雕像围出佛罗伦萨的市政公共空间。','在广场寻找《大卫》复制品，原作已在学院美术馆看过。'],
  ['croce','florence','圣十字教堂','Basilica di Santa Croce',43.7687,11.2623,'教堂','cross','cross',null,'佛罗伦萨重要的方济各会教堂，亦有米开朗琪罗等人的纪念墓。','和乌菲兹安排在同一上午，注意团队公布的参观范围与集合点。'],
  ['uffizi','florence','乌菲兹美术馆','Galleria degli Uffizi',43.7677,11.2553,'美术馆','uffizi','uffizi','uffizi','重要的文艺复兴绘画收藏，可留意波提切利的《春》和《维纳斯的诞生》。','当天还要乘车去博洛尼亚。优先跟随馆内团体路线和讲解，关注离馆集合时间。'],
  ['unibo','bologna','博洛尼亚大学（参考定位）','Università di Bologna',44.4972,11.3534,'大学','university','university',null,'历史悠久的大学，其教学与文化空间分布在城区。图钉为 Via Zamboni 大学区参考位置。','接待地点与入内范围按支队确认。集合前不要仅凭参考图钉找接待点。'],
  ['porticoes','bologna','博洛尼亚拱廊','Portici di Bologna',44.4962,11.3523,'街区','portico','porticoes',null,'连续的廊柱为街道提供遮蔽，部分拱廊被列入世界遗产。','图钉标记 Via Zamboni 附近的一段。沿团体路线观察不同楼层和柱距。'],
  ['maggiore','bologna','马焦雷广场','Piazza Maggiore',44.4938,11.3430,'街区','piazza','bologna',null,'博洛尼亚中心广场，由市政宫殿和圣白托略大殿等建筑围合。','在广场辨认教堂未完工的立面。周边适合短暂停留或寻找餐点。'],
  ['towers','bologna','博洛尼亚双塔','Le Due Torri',44.4943,11.3466,'古迹','towers','towers','bologna','加里森达塔与阿西内利塔保留了中世纪城中的高塔景观。','团程只安排周边游览，遵守现场围挡与通行指示。'],
  ['castle','milan','斯福尔扎城堡及博物馆','Castello Sforzesco',45.4708,9.1794,'古迹','castle','castle','castle','城墙和庭院串联起历史建筑及博物馆，主塔面向市中心。','上午跨城后参观，下午有文化交流。不同馆区的开放与预约以领队通知为准。'],
  ['mi-duomo','milan','米兰大教堂','Duomo di Milano',45.4641,9.1919,'教堂','gothic','duomoMilan','milan','尖塔、飞扶壁和雕塑构成丰富的哥特式轮廓。','安检和团体票项按安排执行。屋顶露台遇天气可能受影响，是否含登顶请查团队确认单。'],
  ['scala','milan','斯卡拉歌剧院','Teatro alla Scala',45.4675,9.1897,'美术馆','scala','scala',null,'米兰重要的歌剧传统地标，博物馆展示演出历史相关藏品。','观众席是否可见可能受排演影响。团队参观流程以预约为准。'],
  ['galleria','milan','维托里奥·埃马努埃莱二世长廊','Galleria Vittorio Emanuele II',45.4657,9.1901,'街区','galleria','milan',null,'玻璃拱顶覆盖十字形购物长廊，连通大教堂广场与斯卡拉广场。','适合看中央玻璃穹顶与地面马赛克，往返歌剧院时也会经过。'],
  ['novecento','milan','二十世纪博物馆','Museo del Novecento',45.4637,9.1905,'美术馆','modern','novecento',null,'以意大利二十世纪艺术为主，在大教堂广场南侧。','与 ADI 分开参观，留意两馆之间的集合和交通安排。'],
  ['adi','milan','ADI 设计博物馆','ADI Design Museum',45.4838,9.1754,'美术馆','adi','adi',null,'围绕金圆规奖展示意大利工业设计，适合观察产品如何解决具体需求。','从家具、灯具或交通产品选一件细看。展陈和团队开放安排以场馆与领队信息为准。'],
  ['peace','milan','和平门','Arco della Pace',45.4757,9.1725,'古迹','peace','milan',null,'新古典主义凯旋门坐落于森皮奥内公园西北端。','与公园步行相连，注意冬季日落较早，拍照前先确认集合位置。'],
  ['sempione','milan','森皮奥内公园','Parco Sempione',45.4738,9.1764,'街区','park','milan',null,'米兰城堡与和平门之间的城市绿地。','以当日天气与团体安排为准，冬季傍晚加一层挡风衣物。'],
].map(([id,city,name,local,lat,lon,type,model,source,photo,desc,tip])=>({id,city,name,local,coord:[lat,lon],type,model,source,photo,desc,tip}));

const DAYS = [
  [20,'三','启程 · 北京飞罗马',['rome'],'罗马 · 第 1 晚',3,[['13:25 → 17:25','北京 → 罗马 · 参考 CA939',[]],['傍晚','抵达后团队接机、入住酒店',[]]]],
  [21,'四','文化交流与古罗马遗迹',['rome'],'罗马 · 第 2 晚',4,[['上午','文化交流 · 接待地点待确认',[]],['下午','从斗兽场认识古罗马建筑',['colosseum']],['傍晚','古罗马广场与君士坦丁凯旋门',['forum','constantine']]]],
  [22,'五','梵蒂冈馆藏与台伯河畔',['vatican','rome'],'罗马 · 第 3 晚',5,[['上午','博物馆与大教堂分别安检入场',['musei','peter']],['下午','城堡与圣天使桥周边',['angelo','angelbridge']]]],
  [23,'六','万神庙与罗马老城',['rome'],'罗马 · 第 4 晚',6,[['上午','罗马老城步行参观',['pantheon','trevi','spanish']],['下午','安排待定',[]]]],
  [24,'日','罗马 → 佛罗伦萨',['rome','florence'],'佛罗伦萨 · 第 1 晚',7,[['上午','团队乘车去佛罗伦萨',[]],['下午','学院美术馆与圣约翰洗礼堂',['accademia','baptistery']]]],
  [25,'一','阿尔诺河畔与文化交流',['florence'],'佛罗伦萨 · 第 2 晚',8,[['上午','宫殿与阿尔诺河畔',['vecchio','ponte','medici']],['12:00—13:30','文化交流 · 接待地点待确认',[]],['下午','教堂建筑与领主广场',['fi-duomo','signoria']]]],
  [26,'二','佛罗伦萨 → 博洛尼亚',['florence','bologna'],'博洛尼亚 · 1 晚',9,[['上午','圣十字教堂与乌菲兹美术馆',['croce','uffizi']],['中午前后','团队乘车去博洛尼亚 · 发车时间待确认',[]],['下午','大学与历史城区，双塔看周边',['unibo','porticoes','maggiore','towers']]]],
  [27,'三','博洛尼亚 → 米兰',['bologna','milan'],'米兰 · 第 1 晚',10,[['上午','团队乘车去米兰，参观城堡与博物馆',['castle']],['14:00—18:30','文化交流 · 接待地点待确认',[]]]],
  [28,'四','大教堂、艺术与意大利设计',['milan'],'米兰 · 第 2 晚',11,[['上午','大教堂、斯卡拉与二世长廊',['mi-duomo','scala','galleria']],['下午','近现代艺术与意大利设计',['novecento','adi']],['收尾','和平门与森皮奥内公园',['peace','sempione']]]],
  [29,'五','返程 · 米兰飞北京',['milan'],'机上',12,[['上午','团队乘车去机场，办理值机与出境',[]],['12:50 当地时间','米兰起飞 · 参考 CA950',[]]]],
  [30,'六','抵达北京',[],'行程结束',12,[['05:50 北京时间','参考到达时间。入境、取行李及团队清点。',[]]]],
].map(([date,week,title,cities,stay,page,slots])=>({date,week,title,cities,stay,page,slots}));

const FOODS = {
  rome:[
    {name:'Carbonara',title:'罗马蛋酱意面',detail:'蛋黄、佩科里诺羊奶酪和腌猪颊肉，口味偏咸香。',image:'food-carbonara',price:'€€ · 约 €12–20',taste:'咸香、奶酪感明显',when:'适合午餐或晚餐'},
    {name:'Supplì',title:'炸番茄饭团',detail:'番茄米饭包裹拉丝奶酪，适合在步行途中快速补充能量。',image:'food-suppli',price:'€ · 约 €3–6',taste:'外脆内软、番茄酸香',when:'适合短暂停留'},
    {name:'Pizza al taglio',title:'切片称重披萨',detail:'先选切片，再按重量计价；适合行程紧张时外带。',image:'food-pizza-al-taglio',price:'€ · 约 €4–10',taste:'饼底酥脆、配料选择多',when:'适合午间快餐'}],
  vatican:[
    {name:'Pizza al taglio',title:'梵蒂冈周边快食',detail:'Prati 一带常见切片披萨和外带小吃，先确认团队是否安排自由用餐。',image:'food-pizza-al-taglio',price:'€ · 约 €4–10',taste:'咸香、方便外带',when:'适合参观间隙'},
    {name:'Maritozzo',title:'罗马鲜奶油面包',detail:'甜面包夹鲜奶油，适合早餐或咖啡时段。',image:'food-maritozzo',price:'€ · 约 €3–6',taste:'甜、奶香明显',when:'适合早餐或下午茶'},
    {name:'Caffè',title:'意式咖啡',detail:'站在吧台饮用通常更快，坐席费以店内标价为准。',image:'food-coffee',price:'€ · 约 €1.5–4',taste:'浓郁、量小',when:'适合随时短暂休息'}],
  florence:[
    {name:'Ribollita',title:'托斯卡纳面包蔬菜汤',detail:'豆类、叶菜和面包熬成的热汤，冬天很适合。',image:'food-ribollita',price:'€€ · 约 €10–16',taste:'温和、豆香和橄榄油香',when:'适合午餐或晚餐'},
    {name:'Lampredotto',title:'佛罗伦萨牛肚包',detail:'市场熟食摊常见，可按喜好选择青酱或辣酱。',image:'food-lampredotto',price:'€ · 约 €5–9',taste:'肉香、酱汁浓郁',when:'适合快速午餐'},
    {name:'Schiacciata',title:'托斯卡纳夹馅扁面包',detail:'常夹冷切肉、奶酪和蔬菜，适合外带。',image:'food-schiacciata',price:'€ · 约 €7–14',taste:'咸香、面包有橄榄油香',when:'适合外带'}],
  bologna:[
    {name:'Tagliatelle al ragù',title:'博洛尼亚肉酱宽面',detail:'宽面配慢炖肉酱，是当地最有代表性的主食之一。',image:'food-tagliatelle',price:'€€ · 约 €12–20',taste:'肉酱浓郁、咸鲜',when:'适合午餐或晚餐'},
    {name:'Tortellini in brodo',title:'肉馅小饺配清汤',detail:'冬天可点热汤版本，通常含肉馅和奶酪。',image:'food-tortellini',price:'€€ · 约 €12–20',taste:'清鲜、温暖',when:'适合冷天晚餐'},
    {name:'Mortadella',title:'博洛尼亚熟香肠',detail:'可切薄片配面包，部分做法会加入开心果。',image:'food-mortadella',price:'€ · 约 €5–12',taste:'咸香、脂香明显',when:'适合市场小吃'}],
  milan:[
    {name:'Risotto alla milanese',title:'藏红花米兰烩饭',detail:'金黄色来自藏红花，可询问是否用肉汤烹煮。',image:'food-risotto',price:'€€ · 约 €16–28',taste:'奶油感、藏红花香',when:'适合午餐或晚餐'},
    {name:'Cotoletta alla milanese',title:'米兰式炸小牛排',detail:'外层裹面包糠，通常是分量较足的主菜。',image:'food-cotoletta',price:'€€€ · 约 €22–35',taste:'外脆内嫩、肉香',when:'适合正式晚餐'},
    {name:'Panzerotto',title:'炸馅饼',detail:'常见番茄与马苏里拉奶酪馅，市中心容易找到。',image:'food-panzerotto',price:'€ · 约 €4–8',taste:'外酥、奶酪拉丝',when:'适合快速午餐'}],
};

const RESTAURANTS = [
  {
  "id": "restaurant-florence-dalloste-duomo",
  "city": "florence",
  "name": "Trattoria dall’Oste · 圣洛伦佐店",
  "local": "Borgo San Lorenzo 31R, Firenze",
  "price": "€€€ · 牛排餐约 €40–70 / 人",
  "taste": "炭烤厚切 T 骨牛排，肉香浓郁；传统佛罗伦萨式偏生，可点单时确认熟度。另有牛肉酱意面。",
  "wait": "建议预约；未预约预留 30–60 分钟，仅作行程缓冲，实际等位待店家确认",
  "dish": "Bistecca alla Fiorentina · 佛罗伦萨 T 骨牛排（菜品示意）",
  "coord": [
    43.7741965,
    11.2547733
  ],
  "image": "food-fiorentina",
  "official": "https://trattoriadalloste.com/",
  "menu": "https://trattoriadalloste.com/wp-content/uploads/2026/03/OSTE-WEB-ITA-Marzo2026.pdf",
  "desc": "位于圣洛伦佐教堂与圣母百花大教堂之间、Borgo San Lorenzo 街上的牛排馆。招牌是佛罗伦萨 T 骨牛排，提供 Chianina、Marchigiana 等牛肉选择；适合两三人商量份量后分享，也可选牛肉酱意面。",
  "note": "牛排预算为规划估计；官网公开菜单未列牛排单价，点单前确认重量、计价及总价。现行菜单另列每人 €4.40 餐位费，2027 年以到店菜单为准。订位认准 Borgo San Lorenzo 31R，电话 +39 055 2026862。",
  "type": "餐馆",
  "source": "restaurantSourceDallosteDuomo",
  "link": "https://www.google.com/maps/search/?api=1&query=Trattoria%20dall%27Oste%20Borgo%20San%20Lorenzo%2031R%20Firenze",
  "budget": [
    40,
    70
  ],
  "budgetBand": "high",
  "checked": "2026-12-02"
},
  {
    "id": "restaurant-rome-roscioli",
    "city": "rome",
    "name": "Roscioli Salumeria con Cucina",
    "local": "Via dei Giubbonari 21 · 罗马传统菜",
    "price": "€€€ · 约 €35–65",
    "taste": "Carbonara、Cacio e Pepe、奶酪和冷切，浓郁咸香",
    "wait": "建议先预约；未预约预留 30–90 分钟，也可能无位",
    "dish": "罗马蛋酱意面",
    "coord": [
      41.8958,
      12.4729
    ],
    "image": "food-carbonara",
    "official": "https://salumeriaroscioli.com/",
    "desc": "官网介绍为熟食店与餐厅结合，主打罗马经典菜和精选奶酪、肉品。适合有足够自由活动时间时坐下用餐。",
    "note": "官网现列午餐 12:30–15:30、晚餐 19:00–23:30；2027 年以预约确认为准。",
    "type": "餐馆",
    "source": "restaurantSource1",
    "link": "https://www.google.com/maps/search/?api=1&query=Roscioli%20Salumeria%20con%20Cucina%20Via%20dei%20Giubbonari%2021%20%C2%B7%20%E7%BD%97%E9%A9%AC%E4%BC%A0%E7%BB%9F%E8%8F%9C%20Roma",
    "budget": [
      35,
      65
    ],
    "budgetBand": "regular",
    "checked": "2026-11-29"
  },
  {
    "id": "restaurant-rome-enzo",
    "city": "rome",
    "name": "Da Enzo al 29",
    "local": "Via dei Vascellari 29 · Trastevere",
    "price": "€€ · 约 €25–40",
    "taste": "Carbonara、Amatriciana、Cacio e Pepe；奶酪和猪颊肉风味浓",
    "wait": "现场排队，可预留 45–120 分钟；官网明确不接受预约",
    "dish": "罗马蛋酱意面",
    "coord": [
      41.8874,
      12.4707
    ],
    "image": "food-carbonara",
    "official": "https://www.daenzoal29.com/",
    "desc": "小型罗马传统家常菜馆，官网菜单列出经典面食、炖牛尾和罗马式牛肚。座位紧凑，不适合整团临时到访。",
    "note": "官网现列周一至周六 12:00–15:00 / 18:30–22:30，周日不在营业列表内。",
    "type": "餐馆",
    "source": "restaurantSource2",
    "link": "https://www.google.com/maps/search/?api=1&query=Da%20Enzo%20al%2029%20Via%20dei%20Vascellari%2029%20%C2%B7%20Trastevere%20Roma",
    "menu": "https://www.daenzoal29.com/",
    "budget": [
      25,
      40
    ],
    "budgetBand": "regular",
    "checked": "2026-11-29"
  },
  {
    "id": "restaurant-rome-pizzarium",
    "city": "vatican",
    "name": "Pizzarium Bonci",
    "local": "Via della Meloria 43 · 梵蒂冈周边的罗马城区",
    "price": "€ · 约 €8–18",
    "taste": "切片称重披萨，饼底酥松、配料变化多",
    "wait": "外带可预留 15–40 分钟，按现场队伍决定",
    "dish": "切片称重披萨",
    "coord": [
      41.9075,
      12.4469
    ],
    "image": "food-pizza-al-taglio",
    "official": "https://bonci.it/",
    "desc": "Bonci 官网列明的 Pizzarium 门店，主打创意切片披萨。位于罗马城区，不在梵蒂冈国境内。",
    "note": "按重量计价，先确认所选切片的重量和价格；团体参观结束后的自由用餐时段再安排。",
    "type": "餐馆",
    "source": "restaurantSource3",
    "link": "https://www.google.com/maps/search/?api=1&query=Pizzarium%20Bonci%20Via%20della%20Meloria%2043%20%C2%B7%20%E6%A2%B5%E8%92%82%E5%86%88%E5%91%A8%E8%BE%B9%E7%9A%84%E7%BD%97%E9%A9%AC%E5%9F%8E%E5%8C%BA%20Roma",
    "budget": [
      8,
      18
    ],
    "budgetBand": "low",
    "checked": "2026-11-29"
  },
  {
    "id": "restaurant-florence-vinaio",
    "city": "florence",
    "name": "All’Antico Vinaio",
    "local": "Via dei Neri · 领主广场附近",
    "price": "€ · 约 €8–16",
    "taste": "Schiacciata 夹冷切肉、奶酪和酱料，咸香且分量足",
    "wait": "外带可预留 20–60 分钟，高峰按现场判断",
    "dish": "夹馅扁面包",
    "coord": [
      43.7682,
      11.2577
    ],
    "image": "food-schiacciata",
    "official": "https://www.allanticovinaio.com/firenze/",
    "desc": "官网列出的佛罗伦萨 Via dei Neri 门店，适合乌菲兹或领主广场周边自由活动时外带。",
    "note": "同城有多家分店，外链指定 Via dei Neri；取餐后留意街道现场的用餐规定。",
    "type": "餐馆",
    "source": "restaurantSource4",
    "link": "https://www.google.com/maps/search/?api=1&query=All%E2%80%99Antico%20Vinaio%20Via%20dei%20Neri%20%C2%B7%20%E9%A2%86%E4%B8%BB%E5%B9%BF%E5%9C%BA%E9%99%84%E8%BF%91%20Firenze",
    "budget": [
      8,
      16
    ],
    "budgetBand": "low",
    "checked": "2026-11-29"
  },
  {
    "id": "restaurant-florence-mario",
    "city": "florence",
    "name": "Trattoria Mario",
    "local": "Via Rosina 2r · 中央市场旁",
    "price": "€€ · 约 €20–35（牛排另计）",
    "taste": "Ribollita 蔬菜汤、慢炖肉酱；牛排按官网只做偏生",
    "wait": "优先预约；未预约可预留 20–60 分钟",
    "dish": "托斯卡纳蔬菜汤",
    "coord": [
      43.7763,
      11.2548
    ],
    "image": "food-ribollita",
    "official": "http://trattoriamario.com/",
    "desc": "家庭经营的托斯卡纳小馆，官网确认每日菜单变化，但保留佛罗伦萨牛排、肉酱和 Ribollita。",
    "note": "官网列周一至周六午餐、周五晚餐，周日及节假日休息。1 月 24 日是周日；可考虑 25 日午餐，但须服从团程。",
    "type": "餐馆",
    "source": "restaurantSource5",
    "link": "https://www.google.com/maps/search/?api=1&query=Trattoria%20Mario%20Via%20Rosina%202r%20%C2%B7%20%E4%B8%AD%E5%A4%AE%E5%B8%82%E5%9C%BA%E6%97%81%20Firenze",
    "menu": "http://trattoriamario.com/#menu",
    "budget": [
      20,
      35
    ],
    "budgetBand": "regular",
    "checked": "2026-11-29"
  },
  {
    "id": "restaurant-bologna-orsa",
    "city": "bologna",
    "name": "Osteria dell’Orsa",
    "local": "Via Mentana 1 · 大学区",
    "price": "€€ · 约 €15–28",
    "taste": "肉酱宽面、Tortellini、千层面等传统家常味",
    "wait": "官网不接受预约；可预留 20–60 分钟现场等位",
    "dish": "肉馅小饺",
    "coord": [
      44.4965,
      11.3468
    ],
    "image": "food-tortellini",
    "official": "https://www.osteriadellorsa.com/",
    "desc": "官网介绍为大学区传统小馆，供应自制鲜面、冷切与家常菜，适合喜欢轻松氛围的人。",
    "note": "官网现列 12:30–23:00；主菜会每日调整。行程在博洛尼亚时间很短，先确认自由用餐时段。",
    "type": "餐馆",
    "source": "restaurantSource6",
    "link": "https://www.google.com/maps/search/?api=1&query=Osteria%20dell%E2%80%99Orsa%20Via%20Mentana%201%20%C2%B7%20%E5%A4%A7%E5%AD%A6%E5%8C%BA%20Bologna",
    "menu": "https://www.osteriadellorsa.com/#menu",
    "budget": [
      15,
      28
    ],
    "budgetBand": "mid",
    "checked": "2026-11-29"
  },
  {
    "id": "restaurant-milan-ratana",
    "city": "milan",
    "name": "Ratanà",
    "local": "Porta Nuova · 新店址需复核",
    "price": "€€€ · 单点预算约 €45–85",
    "taste": "现代米兰 / 伦巴第菜，烩饭和时令食材",
    "wait": "建议预约；有预约预留 10–20 分钟报到，满座可能不接待临时客",
    "dish": "米兰烩饭（菜品示意）",
    "coord": null,
    "image": "food-risotto",
    "official": "https://www.ratana.it/",
    "desc": "官网明确主打现代诠释的米兰与伦巴第菜；适合有完整自由用餐时段时安排。",
    "note": "官网公告提到 1 月 15 日起改至 Piazza Alvar Aalto 3，请按 2027 年预约确认核对地址。官网菜单现列工作日商务午餐 €24、品鉴菜单 €85（不含酒水），并非 2027 年价格承诺。 街景定位待新址确认。",
    "type": "餐馆",
    "source": "restaurantSource7",
    "link": "https://www.google.com/maps/search/?api=1&query=Ratan%C3%A0%20Porta%20Nuova%20%C2%B7%20%E6%96%B0%E5%BA%97%E5%9D%80%E9%9C%80%E5%A4%8D%E6%A0%B8%20Milano",
    "menu": "https://www.ratana.it/menu/",
    "budget": [
      45,
      85
    ],
    "budgetBand": "high",
    "checked": "2026-11-29"
  },
  {
    "id": "restaurant-rome-supplizio",
    "city": "rome",
    "name": "Supplizio",
    "local": "Via dei Banchi Vecchi · 纳沃纳广场西侧",
    "price": "€ · 约 €5–12",
    "taste": "Supplì、炸物和罗马街头小吃",
    "wait": "通常 10–30 分钟，适合快速取餐",
    "dish": "Supplì",
    "coord": [
      41.8967,
      12.4703
    ],
    "image": "food-suppli",
    "official": null,
    "desc": "专做罗马炸饭团和小吃，适合景点之间的短暂停留。",
    "note": "官网和菜单请以出发前页面为准。",
    "type": "餐馆",
    "source": "restaurantSource8",
    "link": "https://www.google.com/maps/search/?api=1&query=Supplizio%20Via%20dei%20Banchi%20Vecchi%20%C2%B7%20%E7%BA%B3%E6%B2%83%E7%BA%B3%E5%B9%BF%E5%9C%BA%E8%A5%BF%E4%BE%A7%20Roma",
    "websiteStatus": "菜单链接暂未核实，请先在 Google Maps 店铺资料查看",
    "budget": [
      5,
      12
    ],
    "budgetBand": "low",
    "checked": "2026-11-29"
  },
  {
    "id": "restaurant-rome-trapizzino",
    "city": "rome",
    "name": "Trapizzino Trastevere",
    "local": "Piazza Trilussa 46 · Trastevere",
    "price": "€ · 约 €7–15",
    "taste": "三角面包夹罗马炖菜，味道浓郁",
    "wait": "通常 10–30 分钟",
    "dish": "三角面包夹炖菜（披萨面团示意）",
    "coord": [
      41.8921,
      12.4701
    ],
    "image": "food-pizza-al-taglio",
    "official": "https://trapizzino.it/",
    "desc": "把罗马炖菜装进三角面包，适合边走边吃。",
    "note": "分店、菜单和营业时间可能变化。",
    "type": "餐馆",
    "source": "restaurantSource9",
    "link": "https://www.google.com/maps/search/?api=1&query=Trapizzino%20Trastevere%20Piazza%20Trilussa%2046%20%C2%B7%20Trastevere%20Roma",
    "budget": [
      7,
      15
    ],
    "budgetBand": "low",
    "checked": "2026-11-29"
  },
  {
    "id": "restaurant-rome-felice",
    "city": "rome",
    "name": "Felice a Testaccio",
    "local": "Via Mastro Giorgio 29 · Testaccio",
    "price": "€€ · 约 €25–35",
    "taste": "Cacio e Pepe、传统罗马菜",
    "wait": "建议预约；现场预留 30–75 分钟",
    "dish": "Cacio e Pepe",
    "coord": [
      41.8775,
      12.4768
    ],
    "image": "food-carbonara",
    "official": "https://www.feliceatestaccio.com/",
    "desc": "Testaccio 老牌罗马菜馆，适合正式坐下吃一餐。",
    "note": "预约成功后再纳入当日安排。",
    "type": "餐馆",
    "source": "restaurantSource10",
    "link": "https://www.google.com/maps/search/?api=1&query=Felice%20a%20Testaccio%20Via%20Mastro%20Giorgio%2029%20%C2%B7%20Testaccio%20Roma",
    "menu": "https://feliceatestaccio.com/menu-on/menu-roma.pdf",
    "budget": [
      25,
      35
    ],
    "budgetBand": "regular",
    "checked": "2026-11-29"
  },
  {
    "id": "restaurant-rome-armando",
    "city": "rome",
    "name": "Armando al Pantheon",
    "local": "Salita dei Crescenzi 31 · 万神庙旁",
    "price": "€€€ · 约 €30–45",
    "taste": "传统罗马菜、季节菜",
    "wait": "建议预约；未预约可能等待 30–90 分钟",
    "dish": "Carbonara",
    "coord": [
      41.8987,
      12.4753
    ],
    "image": "food-carbonara",
    "official": "https://www.armandoalpantheon.it/",
    "desc": "万神庙旁的传统餐馆，位置方便但座位有限。",
    "note": "以官网预约页面为准。",
    "type": "餐馆",
    "source": "restaurantSource11",
    "link": "https://www.google.com/maps/search/?api=1&query=Armando%20al%20Pantheon%20Salita%20dei%20Crescenzi%2031%20%C2%B7%20%E4%B8%87%E7%A5%9E%E5%BA%99%E6%97%81%20Roma",
    "menu": "https://armandoalpantheon.it/menu-ristorante/",
    "budget": [
      30,
      45
    ],
    "budgetBand": "regular",
    "checked": "2026-11-29"
  },
  {
    "id": "restaurant-rome-tonnarello",
    "city": "rome",
    "name": "Tonnarello",
    "local": "Via della Paglia 1 · Trastevere",
    "price": "€€ · 约 €18–30",
    "taste": "面食、披萨和罗马家常菜",
    "wait": "官网不接受预约；高峰建议预留 30–90 分钟",
    "dish": "Amatriciana",
    "coord": [
      41.8894,
      12.4691
    ],
    "image": "food-carbonara",
    "official": "https://www.tonnarello.it/",
    "desc": "游客较多的 Trastevere 餐馆，适合多人寻找传统菜。",
    "note": "可先查看在线排队或现场取号规则。",
    "type": "餐馆",
    "source": "restaurantSource12",
    "link": "https://www.google.com/maps/search/?api=1&query=Tonnarello%20Via%20della%20Paglia%201%20%C2%B7%20Trastevere%20Roma",
    "menu": "https://www.tonnarello.it/#menu",
    "budget": [
      18,
      30
    ],
    "budgetBand": "mid",
    "checked": "2026-11-29"
  },
  {
    "id": "restaurant-rome-flavio",
    "city": "rome",
    "name": "Flavio al Velavevodetto",
    "local": "Via di Monte Testaccio 97/99 · Testaccio",
    "price": "€€ · 约 €22–35",
    "taste": "Cacio e Pepe、Amatriciana、内脏料理",
    "wait": "建议预约；预留 20–60 分钟",
    "dish": "Amatriciana",
    "coord": [
      41.8777,
      12.4752
    ],
    "image": "food-carbonara",
    "official": "https://www.flavioalvelavevodetto.it/",
    "desc": "Testaccio 传统罗马菜，适合比较不同风格的面食。",
    "note": "餐厅菜单和营业时间出发前复核。",
    "type": "餐馆",
    "source": "restaurantSource13",
    "link": "https://www.google.com/maps/search/?api=1&query=Flavio%20al%20Velavevodetto%20Via%20di%20Monte%20Testaccio%2097/99%20%C2%B7%20Testaccio%20Roma",
    "menu": "https://www.ristorantevelavevodetto.it/menu/",
    "budget": [
      22,
      35
    ],
    "budgetBand": "regular",
    "checked": "2026-11-29"
  },
  {
    "id": "restaurant-rome-alfredo",
    "city": "rome",
    "name": "Alfredo alla Scrofa",
    "local": "Via della Scrofa 104 · 纳沃纳—万神庙区",
    "price": "€€€ · 约 €30–45",
    "taste": "Fettuccine Alfredo、传统罗马菜",
    "wait": "建议预约；预留 20–60 分钟",
    "dish": "Fettuccine Alfredo",
    "coord": [
      41.9011,
      12.4765
    ],
    "image": "food-tagliatelle",
    "official": "https://www.alfredoallascrofa.com/",
    "desc": "以 Fettuccine Alfredo 闻名的老牌餐馆，适合安排正式一餐。",
    "note": "菜单和营业时间以官网为准。",
    "type": "餐馆",
    "source": "restaurantSource14",
    "link": "https://www.google.com/maps/search/?api=1&query=Alfredo%20alla%20Scrofa%20Via%20della%20Scrofa%20104%20%C2%B7%20%E7%BA%B3%E6%B2%83%E7%BA%B3%E2%80%94%E4%B8%87%E7%A5%9E%E5%BA%99%E5%8C%BA%20Roma",
    "menu": "https://alfredoallascrofa.com/menu/primi/",
    "budget": [
      30,
      45
    ],
    "budgetBand": "regular",
    "checked": "2026-11-29"
  },
  {
    "id": "restaurant-rome-campo",
    "city": "rome",
    "name": "Osteria da Fortunata",
    "local": "Via del Pellegrino 11/12 · Campo de’ Fiori",
    "price": "€€ · 约 €18–30",
    "taste": "手工面、Carbonara、Amatriciana",
    "wait": "高峰预留 30–75 分钟，建议查看排队情况",
    "dish": "手工宽面",
    "coord": [
      41.8958,
      12.4718
    ],
    "image": "food-tagliatelle",
    "official": "https://www.osteriadafortunata.it/",
    "desc": "Campo de’ Fiori 附近的手工面馆，适合罗马老城步行日。",
    "note": "游客高峰可能需要现场排队。",
    "type": "餐馆",
    "source": "restaurantSource15",
    "link": "https://www.google.com/maps/search/?api=1&query=Osteria%20da%20Fortunata%20Via%20del%20Pellegrino%2011/12%20%C2%B7%20Campo%20de%E2%80%99%20Fiori%20Roma",
    "menu": "https://osteriadafortunata.it/wp-content/uploads/2025/12/MENU_ROMA.pdf",
    "budget": [
      18,
      30
    ],
    "budgetBand": "mid",
    "checked": "2026-11-29"
  },
  {
    "id": "restaurant-rome-giolitti",
    "city": "rome",
    "name": "Giolitti",
    "local": "Via degli Uffici del Vicario 40 · 万神庙附近",
    "price": "€ · 约 €5–12",
    "taste": "Gelato、甜点和咖啡",
    "wait": "通常 10–25 分钟，热门时段排队",
    "dish": "Gelato",
    "coord": [
      41.9001,
      12.476
    ],
    "image": "food-gelato",
    "official": "https://www.giolitti.it/",
    "desc": "适合下午茶或晚餐后的冰淇淋店。",
    "note": "冬季仍可买小份，注意堂食和外带价格可能不同。",
    "type": "餐馆",
    "source": "restaurantSource16",
    "link": "https://www.google.com/maps/search/?api=1&query=Giolitti%20Via%20degli%20Uffici%20del%20Vicario%2040%20%C2%B7%20%E4%B8%87%E7%A5%9E%E5%BA%99%E9%99%84%E8%BF%91%20Roma",
    "budget": [
      5,
      12
    ],
    "budgetBand": "low",
    "checked": "2026-11-29"
  },
  {
    "id": "restaurant-rome-pastificio",
    "city": "rome",
    "name": "Pastificio Guerra",
    "local": "Via della Croce 76 · 西班牙阶梯",
    "price": "€ · 约 €5–10",
    "taste": "当日意面和简餐，价格友好",
    "wait": "通常 10–25 分钟",
    "dish": "每日意面",
    "coord": [
      41.9063,
      12.4816
    ],
    "image": "food-tagliatelle",
    "official": null,
    "desc": "西班牙阶梯附近的平价意面选择，适合紧凑行程。",
    "note": "以当天菜单和营业安排为准。",
    "type": "餐馆",
    "source": "restaurantSource17",
    "link": "https://www.google.com/maps/search/?api=1&query=Pastificio%20Guerra%20Via%20della%20Croce%2076%20%C2%B7%20%E8%A5%BF%E7%8F%AD%E7%89%99%E9%98%B6%E6%A2%AF%20Roma",
    "websiteStatus": "菜单链接暂未核实，请先在 Google Maps 店铺资料查看",
    "budget": [
      5,
      10
    ],
    "budgetBand": "low",
    "checked": "2026-11-29"
  },
  {
    "id": "restaurant-vatican-sorpasso",
    "city": "vatican",
    "name": "Il Sorpasso",
    "local": "Via Properzio 31/33 · Prati",
    "price": "€€ · 约 €20–35",
    "taste": "罗马菜、奶酪、冷切和葡萄酒",
    "wait": "午晚餐预留 20–60 分钟，建议预约",
    "dish": "冷切与奶酪",
    "coord": [
      41.906,
      12.4581
    ],
    "image": "food-mortadella",
    "official": null,
    "desc": "梵蒂冈博物馆附近的 Prati 社区餐馆，适合安排坐席用餐。",
    "note": "团体需要先确认自由用餐时间。",
    "type": "餐馆",
    "source": "restaurantSource18",
    "link": "https://www.google.com/maps/search/?api=1&query=Il%20Sorpasso%20Via%20Properzio%2031/33%20%C2%B7%20Prati%20Roma",
    "websiteStatus": "菜单链接暂未核实，请先在 Google Maps 店铺资料查看",
    "budget": [
      20,
      35
    ],
    "budgetBand": "regular",
    "checked": "2026-11-29"
  },
  {
    "id": "restaurant-vatican-panificio",
    "city": "vatican",
    "name": "Panificio Bonci",
    "local": "Via Trionfale 36 · 梵蒂冈北侧",
    "price": "€ · 约 €5–15",
    "taste": "面包、披萨和烘焙小吃",
    "wait": "通常 10–25 分钟",
    "dish": "罗马披萨",
    "coord": [
      41.9104,
      12.4486
    ],
    "image": "food-pizza-al-taglio",
    "official": "https://bonci.it/",
    "desc": "Bonci 官网列明的面包店，适合参观前后快速补给。",
    "note": "与 Pizzarium 为不同门店，按实际路线选择。",
    "type": "餐馆",
    "source": "restaurantSource19",
    "link": "https://www.google.com/maps/search/?api=1&query=Panificio%20Bonci%20Via%20Trionfale%2036%20%C2%B7%20%E6%A2%B5%E8%92%82%E5%86%88%E5%8C%97%E4%BE%A7%20Roma",
    "budget": [
      5,
      15
    ],
    "budgetBand": "low",
    "checked": "2026-11-29"
  },
  {
    "id": "restaurant-vatican-casetta",
    "city": "vatican",
    "name": "La Zanzara",
    "local": "Via Crescenzio 84 · Prati",
    "price": "€€ · 约 €20–35",
    "taste": "现代罗马菜、汉堡和小食",
    "wait": "建议预约；预留 20–60 分钟",
    "dish": "时令主菜",
    "coord": [
      41.9052,
      12.4624
    ],
    "image": "food-risotto",
    "official": "https://www.lazanzararoma.com/",
    "desc": "Prati 社区的现代餐馆，菜单选择较多，适合同行者口味不同的情况。",
    "note": "菜单和营业时间以官网为准。",
    "type": "餐馆",
    "source": "restaurantSource20",
    "link": "https://www.google.com/maps/search/?api=1&query=La%20Zanzara%20Via%20Crescenzio%2084%20%C2%B7%20Prati%20Roma",
    "menu": "https://www.lazanzararoma.com/menu_off/",
    "budget": [
      20,
      35
    ],
    "budgetBand": "regular",
    "checked": "2026-11-29"
  },
  {
    "id": "restaurant-florence-nerbone",
    "city": "florence",
    "name": "Nerbone",
    "local": "Mercato Centrale · San Lorenzo",
    "price": "€ · 约 €5–12",
    "taste": "Lampredotto、牛肚和市场熟食",
    "wait": "通常 10–30 分钟",
    "dish": "Lampredotto",
    "coord": [
      43.7754,
      11.2541
    ],
    "image": "food-lampredotto",
    "official": null,
    "desc": "中央市场内的熟食摊，适合快速午餐。",
    "note": "Nerbone 在 San Lorenzo 市场一层，不能把二层 Mercato Centrale 的营业时段当作该摊位时段。",
    "type": "餐馆",
    "source": "restaurantSource21",
    "link": "https://www.google.com/maps/search/?api=1&query=Nerbone%20Mercato%20Centrale%20%C2%B7%20San%20Lorenzo%20Firenze",
    "websiteStatus": "未找到可核验的独立菜单网站；请在地图店铺页核对",
    "budget": [
      5,
      12
    ],
    "budgetBand": "low",
    "checked": "2026-11-29"
  },
  {
    "id": "restaurant-florence-zaza",
    "city": "florence",
    "name": "Trattoria Zà Zà",
    "local": "Piazza del Mercato Centrale 26",
    "price": "€€ · 约 €18–32",
    "taste": "托斯卡纳菜、牛排和汤",
    "wait": "建议预约；预留 20–60 分钟",
    "dish": "Ribollita",
    "coord": [
      43.7761,
      11.2543
    ],
    "image": "food-ribollita",
    "official": "https://www.trattoriazaza.it/",
    "desc": "中央市场旁的传统托斯卡纳餐馆，适合多人分桌用餐。",
    "note": "菜单和预约政策以官网为准。",
    "type": "餐馆",
    "source": "restaurantSource22",
    "link": "https://www.google.com/maps/search/?api=1&query=Trattoria%20Z%C3%A0%20Z%C3%A0%20Piazza%20del%20Mercato%20Centrale%2026%20Firenze",
    "menu": "https://www.trattoriazaza.it/seleziona-il-tuo-menu/",
    "budget": [
      18,
      32
    ],
    "budgetBand": "mid",
    "checked": "2026-11-29"
  },
  {
    "id": "restaurant-florence-girone",
    "city": "florence",
    "name": "I’ Girone De’ Ghiotti",
    "local": "Via dei Cimatori 23R",
    "price": "€ · 约 €7–15",
    "taste": "Schiacciata、冷切和奶酪",
    "wait": "通常 10–30 分钟",
    "dish": "夹馅扁面包",
    "coord": [
      43.771,
      11.2569
    ],
    "image": "food-schiacciata",
    "official": null,
    "desc": "靠近领主广场的平价外带选择，适合行程间隙。",
    "note": "外带后请在允许区域用餐。",
    "type": "餐馆",
    "source": "restaurantSource23",
    "link": "https://www.google.com/maps/search/?api=1&query=I%E2%80%99%20Girone%20De%E2%80%99%20Ghiotti%20Via%20dei%20Cimatori%2023R%20Firenze",
    "websiteStatus": "菜单链接暂未核实，请先在 Google Maps 店铺资料查看",
    "budget": [
      7,
      15
    ],
    "budgetBand": "low",
    "checked": "2026-11-29"
  },
  {
    "id": "restaurant-florence-zaero",
    "city": "florence",
    "name": "La Ménagère",
    "local": "Via de’ Ginori 8/R",
    "price": "€€€ · 约 €30–45",
    "taste": "现代托斯卡纳菜、甜点和咖啡",
    "wait": "建议预约；预留 15–45 分钟",
    "dish": "时令主菜",
    "coord": [
      43.7743,
      11.2558
    ],
    "image": "food-risotto",
    "official": "https://www.lamenagere.it/",
    "desc": "兼具餐厅和咖啡空间，适合安排一顿风格更现代的用餐。",
    "note": "价格随菜单和时段变化。",
    "type": "餐馆",
    "source": "restaurantSource24",
    "link": "https://www.google.com/maps/search/?api=1&query=La%20M%C3%A9nag%C3%A8re%20Via%20de%E2%80%99%20Ginori%208/R%20Firenze",
    "budget": [
      30,
      45
    ],
    "budgetBand": "regular",
    "checked": "2026-11-29"
  },
  {
    "id": "restaurant-bologna-annamaria",
    "city": "bologna",
    "name": "Trattoria Anna Maria",
    "local": "Via delle Belle Arti 17/A · 大学区",
    "price": "€€ · 约 €20–35",
    "taste": "手工面、Tagliatelle al ragù、Tortellini",
    "wait": "建议预约；预留 20–60 分钟",
    "dish": "肉酱宽面",
    "coord": [
      44.4956,
      11.3476
    ],
    "image": "food-tagliatelle",
    "official": null,
    "desc": "专做博洛尼亚传统手工面的老牌餐馆。",
    "note": "菜单和营业时间以官网为准。",
    "type": "餐馆",
    "source": "restaurantSource25",
    "link": "https://www.google.com/maps/search/?api=1&query=Trattoria%20Anna%20Maria%20Via%20delle%20Belle%20Arti%2017/A%20%C2%B7%20%E5%A4%A7%E5%AD%A6%E5%8C%BA%20Bologna",
    "websiteStatus": "菜单链接暂未核实，请先在 Google Maps 店铺资料查看",
    "budget": [
      20,
      35
    ],
    "budgetBand": "regular",
    "checked": "2026-11-29"
  },
  {
    "id": "restaurant-bologna-sfoglia",
    "city": "bologna",
    "name": "Sfoglia Rina",
    "local": "Via Castiglione 5/B · 中心区",
    "price": "€€ · 约 €15–30",
    "taste": "手工面、肉酱和奶酪",
    "wait": "热门时段预留 20–60 分钟",
    "dish": "Tortellini",
    "coord": [
      44.4929,
      11.3464
    ],
    "image": "food-tortellini",
    "official": "https://www.sfogliarina.it/",
    "desc": "适合尝试传统手工面和简洁家常风格。",
    "note": "建议查看预约和取号规则。",
    "type": "餐馆",
    "source": "restaurantSource26",
    "link": "https://www.google.com/maps/search/?api=1&query=Sfoglia%20Rina%20Via%20Castiglione%205/B%20%C2%B7%20%E4%B8%AD%E5%BF%83%E5%8C%BA%20Bologna",
    "menu": "https://www.sfogliarina.it/cucina-tipica-bolognese/#sr-menu-id",
    "budget": [
      15,
      30
    ],
    "budgetBand": "mid",
    "checked": "2026-11-29"
  },
  {
    "id": "restaurant-milan-luini",
    "city": "milan",
    "name": "Luini",
    "local": "Via Santa Radegonda 16 · 米兰大教堂旁",
    "price": "€ · 约 €4–10",
    "taste": "Panzerotto 炸馅饼，番茄奶酪馅经典",
    "wait": "通常 10–30 分钟，高峰更久",
    "dish": "Panzerotto",
    "coord": [
      45.4645,
      9.19
    ],
    "image": "food-panzerotto",
    "official": "https://www.luini.it/",
    "desc": "米兰大教堂旁的经典快餐，适合午间快速解决。",
    "note": "以店铺当天营业安排为准。",
    "type": "餐馆",
    "source": "restaurantSource27",
    "link": "https://www.google.com/maps/search/?api=1&query=Luini%20Via%20Santa%20Radegonda%2016%20%C2%B7%20%E7%B1%B3%E5%85%B0%E5%A4%A7%E6%95%99%E5%A0%82%E6%97%81%20Milano",
    "budget": [
      4,
      10
    ],
    "budgetBand": "low",
    "checked": "2026-11-29"
  },
  {
    "id": "restaurant-milan-ravioleria",
    "city": "milan",
    "name": "Spontini · Duomo",
    "local": "米兰大教堂周边 · 门店见官网",
    "price": "€ · 约 €7–15",
    "taste": "厚底切片披萨，外底酥脆、奶酪浓郁",
    "wait": "快餐外带建议预留 10–30 分钟",
    "dish": "切片披萨示意",
    "coord": null,
    "image": "food-pizza-al-taglio",
    "official": "https://www.spontinimilano.com/",
    "desc": "米兰切片披萨连锁，适合简单午餐。官网提供门店和菜单。",
    "note": "按官网门店信息选择大教堂附近分店；未核实具体分店坐标，先用地址搜索。",
    "type": "餐馆",
    "source": "restaurantSource28",
    "link": "https://www.google.com/maps/search/?api=1&query=Spontini%20%C2%B7%20Duomo%20%E7%B1%B3%E5%85%B0%E5%A4%A7%E6%95%99%E5%A0%82%E5%91%A8%E8%BE%B9%20%C2%B7%20%E9%97%A8%E5%BA%97%E8%A7%81%E5%AE%98%E7%BD%91%20Milano",
    "menu": "https://www.spontinimilano.com/spontini-menu/",
    "budget": [
      7,
      15
    ],
    "budgetBand": "low",
    "checked": "2026-11-29"
  },
  {
    "id": "restaurant-milan-miscusi",
    "city": "milan",
    "name": "Miscusi Cadorna",
    "local": "Via Giacomo Leopardi 13 · Cadorna",
    "price": "€ · 约 €10–18",
    "taste": "可自选意面和酱汁，口味灵活",
    "wait": "通常 10–30 分钟",
    "dish": "意面",
    "coord": [
      45.4684,
      9.1735
    ],
    "image": "food-tagliatelle",
    "official": "https://miscusi.com/ristoranti/milano-cadorna",
    "desc": "连锁意面店，适合预算有限或需要快速用餐的同行者。",
    "note": "官网确认 Cadorna 分店地址；意面约 €10–18 为预算估计，可查看菜单选择。",
    "type": "餐馆",
    "source": "restaurantSource29",
    "link": "https://www.google.com/maps/search/?api=1&query=Miscusi%20Cadorna%20Via%20Giacomo%20Leopardi%2013%20%C2%B7%20Cadorna%20Milano",
    "menu": "https://miscusi.com/menu",
    "budget": [
      10,
      18
    ],
    "budgetBand": "mid",
    "checked": "2026-11-29"
  },
  {
    "id": "restaurant-milan-peck",
    "city": "milan",
    "name": "Peck",
    "local": "Via Spadari 9 · 大教堂附近",
    "price": "€€€ · 约 €30–60",
    "taste": "米兰熟食、奶酪、海鲜和精致甜点",
    "wait": "餐厅建议预约；预留 20–60 分钟",
    "dish": "熟食与时令菜",
    "coord": [
      45.464,
      9.1883
    ],
    "image": "food-cotoletta",
    "official": "https://www.peck.it/",
    "desc": "米兰历史悠久的美食店，适合预算较高时安排。",
    "note": "餐厅、熟食店和外带柜台价格不同。",
    "type": "餐馆",
    "source": "restaurantSource30",
    "link": "https://www.google.com/maps/search/?api=1&query=Peck%20Via%20Spadari%209%20%C2%B7%20%E5%A4%A7%E6%95%99%E5%A0%82%E9%99%84%E8%BF%91%20Milano",
    "menu": "https://peck.it/proposta-gastronomica/#menù-di-via-spadari",
    "budget": [
      30,
      60
    ],
    "budgetBand": "regular",
    "checked": "2026-11-29"
  },
  {
    "id": "restaurant-milan-terrazza",
    "city": "milan",
    "name": "Osteria da Fortunata · Milano",
    "local": "Via Fiori Chiari 13 · Brera",
    "price": "€€ · 约 €20–35",
    "taste": "手工鲜面、罗马风味酱汁，口味浓郁",
    "wait": "热门时段建议预留 30–60 分钟",
    "dish": "手工意面示意",
    "coord": [
      45.4721,
      9.1869
    ],
    "image": "food-tagliatelle",
    "official": "https://www.osteriadafortunata.it/",
    "desc": "官网列有米兰门店和独立米兰菜单，可在 Brera 周边安排意面午晚餐。",
    "note": "罗马、米兰菜单不同，这里直接链接米兰菜单；团体席位提前核对。",
    "type": "餐馆",
    "source": "restaurantSource31",
    "link": "https://www.google.com/maps/search/?api=1&query=Osteria%20da%20Fortunata%20%C2%B7%20Milano%20Via%20Fiori%20Chiari%2013%20%C2%B7%20Brera%20Milano",
    "menu": "https://osteriadafortunata.it/wp-content/uploads/2025/12/MENU_MILANO.pdf",
    "budget": [
      20,
      35
    ],
    "budgetBand": "regular",
    "checked": "2026-11-29"
  },
  {
    "type": "餐馆",
    "note": "价位为预算估计，营业时间和菜单出发前再核对。",
    "id": "restaurant-bologna-mo",
    "city": "bologna",
    "name": "Mò! Mortadella Lab",
    "local": "Via de’ Monari 1/C · 市中心",
    "price": "€ · 约 €5–12",
    "taste": "Mortadella 夹馅面包，咸香浓郁，可选奶酪配料",
    "wait": "外带建议预留 10–30 分钟",
    "dish": "Mortadella 熟香肠示意",
    "coord": [
      44.4972,
      11.3423
    ],
    "image": "food-mortadella",
    "official": "https://momortadellalab.it/",
    "menu": "https://momortadellalab.it/menu/",
    "desc": "官网确认的博洛尼亚街头面包店，为本城补充平价外带选项。",
    "source": "restaurantSource32",
    "link": "https://www.google.com/maps/search/?api=1&query=M%C3%B2%21%20Mortadella%20Lab%20Via%20de%E2%80%99%20Monari%201/C%20%C2%B7%20%E5%B8%82%E4%B8%AD%E5%BF%83%20Bologna",
    "budget": [
      5,
      12
    ],
    "budgetBand": "low",
    "checked": "2026-11-29"
  },
  {
    "type": "餐馆",
    "note": "价位为预算估计，营业时间和菜单出发前再核对。",
    "id": "restaurant-milan-felice",
    "city": "milan",
    "name": "Felice a Testaccio · Milano",
    "local": "Via del Torchio 4 · 米兰中心",
    "price": "€€ · 约 €25–40",
    "taste": "Cacio e Pepe、罗马传统面食",
    "wait": "建议预约；未预约预留 20–60 分钟",
    "dish": "罗马面食示意",
    "coord": [
      45.4606,
      9.1814
    ],
    "image": "food-carbonara",
    "official": "https://feliceatestaccio.com/",
    "menu": "https://feliceatestaccio.com/menu-on/menu-milano.pdf",
    "desc": "Felice 官网列出的米兰分店，并提供独立米兰菜单。",
    "source": "restaurantSource33",
    "link": "https://www.google.com/maps/search/?api=1&query=Felice%20a%20Testaccio%20%C2%B7%20Milano%20Via%20del%20Torchio%204%20%C2%B7%20%E7%B1%B3%E5%85%B0%E4%B8%AD%E5%BF%83%20Milano",
    "budget": [
      25,
      40
    ],
    "budgetBand": "regular",
    "checked": "2026-11-29"
  }
];
RESTAURANTS.forEach(r=>{if(r.menu||r.official)SOURCES[r.source]=[r.name+" · "+(r.menu?"菜单":"店铺网站"),r.menu||r.official];});
const DINING_PLAN = {rome:{days:4,min:12},vatican:{days:1,min:3},florence:{days:2,min:6},bologna:{days:1,min:3},milan:{days:2,min:6}};
