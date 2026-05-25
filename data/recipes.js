// 食谱数据库
const RECIPES = [
  // ========== 家常菜 ==========
  {
    id: 'tomato-egg',
    name: '番茄炒蛋',
    category: 'daily',
    difficulty: 1,
    cookTime: '15分钟',
    servings: '2-3人',
    description: '国民家常菜，酸甜开胃，零失败',
    image: '',
    ingredients: [
      { name: '番茄', perPerson: '1个' },
      { name: '鸡蛋', perPerson: '1个' },
      { name: '葱', total: '2根' },
      { name: '盐', total: '1/2小勺' },
      { name: '白糖', total: '1小勺' },
      { name: '食用油', total: '2勺' }
    ],
    prepSteps: [
      { step: 1, content: '番茄洗净，顶部划十字，开水烫一下去皮，切小块' },
      { step: 2, content: '鸡蛋打入碗中，加少许盐打散' },
      { step: 3, content: '葱切葱花' }
    ],
    cookSteps: [
      { step: 1, action: '炒鸡蛋', content: '热锅倒油，油热后倒入蛋液，中火炒至凝固，盛出备用', timer: { seconds: 60, label: '炒鸡蛋' } },
      { step: 2, action: '炒番茄', content: '锅中再加少许油，倒入番茄块，中火炒出汁水', timer: { seconds: 120, label: '炒番茄出汁' } },
      { step: 3, action: '加糖', content: '加入少许白糖（提鲜去酸），翻炒均匀' },
      { step: 4, action: '合炒', content: '倒入炒好的鸡蛋，加盐调味，大火翻炒均匀', timer: { seconds: 30, label: '大火翻炒' } },
      { step: 5, action: '出锅', content: '撒上葱花，关火出锅' }
    ],
    tips: '番茄去皮后口感更好；加糖可以中和酸味，不喜欢甜的可以不放'
  },
  {
    id: 'braised-pork',
    name: '红烧肉',
    category: 'daily',
    difficulty: 2,
    cookTime: '60分钟',
    servings: '3-4人',
    description: '肥而不腻，入口即化，宴客必备硬菜',
    image: '',
    ingredients: [
      { name: '五花肉', perPerson: '250g' },
      { name: '姜', total: '5片' },
      { name: '葱', total: '2根' },
      { name: '冰糖', total: '1小把' },
      { name: '生抽', total: '2勺' },
      { name: '老抽', total: '1勺' },
      { name: '料酒', total: '2勺' },
      { name: '八角', total: '2个' },
      { name: '桂皮', total: '1小块' },
      { name: '盐', total: '1小勺' }
    ],
    prepSteps: [
      { step: 1, content: '五花肉切成2-3厘米见方的块' },
      { step: 2, content: '姜切片，葱切段' },
      { step: 3, content: '烧一锅开水，肉块下锅焯水2分钟，捞出沥干' }
    ],
    cookSteps: [
      { step: 1, action: '炒糖色', content: '锅中放少许油，下冰糖，小火炒至焦糖色', timer: { seconds: 90, label: '炒糖色' } },
      { step: 2, action: '煸肉', content: '倒入焯好的五花肉，中火煸炒至表面微黄', timer: { seconds: 120, label: '煸肉' } },
      { step: 3, action: '加料', content: '加入姜片、葱段、八角、桂皮炒香' },
      { step: 4, action: '调味', content: '倒入料酒、生抽、老抽，翻炒均匀' },
      { step: 5, action: '炖煮', content: '加入没过肉的开水，大火烧开后转小火慢炖', timer: { seconds: 2400, label: '小火慢炖40分钟' } },
      { step: 6, action: '收汁', content: '开大火收汁，加盐调味，汤汁浓稠即可出锅', timer: { seconds: 180, label: '大火收汁' } }
    ],
    tips: '一定要用五花肉；炒糖色时火要小，不然容易苦；炖的时候用开水肉质更嫩'
  },
  {
    id: 'cola-chicken',
    name: '可乐鸡翅',
    category: 'daily',
    difficulty: 1,
    cookTime: '30分钟',
    servings: '2-3人',
    description: '甜甜的酱香，小孩大人都爱吃的经典菜',
    image: '',
    ingredients: [
      { name: '鸡中翅', perPerson: '5个' },
      { name: '可乐', total: '1罐（330ml）' },
      { name: '姜', total: '4片' },
      { name: '生抽', total: '2勺' },
      { name: '老抽', total: '半勺' },
      { name: '料酒', total: '1勺' },
      { name: '白芝麻', total: '1小撮' }
    ],
    prepSteps: [
      { step: 1, content: '鸡翅洗净，两面各划两刀方便入味' },
      { step: 2, content: '姜切片' }
    ],
    cookSteps: [
      { step: 1, action: '焯水', content: '鸡翅冷水下锅，加姜片和料酒，煮开后撇去浮沫，捞出洗净', timer: { seconds: 180, label: '焯水' } },
      { step: 2, action: '煎鸡翅', content: '锅中放少许油，中火将鸡翅两面煎至金黄', timer: { seconds: 180, label: '煎鸡翅' } },
      { step: 3, action: '加可乐', content: '倒入可乐，加入生抽、老抽、姜片，大火烧开' },
      { step: 4, action: '炖煮', content: '转中小火炖煮', timer: { seconds: 900, label: '炖煮15分钟' } },
      { step: 5, action: '收汁', content: '开大火收汁，不停翻动防止粘锅，汤汁浓稠裹住鸡翅即可', timer: { seconds: 180, label: '收汁' } },
      { step: 6, action: '装盘', content: '撒上白芝麻点缀' }
    ],
    tips: '鸡翅划刀后更入味；收汁时注意翻动，可乐含糖容易糊锅'
  },
  {
    id: 'mapo-tofu',
    name: '麻婆豆腐',
    category: 'daily',
    difficulty: 2,
    cookTime: '20分钟',
    servings: '2-3人',
    description: '麻辣鲜香，下饭神器',
    image: '',
    ingredients: [
      { name: '嫩豆腐', total: '1块（约400g）' },
      { name: '猪肉末', total: '100g' },
      { name: '豆瓣酱', total: '1勺' },
      { name: '花椒粒', total: '1小把' },
      { name: '姜', total: '3片' },
      { name: '蒜', total: '3瓣' },
      { name: '葱花', total: '2根' },
      { name: '水淀粉', total: '3勺' }
    ],
    prepSteps: [
      { step: 1, content: '豆腐切成2厘米小方块' },
      { step: 2, content: '姜蒜切末' },
      { step: 3, content: '烧一锅水，加少许盐，豆腐下锅焯1分钟，捞出备用（豆腐更嫩不易碎）' }
    ],
    cookSteps: [
      { step: 1, action: '炒花椒', content: '干锅小火炒香花椒粒，盛出碾碎备用', timer: { seconds: 60, label: '炒花椒' } },
      { step: 2, action: '炒肉末', content: '锅中倒油，下肉末炒至变色', timer: { seconds: 60, label: '炒肉末' } },
      { step: 3, action: '炒豆瓣', content: '加入豆瓣酱、姜蒜末，小火炒出红油', timer: { seconds: 60, label: '炒出红油' } },
      { step: 4, action: '煮豆腐', content: '加一碗水烧开，轻轻放入豆腐块，中火煮3分钟入味', timer: { seconds: 180, label: '煮豆腐' } },
      { step: 5, action: '勾芡', content: '淋入水淀粉，轻轻推动豆腐，汤汁变稠即可出锅' },
      { step: 6, action: '撒花椒', content: '撒上碾碎的花椒粉和葱花' }
    ],
    tips: '豆腐先用盐水焯一下不容易碎；勾芡时动作要轻，别把豆腐弄碎了'
  },
  {
    id: 'kungpao-chicken',
    name: '宫保鸡丁',
    category: 'daily',
    difficulty: 2,
    cookTime: '25分钟',
    servings: '2-3人',
    description: '酸甜微辣，鸡肉嫩滑，经典川菜',
    image: '',
    ingredients: [
      { name: '鸡胸肉', perPerson: '150g' },
      { name: '花生米', total: '50g' },
      { name: '干辣椒', total: '5-6个' },
      { name: '花椒', total: '1小把' },
      { name: '黄瓜', total: '半根' },
      { name: '葱', total: '2根' },
      { name: '姜', total: '3片' },
      { name: '蒜', total: '3瓣' },
      { name: '生抽', total: '2勺' },
      { name: '醋', total: '1勺' },
      { name: '白糖', total: '1勺' },
      { name: '淀粉', total: '1勺' }
    ],
    prepSteps: [
      { step: 1, content: '鸡胸肉切丁，加少许盐、料酒、淀粉抓匀腌制10分钟' },
      { step: 2, content: '黄瓜切丁，葱切小段，姜蒜切片' },
      { step: 3, content: '调碗汁：生抽+醋+白糖+淀粉+少许水搅匀' },
      { step: 4, content: '花生米小火炒熟备用' }
    ],
    cookSteps: [
      { step: 1, action: '滑鸡丁', content: '锅中倒油，油温五成热时下鸡丁，滑炒至变白盛出', timer: { seconds: 90, label: '滑炒鸡丁' } },
      { step: 2, action: '炒香料', content: '锅中留底油，下干辣椒、花椒、姜蒜炒香', timer: { seconds: 30, label: '炒香料' } },
      { step: 3, action: '加鸡丁', content: '倒入滑好的鸡丁和黄瓜丁，大火翻炒' },
      { step: 4, action: '加碗汁', content: '倒入调好的碗汁，快速翻炒均匀', timer: { seconds: 30, label: '翻炒' } },
      { step: 5, action: '加花生', content: '加入花生米和葱段，翻炒几下出锅' }
    ],
    tips: '鸡丁腌一下更嫩；碗汁提前调好，炒的时候手忙脚乱'
  },
  {
    id: 'yuxiang-shredded-pork',
    name: '鱼香肉丝',
    category: 'daily',
    difficulty: 2,
    cookTime: '25分钟',
    servings: '2-3人',
    description: '酸甜微辣，没有鱼却叫鱼香的川菜经典',
    image: '',
    ingredients: [
      { name: '猪里脊肉', perPerson: '150g' },
      { name: '木耳', total: '5朵' },
      { name: '胡萝卜', total: '半根' },
      { name: '青椒', total: '1个' },
      { name: '葱姜蒜', total: '各1小勺' },
      { name: '豆瓣酱', total: '1勺' },
      { name: '生抽', total: '2勺' },
      { name: '醋', total: '2勺' },
      { name: '白糖', total: '1勺' },
      { name: '淀粉', total: '1勺' }
    ],
    prepSteps: [
      { step: 1, content: '猪里脊切丝，加少许盐、料酒、淀粉抓匀腌制' },
      { step: 2, content: '木耳泡发切丝，胡萝卜和青椒切丝' },
      { step: 3, content: '调鱼香汁：生抽+醋+白糖+淀粉+少许水搅匀' },
      { step: 4, content: '葱姜蒜切末' }
    ],
    cookSteps: [
      { step: 1, action: '滑肉丝', content: '热锅凉油，下肉丝滑炒至变白盛出', timer: { seconds: 60, label: '滑肉丝' } },
      { step: 2, action: '炒豆瓣', content: '锅中底油，下豆瓣酱小火炒出红油', timer: { seconds: 30, label: '炒红油' } },
      { step: 3, action: '炒配菜', content: '下姜蒜末、胡萝卜丝、木耳丝，中火炒至断生', timer: { seconds: 90, label: '炒配菜' } },
      { step: 4, action: '合炒', content: '倒入肉丝和青椒丝，大火翻炒' },
      { step: 5, action: '加鱼香汁', content: '倒入调好的鱼香汁，快速翻炒均匀出锅' }
    ],
    tips: '鱼香汁的比例很关键：醋和糖1:1，咸味来自生抽和豆瓣酱'
  },
  {
    id: 'sweet-sour-ribs',
    name: '糖醋排骨',
    category: 'daily',
    difficulty: 2,
    cookTime: '50分钟',
    servings: '3-4人',
    description: '酸甜可口，外酥里嫩，大人小孩都爱',
    image: '',
    ingredients: [
      { name: '猪小排', perPerson: '200g' },
      { name: '姜', total: '4片' },
      { name: '料酒', total: '2勺' },
      { name: '生抽', total: '2勺' },
      { name: '醋', total: '3勺' },
      { name: '白糖', total: '3勺' },
      { name: '番茄酱', total: '1勺' },
      { name: '白芝麻', total: '1小撮' }
    ],
    prepSteps: [
      { step: 1, content: '排骨斩成小段，冷水浸泡30分钟泡出血水' },
      { step: 2, content: '烧一锅水，排骨冷水下锅，加姜片料酒焯水，撇去浮沫捞出' }
    ],
    cookSteps: [
      { step: 1, action: '煮排骨', content: '排骨放入锅中，加水没过，大火烧开转中小火煮', timer: { seconds: 1800, label: '煮排骨30分钟' } },
      { step: 2, action: '调糖醋汁', content: '碗中混合：料酒1勺+生抽2勺+醋3勺+白糖3勺+番茄酱1勺搅匀' },
      { step: 3, action: '炒排骨', content: '煮好的排骨捞出，锅中倒少许油，中火煎至两面微黄', timer: { seconds: 120, label: '煎排骨' } },
      { step: 4, action: '收汁', content: '倒入糖醋汁，加半碗煮排骨的汤，大火烧开转中火收汁', timer: { seconds: 300, label: '收汁' } },
      { step: 5, action: '出锅', content: '汤汁浓稠裹住排骨时关火，撒白芝麻' }
    ],
    tips: '煮排骨的汤留着代替清水，味道更浓郁；醋和糖比例可以按自己口味调整'
  },
  {
    id: 'twice-cooked-pork',
    name: '回锅肉',
    category: 'daily',
    difficulty: 2,
    cookTime: '35分钟',
    servings: '2-3人',
    description: '川菜之首，肉片焦香，配饭一流',
    image: '',
    ingredients: [
      { name: '五花肉', perPerson: '200g' },
      { name: '蒜苗', total: '3根' },
      { name: '青椒', total: '1个' },
      { name: '豆瓣酱', total: '1勺' },
      { name: '豆豉', total: '1小勺' },
      { name: '姜', total: '3片' },
      { name: '料酒', total: '1勺' },
      { name: '白糖', total: '1/2小勺' }
    ],
    prepSteps: [
      { step: 1, content: '五花肉整块冷水下锅，加姜片料酒，煮至筷子能插透' },
      { step: 2, content: '捞出放凉，切成薄片（约3毫米厚）' },
      { step: 3, content: '蒜苗斜切段，青椒切块' }
    ],
    cookSteps: [
      { step: 1, action: '煸肉', content: '锅不放油，下肉片中火煸炒至出油卷起、边缘微焦', timer: { seconds: 180, label: '煸肉出油' } },
      { step: 2, action: '炒豆瓣', content: '把肉推到一边，下豆瓣酱和豆豉，小火炒出红油', timer: { seconds: 30, label: '炒红油' } },
      { step: 3, action: '加配菜', content: '和肉一起翻炒均匀，下青椒和蒜苗白部分' },
      { step: 4, action: '出锅', content: '加少许白糖提鲜，下蒜苗叶部分，大火翻炒几下出锅' }
    ],
    tips: '五花肉煮到七八分熟最好切；肉片尽量切薄，越薄越香'
  },
  {
    id: 'sour-spicy-potato',
    name: '酸辣土豆丝',
    category: 'daily',
    difficulty: 1,
    cookTime: '15分钟',
    servings: '2-3人',
    description: '爽脆开胃，新手第一道拿手菜',
    image: '',
    ingredients: [
      { name: '土豆', perPerson: '1个' },
      { name: '干辣椒', total: '3-4个' },
      { name: '花椒', total: '1小勺' },
      { name: '醋', total: '2勺' },
      { name: '盐', total: '1小勺' },
      { name: '青椒', total: '半个' }
    ],
    prepSteps: [
      { step: 1, content: '土豆去皮，切成细丝（或用擦丝器）' },
      { step: 2, content: '土豆丝泡清水里洗去淀粉，换水2-3次直到水变清' },
      { step: 3, content: '青椒切丝，干辣椒剪段' }
    ],
    cookSteps: [
      { step: 1, action: '爆香', content: '热锅倒油，下花椒和干辣椒小火炒香', timer: { seconds: 30, label: '爆香' } },
      { step: 2, action: '炒土豆丝', content: '沥干土豆丝，大火下锅快速翻炒', timer: { seconds: 60, label: '大火快炒' } },
      { step: 3, action: '调味', content: '加醋翻炒，再加盐和青椒丝继续翻炒', timer: { seconds: 60, label: '调味翻炒' } },
      { step: 4, action: '出锅', content: '土豆丝断生即可出锅（全程大火，炒久了就不脆了）' }
    ],
    tips: '土豆丝多洗几遍去淀粉才脆；全程大火爆炒；醋早放更脆'
  },
  {
    id: 'egg-fried-rice',
    name: '蛋炒饭',
    category: 'daily',
    difficulty: 1,
    cookTime: '10分钟',
    servings: '1-2人',
    description: '最简单的美味，隔夜饭的华丽变身',
    image: '',
    ingredients: [
      { name: '隔夜米饭', total: '2碗' },
      { name: '鸡蛋', total: '2个' },
      { name: '葱', total: '2根' },
      { name: '盐', total: '1小勺' },
      { name: '火腿肠', total: '1根（可选）' }
    ],
    prepSteps: [
      { step: 1, content: '鸡蛋打散，加少许盐' },
      { step: 2, content: '葱切葱花，火腿肠切丁' },
      { step: 3, content: '米饭提前用勺子打散，不要有结块' }
    ],
    cookSteps: [
      { step: 1, action: '炒蛋', content: '热锅倒油，油热后倒入蛋液，快速划散', timer: { seconds: 30, label: '炒蛋' } },
      { step: 2, action: '加米饭', content: '蛋液还没完全凝固时倒入米饭，快速翻炒让每粒米都裹上蛋液', timer: { seconds: 120, label: '翻炒米饭' } },
      { step: 3, action: '加配料', content: '加入火腿肠丁翻炒，加盐调味' },
      { step: 4, action: '出锅', content: '撒上葱花，翻炒几下出锅' }
    ],
    tips: '一定要用隔夜饭或者凉透的饭；蛋液还没全凝固时下饭，才能炒出"金包银"'
  },
  // ========== 宝宝辅食 ==========
  {
    id: 'pumpkin-mash',
    name: '南瓜泥',
    category: 'baby',
    difficulty: 1,
    cookTime: '20分钟',
    servings: '1份',
    age: '6个月+',
    description: '香甜软糯，宝宝第一口辅食的首选',
    image: '',
    ingredients: [
      { name: '南瓜', total: '200g' },
      { name: '温水', total: '30ml' }
    ],
    prepSteps: [
      { step: 1, content: '南瓜去皮，去籽，切成小块' }
    ],
    cookSteps: [
      { step: 1, action: '蒸南瓜', content: '南瓜块上锅蒸', timer: { seconds: 900, label: '蒸15分钟' } },
      { step: 2, action: '研磨', content: '蒸好的南瓜用勺子压成泥，太稠可加少许温水调匀' },
      { step: 3, action: '试温', content: '搅拌散热，滴在手背试温，不烫即可喂食' }
    ],
    tips: '选老南瓜更甜；不要加糖，宝宝不吃糖；一次多做点可以冷冻分装'
  },
  {
    id: 'carrot-egg-steam',
    name: '胡萝卜蒸蛋',
    category: 'baby',
    difficulty: 1,
    cookTime: '15分钟',
    servings: '1份',
    age: '8个月+',
    description: '嫩滑如布丁，胡萝卜补充维A',
    image: '',
    ingredients: [
      { name: '鸡蛋', total: '1个' },
      { name: '胡萝卜', total: '一小段' },
      { name: '温水', total: '约50ml' }
    ],
    prepSteps: [
      { step: 1, content: '胡萝卜去皮切薄片，上锅蒸熟' },
      { step: 2, content: '蒸好的胡萝卜加少许水打成泥' },
      { step: 3, content: '鸡蛋打散，加入胡萝卜泥和温水搅匀，过滤掉泡沫' }
    ],
    cookSteps: [
      { step: 1, action: '蒸蛋', content: '蛋液盖上保鲜膜，扎几个小孔，水开后上锅蒸', timer: { seconds: 480, label: '蒸8分钟' } },
      { step: 2, action: '出锅', content: '关火焖2分钟取出，揭掉保鲜膜，放温即可' }
    ],
    tips: '蛋液过滤后更嫩；保鲜膜一定要扎孔；用温水而不是冷水蒸出来更滑'
  },
  {
    id: 'minced-pork-porridge',
    name: '肉末粥',
    category: 'baby',
    difficulty: 1,
    cookTime: '40分钟',
    servings: '1-2份',
    age: '8个月+',
    description: '软烂好消化，补充铁和蛋白质',
    image: '',
    ingredients: [
      { name: '大米', total: '30g' },
      { name: '猪里脊', total: '30g' },
      { name: '姜', total: '1片' },
      { name: '青菜叶', total: '2片' }
    ],
    prepSteps: [
      { step: 1, content: '大米淘洗干净，浸泡20分钟' },
      { step: 2, content: '猪里脊剁成肉末' },
      { step: 3, content: '青菜叶切碎' }
    ],
    cookSteps: [
      { step: 1, action: '煮粥', content: '大米加足量水，大火烧开转小火慢熬', timer: { seconds: 1800, label: '熬粥30分钟' } },
      { step: 2, action: '加肉末', content: '粥煮到软烂后，加入肉末搅散，中火煮', timer: { seconds: 300, label: '煮肉末5分钟' } },
      { step: 3, action: '加青菜', content: '加入青菜碎，煮1分钟即可关火' },
      { step: 4, action: '放温', content: '搅拌放温后喂食' }
    ],
    tips: '粥要煮到看不到完整米粒的软烂程度；肉末一定要剁碎；青菜最后放保持营养'
  },
  {
    id: 'steamed-cod',
    name: '清蒸鳕鱼',
    category: 'baby',
    difficulty: 2,
    cookTime: '15分钟',
    servings: '1份',
    age: '10个月+',
    description: '刺少肉嫩，DHA丰富，宝宝聪明餐',
    image: '',
    ingredients: [
      { name: '鳕鱼', total: '1小块（约80g）' },
      { name: '姜', total: '2片' },
      { name: '葱', total: '1小段' }
    ],
    prepSteps: [
      { step: 1, content: '鳕鱼解冻洗净，检查是否还有刺' },
      { step: 2, content: '姜切片，葱切丝' },
      { step: 3, content: '盘底铺姜片，放上鳕鱼，鱼上放葱丝' }
    ],
    cookSteps: [
      { step: 1, action: '蒸鱼', content: '水开后放入鳕鱼，大火蒸', timer: { seconds: 480, label: '蒸8分钟' } },
      { step: 2, action: '出锅', content: '倒掉盘中的水，去掉姜葱' },
      { step: 3, action: '碾碎', content: '用筷子将鱼肉碾碎，检查没有刺，放温喂食' }
    ],
    tips: '鳕鱼刺少但也要仔细检查；蒸的时间不要过长，肉会老；可以搭配胡萝卜泥一起吃'
  },
  {
    id: 'banana-pancake',
    name: '香蕉松饼',
    category: 'baby',
    difficulty: 1,
    cookTime: '20分钟',
    servings: '3-4块',
    age: '10个月+',
    description: '无糖无油，香蕉天然甜味，宝宝最爱的手指食物',
    image: '',
    ingredients: [
      { name: '熟香蕉', total: '1根' },
      { name: '鸡蛋', total: '1个' },
      { name: '低筋面粉', total: '2勺（约30g）' }
    ],
    prepSteps: [
      { step: 1, content: '香蕉用勺子压成泥' },
      { step: 2, content: '加入鸡蛋搅匀' },
      { step: 3, content: '筛入面粉，搅拌成无颗粒的面糊' }
    ],
    cookSteps: [
      { step: 1, action: '煎松饼', content: '不粘锅小火加热，舀一勺面糊倒入锅中自然摊开', timer: { seconds: 90, label: '小火煎' } },
      { step: 2, action: '翻面', content: '表面冒泡时翻面，再煎1分钟', timer: { seconds: 60, label: '煎另一面' } },
      { step: 3, action: '重复', content: '重复做完所有面糊，放至温热即可给宝宝抓着吃' }
    ],
    tips: '香蕉要选熟透的有黑点的才够甜；全程小火不然表面糊了里面没熟；不用放油'
  }
]

