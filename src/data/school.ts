export const nav = [
  { name: '首页', href: '/' },
  { name: '学校概况', href: '/about/' },
  { name: '新闻公告', href: '/news/' },
  { name: '院系设置', href: '/schools/' },
  { name: '教育教学', href: '/academics/' },
  { name: '招生信息', href: '/admissions/' },
  { name: '校园生活', href: '/campus/' },
]

export const schools = [
  { id: 'boundary', name: '博丽学院', field: '结界与符卡', tutor: '博丽灵梦', image: 'shrine', intro: '在博丽神社学习结界原理和符卡规则。学生从观察一张御札开始，逐步掌握异变调查和安全演示的方法。' },
  { id: 'magic', name: '魔法学院', field: '魔法与天文', tutor: '帕秋莉·诺蕾姬', image: 'archives', intro: '以红魔馆大图书馆为研究基地，研读古代魔导书。实验课延伸到魔法森林，记录星光、植物和魔力之间的联系。' },
  { id: 'history', name: '人文学院', field: '历史与民俗', tutor: '上白泽慧音', image: 'village', intro: '从寺子屋的地方志到人间之里的口述史，在纸上和街巷中寻找幻想乡的记忆。每学期合编一册村落档案。' },
  { id: 'engineering', name: '河童工学院', field: '机械与水利', tutor: '河城荷取', image: 'river', intro: '沿玄武之泽建有工坊和水力试验场。学生跟随河童工匠学习制图、加工和水文测量，合力修复外界漂来的器物。' },
  { id: 'nature', name: '自然学院', field: '本草与生态', tutor: '八意永琳', image: 'grove', intro: '在迷途竹林辨认本草，在雾之湖观察妖精的活动。自然学院重视长期记录，入学时每人都会领到一本空白物候历。' },
  { id: 'press', name: '天狗传媒学院', field: '新闻与影像', tutor: '射命丸文', image: 'report', intro: '在妖怪之山练习高速摄影，回到人间之里学习采访和核实。学期作品由学生独立编辑，在校园特刊上发表。' },
]

export const courses = [
  { id: 'BK101', school: 'boundary', title: '博丽大结界概论', teacher: '八云紫', day: 1, start: '09:00', room: '博丽讲堂', desc: '用地图和实地观察理解境界的形成，讨论内与外的划分。' },
  { id: 'HM101', school: 'history', title: '幻想乡地方史', teacher: '上白泽慧音', day: 1, start: '14:00', room: '寺子屋', desc: '比对《幻想乡缘起》与村落旧档，写一份街道小史。' },
  { id: 'MG120', school: 'magic', title: '七曜魔法导论', teacher: '帕秋莉·诺蕾姬', day: 2, start: '09:00', room: '红魔馆大图书馆', desc: '认识日、月与五行的关系，尝试解释常见魔法的属性。' },
  { id: 'PR103', school: 'press', title: '天狗摄影实践', teacher: '射命丸文', day: 2, start: '14:00', room: '妖怪之山观景台', desc: '训练高速追焦与画面取舍，完成一组连贯的新闻照片。' },
  { id: 'NG111', school: 'nature', title: '竹林本草辨识', teacher: '八意永琳', day: 3, start: '09:00', room: '永远亭药草园', desc: '观察叶序、茎节和生长环境，制作不采摘的植物图鉴。' },
  { id: 'KE115', school: 'engineering', title: '河童机械工坊', teacher: '河城荷取', day: 3, start: '14:00', room: '玄武之泽工坊', desc: '从齿轮传动入手，用竹材搭建一台小型水车。' },
  { id: 'BK202', school: 'boundary', title: '符卡设计与演示', teacher: '博丽灵梦', day: 4, start: '09:00', room: '博丽神社演武场', desc: '将花纹和节律转化为弹幕轨迹，练习命名与安全演示。' },
  { id: 'HM210', school: 'history', title: '妖怪民俗田野课', teacher: '稗田阿求', day: 4, start: '14:00', room: '人间之里资料室', desc: '选择一个流传甚广的故事，记录不同讲述者的版本。' },
  { id: 'NG205', school: 'nature', title: '雾之湖生态调查', teacher: '洩矢诹访子', day: 5, start: '09:00', room: '湖畔观测站', desc: '记录水温与结冰面积，同时留意冰之妖精的行踪。' },
  { id: 'MG212', school: 'magic', title: '星光与魔法观测', teacher: '雾雨魔理沙', day: 5, start: '19:00', room: '魔法森林观星台', desc: '从观测笔记里区分星光和魔力残留，绘制自己的春季星图。' },
]
export const weekday = ['日', '一', '二', '三', '四', '五', '六']
export const schoolName = (id: string) => schools.find(s => s.id === id)?.name

export const places = [
  { id: 'village', name: '人间之里', image: 'path', desc: '穿过主街上的石桥就是大学本部。寺子屋保留了最早的讲堂，木廊尽头可以借阅学生整理的地方志。' },
  { id: 'hakurei', name: '博丽神社', image: 'shrine', desc: '沿东侧参道拾级而上，穿过红色鸟居就到了博丽学院。这里有面向全校的符卡演武场，也是每年祭典的举办地。' },
  { id: 'forest', name: '魔法森林', image: 'garden', desc: '森林里的温室收藏着会发光的菌类。观星课在林中空地集合，初次前往请跟随熟悉路况的同学。' },
  { id: 'library', name: '红魔馆大图书馆', image: 'archives', desc: '雾之湖畔的红魔馆向师生开放地下藏书室。螺旋楼梯通往高层书架，初次到访请向小恶魔领取书目。' },
  { id: 'lake', name: '雾之湖', image: 'lake', desc: '从码头向北步行一刻钟，就能看到湖畔观测站。清晨常有薄雾，冰面上的标记是自然学院的测量点。' },
  { id: 'bamboo', name: '迷途竹林', image: 'grove', desc: '竹林深处的永远亭设有本草园。每周三清晨，藤原妹红都会在竹林入口等候上课的学生。' },
]
export const clubs = [
  { name: '文文。新闻社', host: '射命丸文', when: '周三 16:00', where: '主楼 203', desc: '从一则校园短讯开始，学习采访、拍摄和排版。周三一起选题，周末带着相机走进人间之里。' },
  { name: '星屑观测会', host: '雾雨魔理沙', when: '周六 19:30', where: '魔法森林观星台', desc: '有星星的晚上观测星空，阴雨天交换手绘星图。出发前请在森林入口集合。' },
  { name: '幽灵乐团研习社', host: '露娜萨', when: '周四 16:30', where: '音乐室', desc: '弦乐与键盘的小型合奏。欢迎带上自己的乐器，新成员也可以从打击乐开始。' },
]
