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
    name: '满屏弹幕',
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
    quote: '七上八下，刚刚好。',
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
      '最好的那口默认归你。不是你争，是宇宙偶尔会把最甜的一勺舀给你。',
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
      '事已至此，先睡。你对争执的终极答案通常是撤退，再撤退进梦里。',
    hiddenBias: { abs: 1, rit: 0, unc: 0 },
  },
  crush: {
    id: 'crush',
    code: 'M-F-S-L',
    emoji: '💘',
    name: 'Crush',
    tag: '氛围制造机',
    quote: '今天的副本：别人的 Crush。',
    blurb:
      '你不办事，空气会不对劲。稳稳地坐在场中央，让别人的心率自己加班。',
    hiddenBias: { abs: 0, rit: 1, unc: 0 },
  },
  yyds: {
    id: 'yyds',
    code: 'E-R-S-L',
    emoji: '⭐',
    name: 'YYDS',
    tag: '六边形战士',
    quote: '我靠，这真 YYDS。',
    blurb:
      '外放、清醒、能带队。你像说明书里的「推荐配置」，偶尔让人想骂一句真的 YYDS。',
    hiddenBias: { abs: 0, rit: 1, unc: 0 },
  },
  flower: {
    id: 'flower',
    code: 'I-F-S-C',
    emoji: '🌸',
    name: '花开富贵',
    tag: '人生前辈',
    quote: '花开的时候，你就来看我。',
    blurb:
      '话少心软，来日方长。你不赶热闹，却在该开花的时候准时盛开。',
    hiddenBias: { abs: 0, rit: 2, unc: 0 },
  },
  dayun: {
    id: 'dayun',
    code: 'E-N-A-O',
    emoji: '🚛',
    name: '大运',
    tag: '横冲直撞派',
    quote: '撞大运了！',
    blurb:
      '油门比方向盘重要。路线可议，速度免谈，撞出一条自己的大运。',
    hiddenBias: { abs: 1, rit: 0, unc: 2 },
  },
  bubbletea: {
    id: 'bubbletea',
    code: 'E-F-A-L',
    emoji: '🧋',
    name: 'QQㄋㄟㄋㄟ好喝到咩噗茶',
    tag: '快乐小孩',
    quote: '我们店里没有卖珍珠奶茶。',
    blurb:
      '情绪外放，天然要围观。你是菜单上最吵也最好喝的那一行——哪怕店员说没有。',
    hiddenBias: { abs: 1, rit: 0, unc: 0 },
  },
  hard_to_say: {
    id: 'hard_to_say',
    code: 'I-R-S-O',
    emoji: '🤔',
    name: '这很难评',
    tag: '理性观察员',
    quote: '我准备了两套说辞。',
    blurb:
      '两套说辞，先不站队。你看戏比下场快，评价比表态稳。',
    hiddenBias: { abs: 0, rit: 1, unc: 0 },
  },
  yabi: {
    id: 'yabi',
    code: 'E-N-G-L',
    emoji: '🤪',
    name: '亚比囧囧囧',
    tag: '抽象艺术家',
    quote: '我的脑回路可能没有出口。',
    blurb:
      '能带队，往抽象里开。你的脑回路像施工中的立交桥，别人跟着走也会迷路，但很刺激。',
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
      '配方不改，独门独户。你有自己的规矩，像一碗不肯随便加减料的牛肉面。',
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
      '矛盾闭环，我很自洽。你能把两件看起来打架的事炒成一道菜，还问要不要蘸酱。',
    hiddenBias: { abs: 1, rit: 0, unc: 2 },
  },
  thanks: {
    id: 'thanks',
    code: 'M-R-S-C',
    emoji: '📽️',
    name: 'PPT最后一页的谢谢观看',
    tag: '完美收尾者',
    quote: '汇报人：谢谢观看！',
    blurb:
      '开场随意，结尾必须干净。你擅长把事情收到一个句号，再礼貌地说谢谢观看。',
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
      '允许撤回是基本人权。你做事可以，但请保留撤销键，人生也值得多几个存档点。',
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
      '转三圈也不放弃。你找起点的毅力，够写进说明书的故障排除章节。',
    hiddenBias: { abs: 0, rit: 1, unc: 1 },
  },
  fishball: {
    id: 'fishball',
    code: 'E-N-G-O',
    emoji: '🍜',
    name: '鱼丸粗面',
    tag: '反套路玩家',
    quote: '不要鱼丸不要面。',
    blurb:
      '规则给我，我不按那个走。你点单的方式本身就是一种人格声明。',
    hiddenBias: { abs: 2, rit: 0, unc: 2 },
  },
  usb: {
    id: 'usb',
    code: 'I-N-A-O',
    emoji: '🔌',
    name: '反面USB',
    tag: '倔强挑战者',
    quote: '插了三次为什么还是反的？',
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
      '四维都挺平衡，系统懒得给你贴更奇怪的标签。恭喜，你是个人——在这个测试里，这反而稀有。',
    hiddenBias: { abs: 0, rit: 0, unc: 0 },
  },
};

