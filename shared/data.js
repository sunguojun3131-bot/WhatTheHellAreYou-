/** @typedef {'main'|'hidden'|'void'} QuestionKind */

export const DIMENSIONS = {
  energy: {
    id: 'energy',
    name: '能量',
    poles: { E: '外放', M: '平衡', I: '内聚' },
    tieBreak: ['E', 'I', 'M'],
  },
  thinking: {
    id: 'thinking',
    name: '思考方式',
    poles: { R: '理性', F: '感性', N: '创新' },
    tieBreak: ['N', 'F', 'R'],
  },
  action: {
    id: 'action',
    name: '行动方式',
    poles: { A: '冲锋', S: '稳健', G: '随缘' },
    tieBreak: ['A', 'G', 'S'],
  },
  social: {
    id: 'social',
    name: '社交方式',
    poles: { L: '引领', C: '协作', O: '独行' },
    tieBreak: ['L', 'O', 'C'],
  },
};

/** @type {Record<string, object>} */
export const PERSONAS = {
  brick: {
    id: 'brick',
    code: 'I-R-S-C',
    emoji: '🧱',
    name: '一块平平无奇的砖头',
    tag: '可靠支柱',
    quote: '我上去就是一匹砖儿！',
    blurb:
      '你不抢戏，但塌了也不该砸到你。闷声做事、托得住底，是队伍里那块看起来平平无奇、抽走就散架的砖。',
    hiddenBias: { abs: 0, rit: 2, unc: 0 },
  },
  capybara: {
    id: 'capybara',
    code: 'I-F-G-C',
    emoji: '🦫',
    name: '卡皮巴拉',
    tag: '佛系治愈者',
    quote: '我是卡皮巴拉。',
    blurb:
      '你急你的，我负责降温。情绪风暴里你更像一块恒温石，不争不抢，却让周围的人莫名想靠过来。',
    hiddenBias: { abs: 0, rit: 1, unc: 0 },
  },
  hakimi: {
    id: 'hakimi',
    code: 'M-F-G-C',
    emoji: '😺',
    name: '哈基米',
    tag: '天然萌物',
    quote: '哈基米南北绿豆～',
    blurb:
      '不争不抢，但会被投喂。你带着一种不费力的可爱，世界偶尔会自动把零食递到你嘴边。',
    hiddenBias: { abs: 1, rit: 0, unc: 0 },
  },
  danmaku: {
    id: 'danmaku',
    code: 'E-F-A-C',
    emoji: '🗯️',
    name: '弹幕',
    tag: '嘴替达人',
    quote: '家人们谁懂啊！！！',
    blurb:
      '你心里的话刚起头，我已经刷屏了。替人说话、替场子升温，是行走的弹幕发射器。',
    hiddenBias: { abs: 2, rit: 0, unc: 0 },
  },
  wocao: {
    id: 'wocao',
    code: 'E-N-A-C',
    emoji: '😲',
    name: '握草',
    tag: '气氛担当',
    quote: '握草？我是个握草？！',
    blurb:
      '场子冷了先炸，解释以后再说。你是气氛的雷管，未必每句都对，但一定有人跟着笑。',
    hiddenBias: { abs: 2, rit: 0, unc: 1 },
  },
  maodu: {
    id: 'maodu',
    code: 'E-F-G-C',
    emoji: '🥩',
    name: '一条毛肚',
    tag: '社交变色龙',
    quote: '一条毛肚，嗯。',
    blurb:
      '什么局都能涮进去。你懂火候，懂场合，七上八下之间刚好变成最会混的那一口。',
    hiddenBias: { abs: 0, rit: 0, unc: 1 },
  },
  watermelon: {
    id: 'watermelon',
    code: 'M-F-G-L',
    emoji: '🍉',
    name: '西瓜中间那一勺',
    tag: '天选宠儿',
    quote: '我好甜啊。',
    blurb:
      '你就是最招人喜欢的那个!',
    hiddenBias: { abs: 0, rit: 1, unc: 0 },
  },
  bag: {
    id: 'bag',
    code: 'E-N-A-L',
    emoji: '🛍️',
    name: '哗啦哗啦的塑料袋',
    tag: '显眼包',
    quote: '好响啊……',
    blurb:
      '你一来，安静结束。存在感不必申请，塑料袋自己会制造音效。',
    hiddenBias: { abs: 2, rit: 0, unc: 1 },
  },
  suanniao: {
    id: 'suanniao',
    code: 'I-F-G-O',
    emoji: '🪷',
    name: '蒜鸟蒜鸟',
    tag: '和平主义者',
    quote: '事已至此，先睡觉吧。',
    blurb:
      '天塌下来当被子盖，地陷进去当蹦床玩。',
    hiddenBias: { abs: 1, rit: 0, unc: 0 },
  },
  crush: {
    id: 'crush',
    code: 'M-F-S-L',
    emoji: '💘',
    name: 'Crush',
    tag: '氛围制造机',
    quote: '今天体验的人生副本是：别人暗恋对象的一生。',
    blurb:
      '你走过时，ta脑子里会自动切BGM，周围人都虚化成了背景板。',
    hiddenBias: { abs: 0, rit: 1, unc: 0 },
  },
  yyds: {
    id: 'yyds',
    code: 'E-R-S-L',
    emoji: '⭐',
    name: 'YYDS',
    tag: '六边形战士',
    quote: '我靠，这真 YYDS啊。',
    blurb:
      '我用最简单粗暴直接的方式告诉你——你在我这儿，是顶格的。',
    hiddenBias: { abs: 0, rit: 1, unc: 0 },
  },
  flower: {
    id: 'flower',
    code: 'I-F-S-C',
    emoji: '🌸',
    name: '花开富贵',
    tag: '人生前辈',
    quote: '花开的时候，你就来看我~',
    blurb:
      '宁静致远 顺其自然 海纳百川 随遇而安',
    hiddenBias: { abs: 0, rit: 2, unc: 0 },
  },
  dayun: {
    id: 'dayun',
    code: 'E-N-A-O',
    emoji: '🚛',
    name: '大运汽车',
    tag: '横冲直撞派',
    quote: '撞大运了！',
    blurb:
      '我还以为减速带呢',
    hiddenBias: { abs: 1, rit: 0, unc: 2 },
  },
  bubbletea: {
    id: 'bubbletea',
    code: 'E-F-A-L',
    emoji: '🧋',
    name: 'QQㄋㄟㄋㄟ好喝到咩噗茶',
    tag: '快乐小孩',
    quote: '我们店里没有卖珍珠奶茶哦',
    blurb:
      '你性格活泼外放，招人喜欢，所以能不能把这个名字念出来?',
    hiddenBias: { abs: 1, rit: 0, unc: 0 },
  },
  hard_to_say: {
    id: 'hard_to_say',
    code: 'I-R-S-O',
    emoji: '🎠',
    name: '投币唱歌的摇摇车',
    tag: '摇一摇~',
    quote: '爸爸的爸爸叫神么!',
    blurb:
      '快乐浓缩在一平方米底盘里，绝不外溢。投币才动、不投就死机；晃幅十年如一日。周围再热闹，也只在角落和自己较劲。',
    hiddenBias: { abs: 0, rit: 1, unc: 0 },
  },
  yabi: {
    id: 'yabi',
    code: 'E-N-G-L',
    emoji: '🔊',
    name: '广场舞领队手里的音箱',
    tag: '全场总控',
    quote: '最炫民族风切极乐净土，准备好了吗？',
    blurb:
      '引领全场，你是最艳的那朵!就是有点吵...',
    hiddenBias: { abs: 2, rit: 0, unc: 1 },
  },
  beef_noodle: {
    id: 'beef_noodle',
    code: 'I-N-S-O',
    emoji: '🐂',
    name: '铁牛牛肉面',
    tag: '原则主义者',
    quote: '欸！弄一碗面给你！',
    blurb:
      '不加葱花就不加嘛，我也妹加啊。\n' +
        '你做事讲究原则与规矩，认真负责，但有时候还需要一点变通',
    hiddenBias: { abs: 0, rit: 1, unc: 1 },
  },
  tomato: {
    id: 'tomato',
    code: 'M-N-G-C',
    emoji: '🍅',
    name: '西红柿炒番茄',
    tag: '自洽哲学家',
    quote: '要不要蘸个番茄酱？',
    blurb:
      '渴了可以整点白开水兑纯净水。\n' +
        '你是朋友中的点子王，总能逗的朋友捧腹大笑。',
    hiddenBias: { abs: 1, rit: 0, unc: 2 },
  },
  thanks: {
    id: 'thanks',
    code: 'M-R-S-C',
    emoji: '😴',
    name: '开直播睡觉的人',
    tag: '挂机稳态',
    quote: '呼噜声当ASMR了',
    blurb:
      '睡觉就算了，十万人观看是何意味？！左下角的小黄车是何意味？！',
    hiddenBias: { abs: 0, rit: 2, unc: 0 },
  },
  ctrl_z: {
    id: 'ctrl_z',
    code: 'M-R-S-O',
    emoji: '↩️',
    name: 'Ctrl+Z',
    tag: '修正大师',
    quote: '我能退回去再测一遍吗？',
    blurb:
      '什么叫Ctrl+Z不能撤回Ctrl+Z?\n' +
        '你理性多于感性，做事以稳为主，虽然有的时候可能慢半拍后知后觉',
    hiddenBias: { abs: 0, rit: 2, unc: 0 },
  },
  tape: {
    id: 'tape',
    code: 'I-R-A-O',
    emoji: '🧻',
    name: '永远找不到头的透明胶',
    tag: '执着探索者',
    quote: '不是，我都摸好几圈了。',
    blurb:
      '找了一圈又一圈，嘿我就不信了!\n' +
        '找到了!完，撕裂了....',
    hiddenBias: { abs: 0, rit: 1, unc: 1 },
  },
  fishball: {
    id: 'fishball',
    code: 'E-N-G-O',
    emoji: '🗡️',
    name: '梦之泪伤',
    tag: '偷家封神',
    quote: '他出了一个名刀司命!!!',
    blurb:
      '梦之泪伤，帅气的脸庞。梦之泪伤，峡谷之中称王。\n' +
        '在所有人都意想不到的地方，总有你的踪影，自己一个人就是一段传奇',
    hiddenBias: { abs: 2, rit: 0, unc: 2 },
  },
  usb: {
    id: 'usb',
    code: 'I-N-A-O',
    emoji: '🔌',
    name: '又插反的USB口',
    tag: '倔强挑战者',
    quote: '转了三次为什么还是反的？',
    blurb:
      '明明可顺，偏要验证针对。你和宇宙之间隔着一个永远插反的口。',
    hiddenBias: { abs: 1, rit: 0, unc: 2 },
  },
  closed_eyes: {
    id: 'closed_eyes',
    code: 'M-F-S-C',
    emoji: '📸',
    name: '合照永远闭眼的人',
    tag: '佛系幸运儿',
    quote: '我就眨了下眼。',
    blurb:
      '不争镜，故事仍关于你。你眨眼的瞬间，往往成了合照里最被记住的彩蛋。',
    hiddenBias: { abs: 0, rit: 1, unc: 0 },
  },
  human: {
    id: 'human',
    code: null,
    emoji: '👤',
    name: '人',
    tag: '普通人',
    quote: '你是人类。',
    blurb:
      '四维都挺平衡，系统懒得给你贴更奇怪的标签。恭喜，你是个人。',
    hiddenBias: { abs: 0, rit: 0, unc: 0 },
  },
};

