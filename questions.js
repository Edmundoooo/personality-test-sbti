// 题目库 - 31道完整题目
const questions = [
    {
        id: 1,
        question: "在团队项目中，你更倾向于：",
        options: [
            { text: "主动承担领导角色，协调大家", dimensions: { "领导力": 3, "外向": 2 } },
            { text: "专注于自己的任务部分", dimensions: { "专注力": 2, "内向": 2 } },
            { text: "积极参与讨论但不主导", dimensions: { "协作": 2, "外向": 1 } }
        ]
    },
    {
        id: 2,
        question: "面对突发问题时，你的第一反应是：",
        options: [
            { text: "立刻采取行动解决", dimensions: { "行动力": 3, "冒险": 1 } },
            { text: "先冷静分析再决策", dimensions: { "理性": 3, "谨慎": 2 } },
            { text: "寻求他人建议", dimensions: { "协作": 2, "谨慎": 1 } }
        ]
    },
    {
        id: 3,
        question: "周末你更喜欢：",
        options: [
            { text: "约朋友聚会、社交活动", dimensions: { "外向": 3, "社交": 2 } },
            { text: "独自在家看书、看电影", dimensions: { "内向": 3, "独立": 2 } },
            { text: "做自己的兴趣项目", dimensions: { "专注力": 2, "创造力": 2 } }
        ]
    },
    {
        id: 4,
        question: "在工作中遇到困难时，你会：",
        options: [
            { text: "主动向同事或领导求助", dimensions: { "协作": 2, "外向": 1 } },
            { text: "自己研究解决方案", dimensions: { "独立": 3, "专注力": 2 } },
            { text: "先尝试自己解决，实在不行再求助", dimensions: { "独立": 2, "理性": 2 } }
        ]
    },
    {
        id: 5,
        question: "对于新事物，你的态度是：",
        options: [
            { text: "充满好奇，迫不及待尝试", dimensions: { "好奇心": 3, "冒险": 2 } },
            { text: "谨慎观望，等别人试过再说", dimensions: { "谨慎": 3, "务实": 2 } },
            { text: "看情况，有价值的才尝试", dimensions: { "理性": 2, "务实": 2 } }
        ]
    },
    {
        id: 6,
        question: "朋友向你倾诉烦恼，你会：",
        options: [
            { text: "认真倾听，给予情感支持", dimensions: { "同理心": 3, "协作": 1 } },
            { text: "帮Ta分析问题，提供解决方案", dimensions: { "理性": 3, "领导力": 1 } },
            { text: "鼓励Ta自己想办法", dimensions: { "独立": 2, "务实": 1 } }
        ]
    },
    {
        id: 7,
        question: "你的房间/办公桌通常是：",
        options: [
            { text: "整整齐齐，一尘不染", dimensions: { "谨慎": 2, "务实": 2 } },
            { text: "看起来乱，但我知道东西在哪", dimensions: { "创造力": 2, "独立": 1 } },
            { text: "随性而为，想收拾就收拾", dimensions: { "冒险": 1, "内向": 1 } }
        ]
    },
    {
        id: 8,
        question: "做决定时，你更依赖：",
        options: [
            { text: "数据和事实", dimensions: { "理性": 3, "谨慎": 1 } },
            { text: "直觉和经验", dimensions: { "冒险": 2, "创造力": 2 } },
            { text: "他人的意见", dimensions: { "协作": 2, "同理心": 1 } }
        ]
    },
    {
        id: 9,
        question: "你更喜欢哪种学习方式？",
        options: [
            { text: "看书、看文档，自学成才", dimensions: { "独立": 3, "专注力": 2 } },
            { text: "上课、听讲座，跟老师学", dimensions: { "协作": 2, "务实": 1 } },
            { text: "边做边学，实践出真知", dimensions: { "行动力": 3, "冒险": 1 } }
        ]
    },
    {
        id: 10,
        question: "在陌生的聚会上，你会：",
        options: [
            { text: "主动跟大家打招呼聊天", dimensions: { "外向": 3, "社交": 2 } },
            { text: "找个角落安静待着", dimensions: { "内向": 3, "独立": 1 } },
            { text: "跟认识的人呆在一起", dimensions: { "谨慎": 2, "协作": 1 } }
        ]
    },
    {
        id: 11,
        question: "你对计划的态度是：",
        options: [
            { text: "喜欢详细规划，按计划执行", dimensions: { "谨慎": 3, "务实": 2 } },
            { text: "有大致方向，随机应变", dimensions: { "冒险": 2, "创造力": 2 } },
            { text: "不做计划，走一步看一步", dimensions: { "冒险": 3, "独立": 1 } }
        ]
    },
    {
        id: 12,
        question: "如果可以选择，你更想：",
        options: [
            { text: "做管理者，带领团队", dimensions: { "领导力": 3, "外向": 2 } },
            { text: "做专家，深耕专业", dimensions: { "专注力": 3, "独立": 2 } },
            { text: "做自由职业者，自由支配时间", dimensions: { "独立": 3, "冒险": 2 } }
        ]
    },
    {
        id: 13,
        question: "你对批评的反应是：",
        options: [
            { text: "虚心接受，认真改进", dimensions: { "理性": 2, "务实": 2 } },
            { text: "先消化情绪，再思考对错", dimensions: { "同理心": 2, "谨慎": 1 } },
            { text: "不太在意，按自己想法来", dimensions: { "独立": 3, "冒险": 1 } }
        ]
    },
    {
        id: 14,
        question: "你的时间观念是：",
        options: [
            { text: "严格守时，提前到达", dimensions: { "谨慎": 3, "务实": 1 } },
            { text: "尽量准时，偶尔会迟到", dimensions: { "理性": 1, "协作": 1 } },
            { text: "时间只是参考，差不多就行", dimensions: { "冒险": 2, "独立": 1 } }
        ]
    },
    {
        id: 15,
        question: "你更擅长：",
        options: [
            { text: "发现问题", dimensions: { "理性": 2, "好奇心": 2 } },
            { text: "解决问题", dimensions: { "行动力": 3, "务实": 2 } },
            { text: "预防问题", dimensions: { "谨慎": 3, "专注力": 1 } }
        ]
    },
    {
        id: 16,
        question: "面对冲突，你倾向于：",
        options: [
            { text: "直面解决，把话说开", dimensions: { "领导力": 2, "外向": 2 } },
            { text: "避免冲突，息事宁人", dimensions: { "同理心": 2, "谨慎": 2 } },
            { text: "冷处理，让时间解决", dimensions: { "内向": 2, "独立": 1 } }
        ]
    },
    {
        id: 17,
        question: "你对失败的看法是：",
        options: [
            { text: "是成长的机会", dimensions: { "好奇心": 2, "行动力": 2 } },
            { text: "需要认真反思避免重蹈覆辙", dimensions: { "理性": 3, "谨慎": 2 } },
            { text: "是常态，不必太在意", dimensions: { "冒险": 2, "独立": 1 } }
        ]
    },
    {
        id: 18,
        question: "你更喜欢：",
        options: [
            { text: "稳定的工作和收入", dimensions: { "务实": 3, "谨慎": 2 } },
            { text: "有挑战的工作和成长", dimensions: { "冒险": 3, "好奇心": 2 } },
            { text: "自由的工作和生活", dimensions: { "独立": 3, "创造力": 1 } }
        ]
    },
    {
        id: 19,
        question: "在压力下，你会：",
        options: [
            { text: "越战越勇，爆发潜力", dimensions: { "行动力": 3, "领导力": 1 } },
            { text: "保持冷静，理性应对", dimensions: { "理性": 3, "谨慎": 1 } },
            { text: "感到焦虑，需要缓冲", dimensions: { "同理心": 2, "内向": 2 } }
        ]
    },
    {
        id: 20,
        question: "你对金钱的态度是：",
        options: [
            { text: "精打细算，存钱为主", dimensions: { "务实": 3, "谨慎": 2 } },
            { text: "该花就花，该省就省", dimensions: { "理性": 2, "务实": 1 } },
            { text: "及时行乐，钱能再赚", dimensions: { "冒险": 2, "外向": 1 } }
        ]
    },
    {
        id: 21,
        question: "你更相信：",
        options: [
            { text: "努力就会有回报", dimensions: { "行动力": 2, "务实": 2 } },
            { text: "天赋决定上限", dimensions: { "理性": 2, "独立": 1 } },
            { text: "运气和机遇很重要", dimensions: { "冒险": 2, "好奇心": 1 } }
        ]
    },
    {
        id: 22,
        question: "你的社交圈：",
        options: [
            { text: "人很多，但不够深入", dimensions: { "外向": 3, "社交": 2 } },
            { text: "人不多，但关系很深", dimensions: { "内向": 3, "同理心": 2 } },
            { text: "随缘，来去自由", dimensions: { "独立": 2, "冒险": 1 } }
        ]
    },
    {
        id: 23,
        question: "你对规则的态度是：",
        options: [
            { text: "规则是用来遵守的", dimensions: { "务实": 3, "谨慎": 2 } },
            { text: "规则是用来突破的", dimensions: { "冒险": 3, "创造力": 2 } },
            { text: "合理的就遵守，不合理的就质疑", dimensions: { "理性": 3, "独立": 1 } }
        ]
    },
    {
        id: 24,
        question: "你更容易被什么打动？",
        options: [
            { text: "情感和故事", dimensions: { "同理心": 3, "外向": 1 } },
            { text: "逻辑和证据", dimensions: { "理性": 3, "专注力": 1 } },
            { text: "创意和新奇", dimensions: { "创造力": 3, "好奇心": 2 } }
        ]
    },
    {
        id: 25,
        question: "你的沟通风格是：",
        options: [
            { text: "直接了当，有话直说", dimensions: { "领导力": 2, "外向": 2 } },
            { text: "委婉含蓄，照顾情绪", dimensions: { "同理心": 3, "谨慎": 1 } },
            { text: "看人下菜碟，因人而异", dimensions: { "理性": 2, "社交": 2 } }
        ]
    },
    {
        id: 26,
        question: "你对完美主义的看法是：",
        options: [
            { text: "追求完美是应该的", dimensions: { "专注力": 3, "谨慎": 2 } },
            { text: "差不多就行，别太较真", dimensions: { "冒险": 2, "务实": 1 } },
            { text: "在重要的事上追求完美", dimensions: { "理性": 2, "务实": 2 } }
        ]
    },
    {
        id: 27,
        question: "你更享受：",
        options: [
            { text: "过程中的努力和挑战", dimensions: { "行动力": 2, "冒险": 2 } },
            { text: "结果带来的成就感", dimensions: { "领导力": 2, "务实": 2 } },
            { text: "沿途的风景和体验", dimensions: { "好奇心": 2, "创造力": 2 } }
        ]
    },
    {
        id: 28,
        question: "你对变化的态度是：",
        options: [
            { text: "拥抱变化，享受不确定性", dimensions: { "冒险": 3, "好奇心": 2 } },
            { text: "接受变化，但需要适应时间", dimensions: { "理性": 2, "谨慎": 1 } },
            { text: "抗拒变化，喜欢稳定", dimensions: { "务实": 2, "内向": 2 } }
        ]
    },
    {
        id: 29,
        question: "你对自己的期待是：",
        options: [
            { text: "成为某个领域的专家", dimensions: { "专注力": 3, "独立": 2 } },
            { text: "成为有影响力的人", dimensions: { "领导力": 3, "外向": 2 } },
            { text: "过上自己想要的生活", dimensions: { "独立": 2, "冒险": 2 } }
        ]
    },
    {
        id: 30,
        question: "你的能量来源是：",
        options: [
            { text: "与人交流互动", dimensions: { "外向": 3, "社交": 2 } },
            { text: "独处和思考", dimensions: { "内向": 3, "专注力": 2 } },
            { text: "做喜欢的事", dimensions: { "创造力": 2, "好奇心": 2 } }
        ]
    },
    {
        id: 31,
        question: "看到 Edmund 这个英文名，你的第一反应是：",
        options: [
            { text: "能直接读出来，还能想到某本法语书的主人公", dimensions: { "好奇心": 3, "专注力": 3, "博学": 5 } },
            { text: "能读，但读不准，也想不到什么", dimensions: { "务实": 2, "理性": 1 } },
            { text: "直接放弃，看着就头疼", dimensions: { "冒险": 1, "独立": 1 } }
        ]
    }
];