export const PERSONA_BY_CODE = Object.fromEntries(
  Object.values(PERSONAS)
    .filter((p) => p.code)
    .map((p) => [p.code, p.id]),
);

/**
 * 卷面顺序：主测1-4 → VOID-1 → 主测5-8 → H1 → 主测9-12 → VOID-2 → 主测13-16 → H2 → H3 → VOID-3
 * answers 数组按此顺序，值为选项 index 0-based
 */
export const QUESTIONS = [
  // 1-4 energy
  {
    id: 'q1',
    kind: 'main',
    dimension: 'energy',
    text: '突然多出整整一天空白时间，你？',
    options: [
      { text: '约人出门，把日子弄响一点', pole: 'E' },
      { text: '看状态：能浪浪，能窝窝', pole: 'M' },
      { text: '这段电量只给自己', pole: 'I' },
    ],
  },
  {
    id: 'q2',
    kind: 'main',
    dimension: 'energy',
    text: '群里突然@所有人，你？',
    options: [
      { text: '已在输出表情包或长语音', pole: 'E' },
      { text: '先看别人怎么回再出手', pole: 'M' },
      { text: '已读。世界与我无关', pole: 'I' },
    ],
  },
  {
    id: 'q3',
    kind: 'main',
    dimension: 'energy',
    text: '朋友说「出来浪」，你第一反应？',
    options: [
      { text: '在哪集合', pole: 'E' },
      { text: '啥局？累不累？有饭吗', pole: 'M' },
      { text: '精神支持，人在家里', pole: 'I' },
    ],
  },
  {
    id: 'q4',
    kind: 'main',
    dimension: 'energy',
    text: '你更受不了哪种消耗？',
    options: [
      { text: '太安静，像人生在缓冲', pole: 'E' },
      { text: '节奏乱，忽冷忽热', pole: 'M' },
      { text: '被迫营业、被迫社交', pole: 'I' },
    ],
  },
  // VOID-1
  {
    id: 'void1',
    kind: 'void',
    text: '这道题没有题目，请盲选：',
    options: [
      { text: '选什么好呢？要不选 A？' },
      { text: '仔细想想可能 B 也行吧？' },
      { text: '选 C 的概率为 25%' },
      { text: '都考虑到这了，就选 D 吧！' },
    ],
  },
  // 5-8 thinking
  {
    id: 'q5',
    kind: 'main',
    dimension: 'thinking',
    text: '朋友说「我有个想法」，你回：',
    options: [
      { text: '具体怎么做？坑在哪？', pole: 'R' },
      { text: '你很兴奋嘛，说说看', pole: 'F' },
      { text: '说，我帮你变得更奇怪', pole: 'N' },
    ],
  },
  {
    id: 'q6',
    kind: 'main',
    dimension: 'thinking',
    text: '看到「自动翻面煎蛋机」，你：',
    options: [
      { text: '真省事吗？值得买吗？', pole: 'R' },
      { text: '挺可爱，有点想支持', pole: 'F' },
      { text: '弱，我能设计更离谱的', pole: 'N' },
    ],
  },
  {
    id: 'q7',
    kind: 'main',
    dimension: 'thinking',
    text: '和别人意见不合时，你更常：',
    options: [
      { text: '把逻辑摊开讲清楚', pole: 'R' },
      { text: '先顾对面的心情', pole: 'F' },
      { text: '甩出第三种歪方案', pole: 'N' },
    ],
  },
  {
    id: 'q8',
    kind: 'main',
    dimension: 'thinking',
    text: '买东西时最容易被啥拿下？',
    options: [
      { text: '参数、评测、性价比', pole: 'R' },
      { text: '第一眼感觉 / 情绪价值', pole: 'F' },
      { text: '没见过，说不清但想试', pole: 'N' },
    ],
  },
  // H1
  {
    id: 'h1',
    kind: 'hidden',
    text: '电梯到了你要的楼层，门开了，里面所有人同时看向你，又同时不说话。你？',
    options: [
      { text: '也盯回去，并在脑内给他们每人起一个离谱外号', abs: 2, rit: 0, unc: 0 },
      { text: '先分析：是不是我鞋很怪 / 门开错了 / 集体表演艺术', abs: 0, rit: 1, unc: 0 },
      { text: '掏手机，眼神死，当自己是空气的亲戚', abs: 0, rit: 0, unc: 0 },
      { text: '主动开口整活：「今天这电梯挺热闹的啊」', abs: 1, rit: 0, unc: 0 },
    ],
  },
  // 9-12 action
  {
    id: 'q9',
    kind: 'main',
    dimension: 'action',
    text: '截止日期砸脸上，你：',
    options: [
      { text: '立刻开干，边做边改', pole: 'A' },
      { text: '重排优先级，再推进', pole: 'S' },
      { text: '先缓缓，明天也是新的一天', pole: 'G' },
    ],
  },
  {
    id: 'q10',
    kind: 'main',
    dimension: 'action',
    text: '出门旅行，你是：',
    options: [
      { text: '到了再说，腿比计划快', pole: 'A' },
      { text: '关键点订好，细节可调', pole: 'S' },
      { text: '人在旅途，地图是装饰', pole: 'G' },
    ],
  },
  {
    id: 'q11',
    kind: 'main',
    dimension: 'action',
    text: '学新技能时：',
    options: [
      { text: '直接上手撞', pole: 'A' },
      { text: '教程过一遍再练', pole: 'S' },
      { text: '兴趣在就学，不在就散', pole: 'G' },
    ],
  },
  {
    id: 'q12',
    kind: 'main',
    dimension: 'action',
    text: '计划被临时打乱，你：',
    options: [
      { text: '马上另起一版行动', pole: 'A' },
      { text: '有点烦，但能收束', pole: 'S' },
      { text: '顺了，当赠送支线', pole: 'G' },
    ],
  },
  // VOID-2
  {
    id: 'void2',
    kind: 'void',
    text: '意大利面应该拌多少号混凝土？',
    options: [
      { text: '52 号' },
      { text: '赛尔号' },
      { text: '兄弟扫个号' },
      { text: '蒋介石' },
    ],
  },
  // 13-16 social
  {
    id: 'q13',
    kind: 'main',
    dimension: 'social',
    text: '陌生聚会里，你更像：',
    options: [
      { text: '先开口，场子我来暖', pole: 'L' },
      { text: '找两三个能聊的搭伙', pole: 'C' },
      { text: '角落观察员 / 刷手机', pole: 'O' },
    ],
  },
  {
    id: 'q14',
    kind: 'main',
    dimension: 'social',
    text: '小组作业，你天然位置是：',
    options: [
      { text: '定方向、催进度', pole: 'L' },
      { text: '认领一块，和其他人对齐', pole: 'C' },
      { text: '自己那份交差，少开会', pole: 'O' },
    ],
  },
  {
    id: 'q15',
    kind: 'main',
    dimension: 'social',
    text: '朋友遇事，你更常：',
    options: [
      { text: '直接上手帮他搞定', pole: 'L' },
      { text: '陪着商量，一起扛', pole: 'C' },
      { text: '「需要再说」，不擅自闯入', pole: 'O' },
    ],
  },
  {
    id: 'q16',
    kind: 'main',
    dimension: 'social',
    text: '新认识的人，你通常：',
    options: [
      { text: '很快推到「挺熟」', pole: 'L' },
      { text: '慢慢来往成搭子', pole: 'C' },
      { text: '礼貌距离，缘分靠天', pole: 'O' },
    ],
  },
  // H2
  {
    id: 'h2',
    kind: 'hidden',
    text: '你刚做完一件小事（交作业 / 拆快递 / 刷完这题），结束的方式更像？',
    options: [
      { text: '必须有个收尾：保存、拍照、谢谢观看、或者再确认一遍', abs: 0, rit: 2, unc: 0 },
      { text: '做完就做完，结束是资本家编的', abs: 0, rit: 0, unc: 1 },
      { text: '回过神来才发现自己已经在干下一件毫无关联的事', abs: 1, rit: 0, unc: 0 },
      { text: '按惯例走完流程，不额外发挥', abs: 0, rit: 1, unc: 0 },
    ],
  },
  // H3
  {
    id: 'h3',
    kind: 'hidden',
    text: '新玩意到手，说明书就摊在旁边。你？',
    options: [
      { text: '说明书是什么？先插上 / 先点开 / 先按那个最大的键', abs: 0, rit: 0, unc: 2 },
      { text: '至少翻到「安全注意事项」再动手', abs: 0, rit: 1, unc: 0 },
      { text: '说明书倒着翻，专门找有没有隐藏彩蛋页', abs: 1, rit: 0, unc: 0 },
      { text: '先发给会用的朋友：「这个怎么开」', abs: 0, rit: 0, unc: 0 },
    ],
  },
  // VOID-3 last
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