// ========== 地域特色菜 ==========
const REGION_RECIPES = [
  {
    id: 'twice-cooked-pork',
    name: '回锅肉',
    category: 'region',
    region: '川菜',
    difficulty: 2,
    cookTime: '35分钟',
    servings: '2-3人',
    description: '川菜之首，肉片焦香，配饭一流',
    ingredients: [
      { name: '五花肉', perPerson: '200g' }, { name: '蒜苗', total: '3根' }, { name: '青椒', total: '1个' },
      { name: '豆瓣酱', total: '1勺' }, { name: '豆豉', total: '1小勺' }, { name: '姜', total: '3片' },
      { name: '料酒', total: '1勺' }, { name: '白糖', total: '1/2小勺' }
    ],
    prepSteps: [
      { step: 1, content: '五花肉整块冷水下锅，加姜片料酒，煮至筷子能插透' },
      { step: 2, content: '捞出放凉，切成薄片（约3毫米厚）' },
      { step: 3, content: '蒜苗斜切段，青椒切块' }
    ],
    cookSteps: [
      { step: 1, action: '煸肉', content: '锅不放油，下肉片中火煸炒至出油卷起边缘微焦', timer: { seconds: 180, label: '煸肉' } },
      { step: 2, action: '炒豆瓣', content: '下豆瓣酱和豆豉，小火炒出红油', timer: { seconds: 30, label: '炒红油' } },
      { step: 3, action: '加配菜', content: '下青椒和蒜苗白部分翻炒' },
      { step: 4, action: '出锅', content: '加少许白糖，下蒜苗叶，大火翻炒几下出锅' }
    ],
    tips: '五花肉煮到七八分熟最好切'
  },
  {
    id: 'gongpao-chicken',
    name: '宫保鸡丁',
    category: 'region',
    region: '川菜',
    difficulty: 2,
    cookTime: '25分钟',
    servings: '2-3人',
    description: '酸甜微辣，鸡肉嫩滑',
    ingredients: [
      { name: '鸡胸肉', perPerson: '150g' }, { name: '花生米', total: '50g' }, { name: '干辣椒', total: '5-6个' },
      { name: '花椒', total: '1小把' }, { name: '黄瓜', total: '半根' }, { name: '葱', total: '2根' },
      { name: '姜', total: '3片' }, { name: '蒜', total: '3瓣' }, { name: '生抽', total: '2勺' },
      { name: '醋', total: '1勺' }, { name: '白糖', total: '1勺' }, { name: '淀粉', total: '1勺' }
    ],
    prepSteps: [
      { step: 1, content: '鸡胸肉切丁，加少许盐、料酒、淀粉抓匀腌制10分钟' },
      { step: 2, content: '黄瓜切丁，葱切小段，姜蒜切片' },
      { step: 3, content: '调碗汁：生抽+醋+白糖+淀粉+少许水搅匀' },
      { step: 4, content: '花生米小火炒熟备用' }
    ],
    cookSteps: [
      { step: 1, action: '滑鸡丁', content: '油温五成热时下鸡丁，滑炒至变白盛出', timer: { seconds: 90, label: '滑鸡丁' } },
      { step: 2, action: '炒香料', content: '下干辣椒、花椒、姜蒜炒香', timer: { seconds: 30, label: '炒香料' } },
      { step: 3, action: '合炒', content: '倒入鸡丁和黄瓜丁，大火翻炒' },
      { step: 4, action: '加碗汁', content: '倒入碗汁快速翻炒均匀', timer: { seconds: 30, label: '翻炒' } },
      { step: 5, action: '加花生', content: '加入花生米和葱段翻炒出锅' }
    ],
    tips: '鸡丁腌一下更嫩'
  },
  {
    id: 'yuxiang-shredded-pork',
    name: '鱼香肉丝',
    category: 'region',
    region: '川菜',
    difficulty: 2,
    cookTime: '25分钟',
    servings: '2-3人',
    description: '酸甜微辣，没有鱼却叫鱼香',
    ingredients: [
      { name: '猪里脊肉', perPerson: '150g' }, { name: '木耳', total: '5朵' }, { name: '胡萝卜', total: '半根' },
      { name: '青椒', total: '1个' }, { name: '葱姜蒜', total: '各1小勺' }, { name: '豆瓣酱', total: '1勺' },
      { name: '生抽', total: '2勺' }, { name: '醋', total: '2勺' }, { name: '白糖', total: '1勺' }, { name: '淀粉', total: '1勺' }
    ],
    prepSteps: [
      { step: 1, content: '猪里脊切丝，加料酒淀粉抓匀腌制' },
      { step: 2, content: '木耳泡发切丝，胡萝卜和青椒切丝' },
      { step: 3, content: '调鱼香汁：生抽+醋+白糖+淀粉+水搅匀' },
      { step: 4, content: '葱姜蒜切末' }
    ],
    cookSteps: [
      { step: 1, action: '滑肉丝', content: '热锅凉油，下肉丝滑炒至变白盛出', timer: { seconds: 60, label: '滑肉丝' } },
      { step: 2, action: '炒豆瓣', content: '下豆瓣酱小火炒出红油', timer: { seconds: 30, label: '炒红油' } },
      { step: 3, action: '炒配菜', content: '下姜蒜末、胡萝卜丝、木耳丝炒至断生', timer: { seconds: 90, label: '炒配菜' } },
      { step: 4, action: '合炒', content: '倒入肉丝和青椒丝，大火翻炒' },
      { step: 5, action: '加鱼香汁', content: '倒入鱼香汁快速翻炒出锅' }
    ],
    tips: '醋和糖比例1:1是关键'
  },
  {
    id: 'sweet-sour-ribs',
    name: '糖醋排骨',
    category: 'region',
    region: '江浙菜',
    difficulty: 2,
    cookTime: '50分钟',
    servings: '3-4人',
    description: '酸甜可口，外酥里嫩',
    ingredients: [
      { name: '猪小排', perPerson: '200g' }, { name: '姜', total: '4片' }, { name: '料酒', total: '2勺' },
      { name: '生抽', total: '2勺' }, { name: '醋', total: '3勺' }, { name: '白糖', total: '3勺' },
      { name: '番茄酱', total: '1勺' }, { name: '白芝麻', total: '1小撮' }
    ],
    prepSteps: [
      { step: 1, content: '排骨斩小段，冷水浸泡30分钟泡出血水' },
      { step: 2, content: '排骨冷水下锅加姜片料酒焯水，撇去浮沫捞出' }
    ],
    cookSteps: [
      { step: 1, action: '煮排骨', content: '排骨加水没过，大火烧开转中小火煮', timer: { seconds: 1800, label: '煮30分钟' } },
      { step: 2, action: '调汁', content: '混合料酒1勺+生抽2勺+醋3勺+白糖3勺+番茄酱1勺' },
      { step: 3, action: '炒排骨', content: '排骨捞出，中火煎至两面微黄', timer: { seconds: 120, label: '煎排骨' } },
      { step: 4, action: '收汁', content: '倒入糖醋汁和半碗排骨汤，大火收汁', timer: { seconds: 300, label: '收汁' } },
      { step: 5, action: '出锅', content: '汤汁浓稠裹住排骨时关火，撒白芝麻' }
    ],
    tips: '煮排骨的汤留着代替清水更浓郁'
  },
  {
    id: 'boiled-fish',
    name: '水煮鱼',
    category: 'region',
    region: '川菜',
    difficulty: 3,
    cookTime: '40分钟',
    servings: '3-4人',
    description: '麻辣过瘾，宴客硬菜',
    ingredients: [
      { name: '草鱼', total: '1条(约2斤)' }, { name: '豆芽', total: '200g' }, { name: '干辣椒', total: '一把' },
      { name: '花椒', total: '一大把' }, { name: '豆瓣酱', total: '2勺' }, { name: '姜', total: '5片' },
      { name: '蒜', total: '5瓣' }, { name: '淀粉', total: '2勺' }, { name: '料酒', total: '2勺' },
      { name: '盐', total: '2小勺' }
    ],
    prepSteps: [
      { step: 1, content: '草鱼片成鱼片，鱼骨剁块' },
      { step: 2, content: '鱼片加料酒、盐、淀粉抓匀腌制15分钟' },
      { step: 3, content: '姜蒜切片，干辣椒剪段' }
    ],
    cookSteps: [
      { step: 1, action: '炒底料', content: '锅中倒油，下豆瓣酱姜蒜小火炒出红油', timer: { seconds: 60, label: '炒底料' } },
      { step: 2, action: '煮汤', content: '加水烧开，下鱼骨煮5分钟', timer: { seconds: 300, label: '煮鱼骨' } },
      { step: 3, action: '烫豆芽', content: '下豆芽烫熟捞出放大碗底' },
      { step: 4, action: '滑鱼片', content: '汤中逐片下鱼片，大火煮至变白', timer: { seconds: 120, label: '煮鱼片' } },
      { step: 5, action: '泼油', content: '鱼片捞出放大碗，撒干辣椒花椒，热油泼上即可' }
    ],
    tips: '鱼片不要煮太久，变白就熟了'
  },
  {
    id: 'white-cut-chicken',
    name: '白切鸡',
    category: 'region',
    region: '粤菜',
    difficulty: 3,
    cookTime: '50分钟',
    servings: '3-4人',
    description: '原汁原味，皮爽肉滑',
    ingredients: [
      { name: '三黄鸡', total: '1只(约2斤)' }, { name: '姜', total: '1大块' }, { name: '葱', total: '3根' },
      { name: '料酒', total: '3勺' }, { name: '冰水', total: '一大盆' }
    ],
    prepSteps: [
      { step: 1, content: '鸡清洗干净，姜切片，葱打结' },
      { step: 2, content: '准备一盆冰水（加冰块）' }
    ],
    cookSteps: [
      { step: 1, action: '煮鸡', content: '水烧开加姜葱料酒，手提鸡头将鸡放入开水中烫10秒提起，重复3次' },
      { step: 2, action: '浸煮', content: '整鸡放入锅中，小火保持微开不沸腾，浸煮', timer: { seconds: 1200, label: '浸煮20分钟' } },
      { step: 3, action: '冰镇', content: '捞出立即放入冰水中浸泡至完全冷却', timer: { seconds: 300, label: '冰镇5分钟' } },
      { step: 4, action: '斩件', content: '取出擦干水分，斩块装盘' }
    ],
    tips: '浸煮时水不能沸腾，用最小火；冰镇让鸡皮更脆'
  }
]

