var WidgetMetadata = {
id: "cccccc.rex.ltx", title: "LTX / JavRanking", version: "2026.12.25.193", requiredVersion: "0.1.0",
description: "Jasna-LTX 资源库，115 云下载与直链播放", author: "cccccc",
detailCacheDuration: 600,
globalActions: [{ id: "login115", title: "1. 115 扫码登录", functionName: "login115" }, { id: "login115Done", title: "2. 115 扫码完成", functionName: "login115Done" }, { id: "loginOpen", title: "3. 115 直链授权", functionName: "loginOpen" }, { id: "loginOpenDone", title: "4. 115 授权完成", functionName: "loginOpenDone" }, { id: "folder115", title: "5. 115 设置LTX文件夹", functionName: "folder115" }, { id: "test115", title: "6. 115 测试云下载", functionName: "test115" }, { id: "search115", title: "7. 115 搜索测试", functionName: "search115" }, { id: "addLink115", title: "8. 输入链接云下载", functionName: "addLink115" }, { id: "saveLast115", title: "9. 存当前影片到115", functionName: "saveLast115" }, { id: "cookie115Input", title: "10. 输入115 Cookie（免扫码）", functionName: "cookie115Input" }, { id: "cookie115View", title: "11. 查看当前115 Cookie", functionName: "cookie115View" }, { id: "ltxDirectDiag", title: "12. LTX 直连诊断", functionName: "ltxDirectDiag" }, { id: "ltxPassGet", title: "13. 获取 ltx_pass（过验证）", functionName: "ltxPassGet" }],
globalParams: [{ name: "qrChannel115", title: "115 扫码渠道（选好再点操作1）", type: "enumeration", value: "wechatmini", enumOptions: [{ title: "微信小程序", value: "wechatmini" }, { title: "支付宝小程序", value: "alipaymini" }, { title: "网页端", value: "web" }, { title: "电视端", value: "tv" }, { title: "安卓端", value: "android" }] }, { name: "qrState115", title: "扫码状态（自动填写，勿改）", type: "input", value: "" }, { name: "downloadLink", title: "下载链接（磁力/ed2k）", type: "input", value: "" }, { name: "cookie115", title: "115 Cookie（粘贴后点操作10保存）", type: "input", value: "" }, { name: "autoSave115", title: "进详情自动存115（配合待看）", type: "enumeration", value: "0", enumOptions: [{ title: "关闭", value: "0" }, { title: "开启", value: "1" }] }, { name: "ltxPass", title: "ltx_pass 凭证（点操作13获取，或粘贴后点13保存）", type: "input", value: "" }, { name: "ltxPassState", title: "ltx_pass 获取状态（自动填写，勿改）", type: "input", value: "" }, { name: "autoDeleteDays", title: "115 自动删除（下载后）", type: "enumeration", value: "0", enumOptions: [{ title: "关闭", value: "0" }, { title: "1天后", value: "1" }, { title: "3天后", value: "3" }, { title: "7天后", value: "7" }, { title: "15天后", value: "15" }, { title: "30天后", value: "30" }] }],
modules: [
{ id: "ltx", title: "LTX 榜单", functionName: "ltxChart", cacheDuration: 600, params: [
{ name: "board", title: "榜单", type: "enumeration", value: "score", enumOptions: [{ title: "评分", value: "score" }, { title: "热门", value: "hot" }, { title: "推荐", value: "recommend" }, { title: "随机", value: "random" }, { title: "不限", value: "all" }] },
{ name: "range", title: "时间范围", type: "enumeration", value: "today", enumOptions: [{ title: "今日", value: "today" }, { title: "本周", value: "week" }, { title: "本月", value: "month" }] },
{ name: "keyword", title: "关键词/番号/演员", type: "input", value: "", placeholders: [{ title: "不限", value: "" }] },
{ name: "year", title: "年份", type: "input", value: "", placeholders: [{ title: "不限", value: "" }] },
{ name: "subtitle", title: "字幕", type: "enumeration", value: "all", enumOptions: [{ title: "不限", value: "all" }, { title: "有中字", value: "zh" }] },
{ name: "order", title: "排序", type: "enumeration", value: "board", enumOptions: [{ title: "按榜单", value: "board" }, { title: "日期最新", value: "date" }, { title: "入库最新", value: "added" }, { title: "大小最大", value: "size" }, { title: "番号", value: "code" }, { title: "评论最多", value: "comments" }, { title: "评分最高", value: "score" }, { title: "票数最多", value: "votes" }, { title: "点赞最多", value: "likers" }, { title: "收藏最多", value: "lists" }] },
{ name: "limit", title: "数量", type: "enumeration", value: "50", enumOptions: [{ title: "20", value: "20" }, { title: "50", value: "50" }, { title: "100", value: "100" }, { title: "250", value: "250" }] },
] },
{ id: "jr", title: "JavRanking 榜单", functionName: "jrChart", cacheDuration: 600, params: [
{ name: "jrscope", title: "范围（有码/无码/FC2/欧美/LTX）", type: "enumeration", value: "all", enumOptions: [{ title: "全部", value: "all" }, { title: "LTX去码", value: "ltx" }, { title: "有码", value: "0" }, { title: "无码", value: "1" }, { title: "FC2", value: "2" }, { title: "欧美", value: "3" }] },
{ name: "jrhome", title: "首页分类", type: "enumeration", value: "", enumOptions: [{ title: "不限", value: "" }, { title: "LTX 最强 AI 破解", value: "ltxai" }, { title: "随机神作推荐", value: "randgod" }, { title: "欧美神作精选", value: "western" }, { title: "4K 超清精选", value: "uhd" }, { title: "JAVRANKING 热播", value: "hottest" }, { title: "JavLibrary 上月热榜", value: "javlibrary-monthly-2026-11" }, { title: "DMM 本月热销", value: "dmm-monthly-2026-11" }, { title: "全站神作总榜", value: "god" }, { title: "女优战力总榜", value: "actors" }] },
{ name: "jrnav", title: "首页导航", type: "enumeration", value: "", enumOptions: [{ title: "不限", value: "" }, { title: "今天冲啥", value: "pick" }, { title: "今天冲谁", value: "actors" }, { title: "全部榜单", value: "all" }, { title: "片库探索", value: "all" }, { title: "精选专栏", value: "curated" }, { title: "神作榜", value: "god" }, { title: "女优榜", value: "actors" }, { title: "资源榜", value: "packs" }, { title: "4K 专区", value: "uhd" }, { title: "片商榜", value: "makers" }, { title: "导演榜", value: "directors" }] },
{ name: "jrlist", title: "全部排行榜", type: "enumeration", value: "all", enumOptions: [{ title: "全部片库", value: "all" }, { title: "全站神作总榜", value: "god" }, { title: "随机神作推荐", value: "randgod" }, { title: "4K 超清精选", value: "uhd" }, { title: "JAVRANKING 本周热播", value: "hottest" }, { title: "LTX 模型 AI 破解精选", value: "ltxai" }, { title: "JAVDB TOP250", value: "javdb" }, { title: "JavLibrary TOP250", value: "javlibrary" }, { title: "JAVDB 无码 TOP250", value: "uncensored" }, { title: "欧美殿堂神作 TOP 250", value: "western" }, { title: "JAVDB FC2 TOP250", value: "fc2" }, { title: "DMM 月度DVD榜 2026.11", value: "dmm-monthly-2026-11" }, { title: "JavLibrary 2026年11月 TOP100", value: "javlibrary-monthly-2026-11" }, { title: "JAVDB 有码月榜 2026.11", value: "javdb-censored-monthly-2026-11" }, { title: "JAVDB 无码月榜 2026.11", value: "javdb-uncensored-monthly-2026-11" }, { title: "DMM 月度DVD榜 2026.10", value: "dmm-monthly-2026-10" }, { title: "DMM 月度热销榜 2025.12", value: "dmm-monthly-2025-12" }, { title: "DMM 月度热销榜 2025.11", value: "dmm-monthly-2025-11" }, { title: "DMM 月度热销榜 2025.10", value: "dmm-monthly-2025-10" }, { title: "DMM 月度热销榜 2025.09", value: "dmm-monthly-2025-09" }, { title: "DMM 月度热销榜 2025.08", value: "dmm-monthly-2025-08" }, { title: "DMM 月度热销榜 2025.07", value: "dmm-monthly-2025-07" }, { title: "DMM 月度热销榜 2025.06", value: "dmm-monthly-2025-06" }, { title: "欧美年度佳作精选 2026", value: "western-2026-best" }, { title: "欧美年度佳作精选 2025", value: "western-2025-best" }, { title: "欧美年度佳作精选 2024", value: "western-2024-best" }, { title: "JAVDB TOP250 2025", value: "javdb-top250-2025" }, { title: "JAVDB TOP250 2024", value: "javdb-top250-2024" }, { title: "JAVDB TOP250 2023", value: "javdb-top250-2023" }, { title: "JAVDB TOP250 2022", value: "javdb-top250-2022" }, { title: "JAVDB TOP250 2021", value: "javdb-top250-2021" }, { title: "JAVDB TOP250 2020", value: "javdb-top250-2020" }, { title: "JAVDB TOP250 2019", value: "javdb-top250-2019" }, { title: "JAVDB TOP250 2018", value: "javdb-top250-2018" }, { title: "JAVDB TOP250 2017", value: "javdb-top250-2017" }, { title: "JAVDB TOP250 2016", value: "javdb-top250-2016" }, { title: "JAVDB TOP250 2015", value: "javdb-top250-2015" }, { title: "JAVDB TOP250 2014", value: "javdb-top250-2014" }, { title: "JAVDB TOP250 2013", value: "javdb-top250-2013" }, { title: "JAVDB TOP250 2012", value: "javdb-top250-2012" }, { title: "JAVDB TOP250 2011", value: "javdb-top250-2011" }, { title: "JAVDB TOP250 2010", value: "javdb-top250-2010" }, { title: "JAVDB TOP250 2009", value: "javdb-top250-2009" }, { title: "JAVDB TOP250 2008", value: "javdb-top250-2008" }] },
{ name: "jrcol", title: "精选专栏", type: "enumeration", value: "", enumOptions: [{ title: "不限", value: "" }, { title: "当红顶流", value: "curated-top20-superstars" }, { title: "出道即巅峰", value: "curated-legendary-debuts" }, { title: "伴侣共赏", value: "curated-couples-choice" }, { title: "意外同房", value: "curated-business-trip-roomshare" }, { title: "汤雾氤氲", value: "curated-hot-spring-ryokan" }, { title: "寝取巅峰", value: "curated-in-front-of-husband" }, { title: "逆体格差", value: "curated-reverse-height-gap" }, { title: "剧情天花板", value: "curated-story-masterpieces" }, { title: "实战利器", value: "curated-voluptuous-hourglass" }, { title: "风韵绝代", value: "curated-mature-women-club" }, { title: "国民脑洞", value: "curated-magic-mirror" }, { title: "奇想世界", value: "curated-time-stop" }, { title: "禁忌之绊", value: "curated-taboo-mother" }, { title: "欧美奢华厂牌", value: "curated-vixen-luxury" }, { title: "欧美唯美厂牌", value: "curated-sexart-xart-erotica" }, { title: "欧美硬核厂牌", value: "curated-blacked-tushy-hardcore" }] },
{ name: "jrpack", title: "资源合辑", type: "enumeration", value: "", enumOptions: [{ title: "不限", value: "" }, { title: "JavRanking LTX 去马 TOP 250", value: "ltx" }, { title: "JavRanking TOP 250", value: "god" }, { title: "JAVDB TOP250", value: "javdb" }, { title: "JavLibrary TOP250", value: "javlibrary" }] },
{ name: "jrperson", title: "女优信息页", type: "input", value: "", placeholders: [{ title: "不限", value: "" }] },
{ name: "cat_theme", title: "剧情题材", type: "enumeration", value: "", enumOptions: [{ title: "不限", value: "" }, { title: "多人群交", value: "多人群交" }, { title: "痴女主动", value: "痴女主动" }, { title: "素人自拍", value: "素人自拍" }, { title: "人妻出轨", value: "人妻出轨" }, { title: "素人纪实", value: "素人纪实" }, { title: "主观视角", value: "主观视角" }, { title: "剧情向", value: "剧情向" }, { title: "出轨偷情", value: "出轨偷情" }, { title: "私拍纪实", value: "私拍纪实" }, { title: "出道单作", value: "出道单作" }, { title: "百合女同", value: "百合女同" }, { title: "VR虚拟现实", value: "VR" }, { title: "无码", value: "无码" }, { title: "近亲禁忌", value: "近亲禁忌" }, { title: "纪录片风格", value: "纪录片风格" }, { title: "原作改编", value: "原作改编" }, { title: "轮奸", value: "轮奸" }, { title: "3P三人行", value: "3P三人行" }, { title: "企划设定", value: "企划设定" }, { title: "两女一男", value: "两女一男" }, { title: "偷窥探秘", value: "偷窥探秘" }, { title: "绿帽寝取", value: "绿帽NTR" }, { title: "催情春药", value: "催情春药" }, { title: "跨种族", value: "跨种族" }, { title: "街头搭讪", value: "街头搭讪" }, { title: "双女优合演", value: "双女优合演" }, { title: "小恶魔属性", value: "小恶魔属性" }, { title: "纯爱恋爱", value: "纯爱恋爱" }, { title: "多男对一女", value: "多男对一女" }, { title: "运动健身", value: "运动健身" }, { title: "恶作剧搞怪", value: "恶作剧搞怪" }, { title: "情景妄想", value: "情景妄想" }, { title: "痴女调教男", value: "痴女调教男" }, { title: "两男一女", value: "两男一女" }, { title: "倒追逆推", value: "倒追逆推" }, { title: "傲娇性格", value: "傲娇性格" }, { title: "女王属性", value: "女王S属性" }, { title: "催眠洗脑", value: "催眠洗脑" }, { title: "烂醉捡尸", value: "烂醉捡尸" }, { title: "破处见红", value: "破处见红" }, { title: "动作打斗", value: "动作打斗" }, { title: "舞蹈跳舞", value: "舞蹈跳舞" }, { title: "搞笑恶搞", value: "搞笑恶搞" }, { title: "暗黑重口", value: "暗黑重口" }, { title: "科幻未来", value: "科幻未来" }, { title: "触手", value: "触手" }, { title: "海外作品", value: "海外作品" }, { title: "无码步兵", value: "无码步兵" }, { title: "二次元动漫", value: "二次元动漫" }, { title: "唯美感官", value: "唯美感官" }, { title: "直播互动", value: "直播互动" }, { title: "惊悚恐怖", value: "惊悚恐怖" }] },
{ name: "cat_role", title: "身份角色", type: "enumeration", value: "", enumOptions: [{ title: "不限", value: "" }, { title: "人妻少妇", value: "人妻少妇" }, { title: "熟女", value: "熟女" }, { title: "姐姐", value: "姐姐" }, { title: "女高中生", value: "女高中生" }, { title: "职场女性", value: "OL职场" }, { title: "女教师", value: "女教师" }, { title: "偶像艺人", value: "偶像艺人" }, { title: "涩谷辣妹", value: "涩谷辣妹" }, { title: "女大学生", value: "女大学生" }, { title: "模特写真", value: "模特写真" }, { title: "风俗女郎", value: "风俗女郎" }, { title: "护士医者", value: "护士医者" }, { title: "妹妹", value: "妹妹" }, { title: "女仆女佣", value: "女仆女佣" }, { title: "迎宾接待", value: "迎宾接待" }, { title: "处男破处", value: "处男破处" }, { title: "母亲熟女", value: "母亲熟女" }, { title: "女检察官", value: "女检察官" }, { title: "女秘书", value: "女秘书" }, { title: "空姐", value: "空姐" }, { title: "女主播", value: "女主播" }, { title: "千金大小姐", value: "千金大小姐" }, { title: "未亡人寡妇", value: "未亡人寡妇" }, { title: "伪娘", value: "伪娘TS" }, { title: "赛车女郎", value: "赛车女郎" }, { title: "旅店老板娘", value: "旅店老板娘" }, { title: "清纯邻家", value: "清纯邻家" }, { title: "女服务员", value: "女服务员" }, { title: "孕妇怀孕", value: "孕妇怀孕" }, { title: "老头爷爷", value: "老头爷爷" }, { title: "姐妹", value: "姐妹" }, { title: "战斗女英雄", value: "战斗女英雄" }, { title: "养女女儿", value: "养女女儿" }, { title: "女主角", value: "女主角" }, { title: "展台女郎", value: "展台女郎" }, { title: "女忍者", value: "女忍者" }, { title: "乘务员车掌", value: "乘务员车掌" }, { title: "女子格斗家", value: "女子格斗家" }, { title: "妈妈的朋友", value: "妈妈的朋友" }, { title: "修女禁欲", value: "修女禁欲" }] },
{ name: "cat_outfit", title: "服装道具", type: "enumeration", value: "", enumOptions: [{ title: "不限", value: "" }, { title: "情趣玩具", value: "情趣玩具" }, { title: "角色扮演", value: "角色扮演" }, { title: "性感内衣", value: "性感内衣" }, { title: "职业制服", value: "职业制服" }, { title: "丝袜连裤袜", value: "丝袜连裤袜" }, { title: "和服浴衣", value: "和服浴衣" }, { title: "学生制服", value: "学生制服" }, { title: "死库水泳装", value: "死库水泳装" }, { title: "泳装", value: "泳装" }, { title: "眼镜娘", value: "眼镜娘" }, { title: "高跟鞋", value: "高跟鞋" }, { title: "迷你短裙", value: "迷你短裙" }, { title: "洛丽塔洋装", value: "洛丽塔洋装" }, { title: "和服丧服", value: "和服丧服" }, { title: "短裙裙底", value: "短裙裙底" }, { title: "高筒长靴", value: "高筒长靴" }, { title: "水手服", value: "水手服" }, { title: "运动体操服", value: "运动体操服" }, { title: "兔女郎", value: "兔女郎" }, { title: "暴露情趣服", value: "暴露情趣服" }, { title: "蕾丝薄纱", value: "蕾丝薄纱" }, { title: "渔网袜", value: "渔网袜" }, { title: "紧身显身材", value: "紧身显身材" }, { title: "紧身连体衣", value: "紧身连体衣" }, { title: "裸体围裙", value: "裸体围裙" }, { title: "全裸暴露", value: "全裸暴露" }, { title: "扩阴特写", value: "扩阴特写" }, { title: "吊带吊袜带", value: "吊带吊袜带" }, { title: "真空无内裤", value: "真空无内裤" }, { title: "真空无胸罩", value: "真空无胸罩" }, { title: "面具蒙面", value: "面具蒙面" }, { title: "猫耳娘", value: "猫耳娘" }, { title: "湿身透视", value: "湿身透视" }, { title: "旗袍装扮", value: "旗袍装扮" }, { title: "婚纱礼服", value: "婚纱礼服" }, { title: "比基尼", value: "比基尼" }, { title: "绑腿过膝袜", value: "绑腿过膝袜" }, { title: "泡泡袜", value: "泡泡袜" }, { title: "芭蕾舞服", value: "芭蕾舞服" }, { title: "萝莉扮演", value: "萝莉扮演" }, { title: "情趣警察", value: "情趣警察" }] },
{ name: "cat_action", title: "玩法体位", type: "enumeration", value: "", enumOptions: [{ title: "不限", value: "" }, { title: "中出", value: "中出" }, { title: "口交", value: "口交" }, { title: "女上位/骑乘", value: "女上位/骑乘" }, { title: "潮吹", value: "潮吹" }, { title: "颜射", value: "颜射" }, { title: "乳交", value: "乳交" }, { title: "后入", value: "后入" }, { title: "自慰", value: "自慰" }, { title: "接吻", value: "接吻" }, { title: "舔阴", value: "舔阴" }, { title: "手指插入", value: "手指插入" }, { title: "手交", value: "手交" }, { title: "69体位", value: "69体位" }, { title: "后庭肛交", value: "后庭肛交" }, { title: "颜射吞精", value: "颜射吞精" }, { title: "淫语", value: "淫语" }, { title: "绝顶高潮", value: "绝顶高潮" }, { title: "香汗", value: "香汗" }, { title: "射精", value: "射精" }, { title: "骑脸", value: "骑脸" }, { title: "精油按摩", value: "精油按摩" }, { title: "舔肛", value: "舔肛" }, { title: "足交", value: "足交" }, { title: "无套性交", value: "无套性交" }, { title: "深喉深入", value: "深喉深入" }, { title: "站立体位", value: "站立体位" }, { title: "双插双龙", value: "双插双龙" }, { title: "名器美穴", value: "名器美穴" }, { title: "前后夹击", value: "前后夹击" }, { title: "打屁股", value: "打屁股" }, { title: "打桩抽插", value: "打桩抽插" }, { title: "灌肠清洁", value: "灌肠清洁" }, { title: "颜射口爆", value: "颜射口爆" }, { title: "舔舐", value: "舔舐" }, { title: "唾液调教", value: "唾液调教" }, { title: "拳交重口", value: "拳交重口" }, { title: "娇喘浪叫", value: "娇喘浪叫" }, { title: "M字开腿", value: "M字开腿" }] },
{ name: "cat_body", title: "身材外貌", type: "enumeration", value: "", enumOptions: [{ title: "不限", value: "" }, { title: "巨乳", value: "巨乳" }, { title: "美少女", value: "美少女" }, { title: "苗条", value: "苗条" }, { title: "美乳", value: "美乳" }, { title: "美臀", value: "美臀" }, { title: "白虎无毛", value: "白虎无毛" }, { title: "美腿", value: "美腿" }, { title: "高颜值", value: "高颜值" }, { title: "金发", value: "金发" }, { title: "巨根大器", value: "巨根大器" }, { title: "雪白肤色", value: "雪白肤色" }, { title: "修剪阴毛", value: "修剪阴毛" }, { title: "高挑身材", value: "高挑身材" }, { title: "浓密阴毛", value: "浓密阴毛" }, { title: "贫乳", value: "贫乳" }, { title: "小麦肤色", value: "小麦肤色" }, { title: "娇小身材", value: "娇小身材" }, { title: "丰满微胖", value: "丰满微胖" }, { title: "魔鬼身材", value: "魔鬼身材" }, { title: "黑人演员", value: "黑人演员" }, { title: "娇小萝莉", value: "娇小萝莉" }, { title: "欧美白人", value: "欧美白人" }, { title: "肌肉猛男", value: "肌肉猛男" }, { title: "混血美女", value: "混血美女" }, { title: "童颜", value: "童颜" }] },
{ name: "cat_scene", title: "场景地点", type: "enumeration", value: "", enumOptions: [{ title: "不限", value: "" }, { title: "户外露出", value: "户外露出" }, { title: "美容沙龙", value: "美容沙龙" }, { title: "校园题材", value: "校园题材" }, { title: "共浴洗澡", value: "共浴洗澡" }, { title: "办公室情景", value: "办公室情景" }, { title: "泡泡浴风俗", value: "泡泡浴风俗" }, { title: "浴室激战", value: "浴室激战" }, { title: "温泉旅馆", value: "温泉旅馆" }, { title: "车震野战", value: "车震野战" }, { title: "电车痴汉", value: "电车痴汉" }, { title: "旅行度假", value: "旅行度假" }, { title: "公共场所露出", value: "公共场所露出" }] },
{ name: "cat_fetish", title: "癖好调教", type: "enumeration", value: "", enumOptions: [{ title: "不限", value: "" }, { title: "凌辱调教", value: "凌辱调教" }, { title: "束缚捆绑", value: "束缚捆绑" }, { title: "强制凌辱", value: "强制凌辱" }, { title: "束缚调教", value: "SM调教" }, { title: "精油润滑", value: "精油润滑" }, { title: "纹身穿孔", value: "纹身穿孔" }, { title: "羞耻露出", value: "羞耻露出" }, { title: "恋乳癖", value: "恋乳癖" }, { title: "放尿圣水", value: "放尿圣水" }, { title: "特殊恋物", value: "特殊恋物" }, { title: "受虐男", value: "受虐男" }, { title: "密室监禁", value: "密室监禁" }, { title: "性奴调教", value: "性奴调教" }, { title: "痴汉骚扰", value: "痴汉骚扰" }, { title: "年下小鲜肉", value: "年下小鲜肉" }, { title: "激烈粗暴", value: "激烈粗暴" }, { title: "母乳出奶", value: "母乳出奶" }, { title: "日式绳缚", value: "日式绳缚" }, { title: "受虐女性", value: "受虐M女" }, { title: "失禁圣水", value: "失禁圣水" }, { title: "残酷硬核", value: "残酷硬核" }, { title: "重口排泄", value: "重口排泄" }, { title: "当众露出", value: "当众露出" }, { title: "深度拘束道具", value: "深度拘束道具" }] },
{ name: "year", title: "发行年份", type: "input", value: "", placeholders: [{ title: "不限", value: "" }] },
{ name: "subtitle", title: "字幕", type: "enumeration", value: "all", enumOptions: [{ title: "不限", value: "all" }, { title: "有中字", value: "zh" }] },
{ name: "keyword", title: "搜索（番号/标题/演员）", type: "input", value: "", placeholders: [{ title: "不限", value: "" }] },
{ name: "order", title: "排序方式", type: "enumeration", value: "board", enumOptions: [{ title: "按榜单", value: "board" }, { title: "高分优先", value: "score" }, { title: "最新发行", value: "date" }, { title: "最早发行", value: "oldest" }, { title: "手气不错", value: "random" }] },
{ name: "limit", title: "数量", type: "enumeration", value: "50", enumOptions: [{ title: "20", value: "20" }, { title: "50", value: "50" }, { title: "100", value: "100" }, { title: "250", value: "250" }] },
] },
{ id: "zzt", title: "中指通每月推荐", functionName: "zztChart", cacheDuration: 600, params: [
{ name: "month", title: "月份", type: "enumeration", value: "latest", enumOptions: [{ title: "最新一期", value: "latest" }, { title: "2026年11月", value: "2026-11" }] },
{ name: "order", title: "排序", type: "enumeration", value: "board", enumOptions: [{ title: "按推荐顺序", value: "board" }, { title: "高分优先", value: "score" }, { title: "最新发行", value: "date" }, { title: "手气不错", value: "random" }] },
{ name: "limit", title: "数量", type: "enumeration", value: "100", enumOptions: [{ title: "20", value: "20" }, { title: "50", value: "50" }, { title: "100", value: "100" }] },
] },
{ id: "musicArtists", title: "LTX 演员", type: "person", functionName: "loadActorFilms", cacheDuration: 600, params: [{ name: "peopleId", title: "演员", type: "input", value: "" }, { name: "section", title: "分区", type: "input", value: "" }] },
{ id: "loadResource", title: "LTX 资源", type: "stream", functionName: "loadResource", cacheDuration: 0, params: [] },
],
search: { id: "search", title: "LTX 搜索", functionName: "searchLtx", params: [] },
};
var __ltxDataCache = null; var __ltxDataCacheAt = 0; var __ltxDataPromise = null;
function __wrapCover(u) { if (!u) return ""; if (String(u).indexOf("u=") >= 0) return u; return "/api/img?u=" + encodeURIComponent(u); }
// v154: banner backdrop HD (DMM awsimgsrc original 2184px; JavRanking cover is 800px) + female-only subtitle names.
var __MALE_ACTORS = ["鲛岛","黑田悠斗","吉村卓","结城结弦","节根秀行","伊势堂内村","小田切淳","贞松大辅","上田昌宏","玉木玲","森林原人","肌肉泽野","武田大树","野岛诚","蓝井优太","托尼大木","大岛丈","狼田中","阿部智广","小泽彻","日森一","大泽真司","桥本诚吾","平田司","皮埃尔剑","巨人广田","襟口","中田一平","吉野笃史","羽田","今井勇太","井口","田渊正浩","清水健","南佳也","法兰克福香肠林","冴山俊树","イタリアン高桥","羽田贵史","畑中哲也","梅田吉雄","TECH","花冈实太","阿川阳志","Q贝","久道实","泽井亮","松本健","西岛雄介","达兹","户川夏也","石川贞文","青木辽","高桥新斗","しみけん","平井慎二","松本洋一","铃木一彻","Jason Brown","Jean Val Jean","Isiah Maxwell","Jax Slayher","Christian Clay","Mick Blue","Manuel Ferrara","Markus Dupree","Alberto Blanco","Matthew Meier","Louie Smalls","Pressure"];
var __MALE_SET = {}; __MALE_ACTORS.forEach(function (n) { __MALE_SET[n] = 1; });
function __femaleNames(actors) {
if (Array.isArray(actors)) return actors.filter(function (a) { return a && !__MALE_SET[a]; }).join(" ");
var t = " " + String(actors || "") + " ";
__MALE_ACTORS.slice().sort(function (a, b) { return b.length - a.length; }).forEach(function (n) { t = t.split(" " + n + " ").join(" "); });
return t.replace(/\s+/g, " ").trim();
}
function __hdBackdrop(code, cover) {
var m = String(code || "").match(/^([A-Za-z]+)-(\d+)$/);
if (!m) return cover;
var label = m[1].toUpperCase();
if (["ABF","ABW","CWPBD","DV","HODV","LAFBD","MURIKURI","MXGS","SERO","SMBD","UMD"].indexOf(label) >= 0) return cover;
var prefix = "";
if (label === "ABP" || label === "MEK") prefix = "118";
else if (["STARS","START","DLDSS","FSDSS","SODS","NAMH","JERA","SDNM"].indexOf(label) >= 0) prefix = "1";
var id = prefix + label.toLowerCase() + ("00000" + m[2]).slice(-5);
return "https://awsimgsrc.dmm.co.jp/pics_dig/digital/video/" + id + "/" + id + "pl.jpg";
}
function __expandJr(a, catDict) { return { code: a[0], title_zh: a[1], actors: a[2] || [], date: a[3] || "", cover: __wrapCover(a[4]), jrScore: a[5] || 0, sub: a[6] || 0, scope: a[7] || 0, ltx: a[8] || 0, uhd: a[9] || 0, cats: (a[10] || []).map(function (i) { return catDict[i]; }).filter(Boolean) }; }
function __expandLtx(a) { var m = { code: a[0], title: a[1] || "", title_zh: a[2] || "", actors: a[3] || [], date: a[4] || "", maker: a[5] || "", cover: __wrapCover(a[6]), added_at: a[7] || 0 }; if (a[8]) m.score = a[8]; if (a[9]) m.votes = a[9]; if (a[10]) m.subtitle = a[10]; if (a[11]) m.shot = __wrapCover(a[11]); if (a[12]) m.director = a[12]; if (a[13]) m.link = a[13]; if (a[14]) m.size = a[14]; if (a[15]) m.lists = a[15]; if (a[16]) m.comments = a[16]; if (a[17]) m.likers = a[17]; return m; }
// v188: one attempt per host with 8s timeout, raw <-> jsdelivr mirror fallback
// (was: 2 retries same host, no timeout -- one hung shard hung everything).
async function __fetchJson(url) {
var urls = [url];
var m = String(url).match(/^https:\/\/raw\.githubusercontent\.com\/([^/]+)\/([^/]+)\/([^/]+)\/(.+)$/);
if (m) urls.push("https://cdn.jsdelivr.net/gh/" + m[1] + "/" + m[2] + "@" + m[3] + "/" + m[4].split("?")[0]);
var lastErr = null;
for (var i = 0; i < urls.length; i++) {
try { var r = await Widget.http.request({ url: urls[i], method: "GET", timeout: 8 }); var d = r && r.data !== undefined ? r.data : r; if (typeof d === "string") d = JSON.parse(d); if (d) return d; } catch (e) { lastErr = e; }
}
if (lastErr) throw lastErr; return null;
}
// v188: load only the side needed (jr=meta+20 jr shards, ltx=meta+20 ltx
// shards; was meta+40 shards ~11MB for every entry). Partial shards are
// usable (was: one failed shard discarded all, then pulled the giant
// ltx-data.json / upstream file and timed out -> 无法加载). Stale memory
// cache serves immediately and refreshes in background.
var __ltxLoaded = {};
async function loadLtxData(mode) {
mode = mode || "all";
var needJr = mode !== "ltx", needLtx = mode !== "jr";
var fresh = __ltxDataCache && Date.now() - __ltxDataCacheAt < 1800000;
if (__ltxDataCache && (!needJr || __ltxLoaded.jr) && (!needLtx || __ltxLoaded.ltx)) {
if (!fresh) { __ltxDataCacheAt = Date.now(); __ltxLoaded = {}; loadLtxData(mode).catch(function () {}); }
return __ltxDataCache;
}
if (__ltxDataPromise) { await __ltxDataPromise.catch(function () {}); return loadLtxData(mode); }
__ltxDataPromise = (async function () {
var base = "https://raw.githubusercontent.com/TaoHua-cc/rex-charts/main/"; var t = "?t=" + Math.floor(Date.now() / 1800000);
var meta = __ltxDataCache || await __fetchJson(base + "ltx-meta.json" + t);
if (!meta || !meta.jrShards) throw new Error("meta");
var catDict = meta.catDict || [];
async function shards(prefix, n, key, expand) {
var urls = []; for (var i = 0; i < n; i++) urls.push(base + prefix + "-" + i + ".json" + t);
var parts = await Promise.all(urls.map(function (u) { return __fetchJson(u).catch(function () { return null; }); }));
var out = []; var ok = 0;
parts.forEach(function (sh) { if (sh && sh[key]) { ok++; sh[key].forEach(function (a) { out.push(expand(a)); }); } });
return ok ? out : null;
}
if (needJr && !__ltxLoaded.jr) { var jr = await shards("jr-data", meta.jrShards, "jrItems", function (a) { return __expandJr(a, catDict); }); if (jr && jr.length) { meta.jrItems = jr; __ltxLoaded.jr = 1; delete meta.__jrIdx; } }
if (needLtx && !__ltxLoaded.ltx) { var lt = await shards("ltx-data", meta.ltxShards || 0, "items", __expandLtx); if (lt && lt.length) { meta.items = lt; __ltxLoaded.ltx = 1; } }
meta.jrItems = meta.jrItems || []; meta.items = meta.items || [];
__ltxDataCache = meta; __ltxDataCacheAt = Date.now(); return meta;
})();
try { return await __ltxDataPromise; } catch (e) { if (__ltxDataCache) return __ltxDataCache; return { items: [], jrItems: [] }; } finally { __ltxDataPromise = null; }
}
function jrIndex(data) { if (!data) return { byCode: {} }; if (data.__jrIdx) return data.__jrIdx; var byCode = {}; var items = data.jrItems || []; for (var i = 0; i < items.length; i++) byCode[String(items[i].code || "").toUpperCase()] = items[i]; data.__jrIdx = { byCode: byCode, byScore: null }; return data.__jrIdx; }
function jrByScore(data) { var idx = jrIndex(data); if (!idx.byScore) idx.byScore = ((data && data.jrItems) || []).slice().sort(function (a, b) { return (b.jrScore || 0) - (a.jrScore || 0); }); return idx.byScore; } // v149: lazy score sort, list rows only need byCode
async function searchLtx(params) { params = params || {}; return ltxChart({ keyword: params.keyword || params.query || params.title || params.name || params.id || params.peopleId || params.text || "", limit: "100", sort: "date" }); }
async function httpGet(url, options) { var res = await Widget.http.get(url, options || {}); return res && res.data !== undefined ? res.data : res; }
function yearOf(s) { var m = String(s || "").match(/(\d{4})/); return m ? m[1] : ""; }
function limitOf(params, def) { var n = parseInt(params && params.limit, 10); return n > 0 ? n : def; }
// ---------- LTX ----------
async function loadActorFilmsInner(params) {
params = params || {}; try { Widget.storage.set("ltxActorParams", JSON.stringify(params).slice(0,300)); } catch (e) {}
var data = await loadLtxData("jr");
var __stripP = function (v) { return String(v || "").replace(/^(actor|jractor|director):/, ""); };
var name = __stripP(params.peopleId || params.id || params.link || params.title || params.name || params.keyword || "");
var __resolved = __resolveActor(data, name); if (__resolved) name = __resolved;
if (!name) { var vals = Object.keys(params).map(function (k) { return __stripP(params[k]); }); for (var vi = 0; vi < vals.length; vi++) { if (vals[vi] && ((data.avatars || {})[vals[vi]] || ((data.jrProfiles || {})[vals[vi]]))) { name = vals[vi]; break; } } }
// JR detail peoples carry the simplified-Chinese name (jrItems form), LTX
// detail peoples the original name (items form): exact match picks the
// source, never merged. JR name -> JavRanking films, LTX name -> LTX films.
var jrFilms = ((data && data.jrItems) || []).filter(function (m) { return (m.actors || []).indexOf(name) >= 0; });
if (name && jrFilms.length) return jrFilms.sort(function (a, b) { return String(b.date || "").localeCompare(String(a.date || "")); }).slice(0, 100).map(function (m) { var cover = ""; var cm = String(m.cover || "").match(/[?&]u=([^&]+)/); if (cm) { try { cover = decodeURIComponent(cm[1]); } catch (e) {} } return { id: m.code, type: "url", mediaType: "movie", title: m.code + " " + (m.title_zh || m.title || ""), posterPath: cover, backdropPath: __hdBackdrop(m.code, cover), rating: m.score || 0, releaseDate: m.date || "", genreTitle: __femaleNames(m.actors || []), subtitle: m.jrScore ? m.jrScore + "分" : "", link: "jr:" + m.code }; });
if (!name) {
return Object.keys(data.avatars || {}).slice(0, 100).map(function (a) {
var u = (data.avatars || {})[a] || ""; var mm = u.match(/[?&]u=([^&]+)/); var av = "";
if (mm) { try { av = decodeURIComponent(mm[1]); } catch (e) {} }
return { id: a, type: "person", mediaType: "person", title: a, avatar: av };
});
}
data = await loadLtxData("ltx");
var nameT = name.replace(/凉/g,"涼").replace(/梦/g,"夢").replace(/爱/g,"愛").replace(/优/g,"優").replace(/泽/g,"澤").replace(/樱/g,"櫻").replace(/岛/g,"島").replace(/宫/g,"宮").replace(/桥/g,"橋").replace(/叶/g,"葉").replace(/铃/g,"鈴").replace(/丽/g,"麗").replace(/静/g,"靜").replace(/遥/g,"遙").replace(/绫/g,"綾"); return ((data && data.items) || []).filter(function (m) { return (m.actors || []).indexOf(name) >= 0 || (m.actors || []).indexOf(nameT) >= 0; })
.sort(function (a, b) { return String(b.date || "").localeCompare(String(a.date || "")); }).slice(0, 100).map(function (m) {
var cover = ""; var cm = String(m.cover || "").match(/[?&]u=([^&]+)/);
if (cm) { try { cover = decodeURIComponent(cm[1]); } catch (e) {} }
return { id: m.code, type: "url", mediaType: "movie", title: m.code + " " + (m.title_zh || m.title || ""), posterPath: cover, backdropPath: __hdBackdrop(m.code, cover), rating: m.score || 0, releaseDate: m.date || "", genreTitle: __femaleNames(m.actors || []), link: "ltx:" + m.code };
});
}
async function loadActorFilms(params) { return loadActorFilmsInner(params || {}); }
async function jrActors(params) {
params = params || {}; var data = await loadLtxData("jr");
var maleSet = {}; ((data && data.jrMaleActors) || []).forEach(function (n) { maleSet[n] = 1; });
// Official order first (user-directed 2026-12-22): jrActresses from JavRanking 女优战力榜; scope filter keeps local aggregation.
var official = ((data && data.jrActresses) || []).filter(function (e) { return e && e.name && !maleSet[e.name]; });
if (official.length && (!params.jrscope || params.jrscope === "all")) {
return official.slice(0, limitOf(params, 100)).map(function (o, i) {
var prof = ((data && data.jrProfiles) || {})[o.name] || {};
var height = prof.height || o.height || 0; var cup = prof.cup || o.cup || "";
var spec = [height ? height + "cm" : "", cup ? cup + "罩杯" : ""].filter(Boolean).join(" · ");
var av = prof.avatar || ((data && data.gfAvatars) || {})[o.name] || "";
// Official values only (user-directed 2026-12-22): no locally computed power/count/avg in official branch.
var sub = [o.power ? "战力 " + o.power : "", spec].filter(Boolean).join(" · ");
return { id: "jractor:" + o.name, type: "url", mediaType: "movie", title: o.name, subtitle: "第" + (i + 1) + "名" + (sub ? " · " + sub : ""), avatar: av, posterPath: av, link: "jractor:" + o.name };
});
}
var items = ((data && data.jrItems) || []).slice();
if (params.jrscope && params.jrscope !== "all") items = items.filter(function (m) { return params.jrscope === "ltx" ? !!m.ltx : String(m.scope || 0) === params.jrscope; });
var agg = {};
items.forEach(function (m) { (m.actors || []).forEach(function (a) { if (!a) return; var e = agg[a] || (agg[a] = { name: a, power: 0, count: 0, best: 0, cover: "" }); e.power += m.jrScore || 0; e.count++; if ((m.jrScore || 0) > e.best) { e.best = m.jrScore || 0; e.cover = m.cover || ""; } }); });
var list = Object.keys(agg).map(function (k) { return agg[k]; }).filter(function (e) { return e.count >= 3 && !maleSet[e.name]; });
var mode = params.jractorrank || "power";
list.sort(function (a, b) { return mode === "count" ? b.count - a.count : mode === "avg" ? (b.power / b.count) - (a.power / a.count) : b.power - a.power; });
return list.slice(0, limitOf(params, 100)).map(function (e, i) {
var cover = ""; var cm = String(e.cover || "").match(/[?&]u=([^&]+)/); if (cm) { try { cover = decodeURIComponent(cm[1]); } catch (err) {} }
var prof = ((data && data.jrProfiles) || {})[e.name] || {};
var spec = [prof.height ? prof.height + "cm" : "", prof.cup ? prof.cup + "罩杯" : ""].filter(Boolean).join(" · ");
var av = prof.avatar || ((data && data.gfAvatars) || {})[e.name] || "";
return { id: "jractor:" + e.name, type: "url", mediaType: "movie", title: e.name, subtitle: "第" + (i + 1) + "名 · 战力 " + e.power + " · " + e.count + "部 · 均分 " + Math.round(e.power / e.count) + (spec ? " · " + spec : ""), avatar: av, posterPath: av, link: "jractor:" + e.name };
});
}
async function jrEntities(params, key, prefix) {
params = params || {}; var data = await loadLtxData("jr");
var list = ((data && data[key]) || []).slice();
var byCode = jrIndex(data).byCode;
return list.slice(0, limitOf(params, 100)).map(function (e, i) {
var top = (e.codes || []).map(function (c) { return byCode[String(c).toUpperCase()]; }).filter(Boolean)[0];
var cover = top ? (top.cover || "") : ""; var cm = String(cover).match(/[?&]u=([^&]+)/); if (cm) { try { cover = decodeURIComponent(cm[1]); } catch (err) {} }
var sub = e.power ? "战力 " + e.power + (e.count ? " · " + e.count + "部" : "") : ("收录 " + (e.codes || []).length + "部");
return { id: prefix + e.name, type: "url", mediaType: "movie", title: (i + 1) + ". " + e.name, subtitle: sub, avatar: cover, posterPath: cover, link: prefix + e.name };
});
}
// 资源榜 = 官网官方精选合辑 4 个 TOP250 合辑（PikPak 3 卷转存 + 磁力清单），不是影片榜。
// 合辑实体点击进对应榜单片单；jrPacks 由每小时同步抓官网更新，未落地时用官网快照兜底。
var JR_PACKS_FALLBACK = [
{ key: "ltx", name: "JavRanking LTX 去马 TOP 250", list: "ltxai", count: 248, size: "2.31 TB", volumes: [{label:"第 1 卷 #1–#101 · 858.0 GB",url:"https://mypikpak.com/s/VP8TMgwG6Sv7Yxm1emkJ9Vrko2"},{label:"第 2 卷 #102–#202 · 982.5 GB",url:"https://mypikpak.com/s/VP8TMhEtRu7bdnuKJOx6UPewo2"},{label:"第 3 卷 #203–#250 · 473.0 GB",url:"https://mypikpak.com/s/VP8TMhVBcqNhVwG5VWY5hKNxo2"}] },
{ key: "god", name: "JavRanking TOP 250", list: "god", count: 249, size: "1.59 TB", volumes: [{label:"第 1 卷 #1–#100 · 668.0 GB",url:"https://mypikpak.com/s/VP8TN7Z7LzPRTH-A2BVJTjUqo2"},{label:"第 2 卷 #101–#200 · 628.8 GB",url:"https://mypikpak.com/s/VP8TN7vr4-vPJdFT2NMTp8FWo2"},{label:"第 3 卷 #201–#250 · 296.5 GB",url:"https://mypikpak.com/s/VP8TN8KPo8tHrWvvJVYqSfQ3o2"}] },
{ key: "javdb", name: "JAVDB TOP250", list: "javdb", count: 248, size: "1.69 TB", volumes: [{label:"第 1 卷 #1–#101 · 655.3 GB",url:"https://mypikpak.com/s/VP8TN8rqKJWrhmObwDS9gBmro2"},{label:"第 2 卷 #102–#197 · 699.1 GB",url:"https://mypikpak.com/s/VP8TN9CaKJWrhmObwDS9gBp8o2"},{label:"第 3 卷 #198–#250 · 330.6 GB",url:"https://mypikpak.com/s/VP8TN9fvcqNhVwG5VWY5hOq9o2"}] },
{ key: "javlibrary", name: "JavLibrary TOP250", list: "javlibrary", count: 243, size: "1.46 TB", volumes: [{label:"第 1 卷 #1–#100 · 611.7 GB",url:"https://mypikpak.com/s/VP8TOvcER3Fd_XDIrjxPlwrVo2"},{label:"第 2 卷 #101–#192 · 546.5 GB",url:"https://mypikpak.com/s/VP8TOwAe_5KaM0qJY4uVF2s8o2"},{label:"第 3 卷 #193–#250 · 301.6 GB",url:"https://mypikpak.com/s/VP8TOwbpqywZkBve-xoQQYIoo2"}] }
];
function jrPackList(data) { var l = (data && data.jrPacks) || []; return l.length ? l : JR_PACKS_FALLBACK; }
function jrPackFilms(data, pack) {
var byC = jrIndex(data).byCode;
if (pack.list === "god") return jrByScore(data).slice(0, 250);
var codes = ((data && data.jrLists) || {})[pack.list] || [];
return codes.map(function (c) { return byC[String(c).toUpperCase()]; }).filter(Boolean);
}
async function jrPacks(params) {
params = params || {}; var data = await loadLtxData("jr");
return jrPackList(data).map(function (pack) {
var films = jrPackFilms(data, pack); var top = films[0] || {};
var cover = top.cover || ""; var cm = String(cover).match(/[?&]u=([^&]+)/); if (cm) { try { cover = decodeURIComponent(cm[1]); } catch (e) {} }
return { id: "jrpack:" + pack.key, type: "url", mediaType: "movie", title: pack.name, subtitle: pack.count + "部 · " + pack.size + " · " + (pack.volumes || []).length + "卷 PikPak", posterPath: cover, backdropPath: cover, link: "jrpack:" + pack.key };
});
}
// 精选专栏 = 官网 curated 16 个专栏实体，点击进专栏片单（官网顺序）；jrCurated 每小时同步，未落地用官网快照。
var JR_CURATED_FALLBACK = [{"slug": "curated-top20-superstars", "name": "当红顶流 · 当红炸子鸡代表作精选", "desc": "一人一部单体封神！精选全站综合战力前20位当代女优绝无共演充数的生涯统治级代表作", "codes": ["IPX-811", "ABP-984", "STARS-804", "CAWD-365", "IPX-149", "IPX-536", "SNIS-352", "PRED-193", "PRED-483", "SSIS-465", "MIDV-530", "IPX-177", "MIAB-317", "ATID-327", "JUR-020", "LULU-234", "SSNI-424", "SSIS-338", "SSIS-932", "CJOD-124"]}, {"slug": "curated-legendary-debuts", "name": "出道即巅峰 · 传奇怪物级新人首作", "desc": "一鸣惊人！三上悠亚、河北彩花、相泽南等顶流影星踏入暗黑界的最初传说", "codes": ["ABP-933", "IPX-061", "ATID-344", "TEK-071", "PRED-099", "SSNI-624", "SNIS-441", "MIDD-910", "SNIS-352", "SSNI-353", "SONE-614", "MIDV-207", "DCOL-022", "DV-1622", "ABP-383", "MIDE-508", "SBMX-054", "SRS-022", "SNIS-070", "SDNM-061"]}, {"slug": "curated-couples-choice", "name": "伴侣共赏 · 唯美纯爱鱼水之欢", "desc": "彻底剔除粗暴重度元素，适合女性向与情侣携手共赏的高颜值温馨甜作", "codes": ["SONE-991", "SNOS-037", "MIDA-030", "SSIS-241", "START-223", "MIDA-801", "MIDE-605", "STARS-367", "VEMA-172", "LULU-220", "MIDV-284", "MIDA-583", "SSIS-301", "STARS-401", "STARS-954", "STARS-279", "MFYD-011", "ABF-073", "MIDA-446", "SSIS-908"]}, {"slug": "curated-business-trip-roomshare", "name": "意外同房 · 和女上司出差同房精选", "desc": "暴雨瘫痪的交通、酒店紧缺的大床房、无法抗拒的近距离共处！精选全库口碑最佳的出差相部屋题材名作。平时高高在上的冰山女主管，在微醺夜宿的窄小客房里褪去严厉防备，感受职场界限彻底瓦解的剧场级心跳。", "codes": ["IPX-811", "FSDSS-272", "JUR-020", "SNOS-334", "SSNI-624", "SSIS-776", "MIDV-999", "MIDA-024", "SONE-521", "STARS-468", "MIDE-970", "IPX-389", "STARS-796", "JUQ-740", "IPZZ-917", "CAWD-538", "IPZZ-240", "HOMA-160", "SSIS-924", "MIDV-813", "SSIS-642", "MIDV-550", "EBWH-054", "SSIS-063", "SSIS-950", "TKIPX-850", "WAAA-492", "DSOD-028"]}, {"slug": "curated-hot-spring-ryokan", "name": "汤雾氤氲 · 温泉旅馆作品精选", "desc": "卸下防备的私密和风假日！精选全库口碑最佳的温泉旅馆代表作。从换上浴衣的微醺相宿、热情周到的风情若女将，到汤雾蒸腾的露天风吕纪行，领略日式旅宿独有的浪漫水汽与沉沦体验。", "codes": ["FSDSS-077", "START-164", "IPX-528", "IPX-439", "SSIS-215", "PRED-226", "STARS-006", "CJOD-535", "STARS-230", "MIDV-813", "SSIS-642", "ADN-745", "JUL-442", "START-242", "CAWD-101", "KAWD-710", "ABF-306", "START-355", "MEYD-923", "SSIS-927", "START-227", "SSIS-837", "MEYD-893", "WAAA-388", "SSIS-187", "START-472", "DLDSS-222", "DLDSS-331"]}, {"slug": "curated-in-front-of-husband", "name": "NTR 巅峰 · 当着丈夫的面", "desc": "屈辱、隐忍与绝望，Attackers 与名厂殿堂级 NTR 心理张力剧场", "codes": ["SHKD-546", "PGD-606", "062212-055", "NHDTB-052", "SHKD-415", "ADN-619", "SOE-040", "IPZ-505", "SNIS-675", "IPTD-813", "SHKD-357", "NMSL-035", "JUFE-542", "PRED-697", "MEYD-812", "MEYD-421", "MOON-028", "MIRD-082", "ADN-563", "ADN-155"]}, {"slug": "curated-reverse-height-gap", "name": "逆体格差 · 小马拉大车精选", "desc": "纯粹的生理体格悬殊与视觉高低差！精选全库 170cm~175cm+ 超模身段、大骨架大体格女优与矮小男优同框的硬核神作。感受站立位身高倒挂、大体量骑乘吞没与直观的生理视线压迫。", "codes": ["PFES-107", "AARM-372", "OFSD-037", "DASS-815", "SNOS-236", "JAC-170", "MIAB-588", "JUR-325", "SSIS-743", "PRED-743", "SONE-143", "MIAB-161", "EBWH-063", "PRED-715", "SONE-308", "PRED-483", "MIAB-100", "KIVR-028", "SONE-043", "MIDV-850", "MIKR-023", "SSIS-669", "ROYD-284", "MADV-635", "PKPD-265", "SNOS-518", "MIAB-431", "SNOS-444"]}, {"slug": "curated-story-masterpieces", "name": "剧情天花板 · 电影级剧情和表演", "desc": "全员配齐中文字幕！堪比院线电影的情节反转与影帝级演技高分封神殿堂", "codes": ["SHKD-546", "SHKD-724", "ATID-327", "ADN-499", "ATID-344", "ATID-315", "SAME-090", "ADN-187", "ATID-566", "ADN-396", "MIAB-009", "SAME-013", "SAME-032", "ATID-397", "SSIS-656", "ATID-403", "SAME-144", "SAME-011", "SAME-014", "MIDA-008"]}, {"slug": "curated-voluptuous-hourglass", "name": "实战利器 · 巨乳肥臀作品精选", "desc": "告别单一审美的视觉冲击！精选全库 G/H/I/J 乃至 M 罩杯爆乳、同时兼具 90cm~111cm 饱满蜜桃臀的极致沙漏身材女优。领略细腰反差、丰腴肉量与成熟曲线带来的纯粹生理视觉盛宴。", "codes": ["SSIS-469", "WAAA-288", "LULU-249", "SNOS-334", "NIMA-037", "MEYD-873", "SSIS-776", "SAME-090", "WAAA-374", "HMN-446", "NHDTB-052", "SONE-991", "SONE-313", "DASS-787", "ONSG-100", "JUQ-821", "DVMM-064", "FPRE-131", "SSIS-253", "URE-092", "JUR-596", "SONE-229", "JUL-784", "NIMA-047", "SSIS-643", "JUNY-144", "WAAA-328", "BBTU-103"]}, {"slug": "curated-mature-women-club", "name": "风韵绝代 · 熟女俱乐部名作精选", "desc": "步入专属于成熟女性的私密风情殿堂！精选全库知性端庄、风韵成熟的 30+ 殿堂级熟女名优。从高级俱乐部的人妻名媛，到优雅从容的知性夫人，领略岁月沉淀出的迷人气质与浓郁体态魅力。", "codes": ["JUR-020", "URE-091", "JUL-185", "JUL-388", "URE-097", "JUQ-358", "MEYD-941", "ACHJ-057", "JUQ-162", "JUQ-446", "JUQ-196", "JUR-530", "JUR-024", "JUL-953", "JUL-674", "JUR-615", "URE-057", "JUL-433", "JUR-275", "JUL-026", "JUR-537", "JUR-462", "JUR-596", "JUR-577", "JUR-497", "JUR-672", "JUR-605", "JUR-316"]}, {"slug": "curated-magic-mirror", "name": "国民脑洞 · 魔镜号历代作品精选", "desc": "日本AV史上最负盛名的传奇怪物级企划，以单向透视车穿梭街头的20年精选", "codes": ["HSODA-003", "DSVR-1668", "DVMM-064", "SDMT-096", "MEYD-877", "HSODA-061", "HSODA-106", "HSODA-036", "3DSVR-1805", "DVMM-308", "DVMM-027", "SDMM-095", "START-545", "DVMM-205", "SDMU-561", "DVDMS-922", "HSODA-069", "DVDMS-710", "DVMM-132", "DVDMS-909"]}, {"slug": "curated-time-stop", "name": "奇想世界 · 时间停止名作精选", "desc": "时间静止的荒诞科幻脑洞，满足极致控制欲与奇思妙想的代表作合集", "codes": ["HND-723", "HMN-712", "HMN-612", "WANZ-863", "AVOP-314", "SDDE-445", "WAAA-580", "UZU-031", "HSODA-004", "HUNTC-592", "DASS-821", "CJOD-089", "UZU-013", "RCTD-365", "DASS-535", "MIAE-333", "MIDA-558", "MFYD-159", "UZU-019", "UZU-027"]}, {"slug": "curated-taboo-mother", "name": "禁忌之绊 · 母子题材口碑精选", "desc": "突破世俗伦理的情感纠葛！精选全库口碑最佳且具备可用下载资源的50部高分母亲题材代表作。领略细腻的心理描写与背德冲突直击人性弱点的戏剧张力。", "codes": ["SERO-0127", "MIMK-082", "DDK-023", "ADN-165", "DASD-778", "DASD-397", "MIMK-093", "URE-040", "URE-106", "DVDES-730", "GVG-286", "MIAD-952", "DLDSS-560", "DASS-167", "JUR-203", "HND-347", "MIMK-002", "RCT-858", "SAME-117", "RCT-904", "RCT-402", "SNOS-046", "URE-103", "MIMK-006", "DASS-426", "NTRD-047", "RCTD-708", "SAME-191", "SDMF-012", "JUQ-382", "SONE-049", "ADN-426", "SDMU-673", "URE-090", "ATID-535", "MIKR-112", "DASS-127", "DASS-115", "DASS-423", "SNOS-082", "SAME-027", "ADN-361", "DASS-886", "WANZ-429", "SSNI-977", "HMN-205", "ADN-383", "JUR-890", "DFE-052", "DASS-903"]}, {"slug": "curated-vixen-luxury", "name": "Vixen & Deeper · 电影感奢华美学精选", "desc": "严选 Vixen、Deeper 与 Slayed 旗下 20 部最具电影级摄影质感、叙事张力与高颜值阵容的奢华美学代表作。", "codes": ["vixen.16.10.06", "vixen.19.05.09", "vixen.18.08.07", "vixen.16.07.23", "vixen.17.02.08", "vixen.19.01.19", "vixen.19.04.09", "vixen.17.03.30", "vixen.18.12.25", "vixen.19.10.31", "vixen.19.04.04", "vixen.17.04.09", "deeper.19.05.24", "vixen.17.01.09", "vixen.16.06.28", "Vixen.2024.12.13", "Vixen.2026.01.02", "Vixen.2018.10.26", "Vixen.2023.05.19", "Vixen.2017.01.24"]}, {"slug": "curated-sexart-xart-erotica", "name": "SexArt & X-Art · 唯美艺术情欲精选", "desc": "聚焦浪漫唯美与自然光影艺术风格，精选 SexArt 与 X-Art 最具感官美学的 20 部必看代表作（伴侣共赏首选）。", "codes": ["x-art.16.03.18", "x-art.16.04.15", "SexArt.2013.08.25", "SexArt.2018.07.08", "SexArt.2012.11.29", "SexArt.2017.03.01", "SexArt.2013.07.24", "SexArt.2016.10.05", "SexArt.2013.04.25", "SexArt.2019.10.25", "SexArt.2013.10.06", "SexArt.2016.09.21", "SexArt.2012.06.28", "SexArt.2015.02.08", "SexArt.2018.03.28", "SexArt.2013.05.23", "SexArt.2019.10.29", "SexArt.2012.11.25", "SexArt.2017.01.08", "SexArt.2017.01.20"]}, {"slug": "curated-blacked-tushy-hardcore", "name": "Blacked & Tushy · 欧美顶级硬核代表作", "desc": "汇聚 Blacked、Blacked Raw、Tushy 与 Tushy Raw 历年来高口碑、高下载热度的 20 部标杆级硬核神作。", "codes": ["blacked.16.08.28", "blacked.20.01.10", "blacked.16.05.20", "tushy.19.08.14", "blacked.16.11.21", "tushy.16.12.22", "blackedraw.18.06.26", "tushy.16.04.11", "blackedraw.19.05.17", "blacked.15.12.22", "tushy.18.02.05", "blacked.17.05.10", "blacked.17.12.21", "blacked.20.02.19", "blackedraw.18.09.04", "tushyraw.19.06.23", "blacked.18.09.22", "blacked.18.09.17", "blacked.17.03.26", "blacked.19.07.24"]}];