export const PERSONA_BY_CODE = Object.fromEntries(
  Object.values(PERSONAS)
    .filter((p) => p.code)
    .map((p) => [p.code, p.id]),
);


export const QUESTIONS = [
  // 1–6 能量
  {
    id: 'q1',
    kind: 'main',
    dimension: 'energy',
    text: '突然多出一整天空闲，你？',
    options: [
      { text: '约人出门玩，日子要热闹', pole: 'E' },
      { text: '看心情：想玩就玩，想躺就躺', pole: 'M' },
      { text: '谢谢，这段时间只属于我自己', pole: 'I' },
    ],
  },
  {
    id: 'q2',
    kind: 'main',
    dimension: 'energy',
    text: '群里突然@所有人，你？',
    options: [
      { text: '表情包 / 语音已就位', pole: 'E' },
      { text: '先看别人怎么回，再决定出不出手', pole: 'M' },
      { text: '已读。关我啥事', pole: 'I' },
    ],
  },
  {
    id: 'q3',
    kind: 'main',
    dimension: 'energy',
    text: '朋友说「出来玩」，你第一反应？',
    options: [
      { text: '在哪集合？我现在就出门', pole: 'E' },
      { text: '啥局？累不累？有没有饭', pole: 'M' },
      { text: '精神上支持，人还在被窝', pole: 'I' },
    ],
  },
  {
    id: 'q1e',
    kind: 'main',
    dimension: 'energy',
    tag: 'emotion-family',
    text: '最好的朋友连续几天找你倾诉，你内心更像？',
    options: [
      { text: '感觉到被需要，越聊越有有劲儿', pole: 'E' },
      { text: '想陪，但也要给自己留点空档', pole: 'M' },
      { text: '心累，需要先回血再回消息', pole: 'I' },
    ],
  },
  {
    id: 'q4',
    kind: 'main',
    dimension: 'energy',
    text: '你更受不了哪种情况？',
    options: [
      { text: '生活平淡，没有任何波澜', pole: 'E' },
      { text: '计划乱套，一会儿急一会儿闲', pole: 'M' },
      { text: '被迫营业、没话硬聊', pole: 'I' },
    ],
  },
  {
    id: 'q1f',
    kind: 'main',
    dimension: 'energy',
    text: '周末晚上没人约，你会？',
    options: [
      { text: '自己找事做：出门逛 / 找人聊', pole: 'E' },
      { text: '都行，宅或出门看心情', pole: 'M' },
      { text: '暗爽，终于轮到我独处', pole: 'I' },
    ],
  },

  // 7 VOID-1
  {
    id: 'void1',
    kind: 'void',
    text: '无题，盲选之：',
    options: [
      { text: '选什么好呢？要不选 A？' },
      { text: '仔细想想 B 也行吧？' },
      { text: '选 C 的概率为 25%' },
      { text: '都考虑到这了，就选 D 吧！' },
    ],
  },

  // 8–13 思考
  {
    id: 'q5',
    kind: 'main',
    dimension: 'thinking',
    tag: 'emotion-romance',
    text: '你的男/女朋友含情脉脉地跟你说很爱你，你第一时间会想：',
    options: [
      { text: '真的吗？为什么？我哪一点吸引的 ta？', pole: 'R' },
      { text: '我也爱你！', pole: 'F' },
      { text: '可能在骗我，可能以后就不爱了，我得试探一下', pole: 'N' },
    ],
  },
  {
    id: 'q6',
    kind: 'main',
    dimension: 'thinking',
    text: '刷到「自动翻面煎蛋机」，你：',
    options: [
      { text: '真的有用吗？值不值得买？', pole: 'R' },
      { text: '样式很好看，图案我也很喜欢！', pole: 'F' },
      { text: '弱爆了，我能自己做出更牛的', pole: 'N' },
    ],
  },
  {
    id: 'q2f',
    kind: 'main',
    dimension: 'thinking',
    tag: 'emotion-family',
    text: '你突然发现养了两年的仙人掌开花了，你最可能会?',
    options: [
      { text: '拍照上传识花软件，查询品种、花期、养护要点。', pole: 'R' },
      { text: '蹲在花盆前看一会，伸手轻轻摸一摸花瓣。', pole: 'F' },
      { text: '给它戴上迷你墨镜，拍张写真发朋友圈，配文：“单曲《带刺的温柔》今日上线。', pole: 'N' },
    ],
  },
  {
    id: 'q7',
    kind: 'main',
    dimension: 'thinking',
    text: '和别人吵起来意见不合，你更常：',
    options: [
      { text: '把道理一条条讲明白。', pole: 'R' },
      { text: '先照顾对面心情，别把人聊炸。', pole: 'F' },
      { text: '突然抛出第三种谁都没想过的方案。', pole: 'N' },
    ],
  },
  {
    id: 'q8',
    kind: 'main',
    dimension: 'thinking',
    text:
      '加班到深夜，你趴在桌上打了个盹。再睁眼时，眼前是雕花的木梁，身下是锦缎的被褥，空气里弥漫着淡淡的檀香味。你猛坐起来，发现自己穿着一身陌生的古装长袍，手机、电脑全都不见了，只有手边放着一盏温茶。\n' +
      '就在你还没理清思绪的时候，一个丫鬟打扮的姑娘推门进来，看见你醒了，惊喜地回头喊：“主子醒了！”然后转过来对你说：“外头有客求见，已经等了您一个时辰了。”\n' +
      '你深吸一口气之后：',
    options: [
      {
        text: '说：“先别让任何人进来。给我一炷香的时间，把这里的基本情况——我是谁、这是什么地方、外面那人是谁、找我什么事原原本本告诉我。”',
        pole: 'R',
      },
      {
        text: '没有急着问事情，而是看着眼前这个满脸关切的陌生姑娘，轻声说了句：“别慌，我没事。你也先坐下歇口气。”',
        pole: 'F',
      },
      {
        text: '低头看了看自己这身打扮，又看了看屋里的陈设，忽然开口：“行，让他进来吧——不过我有个要求，待会儿不管我说什么，你都得配合我，就当咱俩在演一出戏。”',
        pole: 'N',
      },
    ],
  },
  {
    id: 'q2g',
    kind: 'main',
    dimension: 'thinking',
    text: '跟对象吵架时，你更在意对方的什么？',
    options: [
      { text: '对错', pole: 'R' },
      { text: '情绪', pole: 'F' },
      { text: '立场', pole: 'N' },
    ],
  },

  // 14 H1
  {
    id: 'h1',
    kind: 'hidden',
    text: '进电梯时，里面所有人同时都在看你，又同时不说话，你？',
    options: [
      { text: '自然地看回去，自然地进电梯', abs: 0, rit: 0, unc: 0 },
      { text: '第一时间考虑是不是自己妆花了 / 拉链没拉 / 衣服穿反了', abs: 0, rit: 1, unc: 0 },
      { text: '社恐犯了，连忙掏出手机假装回消息', abs: 0, rit: 0, unc: 0 },
      { text: '主动打招呼：「好多人啊~」', abs: 1, rit: 0, unc: 0 },
    ],
  },

  // 15–20 行动
  {
    id: 'q9',
    kind: 'main',
    dimension: 'action',
    text: '截止日期砸脸上，你：',
    options: [
      { text: '立刻开干，边做边改', pole: 'A' },
      { text: '先排个序，再稳稳推进', pole: 'S' },
      { text: '先缓缓，大不了明天是新的一天', pole: 'G' },
    ],
  },
  {
    id: 'q10',
    kind: 'main',
    dimension: 'action',
    text: '出门旅行，你是：',
    options: [
      { text: '到了再说，腿比攻略快', pole: 'A' },
      { text: '酒店景点先订好，再定个攻略', pole: 'S' },
      { text: '想去哪去哪，遇到啥算啥', pole: 'G' },
    ],
  },
  {
    id: 'q3e',
    kind: 'main',
    dimension: 'action',
    tag: 'emotion-romance',
    text: '在盲盒店闲逛时，看到一款有你喜欢的模型的系列，你更可能会?',
    options: [
      { text: '先买一个，当场拆开看看是啥', pole: 'A' },
      { text: '拿起多个比对重量手感，上网搜索选盒攻略', pole: 'S' },
      { text: '不着急，模型拿着怪麻烦的，以后再说吧', pole: 'G' },
    ],
  },
  {
    id: 'q11',
    kind: 'main',
    dimension: 'action',
    text: '学习新技能时：',
    options: [
      { text: '管他呢，先用一下试试', pole: 'A' },
      { text: '不行我得看看教程先', pole: 'S' },
      { text: '想学时再学，不想学先放一边', pole: 'G' },
    ],
  },
  {
    id: 'q12',
    kind: 'main',
    dimension: 'action',
    text: '计划突然黄了，你？',
    options: [
      { text: '秒换 Plan B，马上开干', pole: 'A' },
      { text: '骂两句，再把节奏拢回来', pole: 'S' },
      { text: '行吧，就当送的支线任务', pole: 'G' },
    ],
  },
  {
    id: 'q3f',
    kind: 'main',
    dimension: 'action',
    text: '收到新快递，你会?',
    options: [
      { text: '马上打开看看', pole: 'A' },
      { text: '先看看快递面单，想想这是什么', pole: 'S' },
      { text: '先放着，闲下来时再开', pole: 'G' },
    ],
  },

  // 21 VOID-2
  {
    id: 'void2',
    kind: 'void',
    text: '意大利面应该拌多少号混凝土？',
    options: [
      { text: '52 号' },
      { text: '赛尔号' },
      { text: '营销号' },
      { text: '蒋介石' },
    ],
  },

  // 22–27 社交
  {
    id: 'q13',
    kind: 'main',
    dimension: 'social',
    text: '陌生聚会里，你更像：',
    options: [
      { text: '先开口暖场的那个', pole: 'L' },
      { text: '找两三个能聊的搭子待着', pole: 'C' },
      { text: '角落摸鱼，手机才是真朋友', pole: 'O' },
    ],
  },
  {
    id: 'q14',
    kind: 'main',
    dimension: 'social',
    text: '小组作业，你通常是：',
    options: [
      { text: '定方向、催进度的人', pole: 'L' },
      { text: '一起干活，跟大家对齐', pole: 'C' },
      { text: '自己那份做好就行，少开会', pole: 'O' },
    ],
  },
  {
    id: 'q4e',
    kind: 'main',
    dimension: 'social',
    tag: 'emotion-romance',
    text: '和一群朋友溜达时，你通常是?',
    options: [
      { text: '走在最前面，看导航带路的人', pole: 'L' },
      { text: '在人群中唠嗑的人', pole: 'C' },
      { text: '在边上或者后面独自走路的人', pole: 'O' },
    ],
  },
  {
    id: 'q15',
    kind: 'main',
    dimension: 'social',
    text: '朋友遇到麻烦，你更常：',
    options: [
      { text: '直接上手帮他搞定', pole: 'L' },
      { text: '一起想办法', pole: 'C' },
      { text: '「需要再说」，不擅自冲进去', pole: 'O' },
    ],
  },
  {
    id: 'q16',
    kind: 'main',
    dimension: 'social',
    text: '新认识一个人，你通常：',
    options: [
      { text: '很快就熟到能互损', pole: 'L' },
      { text: '慢慢来往，顺成搭子', pole: 'C' },
      { text: '礼貌点头，缘分看天', pole: 'O' },
    ],
  },
  {
    id: 'q4f',
    kind: 'main',
    dimension: 'social',
    text: '两个好朋友吵架，都找你诉苦，你最可能是？',
    options: [
      { text: '你俩都听我的!这事你哪里不对...ta哪里不对...', pole: 'L' },
      { text: '吵归吵，你俩都是我的好朋友，最后必须和好', pole: 'C' },
      { text: '不想当判官，能躲就躲', pole: 'O' },
    ],
  },

  // 28 H2
  {
    id: 'h2',
    kind: 'hidden',
    text: '你做完一件事后会？',
    options: [
      { text: '保存、拍照，或者再确认一遍', abs: 0, rit: 2, unc: 0 },
      { text: '做完就做完咯，没啥稀奇的', abs: 0, rit: 0, unc: 1 },
      { text: '回过神发现已经在做下一件事', abs: 1, rit: 0, unc: 0 },
      { text: '在待办里打个勾，才算真正结束', abs: 0, rit: 1, unc: 0 },
    ],
  },

  // 29 H3
  {
    id: 'h3',
    kind: 'hidden',
    text: '你死了，阎王说搞错了，让你先随便投个胎凑合几年。他给你几个选择：',
    options: [
      {
        text: '投成一把挂在古董店墙上的剑，从来不卖。每个客人询问时店主都指着你说：“那是镇店之宝，不报价。”其实你只是把普通的剑，店主在唬人，你知道，但你得配合。',
        abs: 0,
        rit: 0,
        unc: 2,
      },
      {
        text: '投成一座深山里的土地公像，村里老人每月初一十五来上香，把家长里短说给你听。你不能回话，但他们走后，山里会起一阵风。',
        abs: 0,
        rit: 1,
        unc: 0,
      },
      {
        text: '投成一个“确认删除”弹窗，每次有人要删东西你就蹦出来问“确定吗”。大部分人选“是”，但有一个人在你面前停了三分钟，最后按了“取消”，你替他高兴了很久。',
        abs: 1,
        rit: 0,
        unc: 0,
      },
      {
        text: '投成一句从来没被搜索过的关键词，躺在搜索引擎的数据库最深处。有一天有人打错了一个字，触发到了你，你跳出来一个结果，那个人看了一眼说“不是我要找的”，但把你记住了。',
        abs: 1,
        rit: 1,
        unc: 0,
      },
      {
        text: '投成一个理发店的镜子，照过无数个人。有个人剪完头发看着你愣了一下，说“我好像长得像我爸了”。你什么都记得，但从不开口。',
        abs: 0,
        rit: 0,
        unc: 0,
      },
    ],
  },

  // 30 VOID-3
  {
    id: 'void3',
    kind: 'void',
    text: '如果最后的测试结果是一根软软糯糯的美丽的猪大肠，你会有什么反应？',
    options: [
      { text: '我靠！我终于实现变成猪大肠的愿望了！' },
      { text: '重生之我是美丽的猪大肠' },
      { text: '突然好馋……' },
      { text: '什么鬼啊！我才不要！' },
    ],
  },
];