// 分类数据（新增地域菜系）
const CATEGORIES = [
  { id: 'daily', name: '家常菜', icon: '1', desc: '每天吃得起的家常美味', count: 0 },
  { id: 'baby', name: '宝宝辅食', icon: '2', desc: '营养健康，宝宝爱吃', count: 0 },
  { id: 'region', name: '地域菜系', icon: '3', desc: '川菜、粤菜、江浙菜…各地名菜', count: 0 }
]

// 地域子分类
const REGIONS = ['川菜', '粤菜', '江浙菜', '湘菜', '东北菜']

// 合并所有食谱
const ALL_RECIPES = [...RECIPES, ...REGION_RECIPES]

// 统计各分类数量
ALL_RECIPES.forEach(r => {
  const cat = CATEGORIES.find(c => c.id === r.category)
  if (cat) cat.count++
})

// ========== 健康建议映射（哪些病人慎食） ==========
const HEALTH_MAP = {
  'tomato-egg': { badFor: [], tip: '', tags: [] },
  'braised-pork': { badFor: ['高血压', '高血脂'], tip: '高血压、高血脂患者建议少放盐和酱油，炖煮后撇去表面浮油', tags: ['少盐', '少油'] },
  'cola-chicken': { badFor: ['糖尿病'], tip: '糖尿病患者可将可乐换成无糖可乐，或减少可乐用量', tags: ['少糖'] },
  'mapo-tofu': { badFor: ['高血压', '胃病'], tip: '胃病患者慎食，麻辣刺激胃黏膜；高血压患者少放豆瓣酱和盐', tags: ['少辣', '少盐'] },
  'kungpao-chicken': { badFor: ['胃病'], tip: '胃病患者可减少辣椒用量，做成少辣版', tags: ['少辣'] },
  'yuxiang-shredded-pork': { badFor: [], tip: '', tags: [] },
  'sweet-sour-ribs': { badFor: ['糖尿病'], tip: '糖尿病患者建议少放糖或使用代糖', tags: ['少糖'] },
  'twice-cooked-pork': { badFor: ['高血压', '高血脂'], tip: '高血压患者少放豆瓣酱和盐', tags: ['少盐'] },
  'sour-spicy-potato': { badFor: ['胃病'], tip: '胃病患者少放辣椒和醋，减少对胃的刺激', tags: ['少辣'] },
  'egg-fried-rice': { badFor: [], tip: '', tags: [] },
  'pumpkin-mash': { badFor: ['糖尿病'], tip: '南瓜本身含糖，糖尿病患者少量食用', tags: ['低糖'] },
  'carrot-egg-steam': { badFor: [], tip: '', tags: [] },
  'minced-pork-porridge': { badFor: [], tip: '', tags: [] },
  'steamed-cod': { badFor: [], tip: '', tags: [] },
  'banana-pancake': { badFor: [], tip: '', tags: [] },
  'boiled-fish': { badFor: ['高血压', '胃病', '痛风'], tip: '麻辣底料高油高盐，高血压患者少喝汤；痛风患者慎食', tags: ['少油', '少盐'] },
  'white-cut-chicken': { badFor: [], tip: '', tags: [] }
}