function jrCuratedList(data) { var l = (data && data.jrCurated) || []; return l.length ? l : JR_CURATED_FALLBACK; }
function jrCuratedFilms(data, col) { var byC = jrIndex(data).byCode; return (col.codes || []).map(function (c) { return byC[String(c).toUpperCase()]; }).filter(Boolean); }
async function jrCurated(params) {
params = params || {}; var data = await loadLtxData("jr");
return jrCuratedList(data).map(function (col) {
var films = jrCuratedFilms(data, col); var top = films[0] || {};
var cover = top.cover || ""; var cm = String(cover).match(/[?&]u=([^&]+)/); if (cm) { try { cover = decodeURIComponent(cm[1]); } catch (e) {} }
return { id: "jrcurated:" + col.slug, type: "url", mediaType: "movie", title: col.name, subtitle: (col.codes || []).length + "部 · " + (col.desc || ""), posterPath: cover, backdropPath: cover, link: "jrcurated:" + col.slug };
});
}
// 首页 cover 大图入口（精选专栏/资源榜，user-directed 2026-12-22）：入口 params 只带 jrcol/jrpack，
// 点击直接进对应专栏/合辑片单（官网顺序）；排序筛选项在列表里照常生效。
function jrEntryFilms(films, params) {
var sort = (params && (params.order || params.sort)) || "board";
var list = (films || []).slice();
if (sort === "score") list.sort(function (a,b) { return (b.jrScore||0)-(a.jrScore||0); });
else if (sort === "date") list.sort(function (a,b) { return String(b.date||"") < String(a.date||"") ? -1 : 1; });
else if (sort === "oldest") list.sort(function (a,b) { return String(a.date||"") < String(b.date||"") ? -1 : 1; });
else if (sort === "random") list.sort(function () { return Math.random() - 0.5; });
return list.map(function (m) {
var cover = ""; var cm = String(m.cover || "").match(/[?&]u=([^&]+)/); if (cm) { try { cover = decodeURIComponent(cm[1]); } catch (e) {} } else cover = m.cover || "";
return { id: m.code, type: "url", mediaType: "movie", title: m.code + " " + (m.title_zh || m.title || ""), posterPath: cover, backdropPath: __hdBackdrop(m.code, cover), rating: m.score || 0, releaseDate: m.date || "", genreTitle: __femaleNames(m.actors || []), subtitle: [yearOf(m.date), m.jrScore ? m.jrScore + "分" : ""].filter(Boolean).join(" · "), link: "jr:" + m.code };
});
}
// 首页女优入口（user-directed 2026-12-22）：stack params 只带 jrperson=名字，
// 点击进列表：第一张女优信息卡（官网资料，点卡进完整信息页），下面全部影片。无集数形态。
// v141：person 形态在全部列表网格里与影片无区别（用户真机确认），第一张改合成信息图：
// 头像 + 姓名/战力/身高/罩杯/三围烘焙进一张 SVG data 图作 poster，明显区别于影片海报。
// 头像外链若被 Rex 的 SVG 渲染拦下，下半信息面板仍完整显示姓名与全部数据。
// v144: data 图（SVG/JPEG base64）Rex 均不支持，信息卡改托管 JPG：
// 同步脚本每小时生成 actress/card-{名次}.jpg 由 Action 提交，模块引用 raw 地址。
// 官方人物页：TMDB 有真人条目（如凉森玲梦 person/2640963），运行时 Widget.tmdb
// search/person 查 id，卡片 type:"tmdb" mediaType:"person" 点开即 Rex 官方人物页
// （作品为 TMDB 收录，非 JR 全集）；查不到回退 jractor: 自制信息页。
// v145: 前20 TMDB person id 预查内嵌（2026-12-22 核对 themoviedb.org 人物页；
// 田中柠檬/彩月七绪未查到人物条目，走 jractor 兜底）。运行时 search 在 Rex 内未生效，
// 内嵌优先；卡片/peoples 有 id 时 link 置空，避免 link 抢走 type:"tmdb" 的官方人物页路由。
var JR_TMDB_PERSON = {"凉森玲梦":2640963,"涼森れむ":2640963,"新有菜":2390106,"新ありな":2390106,"大桥未久":3202161,"大橋未久":3202161,"相泽南":2254952,"相沢みなみ":2254952,"桃乃木香奈":2616715,"桃乃木かな":2616715,"森日向子":3112750,"篠田优":1269022,"篠田ゆう":1269022,"濑户环奈":5200144,"瀬戸環奈":5200144,"森泽佳奈":2301744,"森沢かな":2301744,"樱空桃":2400947,"桜空もも":2400947,"神木丽":3808266,"神木麗":3808266,"山岸逢花":2416597,"星宫一花":3404637,"星宮一花":3404637,"三上悠亚":2589707,"三上悠亞":2589707,"伊藤舞雪":2699832,"小川阿佐美":2344081,"小川あさ美":2344081,"波多野结衣":231906,"波多野結衣":231906,"白峰美羽":3219331,"白峰ミウ":3219331};
async function jrTmdbPersonId(name, original) {
if (JR_TMDB_PERSON[name]) return JR_TMDB_PERSON[name];
if (original && JR_TMDB_PERSON[original]) return JR_TMDB_PERSON[original];
try { var c = Widget.storage.get("tmdbPerson:" + name); if (c) return Number(c) || 0; } catch (e) {}
var queries = [name, original].filter(Boolean);
for (var qi = 0; qi < queries.length; qi++) {
try {
var body = await Widget.tmdb.get("search/person", { params: { query: queries[qi], include_adult: true, language: "zh-CN" } });
var rs = (body && body.results) || [];
var hit = rs.filter(function (r) { return r && r.adult; })[0] || rs[0];
if (hit && hit.id) { try { Widget.storage.set("tmdbPerson:" + name, String(hit.id)); } catch (e) {} return hit.id; }
} catch (e) {}
}
return 0;
}
function jrHostedCard(rank) { return rank >= 1 && rank <= 20 ? "https://raw.githubusercontent.com/TaoHua-cc/rex-charts/main/actress/" + rank + ".svg" : ""; } // v147: card-{rank}.jpg raw still 404 (binary push blocked); actress/{rank}.svg live 200, baked rank/name/power/height/cup
async function jrPersonList(data, name, params) {
var allF = ((data && data.jrItems) || []).filter(function (m) { return (m.actors || []).indexOf(name) >= 0; });
var off = ((data && data.jrActresses) || []); var rank = 0; var offE = null;
for (var oi = 0; oi < off.length; oi++) { if (off[oi] && off[oi].name === name) { rank = oi + 1; offE = off[oi]; break; } }
var prof = Object.assign({}, JR_PROFILE_FALLBACK[name] || {}, ((data && data.jrProfiles) || {})[name] || {});
if (!prof.bio && JR_PROFILE_FALLBACK[name]) prof = Object.assign({}, prof, JR_PROFILE_FALLBACK[name]);
var height = prof.height || (offE && offE.height) || 0; var cup = prof.cup || (offE && offE.cup) || "";
var av = prof.avatar || ((data && data.gfAvatars) || {})[name] || (prof.original ? ((data && data.gfAvatars) || {})[prof.original] : "") || "";
var rnk = rank || prof.rank || 0; var power = (offE && offE.power) || prof.power || 0;
var bwh = (prof.bust && prof.waist && prof.hip) ? ("B" + prof.bust + " W" + prof.waist + " \u00b7 H" + prof.hip) : "";
var info = [rnk ? "女优战力榜 #" + rnk : "", power ? power + " 分" : "", prof.age ? prof.age + "岁" + (prof.birth ? " (" + String(prof.birth).slice(0, 4) + ")" : "") : "", height ? height + "cm" : "", cup ? cup + "罩杯" : "", bwh, "精选作品 " + allF.length + " 部"].filter(Boolean).join(" \u00b7 ");
var desc = [info, prof.tagline || "", (prof.aliases && prof.aliases.length) ? "别名：" + prof.aliases.join(" \u00b7 ") : (prof.original ? "原名：" + prof.original : ""), prof.bio || ""].filter(Boolean).join("\n");
var cardImg = av; // v148: hosted SVG blank in Rex, use official avatar only
var card = { id: "jractor:" + name, type: "url", mediaType: "movie", title: "\uD83D\uDC64 " + name + " \u00b7 \u5973\u4f18\u4fe1\u606f", name: name, subtitle: info, genreTitle: prof.tagline || info, description: desc, biography: prof.bio || desc, avatar: av, profilePath: av, posterPath: cardImg, backdropPath: cardImg, link: "jractor:" + name };
var sort = (params && (params.order || params.sort)) || "board";
var films = (sort === "board") ? jrEntryFilms(allF.slice().sort(function (a,b) { return (b.jrScore||0)-(a.jrScore||0); }), { order: "board" }) : jrEntryFilms(allF, params);
return [card].concat(films.slice(0, limitOf(params, 100))); // v148: info card first (official avatar, tap -> jractor info page), films below; A-H diagnostics removed (all 9 failed in real Rex 2026-12-22, official person page unreachable from video module)
}