// 性格类型定义 - SBTI风格 + Edmund的SCHOLAR
const personalityTypes = {
    // 躺平摆烂组
    "DEAD": {
        name: "死者",
        frenchName: "Le Mort-Vivant",
        description: "精神已死，肉体上班，对世界无欲无求。",
        emoji: "💀",
        traits: ["无欲", "麻木", "摆烂"]
    },
    "MALO": {
        name: "吗喽",
        frenchName: "Le Larbin",
        description: "典型打工人，只想摆烂，拒绝内卷。",
        emoji: "🥱",
        traits: ["打工", "摆烂", "佛系"]
    },
    "SOLO": {
        name: "孤儿",
        frenchName: "L'Orphelin",
        description: "社恐晚期，独来独往，习惯一个人。",
        emoji: "🚶",
        traits: ["独行", "社恐", "孤独"]
    },
    "NPC": {
        name: "路人甲",
        frenchName: "Le Figurant",
        description: "世界背景板，没存在感，随波逐流。",
        emoji: "👤",
        traits: ["透明", "平凡", "随波"]
    },
    "WHATEVER": {
        name: "无所谓人",
        frenchName: "Le Sans-Avis",
        description: "万事随便，没主见，怎么都行。",
        emoji: "🤷",
        traits: ["随便", "无主见", "淡然"]
    },
    
    // 情绪内耗组
    "IMSB": {
        name: "自我攻击者",
        frenchName: "L'Auto-Saboteur",
        description: "遇事先怪自己，疯狂内耗，习惯性否定。",
        emoji: "😔",
        traits: ["内耗", "自责", "否定"]
    },
    "EDGE": {
        name: "边缘人",
        frenchName: "Le Marginal",
        description: "游离在群体外，孤独，不被理解。",
        emoji: "🌑",
        traits: ["边缘", "孤独", "疏离"]
    },
    "SHIT": {
        name: "狗屎人",
        frenchName: "Le Merdeux",
        description: "嘴上骂世界烂，私下默默扛下所有。",
        emoji: "💩",
        traits: ["吐槽", "承受", "硬撑"]
    },
    "CHAOS": {
        name: "混沌者",
        frenchName: "Le Chaotique",
        description: "情绪不稳定，生活一团乱，经常崩溃。",
        emoji: "🌀",
        traits: ["混乱", "崩溃", "失控"]
    },
    "CYNIC": {
        name: "愤世者",
        frenchName: "Le Cynique",
        description: "看啥都不顺眼，浑身负能量，爱吐槽。",
        emoji: "😒",
        traits: ["愤世", "吐槽", "负能量"]
    },
    
    // 社交面具组
    "FAKER": {
        name: "伪人",
        frenchName: "Le Faux-Semblant",
        description: "表面一套内心一套，社交伪装大师。",
        emoji: "🎭",
        traits: ["伪装", "表里", "面具"]
    },
    "JOKER": {
        name: "段子手",
        frenchName: "Le Blagueur",
        description: "用搞笑掩盖难过，快乐都是装的。",
        emoji: "🃏",
        traits: ["搞笑", "掩饰", "假笑"]
    },
    "CLOWN": {
        name: "小丑",
        frenchName: "Le Clown Triste",
        description: "卖力讨好别人，自己活得像个笑话。",
        emoji: "🤡",
        traits: ["讨好", "自嘲", "悲剧"]
    },
    "WITCH": {
        name: "阴阳师",
        frenchName: "Le Sorcier Sarcastique",
        description: "说话阴阳怪气，擅长暗讽，不直接撕。",
        emoji: "🧙",
        traits: ["阴阳", "暗讽", "刻薄"]
    },
    "SOCIAL": {
        name: "社牛",
        frenchName: "Le Papillon Social",
        description: "人来疯，全场焦点，社交永动机。",
        emoji: "🦋",
        traits: ["外向", "焦点", "社交"]
    },
    "AVOID": {
        name: "社恐",
        frenchName: "Le Phobique Social",
        description: "能不说话就不说话，能躲就躲。",
        emoji: "🙈",
        traits: ["社恐", "回避", "沉默"]
    },
    
    // 工具人 & 付出型
    "ATM": {
        name: "提款机",
        frenchName: "Le Distributeur",
        description: "老好人，总为别人花钱花时间，不懂拒绝。",
        emoji: "🏧",
        traits: ["付出", "好人", "不拒绝"]
    },
    "ROBOT": {
        name: "机器人",
        frenchName: "Le Robot",
        description: "没有感情的工具人，只执行任务。",
        emoji: "🤖",
        traits: ["机械", "工具", "无情"]
    },
    "MONK": {
        name: "僧人",
        frenchName: "Le Moine Zen",
        description: "看破红尘，无欲无求，心如止水。",
        emoji: "🧘",
        traits: ["禅意", "无欲", "平静"]
    },
    "BABE": {
        name: "尤物",
        frenchName: "La Merveille",
        description: "自信又自恋，觉得自己独一无二。",
        emoji: "💎",
        traits: ["自信", "自恋", "独特"]
    },
    
    // 卷王 & 控制组
    "BOSS": {
        name: "内卷王",
        frenchName: "Le Roi du Grind",
        description: "卷到极致，永不知足，自带鸡血。",
        emoji: "👑",
        traits: ["内卷", "野心", "鸡血"]
    },
    "CTRL": {
        name: "拿捏者",
        frenchName: "Le Maître du Jeu",
        description: "控场狂魔，什么都要掌控在手里。",
        emoji: "🎮",
        traits: ["控制", "掌控", "强势"]
    },
    
    // 异类 & 神秘组
    "ALIEN": {
        name: "外星人",
        frenchName: "L'Extraterrestre",
        description: "和地球人格格不入，觉得人类很奇怪。",
        emoji: "👽",
        traits: ["异类", "格格不入", "观察"]
    },
    "OBSERVER": {
        name: "观察者",
        frenchName: "L'Observateur",
        description: "沉默旁观一切，看透不说透。",
        emoji: "👁️",
        traits: ["旁观", "洞察", "沉默"]
    },
    "PHANTOM": {
        name: "幻影者",
        frenchName: "Le Fantôme",
        description: "存在感极低，忽隐忽现，像不存在。",
        emoji: "👻",
        traits: ["隐形", "幽灵", "低存在"]
    },
    "VAMP": {
        name: "吸血鬼",
        frenchName: "Le Vampire",
        description: "熬夜冠军，昼伏夜出，吸光身边人能量。",
        emoji: "🧛",
        traits: ["熬夜", "夜行", "吸能量"]
    },
    "DRUNK": {
        name: "酒鬼",
        frenchName: "L'Ivrogne Philosophe",
        description: "靠酒精麻痹自己，活得混沌又清醒。",
        emoji: "🍺",
        traits: ["酒精", "麻痹", "清醒"]
    },
    
    // Edmund的特殊类型
    "SCHOLAR": {
        name: "博学的吗喽",
        frenchName: "Le Rat de Bibliothèque",
        description: "你是一个真正的知识分子，对文学、历史、语言有着深厚的积累。你不仅读过书，还记得住；不仅认得字，还能联想到背后的故事。你的博学让你在任何话题中都能侃侃而谈，但有时也可能显得有些书呆子气。记住，知识的意义不只在于积累，更在于分享和应用。",
        emoji: "📚",
        traits: ["博学", "记忆力", "联想力", "文化底蕴"]
    }
};

// 维度定义
const dimensions = [
    "领导力", "外向", "专注力", "内向", "理性", 
    "行动力", "协作", "独立", "好奇心", "谨慎",
    "社交", "创造力", "冒险", "务实", "同理心", "博学"
];