// ========== 做菜小常识映射（解释步骤中的"为什么"） ==========
const KNOWLEDGE_MAP = {
  'tomato-egg': {
    0: '蛋液中加少许水打散，炒出来更嫩滑',
    2: '加少许白糖可以中和番茄的酸味，不喜欢甜的可以不放'
  },
  'braised-pork': {
    0: '小火慢炒，糖色变枣红色就要关火，炒过了会发苦',
    1: '煸出多余油脂，肉吃起来不腻',
    4: '用开水炖肉更嫩，冷水会让肉质收缩变柴',
    5: '大火收汁时不停翻动，防止粘锅糊底'
  },
  'cola-chicken': {
    0: '冷水下锅能更好去除血水，肉质不柴',
    1: '煎一下锁住肉汁，后面炖煮更香',
    4: '可乐含糖量高，收汁时容易糊，一定要不停翻动'
  },
  'mapo-tofu': {
    3: '豆腐先用盐水焯一下不容易碎，煮的时候不要大力翻动'
  },
  'kungpao-chicken': {
    0: '先滑炒盛出，后面再合炒，这样鸡丁才嫩，不会炒老',
    3: '碗汁提前调好，炒的时候不会手忙脚乱'
  },
  'sweet-sour-ribs': {
    0: '煮排骨的汤留着代替清水，味道更浓郁'
  },
  'twice-cooked-pork': {
    0: '五花肉煮到七八分熟最好切，肉片越薄越香'
  },
  'sour-spicy-potato': {
    1: '全程大火爆炒，炒久了就不脆了',
    2: '醋早放更脆，能保持土豆丝的爽脆口感'
  },
  'egg-fried-rice': {
    1: '蛋液还没完全凝固时下饭，才能炒出"金包银"，每粒米都裹上蛋液'
  },
  'carrot-egg-steam': {
    0: '蛋液过滤后更嫩；用温水蒸出来更滑'
  },
  'steamed-cod': {
    0: '蒸的时间不要过长，肉会老；蒸出来的水要倒掉去腥'
  },
  'banana-pancake': {
    0: '全程小火，不然表面糊了里面还没熟'
  }
}