// ---------- 中指通每月推荐 (v168, third independent entry) ----------
// Source: YouTube @fingermaster56 monthly picks; codes transcribed from the
// 2026-11 video (RxWMTBNmJvk, 2026-11-27) via public third-party listing.
// A few picks in the video had no code in the listing and are omitted;
// unmatched codes are filtered out by jrIndex lookup. Update monthly by
// adding a new month key here + enum option above. v169: also reads
// rex-zzt.json snapshot (auto-synced best-effort) merged over embedded lists.
var ZZT_LISTS = { "2026-11": ["SNOS-452", "IPZZ-991", "SNOS-419", "DSOD-133", "MNGS-079", "MNGS-087", "HMN-915", "START-663", "SNOS-484", "PPPE-456", "DSOD-136", "SNOS-426", "MIDA-844", "IPZZ-971", "SNOS-461", "EBWH-391", "SNOS-433", "START-654", "IPZZ-982", "ABF-399", "HMN-929", "SNOS-431", "MKMP-770", "MFYD-211", "SNOS-476", "DSOD-1128", "MIDA-861", "IPZZ-990", "JQJ-007", "IPZZ-965", "EBWH-384", "JUR-851", "SNOS-421", "MFYD-208", "IPZZ-963", "SNOS-462", "CAWB-069", "SNOS-456", "START-665", "SNOS-389", "SMRA-006", "SNOS-486", "JUR-895", "CJOD-543", "JUR-950", "SNOS-471", "CAWB-064", "MFYD-2115", "DSOD-112", "SNOS-474", "MIMK-295", "CJOD-547", "SNOS-469", "MIDA-840", "START-656", "HMN-916", "CJOD-544", "URE-143", "HAWA-389", "SNOS-475", "JUR-872"] };
async function zztChartInner(params) {
params = params || {};
var lists = {}; for (var k in ZZT_LISTS) lists[k] = ZZT_LISTS[k];
try { var snap = await __fetchJson("https://raw.githubusercontent.com/TaoHua-cc/rex-charts/main/rex-zzt.json?t=" + Math.floor(Date.now() / 600000)); if (snap && snap.lists) for (var k2 in snap.lists) if (Array.isArray(snap.lists[k2]) && snap.lists[k2].length >= 30) lists[k2] = snap.lists[k2]; } catch (e) {}
var months = Object.keys(lists).sort();
var month = (!params.month || params.month === "latest" || !lists[params.month]) ? months[months.length - 1] : params.month;
var codes = lists[month] || [];
var data = await loadLtxData("jr");
var byC = jrIndex(data).byCode;
var films = codes.map(function (c) { return byC[String(c).toUpperCase()]; }).filter(Boolean);
return jrEntryFilms(films, params).slice(0, limitOf(params, 100));
}
async function zztChart(params) { return zztChartInner(params || {}); }
async function jrChart(params) { params = params || {}; params.source = "jr"; if (!params.sort && params.order) params.sort = params.order; return ltxChart(params); }
// ---------- v152 homepage snapshot ----------
// Homepage = 113 calls; each used to download the whole library (16.7MB, then
// 31 shards) and Rex kept fusing the module (响应体过大/已暂停/没有内容).
// Sync now precomputes every homepage call into rex-home-*.json (one small
// file per call, <200KB). Homepage-default params hit the snapshot and fetch
// only that file; changed filters/search/detail fall through to the shards.
// Random rows store the pool (randgod 100 / pick 60) and shuffle locally on
// re-run; list cacheDuration 600 serves the previous shuffle first, so a
// refresh/reopen reshuffles instead of every open forcing a re-random.
var __homeSnapCache = {};
function __hash2(s) { var h = 0; s = String(s); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h % 2; }
async function __loadHomeSnap(file) {
var now = Date.now();
var mem = __homeSnapCache[file];
if (mem && now - mem.at < 600000) return mem.data;
try { var raw = Widget.storage.get("rexHome166:" + file); if (raw) { var parsed = JSON.parse(raw); if (parsed && parsed.data) { __homeSnapCache[file] = parsed; if (now - parsed.at >= 600000) { parsed.at = now; __loadHomeSnap(file).catch(function () {}); } return parsed.data; } } } catch (e) {}
try {
var d = await __fetchJson("https://raw.githubusercontent.com/TaoHua-cc/rex-charts/main/" + file + "?t=" + Math.floor(now / 600000));
if (d && d.lists) { var entry = { at: now, data: d }; __homeSnapCache[file] = entry; try { Widget.storage.set("rexHome166:" + file, JSON.stringify(entry)); } catch (e) {} return d; }
} catch (e) {}
return null;
}
function __snapFilm(f) {
var cover = f[2] && f[2].charAt(0) === "@" ? "https://static.javranking.cc/video/cover/" + f[2].slice(1) + ".webp" : (f[2] || "");
return { id: f[0], type: "url", mediaType: "movie", title: f[0] + " " + (f[1] || ""), posterPath: cover, backdropPath: __hdBackdrop(f[0], cover), rating: 0, releaseDate: f[3] || "", genreTitle: __femaleNames(f[4] || ""), subtitle: [yearOf(f[3]), f[5] ? f[5] + "分" : ""].filter(Boolean).join(" · "), link: "jr:" + f[0] };
}
function __snapItems(snap, key) {
var list = snap && snap.lists && snap.lists[key];
if (!list) return null; // key absent = not a homepage entry, fall back to shards; stored [] = known-empty entry, return [] without touching shards
return list.map(function (ref) {
if (typeof ref === "string") { var c = (snap.cards || {})[ref] || []; var name = ref.slice(8); return { id: ref, type: "url", mediaType: "movie", title: c[0] || name, name: name, subtitle: c[1] || "", genreTitle: c[2] || "", description: c[3] || "", biography: c[4] || c[3] || "", avatar: c[5] || "", profilePath: c[5] || "", posterPath: c[5] || "", backdropPath: c[5] || "", link: ref }; }
return __snapFilm(snap.films[ref]);
});
}
async function jrHomeSnapshot(params) {
try {
var order = params.order || params.sort || "board";
if (order !== "board") return null;
if (params.jrscope && params.jrscope !== "all") return null;
if (params.year || (params.subtitle && params.subtitle !== "all")) return null;
if (["cat_role","cat_outfit","cat_theme","cat_action","cat_body","cat_scene","cat_fetish"].some(function (k) { return !!params[k]; })) return null;
var limit = limitOf(params, 50);
var file = null, key = null, pool = 0;
if (params.jrperson && !params.keyword && !params.jrcol && !params.jrpack) { file = "rex-home-persons-" + __hash2(params.jrperson) + ".json"; key = "person:" + params.jrperson; }
else if (params.jrcol && !params.keyword && !params.jrperson && !params.jrpack) { file = "rex-home-curated.json"; key = "col:" + params.jrcol; }
else if (params.jrpack && !params.keyword && !params.jrperson && !params.jrcol) { file = "rex-home-curated.json"; key = "pack:" + params.jrpack; }
else if (params.keyword && !params.jrperson && !params.jrcol && !params.jrpack && !params.jrhome && !params.jrnav && (!params.jrlist || params.jrlist === "all")) { if (limit > 50) return null; file = "rex-home-entities-" + __hash2(params.keyword) + ".json"; key = "kw:" + params.keyword; }
else if (!params.keyword && !params.jrperson && !params.jrcol && !params.jrpack) {
var lk = params.jrlist && params.jrlist !== "all" ? params.jrlist : (params.jrhome || params.jrnav || params.jrlist || "all");
if (["hottest","ltxai","randgod","western","uhd","javlibrary-monthly-2026-11","dmm-monthly-2026-11","pick","god","all"].indexOf(lk) < 0) return null;
file = "rex-home-lists.json"; key = "list:" + lk; pool = lk === "randgod" ? 100 : lk === "pick" ? 60 : 0;
if (pool && limit > pool) return null;
if (!pool && limit > 50) return null;
} else return null;
var snap = await __loadHomeSnap(file);
var items = __snapItems(snap, key);
if (!items) return null;
if (!items.length) return [];
if (key.indexOf("person:") === 0) return [items[0]].concat(items.slice(1, 1 + limitOf(params, 100)));
if (key.indexOf("col:") === 0 || key.indexOf("pack:") === 0) return items;
if (pool) { var shuffled = items.slice(); for (var i = shuffled.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = shuffled[i]; shuffled[i] = shuffled[j]; shuffled[j] = t; } return shuffled.slice(0, limit); }
return items.slice(0, limit);
} catch (e) { return null; }
}
// ---------- LTX 官网直连六榜 (v175 纯JS加密) ----------
// 手机 Rex 内直连官网加密接口拿六榜真序；Rex 无 WebCrypto，ECDH/HKDF/AES-GCM 全纯JS实现；失败回退同步数据/近似，不阻断列表。
// Pure-JS crypto for Rex (no WebCrypto): P-256 ECDH + SHA-256/HKDF + AES-256-GCM decrypt
function __randBytes(n) { var out = new Uint8Array(n); try { if (typeof crypto !== "undefined" && crypto.getRandomValues) { crypto.getRandomValues(out); return out; } } catch (e) {} var seed = Date.now() % 2147483647; for (var i = 0; i < n; i++) { seed = (seed * 48271) % 2147483647; out[i] = (Math.floor(Math.random() * 256) ^ (seed >> 8) ^ (Date.now() & 255)) & 255; } return out; }
// ---- SHA-256 ----
var __SHAK = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
function __sha256(msg) {
  var H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  var l = msg.length, total = (((l + 9 + 63) >> 6) << 6), m = new Uint8Array(total);
  m.set(msg); m[l] = 128; var bitLen = l * 8;
  m[total - 1] = bitLen & 255; m[total - 2] = (bitLen >> 8) & 255; m[total - 3] = (bitLen >> 16) & 255; m[total - 4] = (bitLen >> 24) & 255;
  var w = new Array(64);
  function rr(x, n) { return (x >>> n) | (x << (32 - n)); }
  for (var off = 0; off < total; off += 64) {
    for (var i = 0; i < 16; i++) w[i] = (m[off + i * 4] << 24) | (m[off + i * 4 + 1] << 16) | (m[off + i * 4 + 2] << 8) | m[off + i * 4 + 3];
    for (i = 16; i < 64; i++) { var s0 = rr(w[i - 15], 7) ^ rr(w[i - 15], 18) ^ (w[i - 15] >>> 3); var s1 = rr(w[i - 2], 17) ^ rr(w[i - 2], 19) ^ (w[i - 2] >>> 10); w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0; }
    var a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
    for (i = 0; i < 64; i++) {
      var S1 = rr(e, 6) ^ rr(e, 11) ^ rr(e, 25), ch = (e & f) ^ (~e & g);
      var t1 = (h + S1 + ch + __SHAK[i] + w[i]) | 0;
      var S0 = rr(a, 2) ^ rr(a, 13) ^ rr(a, 22), mj = (a & b) ^ (a & c) ^ (b & c);
      var t2 = (S0 + mj) | 0;
      h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0; H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
  }
  var out = new Uint8Array(32);
  for (var j = 0; j < 8; j++) { out[j * 4] = (H[j] >>> 24) & 255; out[j * 4 + 1] = (H[j] >>> 16) & 255; out[j * 4 + 2] = (H[j] >>> 8) & 255; out[j * 4 + 3] = H[j] & 255; }
  return out;
}
function __hmacSha256(key, msg) {
  var k = key.length > 64 ? __sha256(key) : key;
  var ip = new Uint8Array(64), op = new Uint8Array(64);
  for (var i = 0; i < 64; i++) { var kb = i < k.length ? k[i] : 0; ip[i] = kb ^ 0x36; op[i] = kb ^ 0x5c; }
  var inner = new Uint8Array(64 + msg.length); inner.set(ip); inner.set(msg, 64);
  var ih = __sha256(inner);
  var outer = new Uint8Array(96); outer.set(op); outer.set(ih, 64);
  return __sha256(outer);
}
function __hkdfSha256(ikm, salt, info, len) {
  var prk = __hmacSha256(salt && salt.length ? salt : new Uint8Array(32), ikm);
  var out = new Uint8Array(len), t = new Uint8Array(0), done = 0, counter = 1;
  while (done < len) {
    var buf = new Uint8Array(t.length + info.length + 1); buf.set(t); buf.set(info, t.length); buf[buf.length - 1] = counter++;
    t = __hmacSha256(prk, buf);
    var take = Math.min(32, len - done); out.set(t.subarray(0, take), done); done += take;
  }
  return out;
}
// ---- AES-256 block encrypt + GCM decrypt ----
var __AES_SBOX = null;
function __aesSbox() {
  if (__AES_SBOX) return __AES_SBOX;
  var p = 1, q = 1, sbox = new Uint8Array(256);
  do { p = p ^ ((p << 1) & 255) ^ ((p & 128) ? 0x1b : 0); q ^= (q << 1) & 255; q ^= (q << 2) & 255; q ^= (q << 4) & 255; q &= 255; if (q & 128) q ^= 0x09; q &= 255;
    var x = q, s = q; for (var i = 0; i < 4; i++) { x = ((x << 1) | (x >> 7)) & 255; s ^= x; } sbox[p] = (s ^ 0x63) & 255;
  } while (p !== 1);
  sbox[0] = 0x63; __AES_SBOX = sbox; return sbox;
}
function __aes256Expand(key) {
  var sbox = __aesSbox(), w = new Uint8Array(240); w.set(key);
  var rcon = 1;
  for (var i = 32; i < 240; i += 4) {
    var t0 = w[i - 4], t1 = w[i - 3], t2 = w[i - 2], t3 = w[i - 1];
    if (i % 32 === 0) { var u = t0; t0 = sbox[t1] ^ rcon; t1 = sbox[t2]; t2 = sbox[t3]; t3 = sbox[u]; rcon = ((rcon << 1) ^ ((rcon & 128) ? 0x1b : 0)) & 255; }
    else if (i % 32 === 16) { t0 = sbox[t0]; t1 = sbox[t1]; t2 = sbox[t2]; t3 = sbox[t3]; }
    w[i] = w[i - 32] ^ t0; w[i + 1] = w[i - 31] ^ t1; w[i + 2] = w[i - 30] ^ t2; w[i + 3] = w[i - 29] ^ t3;
  }
  return w;
}
function __aesBlock(w, input) {
  var sbox = __aesSbox(), s = new Uint8Array(16);
  for (var i = 0; i < 16; i++) s[i] = input[i] ^ w[i];
  function xt(x) { return ((x << 1) ^ ((x & 128) ? 0x1b : 0)) & 255; }
  for (var round = 1; round <= 14; round++) {
    var t = new Uint8Array(16);
    for (i = 0; i < 16; i++) t[i] = sbox[s[i]];
    // ShiftRows: state index = col*4+row; row r shifted left by r
    var u = new Uint8Array(16);
    for (var r = 0; r < 4; r++) for (var c = 0; c < 4; c++) u[c * 4 + r] = t[((c + r) % 4) * 4 + r];
    if (round < 14) {
      for (c = 0; c < 4; c++) { var a0 = u[c * 4], a1 = u[c * 4 + 1], a2 = u[c * 4 + 2], a3 = u[c * 4 + 3];
        s[c * 4] = xt(a0) ^ (xt(a1) ^ a1) ^ a2 ^ a3; s[c * 4 + 1] = a0 ^ xt(a1) ^ (xt(a2) ^ a2) ^ a3;
        s[c * 4 + 2] = a0 ^ a1 ^ xt(a2) ^ (xt(a3) ^ a3); s[c * 4 + 3] = (xt(a0) ^ a0) ^ a1 ^ a2 ^ xt(a3); }
    } else s = u;
    for (i = 0; i < 16; i++) s[i] ^= w[round * 16 + i];
  }
  return s;
}
function __ghashMul(x, y) { // GF(2^128), GCM bit convention; x,y Uint8Array(16)
  var z = new Uint8Array(16), v = new Uint8Array(y);
  for (var i = 0; i < 16; i++) for (var j = 7; j >= 0; j--) {
    if ((x[i] >> j) & 1) for (var k = 0; k < 16; k++) z[k] ^= v[k];
    var lsb = v[15] & 1;
    for (var k2 = 15; k2 > 0; k2--) v[k2] = ((v[k2] >> 1) | ((v[k2 - 1] & 1) << 7)) & 255;
    v[0] = v[0] >> 1; if (lsb) v[0] ^= 0xe1;
  }
  return z;
}
function __aesGcmDecrypt(key, iv, aad, ctWithTag) {
  if (ctWithTag.length < 16) throw new Error("GCM body太短");
  var ct = ctWithTag.subarray(0, ctWithTag.length - 16), tag = ctWithTag.subarray(ctWithTag.length - 16);
  var w = __aes256Expand(key);
  var H = __aesBlock(w, new Uint8Array(16));
  var J0;
  if (iv.length === 12) { J0 = new Uint8Array(16); J0.set(iv); J0[15] = 1; }
  else throw new Error("GCM iv长度不支持:" + iv.length);
  function ghash(dataList) {
    var y = new Uint8Array(16);
    dataList.forEach(function (data) {
      for (var off = 0; off < data.length; off += 16) {
        var block = new Uint8Array(16); block.set(data.subarray(off, Math.min(off + 16, data.length)));
        for (var i = 0; i < 16; i++) y[i] ^= block[i];
        y = __ghashMul(y, H);
      }
    });
    return y;
  }
  var lenBlock = new Uint8Array(16);
  function putLen(off, bits) { for (var i = 7; i >= 0; i--) { lenBlock[off + i] = bits & 255; bits = Math.floor(bits / 256); } }
  putLen(0, aad.length * 8); putLen(8, ct.length * 8);
  var S = ghash([aad, ct, lenBlock]);
  var ej0 = __aesBlock(w, J0), ok = true;
  for (var i = 0; i < 16; i++) if ((S[i] ^ ej0[i]) !== tag[i]) ok = false;
  if (!ok) throw new Error("GCM tag校验失败");
  var out = new Uint8Array(ct.length), counter = new Uint8Array(J0);
  for (var off = 0; off < ct.length; off += 16) {
    var ctr = (counter[12] << 24) | (counter[13] << 16) | (counter[14] << 8) | counter[15];
    ctr = (ctr + 1) >>> 0;
    counter[12] = (ctr >>> 24) & 255; counter[13] = (ctr >>> 16) & 255; counter[14] = (ctr >>> 8) & 255; counter[15] = ctr & 255;
    var ks = __aesBlock(w, counter);
    for (var j = 0; j < 16 && off + j < ct.length; j++) out[off + j] = ct[off + j] ^ ks[j];
  }
  return out;
}
// ---- P-256 ECDH (BigInt, Jacobian) ----
var __P256 = null;
function __p256() {
  if (__P256) return __P256;
  if (typeof BigInt === "undefined") throw new Error("Rex环境不支持BigInt");
  __P256 = {
    p: BigInt("0xffffffff00000001000000000000000000000000ffffffffffffffffffffffff"),
    a: BigInt("0xffffffff00000001000000000000000000000000fffffffffffffffffffffffc"),
    b: BigInt("0x5ac635d8aa3a93e7b3ebbd55769886bc651d06b0cc53b0f63bce3c3e27d2604b"),
    gx: BigInt("0x6b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296"),
    gy: BigInt("0x4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5"),
    n: BigInt("0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551")
  };
  return __P256;
}
function __mod(x, p) { var r = x % p; return r < 0n ? r + p : r; }
function __modInv(x, p) { // Fermat
  var e = p - 2n, r = 1n, base = __mod(x, p);
  while (e > 0n) { if (e & 1n) r = (r * base) % p; base = (base * base) % p; e >>= 1n; }
  return r;
}
function __ptDouble(P) {
  var C = __p256(), p = C.p;
  if (!P || P[1] === 0n) return null;
  var X = P[0], Y = P[1], Z = P[2];
  var Y2 = (Y * Y) % p, S = (4n * X % p) * Y2 % p;
  var Z2 = (Z * Z) % p, M = __mod(3n * ((X - Z2) * (X + Z2) % p), p); // a=-3: 3(X-Z^2)(X+Z^2)=3X^2+aZ^4
  var X3 = __mod(M * M - 2n * S, p);
  var Y3 = __mod(M * __mod(S - X3, p) - 8n * ((Y2 * Y2) % p), p);
  var Z3 = (2n * Y % p) * Z % p;
  return [X3, Y3, Z3];
}
function __ptAdd(P, Q) {
  var C = __p256(), p = C.p;
  if (!P) return Q; if (!Q) return P;
  var Z1Z1 = (P[2] * P[2]) % p, Z2Z2 = (Q[2] * Q[2]) % p;
  var U1 = P[0] * Z2Z2 % p, U2 = Q[0] * Z1Z1 % p;
  var S1 = P[1] * Q[2] % p * Z2Z2 % p, S2 = Q[1] * P[2] % p * Z1Z1 % p;
  if (U1 === U2) { if (S1 !== S2) return null; return __ptDouble(P); }
  var H = __mod(U2 - U1, p), R = __mod(S2 - S1, p);
  var H2 = H * H % p, H3 = H2 * H % p;
  var X3 = __mod(R * R - H3 - 2n * (U1 * H2 % p), p);
  var Y3 = __mod(R * __mod(U1 * H2 % p - X3, p) - S1 * H3 % p, p);
  var Z3 = H * P[2] % p * Q[2] % p;
  return [X3, Y3, Z3];
}
function __scalarMul(k, affine) {
  var R = null, Q = [affine[0], affine[1], 1n];
  while (k > 0n) { if (k & 1n) R = __ptAdd(R, Q); Q = __ptDouble(Q); k >>= 1n; }
  return R;
}
function __toAffine(P) {
  var C = __p256(), p = C.p;
  var zi = __modInv(P[2], p), zi2 = zi * zi % p, zi3 = zi2 * zi % p;
  return [P[0] * zi2 % p, P[1] * zi3 % p];
}
function __bigToBytes32(x) { var out = new Uint8Array(32); for (var i = 31; i >= 0; i--) { out[i] = Number(x & 255n); x >>= 8n; } return out; }
function __bytesToBig(bytes) { var x = 0n; for (var i = 0; i < bytes.length; i++) x = (x << 8n) | BigInt(bytes[i]); return x; }
function __ecdhKeypair() {
  var C = __p256();
  var priv;
  do { priv = __bytesToBig(__randBytes(32)) % (C.n - 1n) + 1n; } while (priv === 0n);
  var pubPt = __toAffine(__scalarMul(priv, [C.gx, C.gy]));
  var pub = new Uint8Array(65); pub[0] = 4; pub.set(__bigToBytes32(pubPt[0]), 1); pub.set(__bigToBytes32(pubPt[1]), 33);
  return { priv: priv, pub: pub };
}
function __ecdhShared(priv, serverPubRaw) {
  if (!serverPubRaw || serverPubRaw.length !== 65 || serverPubRaw[0] !== 4) throw new Error("服务器公钥格式异常");
  var x = __bytesToBig(serverPubRaw.subarray(1, 33)), y = __bytesToBig(serverPubRaw.subarray(33, 65));
  var C = __p256();
  // on-curve check
  var lhs = y * y % C.p, rhs = __mod(x * x % C.p * x + C.a * x + C.b, C.p);
  if (lhs !== rhs) throw new Error("服务器公钥不在曲线上");
  var shared = __scalarMul(priv, [x, y]);
  if (!shared) throw new Error("ECDH结果为空");
  return __bigToBytes32(__toAffine(shared)[0]);
}

var __ltxDirectCache = null; var __ltxDirectAt = 0; var __ltxDirectPromise = null; var __ltxDirectDiag = "";
function __b64uEnc(bytes) { var s = ""; var ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_"; for (var i = 0; i < bytes.length; i += 3) { var a = bytes[i], b = i + 1 < bytes.length ? bytes[i + 1] : 0, c = i + 2 < bytes.length ? bytes[i + 2] : 0; s += ABC[a >> 2] + ABC[((a & 3) << 4) | (b >> 4)]; if (i + 1 < bytes.length) s += ABC[((b & 15) << 2) | (c >> 6)]; if (i + 2 < bytes.length) s += ABC[c & 63]; } return s; }
function __b64uDec(str) { var ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_"; var rev = {}; for (var i = 0; i < 64; i++) rev[ABC[i]] = i; str = String(str || "").replace(/=+$/, ""); var out = []; var buf = 0, bits = 0; for (var j = 0; j < str.length; j++) { var v = rev[str[j]]; if (v === undefined) continue; buf = (buf << 6) | v; bits += 6; if (bits >= 8) { bits -= 8; out.push((buf >> bits) & 255); } } return new Uint8Array(out); }
function __utf8Enc(s) { var out = []; s = String(s); for (var i = 0; i < s.length; i++) { var c = s.charCodeAt(i); if (c < 128) out.push(c); else if (c < 2048) { out.push(192 | (c >> 6), 128 | (c & 63)); } else if (c >= 55296 && c < 56320 && i + 1 < s.length) { var c2 = s.charCodeAt(++i); var cp = 65536 + ((c - 55296) << 10) + (c2 - 56320); out.push(240 | (cp >> 18), 128 | ((cp >> 12) & 63), 128 | ((cp >> 6) & 63), 128 | (cp & 63)); } else out.push(224 | (c >> 12), 128 | ((c >> 6) & 63), 128 | (c & 63)); } return new Uint8Array(out); }
function __utf8Dec(bytes) { var s = ""; var i = 0; while (i < bytes.length) { var c = bytes[i++]; if (c < 128) s += String.fromCharCode(c); else if (c >= 194 && c < 224) s += String.fromCharCode(((c & 31) << 6) | (bytes[i++] & 63)); else if (c >= 224 && c < 240) s += String.fromCharCode(((c & 15) << 12) | ((bytes[i++] & 63) << 6) | (bytes[i++] & 63)); else { var cp = ((c & 7) << 18) | ((bytes[i++] & 63) << 12) | ((bytes[i++] & 63) << 6) | (bytes[i++] & 63); cp -= 65536; s += String.fromCharCode(55296 + (cp >> 10), 56320 + (cp & 1023)); } } return s; }
function __inflate(data) { // raw DEFLATE (RFC1951), pure JS fallback for gzip payloads
  var pos = 0, bitbuf = 0, bitcnt = 0; var out = [];
  function bits(n) { while (bitcnt < n) { bitbuf |= (data[pos++] || 0) << bitcnt; bitcnt += 8; } var v = bitbuf & ((1 << n) - 1); bitbuf >>= n; bitcnt -= n; return v; }
  function huff(lengths) { var max = 0; lengths.forEach(function (l) { if (l > max) max = l; }); var bl = new Array(max + 1).fill(0); lengths.forEach(function (l) { if (l) bl[l]++; }); var code = 0, next = new Array(max + 1).fill(0); for (var i = 1; i <= max; i++) { code = (code + bl[i - 1]) << 1; next[i] = code; } var map = {}; lengths.forEach(function (l, sym) { if (l) map[l + ":" + (next[l]++)] = sym; }); return { map: map, max: max }; }
  function decode(h) { var code = 0; for (var len = 1; len <= h.max; len++) { code = (code << 1) | bits(1); var sym = h.map[len + ":" + code]; if (sym !== undefined) return sym; } throw new Error("inflate huffman"); }
  var LENB = [3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258];
  var LENE = [0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0];
  var DSTB = [1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577];
  var DSTE = [0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];
  var done = false;
  while (!done) { done = bits(1) === 1; var type = bits(2);
    if (type === 0) { bitbuf = 0; bitcnt = 0; var len = data[pos] | (data[pos + 1] << 8); pos += 4; for (var i = 0; i < len; i++) out.push(data[pos++]); }
    else { var litH, distH;
      if (type === 1) { var ll = []; for (var i = 0; i < 288; i++) ll.push(i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8); litH = huff(ll); distH = huff(new Array(32).fill(5)); }
      else if (type === 2) { var hlit = bits(5) + 257, hdist = bits(5) + 1, hclen = bits(4) + 4; var order = [16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]; var cl = new Array(19).fill(0); for (var i = 0; i < hclen; i++) cl[order[i]] = bits(3); var clH = huff(cl); var lens = []; while (lens.length < hlit + hdist) { var sym = decode(clH); if (sym < 16) lens.push(sym); else if (sym === 16) { var rep = 3 + bits(2), prev = lens[lens.length - 1]; while (rep--) lens.push(prev); } else if (sym === 17) { var rep2 = 3 + bits(3); while (rep2--) lens.push(0); } else { var rep3 = 11 + bits(7); while (rep3--) lens.push(0); } } litH = huff(lens.slice(0, hlit)); distH = huff(lens.slice(hlit)); }
      else throw new Error("inflate type");
      while (true) { var s = decode(litH); if (s < 256) out.push(s); else if (s === 256) break; else { var li = s - 257; var length = LENB[li] + bits(LENE[li]); var ds = decode(distH); var dist = DSTB[ds] + bits(DSTE[ds]); var start = out.length - dist; for (var k = 0; k < length; k++) out.push(out[start + k]); } }
    }
  }
  return new Uint8Array(out);
}
function __gunzip(bytes) { if (bytes.length < 18 || bytes[0] !== 31 || bytes[1] !== 139) throw new Error("not gzip"); var flg = bytes[3]; var p = 10; if (flg & 4) { var xl = bytes[p] | (bytes[p + 1] << 8); p += 2 + xl; } if (flg & 8) { while (bytes[p++]) {} } if (flg & 16) { while (bytes[p++]) {} } if (flg & 2) p += 2; return __inflate(bytes.subarray(p, bytes.length - 8)); }
async function __ltxDirectBoards(force) {
  if (!force && __ltxDirectCache && Date.now() - __ltxDirectAt < 3600000) return __ltxDirectCache;
  if (!force) { try { var c = JSON.parse(Widget.storage.get("ltxDirectBoards") || "null"); if (c && c.boards && Date.now() - c.at < 3600000) { __ltxDirectCache = c.boards; __ltxDirectAt = c.at; return c.boards; } } catch (e) {} }
  if (__ltxDirectPromise) return __ltxDirectPromise;
  __ltxDirectPromise = (async function () {
    var lines = [];
    try {
      lines.push("加密方式: 纯JS (BigInt " + (typeof BigInt !== "undefined" ? "可用" : "不可用") + ")");
      if (typeof BigInt === "undefined") throw new Error("Rex环境不支持BigInt，纯JS加密无法运行");
      var hdr = { "Content-Type": "application/json", Referer: "https://ltxlib.dpdns.org/", Origin: "https://ltxlib.dpdns.org" };
      var __pass = __ltxPassValue(); if (__pass) hdr.Cookie = "ltx_pass=" + __pass; lines.push("ltx_pass凭证: " + (__pass ? "有" : "无"));
      var kp = __ecdhKeypair();
      var pub = __b64uEnc(kp.pub);
      var sr = await Widget.http.post("https://ltxlib.dpdns.org/api/crypto/session", JSON.stringify({ v: 1, publicKey: pub }), { headers: hdr });
      var sess = (sr && sr.data !== undefined) ? sr.data : sr; if (typeof sess === "string") { try { sess = JSON.parse(sess); } catch (e) { sess = {}; } }
      var sStatus = (sr && sr.status) || (sess && sess.sid ? 200 : 0);
      lines.push("建会话: HTTP " + sStatus + (sess && sess.reason ? " reason=" + sess.reason : "") + (sess && sess.sid ? " sid有" : " sid无"));
      if (!sess || !sess.sid) throw new Error("session失败 HTTP" + sStatus + " " + ((sess && sess.reason) || ""));
      var bits = __ecdhShared(kp.priv, __b64uDec(sess.publicKey));
      var key = __hkdfSha256(bits, __b64uDec(sess.salt), __utf8Enc("ltx-api-response-v1:" + sess.sid), 32);
      async function boardQuery(field, winKey, win) {
        var rnd = __randBytes(16);
        var rid = __b64uEnc(rnd);
        var body = { sort: { field: field, dir: "desc" }, limit: 120, offset: 0, metadata: true }; body[winKey] = win;
        var resp = await Widget.http.post("https://ltxlib.dpdns.org/api/items/query", JSON.stringify(body), { headers: Object.assign({}, hdr, { "X-LTX-Session": sess.sid, "X-LTX-Request": rid }) });
        var a = (resp && resp.data !== undefined) ? resp.data : resp; if (typeof a === "string") a = JSON.parse(a);
        var status = (resp && resp.status) || 200;
        if (!a || a.v !== 1) throw new Error("query HTTP" + status + " " + ((a && a.reason) || "无加密包"));
        var aad = __utf8Enc(JSON.stringify(["ltx-api-response-v1", sess.sid, rid, "POST", "/api/items/query", status, a.encoding]));
        var plain = __aesGcmDecrypt(key, __b64uDec(a.iv), aad, __b64uDec(a.body));
        if (a.encoding === "gzip") plain = __gunzip(plain);
        var d = JSON.parse(__utf8Dec(plain));
        return (d.items || []).map(function (i) { return String(i.code || "").toUpperCase(); }).filter(Boolean);
      }
      var defs = [["score24h", "今日评分", "score", "scoreWindow", "24h"], ["score7d", "本周评分", "score", "scoreWindow", "7d"], ["score30d", "本月评分", "score", "scoreWindow", "30d"], ["trend24h", "今日热门", "trending", "trendWindow", "24h"], ["trend7d", "本周热门", "trending", "trendWindow", "7d"], ["trend30d", "本月热门", "trending", "trendWindow", "30d"]];
      var boards = {};
      for (var di = 0; di < defs.length; di++) { var df = defs[di];
        try { boards[df[0]] = await boardQuery(df[2], df[3], df[4]); lines.push(df[1] + ": ✓ " + boards[df[0]].length + "条 头部 " + boards[df[0]].slice(0, 5).join(" ")); }
        catch (e) { boards[df[0]] = []; lines.push(df[1] + ": ✗ " + (e && e.message || e)); }
      }
      var okCount = defs.filter(function (df) { return boards[df[0]].length >= 10; }).length;
      lines.push("成功榜单: " + okCount + "/6");
      __ltxDirectDiag = lines.join("\n");
      if (!okCount) return null;
      __ltxDirectCache = boards; __ltxDirectAt = Date.now();
      try { Widget.storage.set("ltxDirectBoards", JSON.stringify({ at: __ltxDirectAt, boards: boards })); } catch (e) {}
      return boards;
    } catch (e) { lines.push("失败: " + (e && e.message || e)); __ltxDirectDiag = lines.join("\n"); return null; }
  })();
  try { return await __ltxDirectPromise; } finally { __ltxDirectPromise = null; }
}

function __ltxPassClean(v) { return String(v || "").trim().replace(/^ltx_pass=/, "").replace(/;.*$/, "").trim(); }
function __ltxPassValue(params) { var v = __ltxPassClean(params && params.ltxPass); if (v) return v; try { return __ltxPassClean(Widget.storage.get("ltxPass")); } catch (e) { return ""; } }
function __ltxPassFromHeaders(r) {
  try {
    var hs = (r && (r.headers || r.header)) || {};
    var raw = hs["set-cookie"] || hs["Set-Cookie"] || hs["SET-COOKIE"] || "";
    if (Array.isArray(raw)) raw = raw.join("; ");
    var m = String(raw).match(/ltx_pass=([^;\s]+)/);
    if (m) return __ltxPassClean(m[1]);
    var all = JSON.stringify(hs); var m2 = all.match(/ltx_pass=([A-Za-z0-9._~%+\/-]+)/);
    return m2 ? __ltxPassClean(m2[1]) : "";
  } catch (e) { return ""; }
}
async function __ltxPassProbe() {
  var info = { status: 0, setCookie: false, headerKeys: "", found: "", err: "" };
  try {
    var r = await Widget.http.get("https://ltxlib.dpdns.org/", { headers: { "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15" } });
    info.status = (r && r.status) || 0;
    var hs = (r && (r.headers || r.header)) || {};
    info.headerKeys = Object.keys(hs).join(",");
    info.setCookie = !!(hs["set-cookie"] || hs["Set-Cookie"] || hs["SET-COOKIE"]);
    info.found = __ltxPassFromHeaders(r);
  } catch (e) { info.err = String(e && e.message || e); }
  return info;
}
function __ltxPassState(params) {
  var v = (params && params.ltxPassState) || "";
  if (!v) { try { v = Widget.storage.get("ltxPassState") || ""; } catch (e) {} }
  return v;
}
function __ltxPassStateSet(v) { try { Widget.storage.set("ltxPassState", v); } catch (e) {} }
async function ltxPassGet(params) {
  params = params || {};
  var pasted = __ltxPassClean(params.ltxPass);
  if (pasted) {
    try { Widget.storage.set("ltxPass", pasted); } catch (e) {}
    __ltxPassStateSet("");
    var b1 = await __ltxDirectBoards(true);
    return { message: "ltx_pass 已保存到模块" + (b1 ? "，直连六榜已通 \u2713（缓存1小时）" : "，但直连仍失败（凭证可能过期或手机IP被拦）") + "。\n" + (__ltxDirectDiag || "") + "\n填 GitHub Secret 用这个值（切勿外发）：\n" + pasted, globalParams: { ltxPass: pasted, ltxPassState: "" }, refresh: true };
  }
  var stored = __ltxPassValue();
  if (stored) {
    var b3 = await __ltxDirectBoards(true);
    return { message: "模块已有 ltx_pass" + (b3 ? "，直连六榜已通 \u2713" : "，但直连失败（可能已过期，约7天）") + "。\n" + (__ltxDirectDiag || "") + "\n当前值（切勿外发）：\n" + stored + "\n过期了就清空设置里的 ltx_pass，再点13重新过验证。", globalParams: { ltxPass: stored } };
  }
  var state = __ltxPassState(params);
  // Probe first either way: extraction + direct test, with explicit report.
  var probe = await __ltxPassProbe();
  if (probe.found) {
    try { Widget.storage.set("ltxPass", probe.found); } catch (e) {}
    __ltxPassStateSet("");
    var b2 = await __ltxDirectBoards(true);
    return { message: "已从响应头拿到 ltx_pass 并保存" + (b2 ? "，直连六榜已通 \u2713" : "，直连仍失败") + "。\n" + (__ltxDirectDiag || "") + "\n填 GitHub Secret 用这个值（切勿外发）：\n" + probe.found, globalParams: { ltxPass: probe.found, ltxPassState: "" }, refresh: true };
  }
  var b4 = await __ltxDirectBoards(true);
  if (b4) { __ltxPassStateSet(""); return { message: "直连六榜已通 \u2713（Rex 与官网页面共享了验证状态），但模块读不到 ltx_pass 的值，没法显示给你填 GitHub Secret；手机直连已够用，同步仍走近似序。\n" + (__ltxDirectDiag || ""), globalParams: { ltxPassState: "" } }; }
  var probeLine = "探测结果：官网首页 HTTP " + (probe.status || "无响应") + (probe.err ? "（" + probe.err + "）" : "") + "；响应头 set-cookie: " + (probe.setCookie ? "有（但无 ltx_pass）" : "无") + "；响应头字段: " + (probe.headerKeys || "无") + "；ltx_pass凭证: 无";
  if (state === "opened") {
    // Second click after returning from official site: probe only, never reopen.
    __ltxPassStateSet("");
    return { message: "已过验证返回，探测完成：模块拿不到 ltx_pass。\n" + probeLine + "\n" + (__ltxDirectDiag || "") + "\n结论：Rex 不与打开的官网页面共享 cookie，响应头也不下发凭证，手机上自动获取走不通。\n剩余路径：电脑浏览器过验证后 F12 复制 ltx_pass，粘贴到模块设置的「ltx_pass 凭证」框，再点13保存（直连和填 GitHub Secret 都用它）。想再试一次过验证就再点13。", globalParams: { ltxPassState: "" } };
  }
  __ltxPassStateSet("opened");
  return { openUrl: "https://ltxlib.dpdns.org/", title: "在打开的官网页面过完人机验证（能看到榜单），返回模块再点一次操作13（第二次只探测，不会再打开官网）", globalParams: { ltxPassState: "opened" } };
}
async function ltxDirectDiag(params) {
  var boards = await __ltxDirectBoards(true);
  var head = boards ? "LTX 直连诊断：已拿到官网真序，六榜将优先用官网顺序（缓存1小时）" : "LTX 直连诊断：直连没成功，列表继续用同步数据/近似序，不影响使用";
  return { message: head + "\n" + (__ltxDirectDiag || "无诊断信息") + "\n截图发我即可" };
}

// v182: Rex peoples tap does NOT call musicArtists. Screenshot proof: tapping
// 瀨户环奈 from a DMM-monthly row returned that exact DMM list (SNOS-461,
// SNOS-421, FWAY-107...) titled with the actor name -- Rex re-calls the JR
// entry carrying the source row params (jrlist=dmm-monthly-2026-11) plus the
// actor name (peopleId/keyword/title), and jrHomeSnapshot ignored the name.
// Fix: intercept actor name at every entry before snapshot/list logic.
function __actorNorm(v) { var t = String(v || "").replace(/^(actor|jractor|director):/, "").trim(); var map = {"瀨":"濑","戶":"户","環":"环","涼":"凉","夢":"梦","愛":"爱","優":"优","澤":"泽","櫻":"樱","島":"岛","宮":"宫","橋":"桥","葉":"叶","鈴":"铃","麗":"丽","靜":"静","遙":"遥","綾":"绫","瀬":"濑","戸":"户"}; return t.split("").map(function (c) { return map[c] || c; }).join(""); }
function __resolveActor(data, raw) {
var name = __actorNorm(raw); if (!name || !data) return "";
var profs = data.jrProfiles || {};
if (profs[name]) return name;
var keys = Object.keys(profs);
for (var i = 0; i < keys.length; i++) { var pr = profs[keys[i]] || {}; if (__actorNorm(pr.original) === name) return keys[i]; var al = pr.aliases || []; for (var j = 0; j < al.length; j++) if (__actorNorm(al[j]) === name) return keys[i]; }
var off = data.jrActresses || [];
for (var k = 0; k < off.length; k++) if (off[k] && __actorNorm(off[k].name) === name) return off[k].name;
var has = ((data.jrItems) || []).some(function (m) { return (m.actors || []).indexOf(name) >= 0; });
return has ? name : "";
}
async function __actorEntry(params) {
var raw = params.peopleId || params.actor || params.personId || "";
var kw = String(params.keyword || "").trim();
var inherited = (params.jrlist && params.jrlist !== "all") || params.jrhome || params.jrnav;
if (!raw && kw && inherited) raw = kw;
if (!raw && params.title && inherited) raw = params.title;
if (!raw) return null;
var data = await loadLtxData("jr");
var name = __resolveActor(data, raw);
if (name) return jrPersonList(data, name, params);
if (params.peopleId || params.actor || params.personId) return loadActorFilms({ peopleId: __actorNorm(raw) });
return null;
}
async function ltxChartInner(params) {
params = params || {};
var __actorRes = await __actorEntry(params); if (__actorRes) return __actorRes;
if (params.source === "jr") { var __snap = await jrHomeSnapshot(params); if (__snap) return __snap; } if (params.source !== "jr") { try { var __ck = params.cookie115 || Widget.storage.get("cookie115") || ""; var __last = Number(Widget.storage.get("ltxCleanupAt") || 0); if (__ck && Date.now() - __last > 21600000) { Widget.storage.set("ltxCleanupAt", String(Date.now())); cleanupAds(__ck); cleanupDownloads(params, __ck); } } catch (e) {} }
var isJr = params.source === "jr";
var data = await loadLtxData(isJr ? "jr" : "ltx");
var items = isJr ? ((data && data.jrItems) || []).slice() : ((data && data.items) || []);
if (isJr && params.jrperson) return jrPersonList(data, String(params.jrperson), params);
if (isJr && params.jrcol) { var col = jrCuratedList(data).filter(function (x) { return x.slug === params.jrcol; })[0]; return jrEntryFilms(col ? jrCuratedFilms(data, col) : [], params); }
if (isJr && params.jrpack) { var pack = jrPackList(data).filter(function (x) { return x.key === params.jrpack; })[0]; return jrEntryFilms(pack ? jrPackFilms(data, pack) : [], params); }
if (isJr && params.jrscope && params.jrscope !== "all") items = items.filter(function (m) { return params.jrscope === "ltx" ? !!m.ltx : String(m.scope || 0) === params.jrscope; });
if (isJr && (!params.jrlist || params.jrlist === "all")) params.jrlist = params.jrhome || params.jrnav || params.jrlist;
if (isJr && params.jrlist === "actors") return jrActors(params);
if (isJr && params.jrlist === "makers") return jrEntities(params, "jrMakers", "jrmaker:");
if (isJr && params.jrlist === "directors") return jrEntities(params, "jrDirectors", "jrdirector:");
if (isJr && params.jrlist === "packs") return jrPacks(params);
if (isJr && params.jrlist === "curated") return jrCurated(params);
if (isJr && params.jrlist && params.jrlist !== "all") {
  if (params.jrlist === "uhd") items = items.filter(function (m) { return !!m.uhd; });
  else if (params.jrlist === "god") items = (!params.jrscope || params.jrscope === "all") ? jrByScore(data).slice(0, 250) : items.slice().sort(function (a,b) { return (b.jrScore||0)-(a.jrScore||0); }).slice(0, 250);
  else if (params.jrlist === "randgod") items = ((!params.jrscope || params.jrscope === "all") ? jrByScore(data).slice(0, 100) : items.slice().sort(function (a,b) { return (b.jrScore||0)-(a.jrScore||0); }).slice(0, 100)).sort(function () { return Math.random() - 0.5; });
  else if (params.jrlist === "pick") items = ((!params.jrscope || params.jrscope === "all") ? jrByScore(data).slice(0, 60) : items.slice().sort(function (a,b) { return (b.jrScore||0)-(a.jrScore||0); }).slice(0, 60)).sort(function () { return Math.random() - 0.5; });
  else { var codes = ((data && data.jrLists) || {})[params.jrlist] || []; if (!params.jrscope || params.jrscope === "all") { var byC2 = jrIndex(data).byCode; items = codes.map(function (c) { return byC2[String(c).toUpperCase()]; }).filter(Boolean); } else { var rank = {}; codes.forEach(function (c,i) { rank[String(c).toUpperCase()] = i; }); items = items.filter(function (m) { return rank[String(m.code||"").toUpperCase()] != null; }).sort(function (a,b) { return rank[String(a.code).toUpperCase()] - rank[String(b.code).toUpperCase()]; }); } }
}
var kwRaw = String(params.keyword || params.peopleId || params.id || params.title || params.name || "").trim().toLowerCase(); var kw = kwRaw.replace(/凉/g,"涼").replace(/梦/g,"夢").replace(/爱/g,"愛").replace(/优/g,"優").replace(/泽/g,"澤").replace(/樱/g,"櫻").replace(/岛/g,"島").replace(/宫/g,"宮").replace(/桥/g,"橋").replace(/叶/g,"葉");
if (kw && isJr) { var ent = (((data && data.jrDirectors) || []).concat((data && data.jrMakers) || [])).filter(function (e) { return String(e.name || "").toLowerCase() === kwRaw; })[0]; if (ent && ent.codes && ent.codes.length) { var ec = {}; ent.codes.forEach(function (c) { ec[String(c).toUpperCase()] = 1; }); items = items.filter(function (m) { return ec[String(m.code || "").toUpperCase()]; }); kw = ""; } }
if (kw) { var __norm = function (x) { return String(x || "").toLowerCase().replace(/[-_\s]+/g, ""); }; var kwN = __norm(kw), kwRawN = __norm(kwRaw); var matched = items.filter(function (m) { var hay = ((m.code || "") + " " + (m.title_zh || m.title || "") + " " + (m.actors || []).join(" ")).toLowerCase(); if (hay.indexOf(kw) >= 0 || hay.indexOf(kwRaw) >= 0) return true; var hayN = __norm(hay); return (kwN && hayN.indexOf(kwN) >= 0) || (kwRawN && hayN.indexOf(kwRawN) >= 0); }); var actorSet = {}; matched.forEach(function (m) { var t = (m.title_zh || m.title || ""); if ((t.indexOf(kw) >= 0 || t.indexOf(kwRaw) >= 0) && (m.actors || [])[0]) actorSet[m.actors[0]] = 1; }); if (Object.keys(actorSet).length) { var seen = {}; items = matched.concat(items.filter(function (m) { return (m.actors || []).some(function (a) { return actorSet[a]; }); })).filter(function (m) { if (seen[m.code]) return false; seen[m.code] = 1; return true; }); } else items = matched; }
if (isJr) { ["cat_role","cat_outfit","cat_theme","cat_action","cat_body","cat_scene","cat_fetish"].forEach(function (k) { if (params[k]) items = items.filter(function (m) { return (m.cats || []).indexOf(params[k]) >= 0; }); }); }
if (params.year) items = items.filter(function (m) { return String(m.date || "").indexOf(params.year) === 0; });
if (params.subtitle === "zh") items = items.filter(function (m) { return isJr ? !!m.sub : /-zh-(CN|TW)\.srt/i.test(m.subtitle || ""); });
var sort = params.sort || "";
if (!sort) { var board = params.board || "score"; var range = params.range || "today"; var order = params.order || "board";
if (order !== "board") sort = order;
else if (board === "score") sort = range === "week" ? "buzz1" : range === "month" ? "buzz2" : "buzz0";
else if (board === "hot") sort = range === "week" ? "hot1" : range === "month" ? "hot2" : "hot0"; // v173: 热门周/月不再与评分周/月同序
else sort = board === "all" ? "added" : board; }
// 排序方式默认「按榜单」(board)：jrLists 保留官网顺序、randgod 保留洗牌；
// 用户在筛选里选高分/最新/最早/手气才真排序（旧版默认 score 与主动选高分无法区分，筛选高分被误伤）。
// 全部片库/4K 无固有榜单顺序，按榜单时按高分排（官网片库默认高分优先）。
if (isJr && sort === "board" && (!params.jrlist || params.jrlist === "all" || params.jrlist === "uhd")) sort = "score";
var keepJrOrder = isJr && params.jrlist && params.jrlist !== "all" && params.jrlist !== "uhd" && sort === "board";
if (!keepJrOrder && isJr && sort === "score" && items.length === ((data && data.jrItems) || []).length) { items = jrByScore(data).slice(); }
else if (!keepJrOrder) {
if (sort === "random") { for (var ri = items.length - 1; ri > 0; ri--) { var rj = Math.floor(Math.random() * (ri + 1)); var rt = items[ri]; items[ri] = items[rj]; items[rj] = rt; } }
var __ti = null; var __boards = (data && data.boards) || {};
if (!isJr && (sort.indexOf("buzz") === 0 || sort.indexOf("hot") === 0)) { try { var __dc3 = JSON.parse(Widget.storage.get("ltxDirectBoards") || "null"); if (__dc3 && __dc3.boards) __boards = Object.assign({}, __boards, __dc3.boards); if (!__dc3 || Date.now() - __dc3.at >= 3600000) __ltxDirectBoards(false).catch(function () {}); } catch (e) {} }
var __bl = sort === "buzz0" ? (__boards.score24h || data.today) : sort === "buzz1" ? (__boards.score7d || data.week) : sort === "buzz2" ? (__boards.score30d || data.month) : sort === "hot0" ? __boards.trend24h : sort === "hot1" ? __boards.trend7d : sort === "hot2" ? __boards.trend30d : null;
if (__bl && __bl.length) { __ti = {}; __bl.forEach(function (c, i) { __ti[String(c).toUpperCase()] = i; }); }
items.sort(function (a, b) {
if (isJr && (sort === "score" || sort === "votes" || sort === "likers" || sort === "comments" || sort === "lists" || sort.indexOf("hot") === 0 || sort === "recommend" || sort.indexOf("buzz") === 0)) return (b.jrScore || 0) - (a.jrScore || 0);
if (sort === "score") return (b.score || 0) - (a.score || 0) || (b.votes || 0) - (a.votes || 0);
if (sort === "votes") return (b.votes || 0) - (a.votes || 0);
if (sort === "likers") return (b.likers || 0) - (a.likers || 0);
if (sort === "comments") return (b.comments || 0) - (a.comments || 0);
if (sort === "lists") return (b.lists || 0) - (a.lists || 0);
if (__ti) return (__ti[a.code] === undefined ? 9999 : __ti[a.code]) - (__ti[b.code] === undefined ? 9999 : __ti[b.code]); if (sort.indexOf("buzz") === 0) { var bi = Number(sort.slice(4)); var hb = (((data.buzz || {})[b.code] || [])[bi] || 0) * 100 + (b.likers || 0) * 3 + (b.comments || 0) * 2 + (b.lists || 0); var ha = (((data.buzz || {})[a.code] || [])[bi] || 0) * 100 + (a.likers || 0) * 3 + (a.comments || 0) * 2 + (a.lists || 0); return hb - ha || (b.added_at || 0) - (a.added_at || 0); }
if (sort.indexOf("hot") === 0) { var hi = Number(sort.slice(3)) || 0; var hb2 = ((((data.buzz || {})[b.code] || [])[hi] || 0)) * 100 + (b.likers || 0) * 3 + (b.comments || 0) * 2 + (b.lists || 0); var ha2 = ((((data.buzz || {})[a.code] || [])[hi] || 0)) * 100 + (a.likers || 0) * 3 + (a.comments || 0) * 2 + (a.lists || 0); return hb2 - ha2 || (b.added_at || 0) - (a.added_at || 0); }
if (sort === "recommend") return ((b.score || 0) * Math.log10((b.votes || 0) + 10) + (b.likers || 0) / 100) - ((a.score || 0) * Math.log10((a.votes || 0) + 10) + (a.likers || 0) / 100);
if (sort === "size") return (b.size || 0) - (a.size || 0);
if (sort === "code") return String(a.code || "") < String(b.code || "") ? -1 : 1;
if (sort === "random") return 0;
if (sort === "date") return String(b.date || "") < String(a.date || "") ? -1 : 1;
if (sort === "oldest") return String(a.date || "") < String(b.date || "") ? -1 : 1;
return (b.added_at || 0) - (a.added_at || 0);
});
}
var out = items.slice(0, limitOf(params, 50)).map(function (m) {
var cover = "";
var shot=""; var sm=String(m.shot||"").match(/[?&]u=([^&]+)/); if(sm){try{shot=decodeURIComponent(sm[1]);}catch(e){}}
[m.cover, m.shot].forEach(function (u) { if (!cover) { var cm = String(u || "").match(/[?&]u=([^&]+)/); if (cm) { try { cover = decodeURIComponent(cm[1]); } catch (e) {} } } });
var gb = m.size ? (Math.round(m.size / 107374182.4) / 10) + "GB" : "";
return {
id: m.code, type: "url", mediaType: "movie",
title: m.code + " " + (m.title_zh || m.title || ""),
posterPath: cover, backdropPath: __hdBackdrop(m.code, cover),
rating: m.score || 0, releaseDate: m.date || "",
genreTitle: __femaleNames(m.actors || []),
subtitle: [yearOf(m.date), gb, m.score ? "评分 " + (Math.round(m.score*10)/10) : "", isJr && m.jrScore ? m.jrScore + "分" : ""].filter(Boolean).join(" · "),
link: (isJr ? "jr:" : "ltx:") + m.code,
};
});
return out;
}

async function ltxChart(params) { return ltxChartInner(params || {}); }
function codeFromParams(params) {
var link = String((params && params.link) || "");
var m = link.match(/(?:ltx|jr):([A-Za-z0-9]+-[0-9]+)/);
if (m) return m[1].toUpperCase();
var id = String((params && params.id) || "");
var im = id.match(/^([A-Za-z0-9]+-[0-9]+)(?:-|$)/); if (im) return im[1].toUpperCase();
var name = String((params && (params.seriesName || params.title || params.episodeName || params.itemId || params.originalId || params.mediaId)) || "");
m = name.match(/([A-Za-z0-9]+-[0-9]+)/);
if (m) return m[1].toUpperCase();
try { var all = JSON.stringify(params || {}); m = all.match(/(?:ltx|jr):([A-Za-z0-9]+-[0-9]+)/) || all.match(/\b([A-Z]{2,}[0-9]*-[0-9]{2,})\b/); if (m) return m[1].toUpperCase(); } catch (e) {}
return "";
}
function srcKeyOf(r) {
if (r && r._src) return r._src;
var t = String((r && (r.url || r.name || r.description)) || "").toLowerCase();
if (t.indexOf("missav") >= 0) return "missav";
if (t.indexOf("bokuno") >= 0) return "bokuno";
if (t.indexOf("memojav") >= 0) return "memojav";
if (t.indexOf("115") >= 0) return "115";
return "";
}
var __srcLabel = { missav: "MissAV 在线", bokuno: "Bokuno 在线", memojav: "MemoJav 在线" };
function __normResName(r) { var k = srcKeyOf(r); if (__srcLabel[k]) { r._src = k; var q = String(r.name || "").match(/(\d{3,4}p[^·]*|最高画质)(?:\s*·\s*[\d.]+Mbps)?/i); r.name = __srcLabel[k] + (q ? " · " + q[0] : ""); r.description = __srcLabel[k]; } return r; }
function __dedupeRes(list) { var seen = {}, out = []; (list || []).forEach(function (r) { var k = srcKeyOf(r); if (!k || seen[k]) return; seen[k] = 1; out.push(__normResName(r)); }); return out; }
function srcFromParams(params) {
params = params || {};
var link = String(params.link || "");
var m = link.match(/ltx:[A-Za-z0-9]+-[0-9]+:([a-z0-9]+)/i);
if (m) return m[1].toLowerCase();
var id = String(params.id || "");
m = id.match(/-(missav|bokuno|memojav|115)(?:-v\d+)?$/i);
if (m) return m[1].toLowerCase();
var name = String(params.episodeName || params.name || params.title || "");
if (/115/.test(name)) return "115";
var k = srcKeyOf({ name: name }); if (k) return k;
try { var all = JSON.stringify(params).toLowerCase(); var mm = all.match(/ltx:[a-z0-9]+-[0-9]+:(missav|bokuno|memojav|115)\b/) || all.match(/-(missav|bokuno|memojav|115)-v\d+/) || all.match(/"(?:episode_?name|name|title)"\s*:\s*"[^"]*(missav|bokuno|memojav)/); if (mm) return mm[1]; } catch (e) {}
var epn = parseInt(params.episode || params.episodeNumber || params.episode_number || params.episodeIndex || params.index || 0, 10);
if (!(epn >= 1 && epn <= 4)) { try { var aj = JSON.stringify(params); var em = aj.match(/"(?:episode|episodeNumber|episode_number|episodeIndex)"\s*:\s*"?(\d+)"?/) || aj.match(/第\s*(\d+)\s*集/); if (em) epn = parseInt(em[1], 10); } catch (e) {} }
if (epn >= 1 && epn <= 4) return ["missav", "bokuno", "memojav", "115"][epn - 1];
return "";
}
async function fetchJrItem(code) { code = String(code || "").toUpperCase(); try { var c = JSON.parse(Widget.storage.get("jrItem6:" + code) || "null"); if (c && Date.now() - c.at < 86400000) return c.item; } catch (e) {} var data = await loadLtxData("jr"); var item = jrIndex(data).byCode[code] || null; if (item) { try { Widget.storage.set("jrItem6:" + code, JSON.stringify({ at: Date.now(), item: item })); } catch (e) {} } return item; }
async function fetchLtxItem(code) {
try { var c = JSON.parse(Widget.storage.get("ltxItem6:" + code) || "null"); if (c && Date.now() - c.at < 86400000) return c.item; } catch (e) {}
var data = await loadLtxData("ltx");
var item = ((data && data.items) || []).filter(function (x) { return String(x.code || "").toUpperCase() === code; })[0] || null;
if (item) { try { Widget.storage.set("ltxItem6:" + code, JSON.stringify({ at: Date.now(), item: { code: item.code, link: item.link, subtitle: item.subtitle || "", title_zh: item.title_zh, title: item.title, cover: item.cover, shot: item.shot, actors: item.actors, director: item.director, maker: item.maker, date: item.date, score: item.score, votes: item.votes, size: item.size, likers: item.likers, comments: item.comments, lists: item.lists, avatars: (item.actors || []).map(function (a) { var u = (data.avatars || {})[a] || ""; var mm = u.match(/[?&]u=([^&]+)/); if (mm) { try { return decodeURIComponent(mm[1]); } catch (e) {} } return ""; }) } })); } catch (e) {} }
if (item && !item.avatars) item.avatars = (item.actors || []).map(function (a) { var u = ((data && data.avatars) || {})[a] || ""; var mm = u.match(/[?&]u=([^&]+)/); if (mm) { try { return decodeURIComponent(mm[1]); } catch (e) {} } return ""; });
return item;
}
function __fName(x){return String((x&&(x.n||x.file_name||x.name||x.fn))||"");}
function __fPc(x){return (x&&(x.pc||x.pick_code||x.pickcode))||"";}
function __norm(s){return String(s||"").toUpperCase().replace(/[^A-Z0-9]/g,"");}
function __ed2kName(link){var m=String(link||"").match(/ed2k:\/\/\|file\|([^|]+)\|/i);if(!m)return "";try{return decodeURIComponent(m[1]);}catch(e){return m[1];}}
var __115diag={};
async function find115File(code, cookie, link) {
__115diag={code:code,cookie:!!cookie,token:!!Widget.storage.get("token115"),search:0,found:"",err:""};
if (!cookie) {__115diag.err="无Cookie";return null;}
var want=__norm(code), exact=__norm(__ed2kName(link));
function pick(list){
var v=(list||[]).filter(function(x){return __fPc(x);});
__115diag.search+=v.length;
var cand=v.filter(function(x){var n=__norm(__fName(x));return (exact&&n===exact)||n.indexOf(want)>=0;});
cand=cand.filter(function(x){return /\.(mp4|mkv|avi|mov|wmv|ts|m4v|iso|rmvb|flv|webm)$/i.test(__fName(x))||Number(x.s||x.size||0)>50000000;});
cand.sort(function(a,b){return Number(b.s||b.size||0)-Number(a.s||a.size||0);});
return cand[0]||null;}
try {
var terms=[code,code.replace("-",""),__ed2kName(link)].filter(Boolean);
var srs=await Promise.all(terms.map(function(t){return Widget.http.get("https://webapi.115.com/files/search?search_value="+encodeURIComponent(t)+"&offset=0&limit=100",{headers:{Cookie:cookie}}).catch(function(){return null;});}));
for(var ti=0;ti<srs.length;ti++){
var fr=srs[ti];
var fd=fr&&fr.data; if(typeof fd==="string"){try{fd=JSON.parse(fd);}catch(e){}}
if(fd&&fd.errcode&&fd.errcode!==0)__115diag.err="search errcode="+fd.errcode;
var hit=pick((fd&&fd.data)||[]);
if(hit){__115diag.found=__fName(hit);__115diag.via="search";return hit;}}
} catch(e){__115diag.err="search异常:"+(e&&e.message||e);}
try {
var roots=[];var f115=Widget.storage.get("folder115")||"0";roots.push(f115);if(f115!=="0")roots.push("0");
for(var ri=0;ri<roots.length;ri++){
var queue=[roots[ri]],seen={};
for(var depth=0;depth<3&&queue.length;depth++){
var next=[];
var batch=queue.slice(0,40).filter(function(cid){if(seen[cid])return false;seen[cid]=1;return true;});
var lrs=await Promise.all(batch.map(function(cid){return Widget.http.get("https://webapi.115.com/files?aid=1&cid="+cid+"&offset=0&limit=500&show_dir=1",{headers:{Cookie:cookie}}).catch(function(){return null;});}));
for(var qi=0;qi<lrs.length;qi++){
var lr=lrs[qi];
var ld=lr&&lr.data;if(typeof ld==="string"){try{ld=JSON.parse(ld);}catch(e){}}
var list=(ld&&ld.data)||[];
var direct=pick(list);
if(direct){__115diag.found=__fName(direct);__115diag.via="folder";return direct;}
list.forEach(function(x){if(!__fPc(x)&&(x.cid||x.fid))next.push(String(x.cid||x.fid));});
}
queue=next;}}
} catch(e){__115diag.err="folder异常:"+(e&&e.message||e);}
return null;
}
async function direct115Url(pc, cookie) {
var token=Widget.storage.get("token115")||"";
__115diag.token=!!token;
function extract(d){
if(!d)return "";
if(typeof d==="string"){try{d=JSON.parse(d);}catch(e){return "";}}
var dd=d.data;
var first=dd&&typeof dd==="object"&&Object.keys(dd).length?dd[Object.keys(dd)[0]]:null;
var fu=d.file_url||(first&&first.url)||(dd&&dd.url)||(first&&first.file_url)||"";
if(fu&&typeof fu==="object")fu=fu.url||"";
return fu||"";}
try{
if(token){
var dr=await Widget.http.post("https://proapi.115.com/open/ufile/downurl","pick_code="+encodeURIComponent(pc),{headers:{Authorization:"Bearer "+token,"Content-Type":"application/x-www-form-urlencoded","User-Agent":"Mozilla/5.0"}});
var fu=extract(dr&&dr.data);
if(fu){__115diag.direct="open直链✓";__115diag.err="";return fu;}
var od=dr&&dr.data;__115diag.err="open errcode="+((od&&(od.errcode||od.code))||"?")+" "+String((od&&(od.error_msg||od.message||od.error))||"").slice(0,60);
}
var cr=await Widget.http.get("https://webapi.115.com/files/download?pickcode="+encodeURIComponent(pc),{headers:{Cookie:cookie,"User-Agent":"Mozilla/5.0"}});
var cu=extract(cr&&cr.data);
if(cu){__115diag.direct="cookie直链✓";__115diag.err="";return cu;}
var cd=cr&&cr.data;
__115diag.err=(__115diag.err?__115diag.err+" | ":"")+"cookie errcode="+((cd&&(cd.errcode||cd.code))||"?")+" "+String((cd&&(cd.error_msg||cd.message||cd.error))||"").slice(0,60);
try{Widget.storage.set("ltxDirectErr",JSON.stringify({diag:__115diag,open:od||null,cookie:cd||null}).slice(0,500));}catch(e){}
return "";
}catch(e){__115diag.err="直链异常:"+(e&&e.message||e);return "";}
}
function __115diagText(){
var d=__115diag||{};
return "诊断：Cookie"+(d.cookie?"有":"无")+" · 直链授权"+(d.token?"有":"无")+" · 搜索命中"+(d.search||0)+" · 文件"+(d.found?("✓ "+d.found):"未找到")+(d.direct?" · "+d.direct:"")+(d.err?" · "+d.err:"");}
async function submit115(m, cookie) {
if (!m || !m.link) return { ok: false, msg: "无下载链接" };
if (!cookie) return { ok: false, msg: "未登录115(无Cookie)" };
try {
var folderId = Widget.storage.get("folder115") || "0";
var r = await Widget.http.post("https://115.com/web/lixian/?ct=lixian&ac=add_task_url", "url=" + encodeURIComponent(m.link) + "&wp_path_id=" + folderId, { headers: { Cookie: cookie, Referer: "https://115.com/", "Content-Type": "application/x-www-form-urlencoded" } });
var d = r && r.data !== undefined ? r.data : r;
if (typeof d === "string") { try { d = JSON.parse(d); } catch (e) {} }
var ok = !!(d && (d.errcode === 0 || d.state === true || d.state === 1));
var msg = ok ? "已提交115云下载" : ("失败 errcode=" + (d && d.errcode) + " " + ((d && (d.error_msg || d.error || d.message)) || JSON.stringify(d).slice(0, 120)));
try { Widget.storage.set("ltx115SubmitDiag", JSON.stringify({ code: m.code || "", ok: ok, msg: msg, at: Date.now() })); } catch (e) {}
return { ok: ok, msg: msg };
} catch (e) { var em = "请求异常:" + (e && e.message || e); try { Widget.storage.set("ltx115SubmitDiag", JSON.stringify({ code: m.code || "", ok: false, msg: em, at: Date.now() })); } catch (e2) {} return { ok: false, msg: em }; }
}
function unpackPacked(html) {
var text = String(html || "");
var m = text.match(/eval\(function\(p,a,c,k,e,d\)\{[\s\S]*?\}\('((?:\\'|[^'])*)',(\d+),(\d+),'([^']*)'\.split\('\|'\)/);
if (!m) return text;
var p = m[1].split("\\'").join("'"), a = Number(m[2]), c = Number(m[3]), k = m[4].split("|"), d = {};
while (c--) d[c.toString(a)] = k[c] || c.toString(a);
return text + "\n" + p.replace(/\b\w+\b/g, function (w) { return d[w] || w; });
}
function extractM3u8Candidates(html) {
var text = unpackPacked(html).split("\\/").join("/");
var out = [], seen = {};
var preferred = text.match(/hlsUrl\s*=\s*["']([^"']+\.m3u8[^"']*)["']/i);
if (preferred) { out.push(preferred[1]); seen[preferred[1]] = 1; }
var re = /(https?:\/\/[^"'<>\s]+\.m3u8[^"'<>\s]*)/gi, m;
while ((m = re.exec(text)) && out.length < 6) {
var u = m[1];
if (/preview|trailer|sample|thumb|sprite/i.test(u)) continue;
if (!seen[u]) { seen[u] = 1; out.push(u); }
}
return out;
}
function resolveUrl(base, uri) {
if (/^https?:\/\//i.test(uri)) return uri;
if (uri.indexOf("//") === 0) return "https:" + uri;
var origin = (base.match(/^https?:\/\/[^/]+/i) || [""])[0];
if (uri.charAt(0) === "/") return origin + uri;
return base.replace(/[^/]*(\?.*)?$/, "") + uri;
}
async function bestVariant(url, headers) {
var fallback = { url: url, bandwidth: 0, width: 0, height: 0 };
var q = url.match(/(2160|1440|1080|720|540|480|360)p?/i);
if (q) fallback.height = Number(q[1]);
try {
var r = await Widget.http.get(url, { headers: headers });
var text = String(r && r.data !== undefined ? r.data : r || "");
var lines = text.split(/\r?\n/), best = null;
for (var i = 0; i < lines.length; i++) {
if (lines[i].indexOf("#EXT-X-STREAM-INF") !== 0) continue;
var bw = Number((lines[i].match(/BANDWIDTH=(\d+)/i) || [])[1] || 0);
var res = lines[i].match(/RESOLUTION=(\d+)x(\d+)/i);
var uri = "";
for (var j = i + 1; j < lines.length; j++) { if (lines[j] && lines[j].charAt(0) !== "#") { uri = lines[j].trim(); break; } }
if (!uri) continue;
var cand = { url: resolveUrl(url, uri), bandwidth: bw, width: res ? Number(res[1]) : 0, height: res ? Number(res[2]) : 0 };
if (!best || cand.bandwidth > best.bandwidth || (cand.bandwidth === best.bandwidth && cand.width * cand.height > best.width * best.height)) best = cand;
}
return best || fallback;
} catch (e) { return fallback; }
}
function b64encode(str) {
var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
var out = "";
for (var i = 0; i < str.length; i += 3) {
var a = str.charCodeAt(i), b = i + 1 < str.length ? str.charCodeAt(i + 1) : 0, c = i + 2 < str.length ? str.charCodeAt(i + 2) : 0;
out += chars[a >> 2] + chars[((a & 3) << 4) | (b >> 4)] + (i + 1 < str.length ? chars[((b & 15) << 2) | (c >> 6)] : "=") + (i + 2 < str.length ? chars[c & 63] : "=");
}
return out;
}
async function onlineResources(code, onlySrc) {
var cacheKey = "onlineBest:v192:" + code;
try { var cached = JSON.parse(Widget.storage.get(cacheKey) || "null"); if (cached && (cached.resources||[]).length && Date.now() - cached.at < 3600000) { var __cr = __dedupeRes(cached.resources); if (onlySrc) { var __hit = __cr.filter(function (x) { return srcKeyOf(x) === onlySrc; }); if (__hit.length) return __hit; } else if (__cr.length >= 3) return __cr; } } catch (e) {}
var out = [], tasks = [];
var __want = function (k) { return !onlySrc || onlySrc === k; };
var sites = [
{ name: "MissAV 在线", urls: ["https://missav.ws/" + code, "https://missav.media/" + code, "https://missav.fans/" + code, "https://missav.ai/en/" + code], referer: "https://missav.ws/" }
];
sites.forEach(function(site){ if (!__want("missav")) return; tasks.push((async function(){ try{
var headers={ "User-Agent":"Mozilla/5.0", Referer: site.referer }, candidates=[];
var __rs=await Promise.all(site.urls.map(function(u){return Widget.http.get(u,{headers:headers}).catch(function(){return null;});})); var __seenC={}; for(var u=0;u<__rs.length;u++){ var r=__rs[u]; if(r){ var __cs=extractM3u8Candidates(r&&r.data!==undefined?r.data:r).slice(0,1); if(__cs.length&&!__seenC[__cs[0]]){__seenC[__cs[0]]=1;candidates.push(__cs[0]);} } }
if(candidates.length){ var __vs=await Promise.all(candidates.map(async function(cu){ var __t0=Date.now(); var vv=await bestVariant(cu,headers); vv._ms=Date.now()-__t0; return vv; })); __vs.sort(function(a,b){ return ((b.height||0)-(a.height||0)) || ((a._ms||99999)-(b._ms||99999)); }); var v=__vs[0]; var label=v.height?v.height+"p":"最高画质"; if(v.bandwidth)label+=" · "+(Math.round(v.bandwidth/100000)/10)+"Mbps"; out.push({_src:"missav",name:site.name+" · "+label,url:v.url,description:site.name+" · "+((v.url.match(/^https?:\/\/([^\/]+)/i)||[])[1]||""),customHeaders:headers,_bw:v.bandwidth,_h:v.height}); }
}catch(e){} })()); });
if (__want("bokuno")) tasks.push((async function(){ try{
var h={ "User-Agent":"Mozilla/5.0", Referer:"https://bokuno.io/watch/"+code.toLowerCase() };
var r=await Widget.http.get("https://bokuno.io/api/stream/"+code,{headers:h}); var d=r&&r.data!==undefined?r.data:r; if(typeof d==="string")d=JSON.parse(d);
if(d&&d.stream){ var v=await bestVariant(d.stream,h); var label=v.height?v.height+"p":"最高画质"; if(v.bandwidth)label+=" · "+(Math.round(v.bandwidth/100000)/10)+"Mbps"; out.push({_src:"bokuno",name:"Bokuno 在线 · "+label,url:v.url,description:"Bokuno 在线 · "+((v.url.match(/^https?:\/\/([^\/]+)/i)||[])[1]||""),customHeaders:h,_bw:v.bandwidth,_h:v.height}); }
}catch(e){} })());
if (__want("memojav")) tasks.push((async function(){ try{
var h={ "User-Agent":"Mozilla/5.0", Referer:"https://memojav.org/embed/"+code };
var sigfull=b64encode(String(Date.now())), msig=sigfull.substr(sigfull.length-12,10), msts=1;
for(var i=0;i<msig.length;i++)msts+=msig.charCodeAt(i)*i*1743;
var r=await Widget.http.get("https://memojav.org/hls/get_video_info.php?id="+code+"&sig="+msig+"&sts="+msts,{headers:h});
var d=String((r&&r.data!==undefined?r.data:r)||""); var m=d.match(/"url":"([^"]+)"/);
if(m){ var __mu=decodeURIComponent(m[1]); var __mh={ "User-Agent":"Mozilla/5.0", Referer:"https://memojav.org/" }; var __mv=await bestVariant(__mu,__mh); out.push({_src:"memojav",name:"MemoJav "+(__mv.height?__mv.height+"P":"1080P"),url:__mv.url,description:"MemoJav 在线 · "+((__mv.url.match(/^https?:\/\/([^\/]+)/i)||[])[1]||""),customHeaders:__mh,_bw:__mv.bandwidth||1700000,_h:__mv.height||1080}); }
}catch(e){} })());
await Promise.all(tasks);
out.sort(function(x,y){return (y._bw||0)-(x._bw||0);});
out.forEach(function(x){delete x._bw;delete x._h;});
try{ if(out.length){ var __old=[]; try{ __old=(JSON.parse(Widget.storage.get(cacheKey)||"null")||{}).resources||[]; }catch(e){} var __newKeys={}; out.forEach(function(x){__newKeys[srcKeyOf(x)]=1;}); var __merged=__dedupeRes(__old.filter(function(x){return !__newKeys[srcKeyOf(x)];}).concat(out)); Widget.storage.set(cacheKey,JSON.stringify({at:Date.now(),resources:__merged})); } Widget.storage.set("ltxOnlineDiag",code+" 在线"+out.length+"张:"+out.map(function(x){return x.name;}).join(",")); }catch(e){}
return out;
}
async function trailerResource(code) {
try {
var m = code.match(/^([A-Za-z]+)-([0-9]+)$/); if (!m) return null;
var cid = m[1].toLowerCase() + ("00000" + m[2]).slice(-5);
var r = await Widget.http.get("https://r18.dev/videos/vod/movies/detail/-/id=" + cid + "/json", { headers: { "User-Agent": "Mozilla/5.0" } });
var d = r && r.data !== undefined ? r.data : r;
if (typeof d === "string") d = JSON.parse(d);
var url = d && d.sample && (d.sample.high || d.sample.medium);
if (!url) url = "https://cc3001.dmm.co.jp/litevideo/freepv/" + cid.charAt(0) + "/" + cid.slice(0, 3) + "/" + cid + "/" + cid + "_dm_w.mp4";
return { name: "预告片", url: url, description: "番号：" + code + "\n来源：官方预告片", customHeaders: { "User-Agent": "Mozilla/5.0" } };
} catch (e) {
var m2 = code.match(/^([A-Za-z]+)-([0-9]+)$/); if (!m2) return null;
var cid2 = m2[1].toLowerCase() + ("00000" + m2[2]).slice(-5);
return { name: "预告片", url: "https://cc3001.dmm.co.jp/litevideo/freepv/" + cid2.charAt(0) + "/" + cid2.slice(0, 3) + "/" + cid2 + "/" + cid2 + "_dm_w.mp4", description: "番号：" + code + "\n来源：官方预告片", customHeaders: { "User-Agent": "Mozilla/5.0" } };
}
}
async function fetchR18(code) {
var m = code.match(/^([A-Za-z]+)-([0-9]+)$/); if (!m) return null;
var cid = m[1].toLowerCase() + ("00000" + m[2]).slice(-5);
var d = await httpGet("https://r18.dev/videos/vod/movies/detail/-/id=" + cid + "/json");
if (typeof d === "string") d = JSON.parse(d);
return d;
}

function recordDownload(code) { try { var d = JSON.parse(Widget.storage.get("ltxDownloads") || "{}"); if (!d[code]) { d[code] = Date.now(); Widget.storage.set("ltxDownloads", JSON.stringify(d)); } } catch (e) {} }
async function cleanupDownloads(params, cookie) {
try {
var days = parseInt((params && params.autoDeleteDays) || Widget.storage.get("autoDeleteDays") || "0", 10);
if (params && params.autoDeleteDays) Widget.storage.set("autoDeleteDays", String(params.autoDeleteDays)); if (params && params.autoSave115 != null) Widget.storage.set("autoSave115", String(params.autoSave115));
if (!days || !cookie) return;
var d = JSON.parse(Widget.storage.get("ltxDownloads") || "{}"); var now = Date.now(); var changed = false;
for (var code in d) { if (now - d[code] > days * 86400000) { var f = await find115File(code, cookie); var fid = f && (f.fid || f.file_id || f.id); if (fid) { await Widget.http.post("https://webapi.115.com/rb/delete", "fid%5B0%5D=" + encodeURIComponent(fid), { headers: { Cookie: cookie, "Content-Type": "application/x-www-form-urlencoded" } }); } delete d[code]; changed = true; } }
if (changed) Widget.storage.set("ltxDownloads", JSON.stringify(d));
} catch (e) {}
}
// v193 start-play fast path: cache the resolved 115 direct URL (90 min)
// and prewarm it in the background while the user reads detail, so tapping
// the 115 episode does not re-run file search + direct-url requests.
// Prewarm only searches/reads; it never submits a cloud download.
function __115CacheRaw(code){try{return JSON.parse(Widget.storage.get("ltx115Direct:"+code)||"null");}catch(e){return null;}}
function __115CacheGet(code){var c=__115CacheRaw(code);return (c&&c.url&&Date.now()-c.at<5400000)?c:null;}
function __115CacheSet(code,url,name,pc){try{Widget.storage.set("ltx115Direct:"+code,JSON.stringify({at:Date.now(),url:url,name:name||"",pc:pc||""}));}catch(e){}}
async function __prewarm115(code,cookie,link){try{if(!cookie||__115CacheGet(code))return;var raw=__115CacheRaw(code);if(raw&&raw.pc){var fu0=await direct115Url(raw.pc,cookie);if(fu0){__115CacheSet(code,fu0,raw.name,raw.pc);return;}}var f=await find115File(code,cookie,link);if(!f)return;var pc=__fPc(f);var fu=await direct115Url(pc,cookie);if(fu)__115CacheSet(code,fu,__fName(f),pc);}catch(e){}}
async function loadResourceInner(params) {
params = params || {}; try { Widget.storage.set("ltxLastParams", JSON.stringify(params).slice(0, 800)); } catch (e) {}
var code = codeFromParams(params);
if (!code) return [];
var cookie = params.cookie115 || Widget.storage.get("cookie115") || "";
var wantSrc = srcFromParams(params);
// v190: Rex tapping an episode often calls loadResource WITHOUT source
// context; v189 returning [] there showed "missing resource". Never return
// empty for a known code: no source -> all online sources deduped (115 not
// auto-submitted). Duplicate cards below episodes are better than no play.
if (!wantSrc) return __dedupeRes(await onlineResources(code));
// v187 tap fast path: probe ONLY the tapped source. No 115 search, no r18,
// no cleanup, no item fetch when an online episode was tapped.
if (wantSrc && wantSrc !== "115") { var __only = (await onlineResources(code, wantSrc)).filter(function (r) { return srcKeyOf(r) === wantSrc; }); if (__only.length) return __only; return __dedupeRes(await onlineResources(code)); }
if (wantSrc === "115") { var __c115 = __115CacheGet(code); if (__c115) return [{ id: "ltx115", _src: "115", name: "115 直链✓ " + (__c115.name || code), url: __c115.url, description: "番号：" + code + "\n来源：115 直链（预取缓存）\n清晰度：原文件", customHeaders: { "User-Agent": "Mozilla/5.0", Referer: "https://115.com/" } }]; var __raw115 = __115CacheRaw(code); if (__raw115 && __raw115.pc) { var __fu115 = await direct115Url(__raw115.pc, cookie); if (__fu115) { __115CacheSet(code, __fu115, __raw115.name, __raw115.pc); return [{ id: "ltx115", _src: "115", name: "115 直链✓ " + (__raw115.name || code), url: __fu115, description: "番号：" + code + "\n来源：115 直链\n清晰度：原文件", customHeaders: { "User-Agent": "Mozilla/5.0", Referer: "https://115.com/" } }]; } } }
var m = await fetchLtxItem(code);
if (!m) m = { code: code };
var both = await Promise.all([wantSrc === "115" ? Promise.resolve([]) : onlineResources(code), find115File(code, cookie, m && m.link), Promise.resolve(null), wantSrc === "115" ? Promise.resolve() : cleanupDownloads(params, cookie).catch(function(){})]);
var rt = 0; try { var __dc = JSON.parse(Widget.storage.get("ltxDetailCore6:ltx:" + code) || Widget.storage.get("ltxDetailCore6:jr:" + code) || "null"); rt = (__dc && __dc.r18 && __dc.r18.runtime_minutes) || 0; } catch (e) {} var mbps = (m.size && rt) ? (m.size * 8 / (rt * 60) / 1000000) : 0; var label115 = mbps ? " · 原文件 · " + mbps.toFixed(1) + "Mbps" : " · 原文件";
var resources = both[0], file = both[1];
if (wantSrc && wantSrc !== "115") return resources.filter(function (r) { return srcKeyOf(r) === wantSrc; });
if (file) {
var pc = __fPc(file);
var fu = await direct115Url(pc, cookie);
if (!fu) {
try { Widget.storage.set("ltx115Diag", JSON.stringify(__115diag)); } catch (e) {}
resources.unshift({ id: "ltx115", _src: "115", name: "115 找到文件·直链失败 " + (__115diag.err || ""), url: trailerUrlFor(code), description: "番号：" + code + "\n" + __115diagText() + "\n文件已在115，但直链没拿到。多半是直链授权过期：回模块设置重做第3、4步扫码授权，再进详情点此卡。" });
return resources;
}
if (fu) {
try { Widget.storage.remove("ltx115state:" + code); } catch (e) {} __115CacheSet(code, fu, __fName(file), pc);
var __host115 = (fu.match(/^https?:\/\/([^\/]+)/i) || [])[1] || ""; resources.unshift({ id: "ltx115", _src: "115", name: "115 直链✓ " + __fName(file) + label115, url: fu, description: "番号：" + code + "\n来源：115 直链（" + (__115diag.direct || "") + "）\n直链域名：" + __host115 + "（此域名须在 Loon 走 DIRECT 直连，走代理必慢）\n清晰度：原文件" + (mbps ? "\n码率：约 " + mbps.toFixed(1) + " Mbps" : "") + (m.size ? "\n大小：" + (m.size/1073741824).toFixed(1) + " GB" : ""), customHeaders: { "User-Agent": "Mozilla/5.0", Referer: "https://115.com/" } });
return resources;
}
}
// 115 card is always listed. First call only lists it; a later call is Rex
// resolving playback after the user selects the card, so submit cloud
// download then. Once the file exists, this same card returns the direct URL.
var stateKey = "ltx115state:" + code;
var diag = null; try { diag = JSON.parse(Widget.storage.get("ltx115SubmitDiag") || "null"); } catch (e) {}
var status = ""; var description = "";
if (wantSrc === "115") {
// Explicit 115 episode play: always submit now, never gated by old state.
var res = await submit115(m, cookie);
if (res.ok) recordDownload(code);
status = res.ok ? "未找到文件·已提交✓" : res.msg;
description = res.ok ? ("115云下载已提交" + (String(m.link||"").indexOf("ed2k:")===0 ? "（ed2k源，若115任务显示失败=源无种/死链，改用上方在线源）" : "") + " · 下好后退出重进详情点此卡播放") : ("115提交失败：" + res.msg + " · 修好后再点一次");
try { Widget.storage.set(stateKey, JSON.stringify({ stage: res.ok ? "downloading" : "listed", at: Date.now(), msg: res.msg })); } catch (e) {}
} else {
status = "未找到文件 · " + (diag && diag.code === code ? (diag.ok ? "上次已提交✓" : ("上次" + diag.msg)) : ("待提交 · " + (cookie ? "已登录" : "未登录115") + " · " + (m.link ? "有链接" : "无链接")));
description = "115云下载 · 点此卡播放即提交 · 状态：" + status + "\n" + __115diagText();
}
if (m.link) resources.unshift({ id: "ltx115", _src: "115", name: "115 云下载 · " + status + label115, url: wantSrc === "115" ? trailerUrlFor(code) : ((resources[0] && resources[0].url) || trailerUrlFor(code)), description: "番号：" + code + "\n来源：115 云下载\n状态：" + status + "\n" + description + (m.size ? "\n大小：" + (m.size/1073741824).toFixed(1) + " GB" : "") });
else resources.unshift({ id: "ltx115", _src: "115", name: "115 云下载 · 无下载链接", url: trailerUrlFor(code), description: "番号：" + code + "\n来源：115 云下载\n状态：数据源无下载链接，无法提交" });
return resources;
}

var QR_CHANNELS_115 = { wechatmini: "微信小程序", alipaymini: "支付宝小程序", web: "网页端", tv: "电视端", android: "安卓端" };
function qrChannel115(params) { var ch = (params && params.qrChannel115) || Widget.storage.get("qrChannel115") || "wechatmini"; return QR_CHANNELS_115[ch] ? ch : "wechatmini"; }
async function login115(params) {
try {
var ch = qrChannel115(params);
var r = await Widget.http.get("https://qrcodeapi.115.com/api/1.0/" + ch + "/1.0/token");
var d = (r && r.data && r.data.data) || (r && r.data) || {};
if (!d.uid) return { message: "二维码获取失败（" + QR_CHANNELS_115[ch] + "渠道）：" + JSON.stringify(r && r.data).slice(0, 200) };
var state = [d.uid, d.time, d.sign, ch].join("|");
try { Widget.storage.set("qrChannel115", ch); Widget.storage.set("qr115", JSON.stringify({ uid: d.uid, time: d.time, sign: d.sign, __channel: ch })); Widget.storage.set("qrState115", state); } catch (e) {}
return { openUrl: "https://qrcodeapi.115.com/api/1.0/" + ch + "/1.0/qrcode?qrfrom=1&client=0&uid=" + d.uid, title: "用115 App扫码确认（" + QR_CHANNELS_115[ch] + "渠道）后返回点第二步", globalParams: { qrState115: state, qrChannel115: ch } };
} catch (e) { return { message: "115扫码请求失败：" + String(e && e.message || e).slice(0, 160) + "。关代理/切国内直连后重试" }; }
}
async function login115Done(params) {
try {
var d = {};
var state = (params && params.qrState115) || "";
if (!state) { try { state = Widget.storage.get("qrState115") || ""; } catch (e) {} }
if (state) { var parts = String(state).split("|"); if (parts.length >= 4) d = { uid: parts[0], time: parts[1], sign: parts[2], __channel: parts[3] }; }
if (!d.uid) { try { d = JSON.parse(Widget.storage.get("qr115") || "{}"); } catch (e) { d = {}; } }
if (!d.uid) return { message: "没找到第一步的二维码状态：请重新点第一步生成二维码，扫码确认后不要关模块、直接回来点第二步" };
var st = await Widget.http.request({ url: "https://qrcodeapi.115.com/get/status/?uid=" + d.uid + "&time=" + d.time + "&sign=" + d.sign, method: "GET", timeout: 8 });
var status = st && st.data && st.data.data && st.data.data.status;
if (status !== 2) return { message: "还没扫码确认，扫完再点第二步" };
var ch = QR_CHANNELS_115[d.__channel] ? d.__channel : qrChannel115(null);
var r = await Widget.http.post("https://passportapi.115.com/app/1.0/" + ch + "/1.0/login/qrcode", "account=" + encodeURIComponent(d.uid) + "&app=" + ch, { headers: { "Content-Type": "application/x-www-form-urlencoded" } });
var c = (r && r.data && r.data.data && r.data.data.cookie) || (r && r.data && r.data.cookie) || (r && r.data && r.data.data) || {};
if (!c.UID) return { message: "登录返回异常：" + JSON.stringify(r && r.data).slice(0, 200) };
var cookie = "UID=" + c.UID + ";CID=" + c.CID + ";SEID=" + c.SEID + ";KID=" + c.KID;
Widget.storage.set("cookie115", cookie);
Widget.storage.set("cookie115Channel", ch); try { Widget.storage.remove("qr115"); Widget.storage.remove("qrState115"); } catch (e) {}
return { message: "115 登录成功（" + QR_CHANNELS_115[ch] + "渠道）。Cookie 可复制去填 Echo Super 等服务，切勿外发：\n" + cookie, globalParams: { cookie115: cookie, qrState115: "" }, refresh: true };
} catch (e) { return { message: "115扫码请求失败：" + String(e && e.message || e).slice(0, 160) + "。关代理/切国内直连后重试" }; }
}

function parse115Cookie(raw) {
var text = String(raw || "").replace(/^\s*cookie\s*:/i, " ").replace(/["']/g, " ");
var out = {};
["UID", "CID", "SEID", "KID"].forEach(function (k) {
var m = text.match(new RegExp("(?:^|[;\\s,])" + k + "\\s*=\\s*[\"']?([^;\\s,\"']+)", "i"));
if (m) out[k] = m[1].trim();
});
var missing = ["UID", "CID", "SEID"].filter(function (k) { return !out[k]; });
if (missing.length) return { ok: false, missing: missing };
var cookie = "UID=" + out.UID + ";CID=" + out.CID + ";SEID=" + out.SEID + (out.KID ? ";KID=" + out.KID : "");
return { ok: true, cookie: cookie };
}
async function cookie115Input(params) {
var raw = (params && params.cookie115) || "";
if (!String(raw).trim()) return { message: "先在模块设置「115 Cookie」里粘贴完整 Cookie（UID=...; CID=...; SEID=...），再点第10项保存" };
var parsed = parse115Cookie(raw);
if (!parsed.ok) return { message: "Cookie 不完整，缺少 " + parsed.missing.join("、") + "。需要 UID、CID、SEID 三项齐全，检查粘贴是否漏了" };
Widget.storage.set("cookie115", parsed.cookie);
return { message: "115 Cookie 已保存（免扫码）。点「7. 115 搜索测试」验证是否有效；注意 Cookie 须来自非支付宝小程序渠道（如网页端登录抓的），同渠道仍会和稳健115互顶", globalParams: { cookie115: parsed.cookie }, refresh: true };
}

async function cookie115View(params) {
var cookie = Widget.storage.get("cookie115") || (params && params.cookie115) || "";
if (!cookie) return { message: "还没有保存的115 Cookie：先选扫码渠道点操作1、2扫码，或填 Cookie 点操作10" };
var ch = Widget.storage.get("cookie115Channel") || "";
return { message: "当前115 Cookie" + (ch && QR_CHANNELS_115[ch] ? "（" + QR_CHANNELS_115[ch] + "渠道）" : "") + "，可复制去填其他服务，切勿外发：\n" + cookie };
}

async function test115(params) {
var cookie = (params && params.cookie115) || Widget.storage.get("cookie115") || "";
if (!cookie) return { message: "没有保存的115 Cookie" };
try {
var r = await Widget.http.post("https://115.com/web/lixian/?ct=lixian&ac=add_task_url", "url=" + encodeURIComponent("ed2k://|file|test.mp4|12345678|0123456789ABCDEF0123456789ABCDEF|/") + "&wp_path_id=0", { headers: { Cookie: cookie, Referer: "https://115.com/", "Content-Type": "application/x-www-form-urlencoded" } });
return { message: JSON.stringify(r && r.data).slice(0, 300) };
} catch (e) { return { message: "失败：" + e.message }; }
}

async function folder115(params) {
var cookie = (params && params.cookie115) || Widget.storage.get("cookie115") || "";
if (!cookie) return { message: "先登录115" };
var r = await Widget.http.get("https://webapi.115.com/files?aid=1&cid=0&offset=0&limit=200&show_dir=1", { headers: { Cookie: cookie } });
var list = (r && r.data && r.data.data) || [];
for (var i = 0; i < list.length; i++) {
if (list[i].n === "LTX") { Widget.storage.set("folder115", String(list[i].cid)); return { message: "已设置保存到 LTX 文件夹" }; }
}
var c = await Widget.http.post("https://webapi.115.com/files/add", "pid=0&cname=LTX", { headers: { Cookie: cookie, "Content-Type": "application/x-www-form-urlencoded" } });
var cid = c && c.data && c.data.cid;
if (cid) { Widget.storage.set("folder115", String(cid)); return { message: "已创建 LTX 文件夹并设为保存位置" }; }
return { message: "创建失败：" + JSON.stringify(c && c.data).slice(0, 200) };
}

async function save115(params) {
var code = (params && params.itemId) || "";
var cookie = (params && params.cookie115) || Widget.storage.get("cookie115") || "";
if (!cookie) return { message: "先登录115" };
var data = await loadLtxData("ltx");
var m = ((data && data.items) || []).filter(function (x) { return x.code === code && x.link; })[0];
if (!m) return { message: "没找到资源" };
var folderId = Widget.storage.get("folder115") || "0";
var r = await Widget.http.post("https://115.com/web/lixian/?ct=lixian&ac=add_task_url", "url=" + encodeURIComponent(m.link) + "&wp_path_id=" + folderId, { headers: { Cookie: cookie, Referer: "https://115.com/", "Content-Type": "application/x-www-form-urlencoded" } });
return { refresh: true, message: r && r.data && r.data.errcode === 0 ? "已存到115云下载" : "存115失败：" + JSON.stringify(r && r.data).slice(0, 150) };
}

async function saveLast115(params) { var code = Widget.storage.get("ltxLastCode") || ""; if (!code) return { message: "先打开一部影片详情" }; return save115(Object.assign({}, params || {}, { itemId: code })); }
async function search115(params) {
var cookie = (params && params.cookie115) || Widget.storage.get("cookie115") || "";
var diag = "115诊断:" + (Widget.storage.get("ltx115Diag") || "无") + " | 提交:" + (Widget.storage.get("ltx115SubmitDiag") || "从未提交") + " | Cookie:" + (cookie ? "有" : "无");
if (!cookie) return { message: "还没登录115：扫码点1、2，或在设置填 Cookie 后点第10项 | " + diag };
try {
var r = await Widget.http.get("https://webapi.115.com/files?aid=1&cid=0&offset=0&limit=1&show_dir=1", { headers: { Cookie: cookie } });
var d = (r && r.data) || {};
var ok = d.state === true || d.errno === 0 || d.errcode === 0 || Array.isArray(d.data);
return { message: (ok ? "115 Cookie 有效 ✓ 已登录" : "115 Cookie 可能已失效（" + String(d.error || d.error_msg || d.errno || d.errcode || "未知") + "），重新扫码或换新 Cookie") + " | " + diag };
} catch (e) { return { message: "验证请求失败：" + (e && e.message || e) + " | " + diag }; }
}

function trailerUrlFor(code) {
var m = code.match(/^([A-Za-z]+)-([0-9]+)$/); if (!m) return "";
var cid = m[1].toLowerCase() + ("00000" + m[2]).slice(-5);
return "https://cc3001.dmm.co.jp/litevideo/freepv/" + cid.charAt(0) + "/" + cid.slice(0, 3) + "/" + cid + "/" + cid + "_dm_w.mp4";
}
async function relatedFor(code, actors, isJr) {
try { var c = JSON.parse(Widget.storage.get("ltxRelated5:" + (isJr ? "jr:" : "") + code) || "null"); if (c && Date.now() - c.at < 86400000) return c.items; } catch (e) {}
try {
var data = await loadLtxData(isJr ? "jr" : "ltx");
var items = ((isJr ? data.jrItems : data.items) || []).filter(function (x) { return x.code !== code && (x.actors || []).some(function (a) { return (actors || []).indexOf(a) >= 0; }); })
.sort(function (a, b) { return isJr ? (b.jrScore || 0) - (a.jrScore || 0) : (b.score || 0) - (a.score || 0); }) .slice(0, 30).map(function (x) {
var cover = ""; var cm = String(x.cover || "").match(/[?&]u=([^&]+)/);
if (cm) { try { cover = decodeURIComponent(cm[1]); } catch (e) {} }
return { id: x.code, type: "url", mediaType: "movie", title: x.code + " " + (x.title_zh || x.title || ""), posterPath: cover, backdropPath: __hdBackdrop(x.code, cover), rating: x.score || 0, releaseDate: x.date || "", genreTitle: __femaleNames(x.actors || []), link: (isJr ? "jr:" : "ltx:") + x.code };
});
try { Widget.storage.set("ltxRelated5:" + (isJr ? "jr:" : "") + code, JSON.stringify({ at: Date.now(), items: items })); } catch (e) {}
return items;
} catch (e) { return []; }
}
var JR_PROFILE_FALLBACK = {"凉森玲梦": {"height": 160, "cup": "D", "avatar": "https://static.javranking.cc/actor/avatar/5.webp", "bust": 87, "waist": 58, "hip": 85, "age": 29, "birth": "1997-12-03", "original": "涼森れむ", "power": 21544, "aliases": ["涼森れむ", "涼森玲夢", "傻梦"], "rank": 1, "tagline": "现役顶流专属女优 / PRESTIGE 核心台柱", "bio": "以清冷透明感美颜与「被支配系」演技著称的 PRESTIGE 绝对台柱，出道六年稳居厂牌销量与口碑双榜首，是兼具偶像气质与硬核实战力的现役顶流。"}, "新有菜": {"height": 167, "cup": "C", "avatar": "https://static.javranking.cc/actor/avatar/2.webp", "bust": 84, "waist": 58, "hip": 84, "age": 30, "birth": "1996-12-15", "original": "新ありな", "power": 19387, "aliases": ["新ありな", "新有菜", "橋本ありな", "上乃木まな", "岩谷志季", "橋本有菜"], "rank": 2, "tagline": "引退传奇・S1/MOODYZ时代美腿女神", "bio": "前名橋本ありな，S1、FALENO、MOODYZ跨厂牌传奇，以88cm股下、8头身与清纯美腿气质著称，被誉为亚洲女神；2025年以引退作谢幕，留下4.72分站内最高口碑神作。"}, "田中柠檬": {"height": 162, "cup": "D", "avatar": "https://static.javranking.cc/actor/avatar/3.webp", "bust": 82, "waist": 59, "hip": 81, "age": 27, "birth": "1999-08-25", "original": "田中レモン", "power": 18612, "aliases": ["田中レモン", "田中檸檬", "楓カレン", "楓花戀", "枫花恋"], "rank": 3, "tagline": "IdeaPocket 20周年纪念专属出身 / 2025年MOODYZ一线活跃", "bio": "田中レモン（但站内收录与维基材料实际指向楓カレン／楓可憐，故以下档案以可考一手材料为准）是IdeaPocket 20周年纪念专属出道的纯美系代表，清纯颜值与痴女、受虐演技双线并进，2025年仍以MOODYZ新作维持一线声量。"}, "大桥未久": {"height": 158, "cup": "E", "avatar": "https://static.javranking.cc/actor/avatar/1.webp", "bust": 86, "waist": 58, "hip": 85, "age": 38, "birth": "1987-12-24", "original": "大橋未久", "power": 17442, "aliases": ["大橋未久", "大橋未久(無碼)"], "rank": 4, "tagline": "(無碼) 已引退・传奇短发派代表 / MOODYZ最优秀女优赏得主", "bio": "大橋未久是2007年以kawaii*专属出道的短发系标志性女优，曾获MOODYZ最优秀女优赏，2014年引退。她以清透白皙、少年感短发与清纯转痴态的反差著称，JavRanking站内27部收录、战力积分8841仍见其长尾口碑。"}, "相泽南": {"height": 155, "cup": "C", "avatar": "https://static.javranking.cc/actor/avatar/19.webp", "bust": 80, "waist": 54, "hip": 82, "age": 30, "birth": "1996-06-14", "original": "相沢みなみ", "power": 14748, "aliases": ["相沢みなみ", "相澤南"], "rank": 5, "tagline": "已卒业/回顾期传奇顶流：FANZA Adult Award 2019 最优秀女优赏得主、IDEA POCKET 黄金期核心台柱", "bio": "相沢みなみ是FANZA Adult Award 2019最优秀女优赏得主，以清纯透明感与优雅淫靡感并存的演技成为IDEA POCKET黄金期核心。她能演绝对领域妹妹、禁欲沉溺，也能在S1梦幻共演中压场，是平成末至令和初最具代表性的顶流之一，近年以AV卒業女優身份被回顾。"}, "桃乃木香奈": {"height": 153, "cup": "E", "avatar": "https://static.javranking.cc/actor/avatar/30.webp", "bust": 80, "waist": 54, "hip": 80, "age": 29, "birth": "1996-12-24", "original": "桃乃木かな", "power": 14623, "aliases": ["桃乃木かな", "桃乃木香奈", "松嶋真麻"], "rank": 6, "tagline": "现役顶流专属女优 / IDEA POCKET 绝对台柱", "bio": "出道十年仍是 IDEA POCKET 门面的现役顶流，纤细清纯的偶像脸下藏着痴女级演技与惊人续航力；从恵比寿★マスカッツ出身的偶像系女优，到被写手称为「被强暴角色最拔群」的演技派，她是少数能同时吃下清纯与凌辱两条戏路的全能台柱。"}, "森日向子": {"height": 166, "cup": "E", "avatar": "https://static.javranking.cc/actor/avatar/37.webp", "bust": 85, "waist": 56, "hip": 88, "age": 26, "birth": "2000-09-09", "original": "森日向子", "power": 13750, "aliases": ["朝比奈えみり", "ひー", "ひなこちゃん", "雛子ちゃん", "日向結衣"], "rank": 7, "tagline": "现役企划单体实力派 / 美脚痴女系代表", "bio": "森日向子以长身美脚与痴女系演技著称，从SOD Create「KMHR」专属出道后转为企划单体，在MOODYZ等厂牌留下多部高评分美脚痴女代表作，是兼具偶像气质与淫语掌控力的现役实力派。"}, "篠田优": {"height": 155, "cup": "F", "avatar": "https://static.javranking.cc/actor/avatar/127.webp", "bust": 88, "waist": 60, "hip": 88, "age": 35, "birth": "1991-07-21", "original": "篠田ゆう", "power": 12700, "aliases": ["篠田ゆう", "篠田優", "篠崎ゆう子", "中山ユウ", "高木早希", "桧山彩音", "橋本真紀", "松島智子", "秋元優子", "城田優子", "白井ゆう"], "rank": 8, "tagline": "现役顶流・Madonna 专属熟女系台柱", "bio": "从2010年出道至今横跨十余年的熟女系常青树，凭借压迫感十足的成熟气质与稳定的高产产出，在FANZA年度榜与FLASH读者票选中长期占据前列；站内456部收录、8971点战力积分，正是她「量质双修」的江湖地位注脚。"}, "濑户环奈": {"height": 170, "cup": "J", "avatar": "https://static.javranking.cc/actor/avatar/171.webp", "bust": 101, "waist": 59, "hip": 91, "age": 22, "birth": "2004-05-10", "original": "瀬戸環奈", "power": 12592, "aliases": ["瀬戸環奈"], "rank": 9, "tagline": "S1 NO.1 STYLE 专属・现役顶流王牌", "bio": "以J罩杯与运动系清爽气质改写2025年业界版图的「千年一遇」超大型新人，S1 NO.1 STYLE全力护航的绝对王牌；从写真偶像转战AV仅一年，已发售作品在FANZA全线登顶，是颜值、身材与共演爆发力三者兼备的时代级偶像。"}, "森泽佳奈": {"height": 160, "cup": "F", "avatar": "https://static.javranking.cc/actor/avatar/36.webp", "bust": 86, "waist": 59, "hip": 86, "age": 34, "birth": "1992-05-09", "original": "森沢かな", "power": 12241, "aliases": ["森沢かな", "森澤佳奈", "飯岡かなこ", "飯岡かな子", "沖田梨乃", "藤原遼子", "飯島恭子", "浅倉彩菜", "かな子"], "rank": 10, "tagline": "现役人妻系高战力顶流 / 黑丝痴女代表", "bio": "森沢かな是现役人妻・黑丝痴女赛道的高战力代表，气质冷艳、腰臀与美腿辨识度极强；从Attackers早期戏剧作到MOODYZ、Madonna、LUNATICS高分作，持续展现成熟诱惑与痴女压迫感。"}, "樱空桃": {"height": 160, "cup": "G", "avatar": "https://static.javranking.cc/actor/avatar/54.webp", "bust": 90, "waist": 55, "hip": 86, "age": 30, "birth": "1996-12-03", "original": "桜空もも", "power": 12059, "aliases": ["桜空もも", "櫻空桃"], "rank": 11, "tagline": "IdeaPocket 专属看板女优 / 现役顶流级 G杯代表", "bio": "秋田出身、IdeaPocket专属的G杯看板女优，以甜软童颜、55cm腰身与写真偶像出身的镜头感著称；从2018年最优秀新人奖到长期专属，是兼具清纯感与肉感诱惑的现役顶流。"}, "神木丽": {"height": 169, "cup": "H", "avatar": "https://static.javranking.cc/actor/avatar/16.webp", "bust": 95, "waist": 60, "hip": 85, "age": 27, "birth": "1999-12-20", "original": "神木麗", "power": 11990, "aliases": ["神木麗"], "rank": 12, "tagline": "SOD Star 核心台柱 / 现役顶流专属女优", "bio": "SOD Star专属的169cm长身G杯女优，从素人甄选冠军一路进化为SOD核心台柱；以丰满九头身、淫语NTR与沉浸式本能演出兼具销量和口碑，是2020年代中后期最值得补课的顶流之一。"}, "彩月七绪": {"height": 164, "cup": "I", "avatar": "https://static.javranking.cc/actor/avatar/201.webp", "bust": 92, "waist": 59, "hip": 89, "age": 24, "birth": "2002-06-16", "original": "彩月七緒", "power": 11876, "aliases": ["彩月七緒"], "rank": 13, "tagline": "现役企划单体实力派／元SODstar专属", "bio": "SODstar出身的H罩杯企划单体女优，以清纯大学生脸与绝叫系、潮吹き、母性肉感的强烈反差立足；站内10作、战力1273，属于越挖越有味道的隐藏实力派。"}, "山岸逢花": {"height": 160, "cup": "C", "avatar": "https://static.javranking.cc/actor/avatar/83.webp", "bust": 82, "waist": 59, "hip": 81, "age": 34, "birth": "1992-11-30", "original": "山岸逢花", "power": 11232, "aliases": ["山岸あや花"], "rank": 14, "tagline": "现役顶流专属女优 / PREMIUM（プレミアム）看板台柱 / 恵比寿マスカッツ成员", "bio": "JavRanking 站内收录 135 部、战力积分 6953 的 PREMIUM 元老级专属台柱；以元地方电视台主播的清亮声线与「清楚系外表 × 浓密色气」的强烈反差著称，是平成末至令和年间最稳定的高口碑人妻·痴女系代表之一。"}, "星宫一花": {"height": 168, "cup": "D", "avatar": "https://static.javranking.cc/actor/avatar/74.webp", "bust": 85, "waist": 59, "hip": 89, "age": 28, "birth": "1998-06-28", "original": "星宮一花", "power": 11102, "aliases": ["星宮一花"], "rank": 15, "tagline": "现役顶流专属女优 / 多厂牌移籍实力派", "bio": "以168公分长身纤细与透明感白皙肌肤著称的S1系实力派，从现役大学生到多厂牌移籍的十年长跑，兼具清纯气质与浓烈演技，是黑丝美脚题材的绝对代表。"}, "三上悠亚": {"height": 159, "cup": "G", "avatar": "https://static.javranking.cc/actor/avatar/89.webp", "bust": 88, "waist": 57, "hip": 83, "age": 33, "birth": "1993-08-16", "original": "三上悠亞", "power": 11031, "aliases": ["三上悠亞", "三上悠亜", "鬼头桃菜"], "rank": 16, "tagline": "S1 NO.1 STYLE 专属顶流 / 元国民偶像转生传说", "bio": "从SKE48国民偶像到暗黑界绝对女王，三上悠亞以甜美偶像脸孔与F杯身材缔造了AV史上罕见的商业神话，是S1 NO.1 STYLE无可撼动的看板台柱，也是把AV女优形象推向主流的时代符号。"}, "伊藤舞雪": {"height": 160, "cup": "F", "avatar": "https://static.javranking.cc/actor/avatar/27.webp", "bust": 88, "waist": 54, "hip": 89, "age": 29, "birth": "1997-11-30", "original": "伊藤舞雪", "power": 10839}, "小川阿佐美": {"height": 167, "cup": "E", "avatar": "https://static.javranking.cc/actor/avatar/399.webp", "bust": 87, "waist": 59, "hip": 89, "age": 41, "birth": "1985-04-11", "original": "小川あさ美", "power": 10460, "aliases": ["小川あさ美", "小川阿佐美", "小川あさみ"], "rank": 18, "tagline": "已引退经典女优 / 恵比寿マスカッツ1期生 / Premium・Attackers时期代表人物", "bio": "JavRanking战力积分2094、站内收录89部，小川あさ美是2005年出道、2015年电击引退的经典女优，也是恵比寿マスカッツ1期生。她以成熟艳丽、肉感与端庄兼具的外形，以及Premium/Attackers时期的人妻、痴女角色，成为2010年代前中期最具代表性的官能系台柱之一。"}, "波多野结衣": {"height": 163, "cup": "I", "avatar": "https://static.javranking.cc/actor/avatar/157.webp", "bust": 93, "waist": 59, "hip": 103, "age": 38, "birth": "1988-05-24", "original": "波多野結衣", "power": 10330, "aliases": ["波多野結衣", "波多野結衣(無碼)"], "rank": 19, "tagline": "(無碼) 长青企画单体女优 · 亚洲圈“世界のハタノ”", "bio": "从2008年Prestige专属出道到如今的企画单体长青女王，波多野結衣以清纯与成熟并存的「姐姐系」颜值、稳定到近乎可怕的产量与敬业度，成为横跨日本与亚洲圈的“世界のハタノ”。"}, "白峰美羽": {"height": 170, "cup": "F", "avatar": "https://static.javranking.cc/actor/avatar/43.webp", "bust": 90, "waist": 60, "hip": 94, "age": 29, "birth": "1997-02-16", "original": "白峰ミウ", "power": 10318, "aliases": ["白峰ミウ", "白峰美羽"], "rank": 20, "tagline": "现役高战力美脚系顶流 / Premium・Attackers 主力专属", "bio": "170cm八头身F杯、冷艳清楚脸与长腿美脚并存的现役高战力女优；从IdeaPocket大型新人到Attackers/Premium人妻上司题材主力，站内111部收录与4362战力印证其稳定号召力。"}};
async function loadDetailInner(link) {
// One episode only: the film itself. Online sites and the 115 card are
// resource cards from loadResource, not episodes.
if (String(link || "").indexOf("jrcurated:") === 0) { var cs = String(link).slice(10); var cd = await loadLtxData("jr"); var col = jrCuratedList(cd).filter(function (x) { return x.slug === cs; })[0] || JR_CURATED_FALLBACK[0]; var cf = jrCuratedFilms(cd, col).map(function (m) { var cv = m.cover || ""; var cm4 = String(cv).match(/[?&]u=([^&]+)/); if (cm4) { try { cv = decodeURIComponent(cm4[1]); } catch (e) {} } return { id: m.code, type: "url", mediaType: "movie", title: m.code + " " + (m.title_zh || m.title || ""), posterPath: cv, backdropPath: __hdBackdrop(m.code, cv), rating: m.score || 0, releaseDate: m.date || "", genreTitle: __femaleNames(m.actors || []), subtitle: m.jrScore ? m.jrScore + "分" : "", link: "jr:" + m.code }; }); return { id: link, type: "url", link: link, mediaType: "tv", title: col.name, subtitle: (col.codes || []).length + "部精选", description: col.desc || "", childItems: cf, episodeItems: cf.map(function (f, i) { return Object.assign({}, f, { episode: i + 1 }); }) }; }
if (String(link || "").indexOf("jrpack:") === 0) { var pk = String(link).slice(7); var pd = await loadLtxData("jr"); var pack = jrPackList(pd).filter(function (x) { return x.key === pk; })[0] || JR_PACKS_FALLBACK[0]; var pf = jrPackFilms(pd, pack).map(function (m) { var cv = m.cover || ""; var cm3 = String(cv).match(/[?&]u=([^&]+)/); if (cm3) { try { cv = decodeURIComponent(cm3[1]); } catch (e) {} } return { id: m.code, type: "url", mediaType: "movie", title: m.code + " " + (m.title_zh || m.title || ""), posterPath: cv, backdropPath: __hdBackdrop(m.code, cv), rating: m.score || 0, releaseDate: m.date || "", genreTitle: __femaleNames(m.actors || []), subtitle: m.jrScore ? m.jrScore + "分" : "", link: "jr:" + m.code }; }); var volText = (pack.volumes || []).map(function (v) { return v.label + " 一键转存：" + v.url; }).join("\n"); return { id: link, type: "url", link: link, mediaType: "tv", title: pack.name, subtitle: pack.count + "部 · " + pack.size + " · 1080p 纯净中字", description: "官网官方精选合辑，PikPak 分卷转存（也可官网切换磁力清单）：\n" + volText + "\n下方为合辑对应榜单片单（官网顺序），点作品进详情。", childItems: pf, episodeItems: pf.map(function (f, i) { return Object.assign({}, f, { episode: i + 1 }); }) }; }
if (String(link || "").indexOf("jrmaker:") === 0 || String(link || "").indexOf("jrdirector:") === 0) { var isMaker = String(link).indexOf("jrmaker:") === 0; var en = String(link).slice(isMaker ? 8 : 11); var ed = await loadLtxData("jr"); var ent = ((ed && ed[isMaker ? "jrMakers" : "jrDirectors"]) || []).filter(function (x) { return x.name === en; })[0] || {}; var byC = jrIndex(ed).byCode; var ef = (ent.codes || []).map(function (c) { return byC[String(c).toUpperCase()]; }).filter(Boolean).sort(function (a, b) { return (b.jrScore || 0) - (a.jrScore || 0); }).slice(0, 100).map(function (m) { var cv = m.cover || ""; var cm2 = String(cv).match(/[?&]u=([^&]+)/); if (cm2) { try { cv = decodeURIComponent(cm2[1]); } catch (e) {} } return { id: m.code, type: "url", mediaType: "movie", title: m.code + " " + (m.title_zh || m.title || ""), posterPath: cv, backdropPath: __hdBackdrop(m.code, cv), rating: m.score || 0, releaseDate: m.date || "", genreTitle: __femaleNames(m.actors || []), subtitle: m.jrScore ? m.jrScore + "分" : "", link: "jr:" + m.code }; }); return { id: link, type: "url", link: link, mediaType: "tv", title: en, subtitle: en + " 的 JavRanking 影片 · " + ef.length + " 部", description: en + " 的全部影片（代表作优先），点作品进详情。", childItems: ef, episodeItems: ef.map(function (f, i) { return Object.assign({}, f, { episode: i + 1 }); }) }; }
if (String(link || "").indexOf("jractor:") === 0) { var jn = String(link).slice(8); var jd = await loadLtxData("jr");
var allF = (jd.jrItems || []).filter(function (m) { return (m.actors || []).indexOf(jn) >= 0; });
var jf = allF.slice().sort(function (a, b) { return String(b.date || "") < String(a.date || "") ? -1 : String(b.date || "") > String(a.date || "") ? 1 : (b.jrScore || 0) - (a.jrScore || 0); }).slice(0, 100).map(function (m) { var cv = m.cover || ""; var cm = String(cv).match(/[?&]u=([^&]+)/); if (cm) { try { cv = decodeURIComponent(cm[1]); } catch (e) {} } var badges = [m.ltx ? "LTX去码" : "", m.sub ? "中字" : "", m.uhd ? "4K" : ""].filter(Boolean).join(" · "); return { id: m.code, type: "url", mediaType: "movie", title: m.code + " " + (m.title_zh || m.title || ""), posterPath: cv, backdropPath: __hdBackdrop(m.code, cv), rating: m.score || 0, releaseDate: m.date || "", genreTitle: __femaleNames(m.actors || []), subtitle: [(m.jrScore ? m.jrScore + "分" : ""), m.date || "", badges].filter(Boolean).join(" · "), link: "jr:" + m.code }; });
var off = ((jd && jd.jrActresses) || []); var rank = 0; var offE = null;
for (var oi = 0; oi < off.length; oi++) { if (off[oi] && off[oi].name === jn) { rank = oi + 1; offE = off[oi]; break; } }
var prof = Object.assign({}, JR_PROFILE_FALLBACK[jn] || {}, ((jd && jd.jrProfiles) || {})[jn] || {});
if (!prof.bio && JR_PROFILE_FALLBACK[jn]) prof = Object.assign({}, prof, JR_PROFILE_FALLBACK[jn]);
var height = prof.height || (offE && offE.height) || 0; var cup = prof.cup || (offE && offE.cup) || "";
var av = prof.avatar || ((jd && jd.gfAvatars) || {})[jn] || (prof.original ? ((jd && jd.gfAvatars) || {})[prof.original] : "") || "";
var rnk = rank || prof.rank || 0; var power = (offE && offE.power) || prof.power || 0;
var bwh = (prof.bust && prof.waist && prof.hip) ? ("B" + prof.bust + " W" + prof.waist + " · H" + prof.hip) : "";
var info = [rnk ? "女优战力榜 #" + rnk : "", power ? power + " 分" : "", prof.age ? prof.age + "岁" + (prof.birth ? " (" + String(prof.birth).slice(0, 4) + ")" : "") : "", height ? height + "cm" : "", cup ? cup + "罩杯" : "", bwh, "精选作品 " + allF.length + " 部"].filter(Boolean).join(" · ");
var desc = [info, prof.tagline || "", (prof.aliases && prof.aliases.length) ? "别名：" + prof.aliases.join(" · ") : (prof.original ? "原名：" + prof.original : ""), prof.bio || "", "全部作品（代表作优先），点作品进详情。"].filter(Boolean).join("\n");
var collage = jf.slice(0, 12).map(function (f) { return f.posterPath; }).filter(Boolean);
// v143 试错（用户要求照 Rex 官方人物页）：mediaType person + 官方人物字段全家桶
// （profilePath/backdrop/knownFor/biography/birthday/alsoKnownAs/credits 等为猜测字段，
// Rex 认哪些真机验证；不认则回退 v142 的 tv 形态）。backdrop=作品海报拼贴，avatar 中央头像。
return { id: "jractor:" + jn, type: "url", link: link, mediaType: "tv", title: jn, name: jn, originalName: prof.original || jn, subtitle: allF.length + " 部作品" + (rnk ? " · 女优战力榜 #" + rnk : "") + (power ? " · " + power + " 分" : ""), genreTitle: info, description: desc, biography: prof.bio || desc, birthday: prof.birth || "", birthDate: prof.birth || "", placeOfBirth: "", alsoKnownAs: prof.aliases || [], aliases: prof.aliases || [], knownForDepartment: "Acting", department: "演员", gender: 1, popularity: power || 0, avatar: av, profilePath: av, imageUrl: av, posterPath: av, backdropPath: collage[0] || av, backdropPaths: collage, stills: collage, childItems: jf }; }
if (String(link || "").indexOf("actor:") === 0) { var an = String(link).slice(6); var films = await loadActorFilms({ peopleId: an }); return { id: "actor:" + an, type: "url", link: link, mediaType: "tv", title: an, description: an + " 的全部 LTX 影片，点作品进详情。", childItems: films, relatedItems: films }; }
var isJr = String(link || "").indexOf("jr:") === 0;
var code = String(link || "").replace("ltx115:", "").replace("ltx:", "").replace("jr:", "").split(":")[0].toUpperCase();
var cookie = Widget.storage.get("cookie115") || "";
// v186 detail fast path: core (item/peoples/related/r18) cached 24h in
// storage, repeat opens render with zero network. 115 search/direct and
// online probing never block detail; they run in loadResource when the
// user opens resources / taps the 115 card (manual flow unchanged).
var __core = null; try { var __cc = JSON.parse(Widget.storage.get("ltxDetailCore6:" + (isJr ? "jr:" : "ltx:") + code) || "null"); if (__cc && Date.now() - __cc.at < 86400000 && __cc.m) __core = __cc; } catch (e) {}
var __r18P = __core ? Promise.resolve(__core.r18 || null) : fetchR18(code).catch(function () { return null; });
var m = __core ? __core.m : (isJr ? (await fetchJrItem(code) || {}) : (await fetchLtxItem(code) || {}));
try { Widget.storage.set("ltxLastCode", code); } catch (e) {}
try { var autoSave = Widget.storage.get("autoSave115"); if ((autoSave === "1" || autoSave === 1) && !Widget.storage.get("ltxAutoSaved:" + code)) { Widget.storage.set("ltxAutoSaved:" + code, "1"); save115({ itemId: code, cookie115: cookie }); } } catch (e) {}
var cover = ""; var cm = String(m.cover || "").match(/[?&]u=([^&]+)/);
if (cm) { try { cover = decodeURIComponent(cm[1]); } catch (e) {} }
var subM = __core ? { subtitle: __core.subtitle || "" } : m; if (!subM.subtitle && !__core) { try { subM = await fetchLtxItem(code) || m; } catch (e) {} } var subs = subM.subtitle ? [{ title: "中文字幕", url: subM.subtitle, language: "zh-CN" }] : []; var subDiag = subs.length ? "字幕：中文字幕" : "字幕：无"; var subShort = subs.length ? "字幕✓" : "无字幕";
var ep = { id: code + "-v192", type: "url", title: code, episode: 1, link: "ltx:" + code, externalSubtitles: subs };
// Never set ep.videoUrl: Rex then shows only that one resource and does
// not list the loadResource cards (online sites + 115).
var note = "资源里可选在线播放，或选115卡片：已下载直链播放，未下载提交云下载";
var shot = ""; var sm = String(m.shot || "").match(/[?&]u=([^&]+)/);
if (sm) { try { shot = decodeURIComponent(sm[1]); } catch (e) {} }
var gb = m.size ? (Math.round(m.size / 107374182.4) / 10) + "GB" : "";
var info = [
"v166 · " + subDiag,
"番号：" + code,
(m.actors || []).length ? "演员：" + m.actors.join("、") : "",
m.director ? "导演：" + m.director : "",
m.maker ? "厂牌：" + m.maker : "",
m.date ? "发行：" + m.date : "",
m.score ? "评分：" + m.score + (m.votes ? "（" + m.votes + "票）" : "") : "",
isJr && m.jrScore ? "JavRanking：" + m.jrScore + "分" : "",
gb ? "大小：" + gb : "",
"字幕：" + (subs.length ? "中文字幕" : "无"),
(m.likers || m.comments || m.lists) ? "点赞 " + (m.likers || 0) + " · 评论 " + (m.comments || 0) + " · 收藏 " + (m.lists || 0) : "",
note
].filter(Boolean).join("\n");
var related = __core ? (__core.related || []) : await relatedFor(code, m.actors || [], isJr);
var cnName = ""; var cnm = String(m.title_zh || m.title || "").match(/[。．]([\u4e00-\u9fff]{2,6})[」』]?\s*$/); if (cnm) cnName = cnm[1].replace(/涼/g,"凉").replace(/夢/g,"梦").replace(/愛/g,"爱").replace(/優/g,"优").replace(/澤/g,"泽").replace(/櫻/g,"樱").replace(/島/g,"岛").replace(/宮/g,"宫").replace(/橋/g,"桥").replace(/葉/g,"叶").replace(/鈴/g,"铃").replace(/麗/g,"丽").replace(/靜/g,"静").replace(/遙/g,"遥").replace(/綾/g,"绫");
var pd = __core ? null : await loadLtxData(isJr ? "jr" : "ltx");
var peoples = __core ? (__core.peoples || []) : await Promise.all((m.actors || []).map(async function (a, i) {
var profA = ((pd && pd.jrProfiles) || {})[a] || {};
var gfA = (pd && pd.gfAvatars) || {};
var avA = profA.avatar || gfA[a] || (profA.original ? gfA[profA.original] : "") || "";
if (!avA && cnName && i === 0) { var profC = ((pd && pd.jrProfiles) || {})[cnName] || {}; avA = profC.avatar || gfA[cnName] || (profC.original ? gfA[profC.original] : "") || ""; }
if (!avA) avA = (m.avatars || [])[i] || "";
if (!avA) { var uA = ((pd && pd.avatars) || {})[a] || ""; var mmA = String(uA).match(/[?&]u=([^&]+)/); if (mmA) { try { avA = decodeURIComponent(mmA[1]); } catch (e) {} } }
// No poster/cover fallback for actor photos (user-directed 2026-12-22): blank beats a film poster.
var pName = (i === 0 && cnName) ? cnName : a;
// v180 peoples = exact v59/docs shape {id,title,avatar,role}: Rex calls the
// type:"person" entry (musicArtists) with peopleId = peoples.id. v178/179
// prefixed id (jractor:/actor:) + type:"url"/mediaType:"movie" broke that:
// peopleId arrived empty/prefixed, loadActorFilms fell back to the actor
// directory, so every actor showed the same list.
return { id: a, title: pName, role: "演员", avatar: avA, link: "actor:" + a };
}));
if (!__core && m.director) peoples.push({ id: "director:" + m.director, title: m.director, role: "导演" });
var turl = trailerUrlFor(code);
var cm2 = code.match(/^([A-Za-z]+)-([0-9]+)$/);
var cid2 = cm2 ? cm2[1].toLowerCase() + ("00000" + cm2[2]).slice(-5) : "";
var stills = [];
var genres = m.maker ? [{ id: "0", title: m.maker }] : [];
try {
var r18 = await __r18P;
var zh = {"Big Tits":"巨乳","Ass Lover":"美臀","Sister":"姐姐","Creampie":"中出","Beautiful Girl":"美少女","Slender":"苗条","Cosplay":"角色扮演","School Uniform":"校服","Mature Woman":"熟女","Married Woman":"人妻","Cowgirl":"骑乘","Blowjob":"口交","POV":"主观视角","Bukkake":"颜射","Facial":"颜射","Lesbian":"百合","Threesome":"三人","Orgy":"乱交","Squirting":"潮吹","Deep Throat":"深喉","Handjob":"手交","Footjob":"足交","Anal":"肛交","Bondage":"束缚","SM":"SM","Nurse":"护士","Teacher":"老师","Office Lady":"OL","Maid":"女仆","Swimsuit":"泳装","Stockings":"丝袜","Lingerie":"内衣","Outdoor":"户外","Massage":"按摩","Hot Spring":"温泉","Drama":"剧情","Solowork":"单体","Debut":"出道","Documentary":"纪录","Kiss":"接吻","Shaved":"剃毛","Hair":"毛发","Titty Fuck":"乳交","Titjob":"乳交","69":"69","Fingering":"指交","Toy":"玩具","Vibrator":"振动棒","Gonzo":"实拍","Hardcore":"硬核","Cuckold":"寝取","Cheating":"出轨","Incest":"近亲","Mother":"母亲","Daughter":"女儿","Aunt":"阿姨","Widow":"寡妇","Shemale":"伪娘","VR":"VR","4K":"4K","Hi-Def":"高清","Best":"精选","Compilation":"合集","Amateur":"素人","Idol":"偶像","Actress":"女优","Entertainer":"艺人","Model":"模特","Secretary":"秘书","Wife":"妻子","Girlfriend":"女友","Classmate":"同学","Subordinate":"下属","Boss":"上司","Rape":"强迫","Sleep":"睡眠","Drug":"药物","Hypnosis":"催眠","Blackmail":"胁迫","Shame":"羞耻","Public":"公开","Toilet":"厕所","Bath":"浴室","Pool":"泳池","Beach":"海滩","Car":"车内","Train":"电车","School":"学校","Hospital":"医院","Hotel":"酒店","Love Hotel":"情侣酒店","Solo Work":"单体作品","Solo":"单体","Mousouzoku":"妄想族","Mousou Zoku":"妄想族","POV Sex":"主观视角","Best Compilation":"精选合集","Voyeur":"偷窥","Beautiful Breasts":"美乳","Slut":"痴女","Pick Up":"街头搭讪","Masturbation":"自慰","Image Video":"写真影像","Gal":"辣妹","Shaved Pussy":"白虎无毛","Older Sister":"姐姐","Big Ass":"美臀","Planning":"企划","NTR":"寝取","College Girl":"女大学生","Humiliation":"羞辱","Ass Fetish":"恋臀","Petite":"娇小","Adultery":"出轨","Emmanuelle":"唯美情欲","Restraint":"拘束","Electric Massager":"电动按摩棒","Cunnilingus":"舔阴","Hostess":"陪酒女郎","Small Tits":"贫乳","Chubby":"丰满","Sex Toy":"情趣玩具","Uniform":"制服","Peeing":"放尿","Transsexual":"变性伪娘","Cheating Wife":"出轨人妻","Older/Younger Sister":"姐妹","Younger Sister":"妹妹","Female Teacher":"女教师","Featured Actress":"单体女优","Digital Mosaic":"数码马赛克","Exclusive":"独占配信","Quickie":"速战速决","Stealing":"寝取","Affair":"外遇","Irumatio":"深喉口交","Over 4 Hours":"四小时以上","Embarrassment":"羞耻","Debut Work":"出道作","Lotion & Oil":"精油润滑","Toys":"玩具","Project":"企划","Young Wife":"年轻妻子","Glasses":"眼镜娘","Reverse Pickup":"逆搭讪","Landlady":"旅店老板娘","Race Queen":"赛车女郎","Receptionist":"迎宾接待","Short Hair":"短发","Mom's Friend":"妈妈的朋友","Tentacles":"触手","Torture":"拷问","Virgin Man":"处男","Virgin":"处女","Schoolgirl":"女学生","School Girl":"女学生","College":"大学","Student":"学生","Uniform Fetish":"制服癖","Pantyhose":"连裤袜","Stockings Fetish":"丝袜癖","Legs":"美腿","Foot Fetish":"恋足","Breast Fetish":"恋乳","Pregnant":"孕妇","Pregnancy":"怀孕","Lactation":"母乳","Breastfeeding":"哺乳","Grandmother":"祖母","Old Man":"老头","Middle-aged":"中年","Housewife":"家庭主妇","Step Mother":"继母","Stepmother":"继母","Step Sister":"义姐妹","Sister-in-law":"嫂子","Brother":"兄弟","Father":"父亲","Family":"家庭","Taboo":"禁忌","Forbidden":"禁忌","Confinement":"监禁","Kidnapping":"绑架","Training":"调教","Slave":"性奴","Domination":"支配","Submission":"服从","Sadism":"施虐","Masochism":"受虐","Whipping":"鞭打","Rope":"绳缚","Collar":"项圈","Blindfold":"蒙眼","Gag":"口塞","Enema":"灌肠","Scat":"重口排泄","Fisting":"拳交","Double Penetration":"双插","Gang Bang":"多人群交","Group Sex":"群交","Foursome":"四人","Orgy Sex":"乱交","Swinger":"换妻","Hotwife":"人妻分享","Interracial":"跨种族","Black Man":"黑人演员","Foreign":"海外作品","Blonde":"金发","Tall Woman":"高挑身材","Short Woman":"娇小身材","Slim":"苗条","Plump":"丰满","Voluptuous":"丰腴","Muscular":"肌肉","Athletic":"运动型","Tattoo":"纹身","Piercing":"穿孔","Glasses Girl":"眼镜娘","Kimono":"和服","Yukata":"浴衣","Maid Outfit":"女仆装","Nurse Uniform":"护士服","Police":"女警","Bunny Girl":"兔女郎","China Dress":"旗袍","Wedding Dress":"婚纱","Bikini":"比基尼","Swimwear":"泳装","School Swimsuit":"死库水泳装","Leotard":"紧身连体衣","Mini Skirt":"迷你短裙","High Heels":"高跟鞋","Boots":"长靴","Apron":"裸体围裙","Mask":"面具","Cat Ears":"猫耳娘","Office":"办公室","Classroom":"教室","Library":"图书馆","Clinic":"诊所","Massage Parlor":"按摩店","Soapland":"泡泡浴风俗","Delivery Health":"上门服务","Love Hotel Sex":"情侣酒店","Outdoor Sex":"户外","Exhibitionism":"露出","Voyeurism":"偷窥","Molester":"痴汉","Train Molester":"电车痴汉","Sleeping":"睡眠","Drunk":"烂醉","Drug Sex":"催情春药","Aphrodisiac":"催情春药","Hypnosis Sex":"催眠洗脑","Brainwash":"洗脑","Time Stop":"时间停止","Magic Mirror":"魔镜号","Science Fiction":"科幻","Fantasy":"幻想","Horror":"惊悚恐怖","Comedy":"搞笑","Action":"动作","Dance":"舞蹈","Singing":"唱歌","Sports":"运动","Fitness":"健身","Yoga":"瑜伽","Cooking":"料理","Travel":"旅行","Onsen":"温泉","Hot Spring Sex":"温泉","Bath Sex":"浴室","Shower":"淋浴","Pool Sex":"泳池","Beach Sex":"海滩","Car Sex":"车震","Camping":"露营","Wedding":"婚礼","Newlywed":"新婚","Couple":"情侣","Romance":"纯爱","Kissing Sex":"接吻","Licking":"舔舐","Nipple":"乳头","Nipple Play":"玩乳头","Breast Play":"玩胸","Ass Play":"玩臀","Anal Sex":"肛交","Anal Creampie":"肛内中出","Creampie Sex":"中出","Swallowing":"吞精","Cum in Mouth":"口爆","Cum on Face":"颜射","Cum on Body":"体射","Squirting Sex":"潮吹","Orgasm":"绝顶高潮","Multiple Orgasm":"多次高潮","Edging":"寸止","Teasing":"挑逗","Dirty Talk":"淫语","Moaning":"娇喘","Sweat":"香汗","Saliva":"唾液","Urine":"放尿","Virtual Reality":"VR虚拟现实","8K":"8K","4K Available":"4K超清","Hi Vision":"高清","Restored":"修复版","Remastered":"重制版","Omnibus":"合集","Anthology":"合集","Total Compilation":"总集篇","Long Duration":"长篇","Short Duration":"短篇"};
var cats = (r18 && r18.categories) || [];
if (cats.length) genres = cats.map(function (c, i) { return { id: String(i + 1), title: zh[c.name] || c.name }; });
if (r18 && r18.sample && (r18.sample.high || r18.sample.medium)) turl = (r18.sample.medium || r18.sample.high).replace("awscc3001.r18.com","cc3001.dmm.co.jp").replace("awsdcc3001.r18.com","cc3001.dmm.co.jp");
if (r18 && r18.gallery && r18.gallery.length) stills = r18.gallery.map(function (g) { return (g.large || g.medium || "").replace("pics.r18.com", "pics.dmm.co.jp"); }).filter(Boolean);
} catch (e) {}
var online = []; try { var __oc = JSON.parse(Widget.storage.get("onlineBest:v192:" + code) || "null"); if (__oc && (__oc.resources || []).length && Date.now() - __oc.at < 3600000) online = __oc.resources; } catch (e) {}
// v187: preset episode card per source (no probing blocks detail), cached
// sources carry videoUrl for instant play; uncached tap probes only that
// source. Background prewarm fills the cache while the user reads detail.
if (online.length < 3) { try { onlineResources(code).catch(function () {}); } catch (e) {} }
var __preset = [{ k: "missav", t: "MissAV 在线" }, { k: "bokuno", t: "Bokuno 在线" }, { k: "memojav", t: "MemoJav 在线" }];
var eps = __preset.map(function (ps, i) { var hit = online.filter(function (r) { return srcKeyOf(r) === ps.k; })[0]; var ep2 = { id: code + "-" + ps.k + "-v192", type: "url", title: hit ? hit.name : ps.t, episode: i + 1, link: "ltx:" + code + ":" + ps.k, externalSubtitles: subs }; if (hit) { ep2.videoUrl = hit.url; ep2.customHeaders = hit.customHeaders || {}; } return ep2; });
var __dc115 = __115CacheGet(code); var ep115 = { id: code + "-115-v192", type: "url", title: "v193 115云下载/直链 " + subShort, episode: eps.length + 1, link: "ltx:" + code + ":115", externalSubtitles: subs }; if (__dc115) { ep115.videoUrl = __dc115.url; ep115.customHeaders = { "User-Agent": "Mozilla/5.0", Referer: "https://115.com/" }; ep115.title = "v193 115直链✓ " + subShort; } eps.push(ep115);
// v193: background prewarm (never awaited, never submits download):
// resolve 115 direct URL + warm subtitle connection while reading detail.
try { __prewarm115(code, cookie, (m && m.link) || (subM && subM.link) || ""); } catch (e) {}
try { if (subs.length) Widget.http.request({ url: subs[0].url, method: "GET", timeout: 8 }).catch(function () {}); } catch (e) {}
if (!__core && m && m.code) { try { Widget.storage.set("ltxDetailCore6:" + (isJr ? "jr:" : "ltx:") + code, JSON.stringify({ at: Date.now(), m: m, subtitle: subM.subtitle || "", peoples: peoples, related: related, r18: r18 ? { categories: r18.categories || [], sample: r18.sample || null, gallery: r18.gallery || [], runtime_minutes: r18.runtime_minutes || 0 } : null })); } catch (e) {} }
return { id: code, type: "url", link: "ltx:" + code, mediaType: "tv", title: code + " " + (m.title_zh || m.title || ""), posterPath: cover, backdropPath: shot || cover, backdropPaths: stills.length ? stills : [shot, cover].filter(Boolean), rating: m.score || 0, releaseDate: m.date || "", genreTitle: __femaleNames(m.actors || []), genreItems: genres, peoples: peoples, trailers: turl ? [{ coverUrl: shot || cover, videoUrl: turl }] : [], relatedItems: related, description: info, episodeItems: eps };
}
async function loadDetail(link) { return loadDetailInner(link); }
function sha256(ascii){function rr(v,a){return(v>>>a)|(v<<(32-a));}var mp=Math.pow,mw=mp(2,32),i,j,result='';var words=[],abl=ascii.length*8;var hash=sha256.h=sha256.h||[],k=sha256.k=sha256.k||[];var pc=k.length;var isC={};for(var candidate=2;pc<64;candidate++){if(!isC[candidate]){for(i=0;i<313;i+=candidate){isC[i]=candidate;}hash[pc]=(mp(candidate,.5)*mw)|0;k[pc++]=(mp(candidate,1/3)*mw)|0;}}ascii+='\x80';while(ascii.length%64-56)ascii+='\x00';for(i=0;i<ascii.length;i++){j=ascii.charCodeAt(i);if(j>>8)return;words[i>>2]|=j<<((3-i)%4)*8;}words[words.length]=(abl/mw)|0;words[words.length]=abl;for(j=0;j<words.length;){var w=words.slice(j,j+=16),oh=hash;hash=hash.slice(0,8);for(i=0;i<64;i++){var w15=w[i-15],w2=w[i-2];var a=hash[0],e=hash[4];var temp1=hash[7]+(rr(e,6)^rr(e,11)^rr(e,25))+((e&hash[5])^((~e)&hash[6]))+k[i]+(w[i]=(i<16)?w[i]:(w[i-16]+(rr(w15,7)^rr(w15,18)^(w15>>>3))+w[i-7]+(rr(w2,17)^rr(w2,19)^(w2>>>10)))|0);var temp2=(rr(a,2)^rr(a,13)^rr(a,22))+((a&hash[1])^(a&hash[2])^(hash[1]&hash[2]));hash=[(temp1+temp2)|0].concat(hash);hash[4]=(hash[4]+temp1)|0;}for(i=0;i<8;i++){hash[i]=(hash[i]+oh[i])|0;}}for(i=0;i<8;i++){for(j=3;j+1;j--){var b=(hash[i]>>(j*8))&255;result+=((b<16)?0:'')+b.toString(16);}}return result;}
function b64urlHex(hex){var bin='';for(var i=0;i<hex.length;i+=2)bin+=String.fromCharCode(parseInt(hex.substr(i,2),16));var chars='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';var out='';for(var k=0;k<bin.length;k+=3){var a=bin.charCodeAt(k),b=k+1<bin.length?bin.charCodeAt(k+1):0,c=k+2<bin.length?bin.charCodeAt(k+2):0;out+=chars[a>>2]+chars[((a&3)<<4)|(b>>4)];if(k+1<bin.length)out+=chars[((b&15)<<2)|(c>>6)];if(k+2<bin.length)out+=chars[c&63];}return out;}

async function loginOpen() {
try {
var verifier = "ltx" + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2) + "0123456789";
var challenge = b64urlHex(sha256(verifier));
var r = await Widget.http.post("https://passportapi.115.com/open/authDeviceCode", "client_id=100195125&code_challenge=" + challenge + "&code_challenge_method=sha256", { headers: { "Content-Type": "application/x-www-form-urlencoded" } });
var d = r && r.data && r.data.data;
if (!d || !d.uid) return { message: "授权码获取失败：" + JSON.stringify(r && r.data).slice(0, 200) + "。关掉代理或切回国内直连再点第3步" };
Widget.storage.set("open115", JSON.stringify({ uid: d.uid, time: d.time, sign: d.sign, verifier: verifier }));
return { openUrl: "https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=" + encodeURIComponent(d.qrcode), title: "用115 App扫码授权后返回点第4步" };
} catch (e) { return { message: "直链授权请求失败：" + String(e && e.message || e).slice(0, 160) + "。115接口没通：关代理/切国内直连后重试第3步" }; }
}
async function loginOpenDone() {
try {
var d = JSON.parse(Widget.storage.get("open115") || "{}");
if (!d.uid) return { message: "先点第3步直链授权扫码，再点第4步" };
var st = await Widget.http.request({ url: "https://qrcodeapi.115.com/get/status/?uid=" + d.uid + "&time=" + d.time + "&sign=" + d.sign, method: "GET", timeout: 8 });
if (!(st && st.data && st.data.data && st.data.data.status === 2)) return { message: "还没扫码确认：扫完码在115 App里点确认，再点第4步" };
var r = await Widget.http.post("https://passportapi.115.com/open/deviceCodeToToken", "uid=" + d.uid + "&code_verifier=" + d.verifier, { headers: { "Content-Type": "application/x-www-form-urlencoded" } });
var t = r && r.data && r.data.data;
if (!t || !t.access_token) return { message: "换Token失败：" + JSON.stringify(r && r.data).slice(0, 200) + "。重新点第3步扫码再点第4步" };
Widget.storage.set("token115", t.access_token);
if (t.refresh_token) Widget.storage.set("refresh115", t.refresh_token);
return { message: "直链授权成功。回详情退出重进，点115卡应显示直链✓", refresh: true };
} catch (e) { return { message: "授权完成请求失败：" + String(e && e.message || e).slice(0, 160) + "。关代理/切国内直连后重试；二维码过期就重做第3、4步" }; }
}

function __subUrl(code,m){var u=(m&&/-zh-(CN|TW)\.srt/i.test(m.subtitle||""))?m.subtitle:"";if(u){try{Widget.storage.set("ltxSub:"+code,u);}catch(e){}}if(!u){try{u=Widget.storage.get("ltxSub:"+code)||"";}catch(e){}}return u;}
function __encSub(u){try{var x=new URL(u);x.pathname=x.pathname.split("/").map(function(seg){try{return encodeURIComponent(decodeURIComponent(seg));}catch(e){return encodeURIComponent(seg);}}).join("/");return x.toString().replace(/\(/g,"%28").replace(/\)/g,"%29").replace(/'/g,"%27");}catch(e){return u.replace(/\(/g,"%28").replace(/\)/g,"%29").replace(/ /g,"%20");}}
function __mirrorUrl(code){return "https://cdn.jsdelivr.net/gh/TaoHua-cc/rex-charts@main/subs/"+code+".srt";}
var __subMirrorCache={};
function __subs(code,m){var u=__subUrl(code,m);var mirrored=false;try{mirrored=Widget.storage.get("ltxSubMirror:"+code)==="1";}catch(e){}if(mirrored)return [{title:"中文字幕",url:__mirrorUrl(code),language:"zh-CN",isDefault:true}];if(!u)return[];return [{title:"中文字幕",url:u,language:"zh-CN",isDefault:true}];}
function __loadSubs(code,m){return __subs(code,m).map(function(x){return {url:x.url,title:x.title,lang:"zh-CN",customHeaders:x.customHeaders||{}};});}
async function __resolveSubs(code,subs){if(__subMirrorCache[code])return{subs:__subs(code,null),diag:__subMirrorCache[code].diag,short:__subMirrorCache[code].short};var diag="",short="";try{var sr=await Widget.http.request({url:__mirrorUrl(code),method:"GET",timeout:8});var sd=sr&&sr.data;if(typeof sd==="string"&&sd.indexOf("-->")>=0){try{Widget.storage.set("ltxSubMirror:"+code,"1");}catch(e){}diag="字幕文件：CDN镜像可达 "+Math.round(sd.length/102.4)/10+"KB（菜单选「中文字幕」，首句约18秒）";short="字幕CDN✓";}}catch(e){}if(!diag&&subs.length){try{var sr2=await Widget.http.request({url:subs[0].url,method:"GET",timeout:8});var sd2=sr2&&sr2.data;diag="字幕文件：subtitlecat可达 "+(typeof sd2==="string"?Math.round(sd2.length/102.4)/10+"KB":"")+"（镜像未同步，菜单选「中文字幕」）";short="字幕源✓";}catch(e){diag="字幕文件：不可达 "+String(e&&e.message||e).slice(0,80)+"（镜像未同步且 subtitlecat 拉不到）";short="字幕✗";}}if(!diag){diag="字幕文件：无";short="无字幕";}__subMirrorCache[code]={diag:diag,short:short};return{subs:__subs(code,null),diag:diag,short:short};}
async function loadResource(params) {
var resources = __dedupeRes(await loadResourceInner(params));
try {
var code = codeFromParams(params || {});
var m = null; try { var __ci = JSON.parse(Widget.storage.get("ltxItem6:" + code) || "null"); m = __ci && __ci.item; } catch (e) {}
if (!m && code) { try { var __dc2 = JSON.parse(Widget.storage.get("ltxDetailCore6:ltx:" + code) || Widget.storage.get("ltxDetailCore6:jr:" + code) || "null"); if (__dc2) m = { subtitle: __dc2.subtitle || "" }; } catch (e) {} }
var subs = (m && m.subtitle) ? [{ title: "中文字幕", url: m.subtitle, language: "zh-CN", isDefault: true, customHeaders: { "User-Agent": "Mozilla/5.0", Referer: "https://www.subtitlecat.com/" } }] : [];
resources.forEach(function (r) { if (subs.length) { r.externalSubtitles = subs; r.subtitles = subs; } r.description = (r.description || "") + "\n字幕：" + (subs.length ? "中文字幕" : "无"); });
} catch (e) {}
return resources;
}

async function loadSubtitle(params) {
var code = codeFromParams(params || {});
if (!code) return [];
var m = await fetchLtxItem(code);
if (!m || !m.subtitle) return [];
return [{ url: m.subtitle, title: "中文字幕", lang: "zh-CN", customHeaders: { "User-Agent": "Mozilla/5.0", Referer: "https://www.subtitlecat.com/" } }];
}

async function addLink115(params) {
params = params || {};
var link = String(params.downloadLink || "").trim();
if (!link) return { message: "先在模块设置里填下载链接" };
var cookie = params.cookie115 || Widget.storage.get("cookie115") || "";
if (!cookie) return { message: "还没登录115：扫码点1、2，或填 Cookie 点第10项" };
var folderId = Widget.storage.get("folder115") || "0";
var r = await Widget.http.post("https://115.com/web/lixian/?ct=lixian&ac=add_task_url", "url=" + encodeURIComponent(link) + "&wp_path_id=" + folderId, { headers: { Cookie: cookie, Referer: "https://115.com/", "Content-Type": "application/x-www-form-urlencoded" } });
var d = r && r.data !== undefined ? r.data : r;
if (typeof d === "string") { try { d = JSON.parse(d); } catch (e) {} }
return d && d.errcode === 0 ? { message: "已添加到115云下载", globalParams: { downloadLink: "" }, refresh: true } : { message: "添加失败：" + ((d && (d.error_msg || d.errcode)) || "未知") };
}

async function cleanupAds(cookie) {
try {
if (!cookie) return;
var cid = Widget.storage.get("folder115") || "0";
var lr = await Widget.http.get("https://webapi.115.com/files?aid=1&cid=" + cid + "&offset=0&limit=200&show_dir=1", { headers: { Cookie: cookie } });
var list = (lr && lr.data && lr.data.data) || [];
var dirs = list.filter(function (x) { return (x.cid || x.fid) && String(x.n || "").indexOf(".") < 0; }).slice(0, 30);
for (var di = 0; di < dirs.length; di++) {
try {
var sub = await Widget.http.get("https://webapi.115.com/files?aid=1&cid=" + (dirs[di].fid || dirs[di].cid) + "&offset=0&limit=200&show_dir=1", { headers: { Cookie: cookie } });
var sl = (sub && sub.data && sub.data.data) || [];
for (var si = 0; si < sl.length; si++) {
var x = sl[si]; var n = String(x.n || "");
var isVideo = /\.(mp4|mkv|avi|mov|wmv|ts|m4v)$/i.test(n);
var isSub = /\.(srt|ass|ssa|vtt)$/i.test(n);
if ((x.pc || x.pick_code) && !isVideo && !isSub) {
var fid = x.fid || x.file_id || x.id;
if (fid) await Widget.http.post("https://webapi.115.com/rb/delete", "fid%5B0%5D=" + encodeURIComponent(fid), { headers: { Cookie: cookie, "Content-Type": "application/x-www-form-urlencoded" } });
}
}
} catch (e) {}
}
} catch (e) {}
}