// ========== 分类专属描述（不同类别显示不同介绍） ==========
const DESC_MAP = {
  'tomato-egg': { light: '少油少盐，酸甜开胃，清淡爽口', diet: '低脂低卡，鸡蛋优质蛋白，番茄富含维生素' },
  'braised-pork': { heavy: '浓油赤酱，肥而不腻，重口味爱好者的最爱' },
  'cola-chicken': { light: '酱香微甜，肉质嫩滑，清淡不腻' },
  'mapo-tofu': { heavy: '麻辣鲜香，重口味下饭神器', spicy: '花椒麻辣，豆腐嫩滑，麻辣爱好者必试' },
  'kungpao-chicken': { spicy: '鸡肉嫩滑，花生酥脆，酸甜麻辣兼備' },
  'sour-spicy-potato': { light: '爽脆微酸，开胃清淡', spicy: '酸辣爽脆，下饭必备' },
  'egg-fried-rice': { light: '简单快手，清淡不油腻' },
  'pumpkin-mash': { light: '南瓜天然甜味，低脂养胃好消化', diet: '低卡高纤维，减脂代餐首选' },
  'carrot-egg-steam': { light: '胡萝卜清甜，蒸蛋嫩滑，清淡营养', diet: '高蛋白低热量，减脂期营养早餐' },
  'minced-pork-porridge': { light: '软烂好消化，清淡养胃', diet: '瘦肉补充蛋白，清淡低脂' },
  'steamed-cod': { light: '清蒸做法少油少盐，鱼肉鲜嫩', diet: '鳕鱼高蛋白低脂肪，减脂期优质蛋白来源' },
  'banana-pancake': { light: '香蕉天然甜味，无糖无油，清淡健康', diet: '无油无糖，香蕉提供天然能量，减脂期小零食' },
  'boiled-fish': { heavy: '麻辣鲜香，重口味过瘾', spicy: '正宗川味水煮，麻辣鲜香停不下来' },
  'white-cut-chicken': { light: '原汁原味，皮爽肉滑，清淡鲜美', diet: '白切做法无油，鸡胸肉低脂高蛋白' }
}

// ========== 厨具推荐映射 ==========
const RECIPE_COOKWARE = {
  'tomato-egg': ['wok', 'spatula', 'ladle'],
  'braised-pork': ['wok', 'pot', 'spatula', 'ladle'],
  'cola-chicken': ['wok', 'spatula', 'ladle'],
  'mapo-tofu': ['wok', 'spatula', 'ladle'],
  'kungpao-chicken': ['wok', 'spatula', 'ladle'],
  'yuxiang-shredded-pork': ['wok', 'spatula', 'ladle'],
  'sweet-sour-ribs': ['wok', 'pot', 'spatula', 'ladle'],
  'twice-cooked-pork': ['wok', 'pot', 'spatula', 'ladle'],
  'sour-spicy-potato': ['wok', 'spatula', 'ladle'],
  'egg-fried-rice': ['wok', 'spatula', 'ladle'],
  'pumpkin-mash': ['steamer', 'spatula', 'ladle'],
  'carrot-egg-steam': ['steamer', 'spatula', 'ladle'],
  'minced-pork-porridge': ['pot', 'spatula', 'ladle'],
  'steamed-cod': ['steamer', 'spatula', 'ladle'],
  'banana-pancake': ['nonstick', 'spatula', 'ladle'],
  'boiled-fish': ['wok', 'pot', 'spatula', 'ladle'],
  'white-cut-chicken': ['pot', 'spatula', 'ladle']
}

// ========== 家里常备调料列表 ==========
const HOME_STAPLES = ['盐', '白糖', '冰糖', '生抽', '老抽', '醋', '料酒', '食用油', '葱', '姜', '蒜', '花椒', '干辣椒', '淀粉', '八角', '桂皮', '白芝麻', '豆瓣酱', '豆豉', '番茄酱', '葱花']

// ========== 口味分类映射 ==========
const DIET_TYPE_MAP = {
  'tomato-egg': ['light', 'diet'], 'braised-pork': ['heavy'], 'cola-chicken': ['light'],
  'mapo-tofu': ['spicy', 'heavy'], 'kungpao-chicken': ['spicy'],
  'yuxiang-shredded-pork': ['heavy'], 'sweet-sour-ribs': ['heavy'],
  'twice-cooked-pork': ['heavy', 'spicy'], 'sour-spicy-potato': ['spicy', 'light'],
  'egg-fried-rice': ['light'], 'pumpkin-mash': ['light', 'diet'],
  'carrot-egg-steam': ['light', 'diet'], 'minced-pork-porridge': ['light', 'diet'],
  'steamed-cod': ['light', 'diet'], 'banana-pancake': ['light', 'diet'],
  'boiled-fish': ['spicy', 'heavy'], 'white-cut-chicken': ['light', 'diet']
}
const DIET_TYPE_NAMES = { light: '🥗 清淡饮食', heavy: '🔥 重口味', spicy: '🌶️ 麻辣', diet: '💪 减脂餐' }

// ========== 自动增强所有食谱（健康/小常识） ==========
ALL_RECIPES.forEach(r => {
  // 健康建议
  r.health = HEALTH_MAP[r.id] || { badFor: [], tip: '', tags: [] }
  // 口味分类
  r.dietTypes = DIET_TYPE_MAP[r.id] || []
  // 分类专属描述
  r.catDesc = DESC_MAP[r.id] || {}
  // 小常识注入
  const kMap = KNOWLEDGE_MAP[r.id]
  if (kMap) {
    r.cookSteps.forEach((step, i) => {
      if (kMap[i]) step.knowledge = kMap[i]
    })
  }
})

module.exports = { RECIPES: ALL_RECIPES, CATEGORIES, REGIONS, RECIPE_COOKWARE, HOME_STAPLES, DIET_TYPE_MAP, DIET_TYPE_NAMES, DESC_MAP }
