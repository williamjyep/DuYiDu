const ANIMALS_ARTICLES = [
  // ===== EASY ANIMALS ARTICLES (15) =====

  {
    subject: "Animals",
    topic: "Wolves",
    difficulty: "easy",
    title: "Wolves | 狼",
    content: "狼是一种很聪明的动物。狼住在森林里。它们成群生活。这叫狼群。狼群一起打猎。它们吃鹿和其他动物。狼会嚎叫。声音很大。古代，狗是从狼变化来的。",
    pinyin: ["láng", "shì", "yī", "zhǒng", "hěn", "cōng", "míng", "de", "dòng", "wù", "láng", "zhù", "zài", "sēn", "lín", "lǐ", "tā", "men", "chéng", "qún", "shēng", "huó", "zhè", "jiào", "láng", "qún", "láng", "qún", "yì", "qǐ", "dǎ", "liè", "tā", "men", "chī", "lù", "hé", "qí", "tā", "dòng", "wù", "láng", "huì", "háo", "jiào", "shēng", "yīn", "hěn", "dà", "gǔ", "dài", "gǒu", "shì", "cóng", "láng", "biàn", "huà", "lái", "de"]
  },

  {
    subject: "Animals",
    topic: "Lions",
    difficulty: "easy",
    title: "Lions | 狮子",
    content: "狮子是大猫。狮子很强壮。公狮子有很大的鬃毛。狮子住在非洲。它们成群生活。狮子是猎人。它们吃肉。狮子的吼声很大。狮子是森林之王。",
    pinyin: ["shī", "zi", "shì", "dà", "māo", "shī", "zi", "hěn", "qiáng", "zhuàng", "gōng", "shī", "zi", "yǒu", "hěn", "dà", "de", "zōng", "máo", "shī", "zi", "zhù", "zài", "fēi", "zhōu", "tā", "men", "chéng", "qún", "shēng", "huó", "shī", "zi", "shì", "liè", "rén", "tā", "men", "chī", "ròu", "shī", "zi", "de", "hǒu", "shēng", "hěn", "dà", "shī", "zi", "shì", "sēn", "lín", "zhī", "wáng"]
  },

  {
    subject: "Animals",
    topic: "Elephants",
    difficulty: "easy",
    title: "Elephants | 大象",
    content: "大象是最大的陆地动物。大象很聪明。大象有长鼻子。鼻子很灵活。大象吃草和叶子。大象一家生活在一起。妈妈照顾小象。大象可以活很久。大象在危险中。",
    pinyin: ["dà", "xiàng", "shì", "zuì", "dà", "de", "lù", "dì", "dòng", "wù", "dà", "xiàng", "hěn", "cōng", "míng", "dà", "xiàng", "yǒu", "zhǎng", "bí", "zi", "bí", "zi", "hěn", "líng", "huó", "dà", "xiàng", "chī", "cǎo", "hé", "yè", "zi", "dà", "xiàng", "yī", "jiā", "shēng", "huó", "zài", "yì", "qǐ", "mā", "mā", "zhào", "gù", "xiǎo", "xiàng", "dà", "xiàng", "kě", "yǐ", "huó", "hěn", "jiǔ", "dà", "xiàng", "zài", "wēi", "xiǎn", "zhōng"]
  },

  {
    subject: "Animals",
    topic: "Birds",
    difficulty: "easy",
    title: "Birds | 鸟",
    content: "鸟有翅膀。鸟可以飞。不同的鸟有不同的颜色。鸟唱歌。有的鸟唱得很好听。鸟吃虫和种子。鸟筑巢。鸟妈妈照顾小鸟。鸟在天空很自由。",
    pinyin: ["niǎo", "yǒu", "chì", "bǎng", "niǎo", "kě", "yǐ", "fēi", "bù", "tóng", "de", "niǎo", "yǒu", "bù", "tóng", "de", "yán", "sè", "niǎo", "chàng", "gē", "yǒu", "de", "niǎo", "chàng", "dé", "hěn", "hǎo", "tīng", "niǎo", "chī", "chóng", "hé", "zhǒng", "zi", "niǎo", "zhù", "cháo", "niǎo", "mā", "mā", "zhào", "gù", "xiǎo", "niǎo", "niǎo", "zài", "tiān", "kōng", "hěn", "zì", "yóu"]
  },

  {
    subject: "Animals",
    topic: "Dolphins",
    difficulty: "easy",
    title: "Dolphins | 海豚",
    content: "海豚是聪明的水生动物。海豚住在海里。海豚用声音交流。海豚很好玩。海豚有朋友。它们一群一群地游。海豚吃鱼。有时候我们看到海豚。海豚喜欢和人一起。",
    pinyin: ["hǎi", "tún", "shì", "cōng", "míng", "de", "shuǐ", "shēng", "dòng", "wù", "hǎi", "tún", "zhù", "zài", "hǎi", "lǐ", "hǎi", "tún", "yòng", "shēng", "yīn", "jiāo", "liú", "hǎi", "tún", "hěn", "hǎo", "wán", "hǎi", "tún", "yǒu", "péng", "yǒu", "tā", "men", "yī", "qún", "yī", "qún", "dì", "yóu", "hǎi", "tún", "chī", "yú", "yǒu", "shí", "hòu", "wǒ", "men", "kàn", "dào", "hǎi", "tún", "hǎi", "tún", "xǐ", "huān", "hé", "rén", "yì", "qǐ"]
  },

  {
    subject: "Animals",
    topic: "Pandas",
    difficulty: "easy",
    title: "Pandas | 熊猫",
    content: "熊猫是中国的动物。熊猫又大又可爱。熊猫有黑眼睛。熊猫只吃竹子。熊猫很懒。它们喜欢睡觉和吃。熊猫妈妈照顾小熊猫。熊猫是保护的。人们都喜欢熊猫。",
    pinyin: ["xióng", "māo", "shì", "zhōng", "guó", "de", "dòng", "wù", "xióng", "māo", "yòu", "dà", "yòu", "kě", "ài", "xióng", "māo", "yǒu", "hēi", "yǎn", "jīng", "xióng", "māo", "zhǐ", "chī", "zhú", "zi", "xióng", "māo", "hěn", "lǎn", "tā", "men", "xǐ", "huān", "shuì", "jiào", "hé", "chī", "xióng", "māo", "mā", "mā", "zhào", "gù", "xiǎo", "xióng", "māo", "xióng", "māo", "shì", "bǎo", "hù", "de", "rén", "men", "dōu", "xǐ", "huān", "xióng", "māo"]
  },

  {
    subject: "Animals",
    topic: "Butterflies",
    difficulty: "easy",
    title: "Butterflies | 蝴蝶",
    content: "蝴蝶有漂亮的翅膀。蝴蝶的颜色多彩。蝴蝶飞来飞去。蝴蝶吃花的蜜。从毛毛虫变成蝴蝶。这叫变态。蝴蝶生命很短。春天和夏天有很多蝴蝶。蝴蝶很美。",
    pinyin: ["hú", "dié", "yǒu", "piào", "liàng", "de", "chì", "bǎng", "hú", "dié", "de", "yán", "sè", "duō", "cǎi", "hú", "dié", "fēi", "lái", "fēi", "qù", "hú", "dié", "chī", "huā", "de", "mì", "cóng", "máo", "máo", "chóng", "biàn", "chéng", "hú", "dié", "zhè", "jiào", "biàn", "tài", "hú", "dié", "shēng", "mìng", "hěn", "duǎn", "chūn", "tiān", "hé", "xià", "tiān", "yǒu", "hěn", "duō", "hú", "dié", "hú", "dié", "hěn", "měi"]
  },

  {
    subject: "Animals",
    topic: "Fish",
    difficulty: "easy",
    title: "Fish | 鱼",
    content: "鱼住在水里。有的鱼在海里。有的在河里。鱼有鳍。鳍帮助鱼游泳。鱼有鳃。鳃让鱼呼吸。有很多种鱼。有的鱼很小。有的很大。",
    pinyin: ["yú", "zhù", "zài", "shuǐ", "lǐ", "yǒu", "de", "yú", "zài", "hǎi", "lǐ", "yǒu", "de", "zài", "hé", "lǐ", "yú", "yǒu", "qí", "qí", "bāng", "zhù", "yú", "yóu", "yǒng", "yú", "yǒu", "sāi", "sāi", "ràng", "yú", "hū", "xī", "yǒu", "hěn", "duō", "zhǒng", "yú", "yǒu", "de", "yú", "hěn", "xiǎo", "yǒu", "de", "hěn", "dà"]
  },

  {
    subject: "Animals",
    topic: "Dogs",
    difficulty: "easy",
    title: "Dogs | 狗",
    content: "狗是人类最好的朋友。狗很忠诚。狗有很多品种。有的狗大。有的很小。狗喜欢玩。狗有良好的嗅觉。狗可以帮助人。警察犬可以找到犯人。",
    pinyin: ["gǒu", "shì", "rén", "lèi", "zuì", "hǎo", "de", "péng", "yǒu", "gǒu", "hěn", "zhōng", "chéng", "gǒu", "yǒu", "hěn", "duō", "pǐn", "zhǒng", "yǒu", "de", "gǒu", "dà", "yǒu", "de", "hěn", "xiǎo", "gǒu", "xǐ", "huān", "wán", "gǒu", "yǒu", "liáng", "hǎo", "de", "xiù", "jué", "gǒu", "kě", "yǐ", "bāng", "zhù", "rén", "jǐng", "chá", "quǎn", "kě", "yǐ", "zhǎo", "dào", "fàn", "rén"]
  },

  {
    subject: "Animals",
    topic: "Cats",
    difficulty: "easy",
    title: "Cats | 猫",
    content: "猫是独立的宠物。猫很柔软。猫有尖爪。猫喜欢睡觉。猫很好玩。猫能看见夜晚。猫有很多颜色。有的猫会说话。猫可以活很久。",
    pinyin: ["māo", "shì", "dú", "lì", "de", "chǒng", "wù", "māo", "hěn", "róu", "ruǎn", "māo", "yǒu", "jiān", "zhǎo", "māo", "xǐ", "huān", "shuì", "jiào", "māo", "hěn", "hǎo", "wán", "māo", "néng", "kàn", "jiàn", "yè", "wǎn", "māo", "yǒu", "hěn", "duō", "yán", "sè", "yǒu", "de", "māo", "huì", "shuō", "huà", "māo", "kě", "yǐ", "huó", "hěn", "jiǔ"]
  },

  {
    subject: "Animals",
    topic: "Snakes",
    difficulty: "easy",
    title: "Snakes | 蛇",
    content: "蛇没有腿。蛇用身体爬行。有些蛇有毒。有些蛇无毒。蛇吃小动物。蛇喜欢温暖的地方。蛇蜕皮。蛇冬天冬眠。有的人怕蛇。有的人喜欢蛇。",
    pinyin: ["shé", "méi", "yǒu", "tuǐ", "shé", "yòng", "shēn", "tǐ", "pá", "xíng", "yǒu", "xiē", "shé", "yǒu", "dú", "yǒu", "xiē", "shé", "wú", "dú", "shé", "chī", "xiǎo", "dòng", "wù", "shé", "xǐ", "huān", "wēn", "nuǎn", "de", "dì", "fāng", "shé", "tuì", "pí", "shé", "dōng", "tiān", "dōng", "mián", "yǒu", "de", "rén", "pà", "shé", "yǒu", "de", "rén", "xǐ", "huān", "shé"]
  },

  {
    subject: "Animals",
    topic: "Monkeys",
    difficulty: "easy",
    title: "Monkeys | 猴子",
    content: "猴子很聪明。猴子住在树上。猴子吃水果。猴子有长尾巴。尾巴帮助它们平衡。猴子一群一群地生活。猴子喜欢玩。小猴子很可爱。猴子可以学会新东西。",
    pinyin: ["hóu", "zi", "hěn", "cōng", "míng", "hóu", "zi", "zhù", "zài", "shù", "shàng", "hóu", "zi", "chī", "shuǐ", "guǒ", "hóu", "zi", "yǒu", "zhǎng", "wěi", "ba", "wěi", "ba", "bāng", "zhù", "tā", "men", "píng", "héng", "hóu", "zi", "yī", "qún", "yī", "qún", "dì", "shēng", "huó", "hóu", "zi", "xǐ", "huān", "wán", "xiǎo", "hóu", "zi", "hěn", "kě", "ài", "hóu", "zi", "kě", "yǐ", "xué", "huì", "xīn", "dōng", "xī"]
  },

  {
    subject: "Animals",
    topic: "Bears",
    difficulty: "easy",
    title: "Bears | 熊",
    content: "熊是很大的动物。有不同种类的熊。棕熊很大。熊妈妈保护小熊。熊冬眠。他们在冬天睡觉。熊吃鱼和蜂蜜。熊住在森林里。熊可以跑得很快。",
    pinyin: ["xióng", "shì", "hěn", "dà", "de", "dòng", "wù", "yǒu", "bù", "tóng", "zhǒng", "lèi", "de", "xióng", "zōng", "xióng", "hěn", "dà", "xióng", "mā", "mā", "bǎo", "hù", "xiǎo", "xióng", "xióng", "dōng", "mián", "tā", "men", "zài", "dōng", "tiān", "shuì", "jiào", "xióng", "chī", "yú", "hé", "fēng", "mì", "xióng", "zhù", "zài", "sēn", "lín", "lǐ", "xióng", "kě", "yǐ", "pǎo", "dé", "hěn", "kuài"]
  },

  {
    subject: "Animals",
    topic: "Zebras",
    difficulty: "easy",
    title: "Zebras | 斑马",
    content: "斑马有黑白条纹。每只斑马的条纹都不同。斑马住在非洲。斑马吃草。斑马成群奔跑。他们很快。斑马的条纹有用。条纹让大象掠食者困惑。斑马妈妈照顾小斑马。",
    pinyin: ["bān", "mǎ", "yǒu", "hēi", "bái", "tiáo", "wén", "měi", "zhǐ", "bān", "mǎ", "de", "tiáo", "wén", "dōu", "bù", "tóng", "bān", "mǎ", "zhù", "zài", "fēi", "zhōu", "bān", "mǎ", "chī", "cǎo", "bān", "mǎ", "chéng", "qún", "bēn", "pǎo", "tā", "men", "hěn", "kuài", "bān", "mǎ", "de", "tiáo", "wén", "yǒu", "yòng", "tiáo", "wén", "ràng", "dà", "xiàng", "lüè", "shí", "zhě", "kùn", "huò", "bān", "mǎ", "mā", "mā", "zhào", "gù", "xiǎo", "bān", "mǎ"]
  },

  {
    subject: "Animals",
    topic: "Turtles",
    difficulty: "easy",
    title: "Turtles | 乌龟",
    content: "乌龟有硬壳。壳保护身体。乌龟很慢。乌龟可以活很久。有的乌龟在陆地。有的在水里。乌龟吃植物和虫。有时候乌龟藏在壳里。乌龟很安静。",
    pinyin: ["wū", "guī", "yǒu", "yìng", "ké", "ké", "bǎo", "hù", "shēn", "tǐ", "wū", "guī", "hěn", "màn", "wū", "guī", "kě", "yǐ", "huó", "hěn", "jiǔ", "yǒu", "de", "wū", "guī", "zài", "lù", "dì", "yǒu", "de", "zài", "shuǐ", "lǐ", "wū", "guī", "chī", "zhí", "wù", "hé", "chóng", "yǒu", "shí", "hòu", "wū", "guī", "cáng", "zài", "ké", "lǐ", "wū", "guī", "hěn", "ān", "jìng"]
  },

  // ===== MEDIUM ANIMALS ARTICLES (20) =====

  {
    subject: "Animals",
    topic: "Wolves",
    difficulty: "medium",
    title: "Wolves of Yellowstone: Ecosystem Balance | 黄石公园的狼与生态平衡",
    content: "1995年，美国政府将灰狼重新引入黄石国家公园，开创了生态学史上最著名的「营养级联」实验。在狼消失的七十年间，麋鹿种群数量急剧膨胀，大量啃食河谷植被，导致柳树和白杨严重退化，河岸侵蚀加剧，多种鸟类和海狸的栖息地随之崩溃。狼的回归在短时间内改变了这一局面。麋鹿不仅数量减少，行为模式也发生了改变——它们开始回避在开阔河谷长时间驻留，植被得以迅速恢复。随着河岸植被的恢复，海狸回归并筑坝，形成湿地，为水獭、鸭类和两栖动物提供了栖息地。植物根系稳固了河岸土壤，河流形态甚至发生了可测量的改变。这一案例深刻揭示了顶级捕食者在维持生态系统复杂平衡中所扮演的不可替代角色，为全球范围内的野生动物保育和生态修复提供了宝贵的科学依据。",
    pinyin: ["nián", "měi", "guó", "zhèng", "fǔ", "jiāng", "huī", "láng", "chóng", "xīn", "yǐn", "rù", "huáng", "shí", "guó", "jiā", "gōng", "yuán", "kāi", "chuàng", "le", "shēng", "tài", "xué", "shǐ", "shàng", "zuì", "zhù", "míng", "de", "yíng", "yǎng", "jí", "lián", "shí", "yàn", "zài", "láng", "xiāo", "shī", "de", "qī", "shí", "nián", "jiān", "mí", "lù", "zhǒng", "qún", "shù", "liàng", "jí", "jù", "péng", "zhàng", "dà", "liàng", "kěn", "shí", "hé", "gǔ", "zhí", "bèi", "dǎo", "zhì", "liǔ", "shù", "hé", "bái", "yáng", "yán", "zhòng", "tuì", "huà", "hé", "àn", "qīn", "shí", "jiā", "jù", "duō", "zhǒng", "niǎo", "lèi", "hé", "hǎi", "lí", "de", "qī", "xī", "dì", "suí", "zhī", "bēng", "kuì", "láng", "de", "huí", "guī", "zài", "duǎn", "shí", "jiān", "nèi", "gǎi", "biàn", "le", "zhè", "yī", "jú", "miàn", "mí", "lù", "bù", "jǐn", "shù", "liàng", "jiǎn", "shǎo", "xíng", "wéi", "mó", "shì", "yě", "fā", "shēng", "le", "gǎi", "biàn", "tā", "men", "kāi", "shǐ", "huí", "bì", "zài", "kāi", "kuò", "hé", "gǔ", "zhǎng", "shí", "jiān", "zhù", "liú", "zhí", "bèi", "dé", "yǐ", "xùn", "sù", "huī", "fù", "suí", "zhe", "hé", "àn", "zhí", "bèi", "de", "huī", "fù", "hǎi", "lí", "huí", "guī", "bìng", "zhù", "bà", "xíng", "chéng", "shī", "dì", "wèi", "shuǐ", "tǎ", "yā", "lèi", "hé", "liǎng", "qī", "dòng", "wù", "tí", "gōng", "le", "qī", "xī", "dì", "zhí", "wù", "gēn", "xì", "wěn", "gù", "le", "hé", "àn", "tǔ", "rǎng", "hé", "liú", "xíng", "tài", "shèn", "zhì", "fā", "shēng", "le", "kě", "cè", "liáng", "de", "gǎi", "biàn", "zhè", "yī", "àn", "lì", "shēn", "kè", "jiē", "shì", "le", "dǐng", "jí", "bǔ", "shí", "zhě", "zài", "wéi", "chí", "shēng", "tài", "xì", "tǒng", "fù", "zá", "píng", "héng", "zhōng", "suǒ", "bàn", "yǎn", "de", "bù", "kě", "tì", "dài", "jué", "sè", "wèi", "quán", "qiú", "fàn", "wéi", "nèi", "de", "yě", "shēng", "dòng", "wù", "bǎo", "yù", "hé", "shēng", "tài", "xiū", "fù", "tí", "gōng", "le", "bǎo", "guì", "de", "kē", "xué", "yī", "jù"]
  },

  {
    subject: "Animals",
    topic: "Coral Reefs",
    difficulty: "medium",
    title: "Coral Reefs: Rainforests of the Sea | 珊瑚礁：海洋中的热带雨林",
    content: "珊瑚礁覆盖的海洋面积不足0.1%，却养育了全球超过四分之一的海洋物种，被誉为「海洋中的热带雨林」。珊瑚本身是一种微小的动物，它们分泌碳酸钙骨骼，共同构建起庞大的三维礁体结构，为鱼类、甲壳类和软体动物提供栖息、觅食和繁殖的场所。珊瑚与体内共生的虫黄藻维持着精妙的互利关系：藻类通过光合作用为珊瑚提供高达90%的能量，珊瑚则为藻类提供庇护所和代谢废物作为营养。然而，这一精妙的共生体系对温度极为敏感。海水升温超过临界阈值仅数周，珊瑚便会排出共生藻，露出白色碳酸钙骨骼，即珊瑚白化。轻度白化事件可以恢复，但持续或反复的升温会导致珊瑚死亡。科学家预测，若全球升温达到2摄氏度，超过99%的珊瑚礁将面临严重威胁。珊瑚礁的消失不仅是生物多样性的损失，更将使依赖礁区渔业和旅游业为生的数亿人口陷入生计危机。",
    pinyin: ["shān", "hú", "jiāo", "fù", "gài", "de", "hǎi", "yáng", "miàn", "jī", "bù", "zú", "què", "yǎng", "yù", "le", "quán", "qiú", "chāo", "guò", "sì", "fēn", "zhī", "yī", "de", "hǎi", "yáng", "wù", "zhǒng", "bèi", "yù", "wéi", "hǎi", "yáng", "zhōng", "de", "rè", "dài", "yǔ", "lín", "shān", "hú", "běn", "shēn", "shì", "yī", "zhǒng", "wēi", "xiǎo", "de", "dòng", "wù", "tā", "men", "fēn", "mì", "tàn", "suān", "gài", "gǔ", "gé", "gòng", "tóng", "gòu", "jiàn", "qǐ", "páng", "dà", "de", "sān", "wéi", "jiāo", "tǐ", "jié", "gòu", "wèi", "yú", "lèi", "jiǎ", "qiào", "lèi", "hé", "ruǎn", "tǐ", "dòng", "wù", "tí", "gōng", "qī", "xī", "mì", "shí", "hé", "fán", "zhí", "de", "chǎng", "suǒ", "shān", "hú", "yǔ", "tǐ", "nèi", "gòng", "shēng", "de", "chóng", "huáng", "zǎo", "wéi", "chí", "zhe", "jīng", "miào", "de", "hù", "lì", "guān", "xì", "zǎo", "lèi", "tōng", "guò", "guāng", "hé", "zuò", "yòng", "wèi", "shān", "hú", "tí", "gōng", "gāo", "dá", "de", "néng", "liàng", "shān", "hú", "zé", "wèi", "zǎo", "lèi", "tí", "gōng", "bì", "hù", "suǒ", "hé", "dài", "xiè", "fèi", "wù", "zuò", "wéi", "yíng", "yǎng", "rán", "ér", "zhè", "yī", "jīng", "miào", "de", "gòng", "shēng", "tǐ", "xì", "duì", "wēn", "dù", "jí", "wéi", "mǐn", "gǎn", "hǎi", "shuǐ", "shēng", "wēn", "chāo", "guò", "lín", "jiè", "yù", "zhí", "jǐn", "shù", "zhōu", "shān", "hú", "biàn", "huì", "pái", "chū", "gòng", "shēng", "zǎo", "lù", "chū", "bái", "sè", "tàn", "suān", "gài", "gǔ", "gé", "jí", "shān", "hú", "bái", "huà", "qīng", "dù", "bái", "huà", "shì", "jiàn", "kě", "yǐ", "huī", "fù", "dàn", "chí", "xù", "huò", "fǎn", "fù", "de", "shēng", "wēn", "huì", "dǎo", "zhì", "shān", "hú", "sǐ", "wáng", "kē", "xué", "jiā", "yù", "cè", "ruò", "quán", "qiú", "shēng", "wēn", "dá", "dào", "shè", "shì", "dù", "chāo", "guò", "de", "shān", "hú", "jiāo", "jiāng", "miàn", "lín", "yán", "zhòng", "wēi", "xié", "shān", "hú", "jiāo", "de", "xiāo", "shī", "bù", "jǐn", "shì", "shēng", "wù", "duō", "yàng", "xìng", "de", "sǔn", "shī", "gèng", "jiāng", "shǐ", "yī", "lài", "jiāo", "qū", "yú", "yè", "hé", "lǚ", "yóu", "yè", "wéi", "shēng", "de", "shù", "yì", "rén", "kǒu", "xiàn", "rù", "shēng", "jì", "wēi", "jī"]
  },

  {
    subject: "Animals",
    topic: "Apes",
    difficulty: "medium",
    title: "Primate Intelligence & Conservation | 灵长类智力与保护",
    content: "大猿——包括黑猩猩、大猩猩、倭黑猩猩和猩猩——在认知能力上最接近人类。黑猩猩能够制造和使用工具，表现出复杂的社会结构和政治行为。大猩猩虽然体型庞大但性格温和，具有丰富的情感生活。倭黑猩猩以其社会结构和性行为的独特模式而闻名。猩猩具有强大的学习能力和创造力。对大猿的研究揭示了人类智力的进化根源。然而，所有大猿种群都面临严重威胁。栖息地丧失、非法贸易和疾病使这些物种处于灭绝危险。保护大猿需要保护其森林栖息地和制止非法捕猎。动物园和研究机构进行了保护和教育工作。国际条约禁止大猿贸易。大猿的未来取决于人类是否有决心保护它们。",
    pinyin: ["dà", "yuán", "bāo", "kuò", "hēi", "xīng", "xīng", "dà", "xīng", "xīng", "wō", "hēi", "xīng", "xīng", "hé", "xīng", "xīng", "zài", "rèn", "zhī", "néng", "lì", "shàng", "zuì", "jiē", "jìn", "rén", "lèi", "hēi", "xīng", "xīng", "néng", "gòu", "zhì", "zào", "hé", "shǐ", "yòng", "gōng", "jù", "biǎo", "xiàn", "chū", "fù", "zá", "de", "shè", "huì", "jié", "gòu", "hé", "zhèng", "zhì", "xíng", "wéi", "dà", "xīng", "xīng", "suī", "rán", "tǐ", "xíng", "páng", "dà", "dàn", "xìng", "gé", "wēn", "hé", "jù", "yǒu", "fēng", "fù", "de", "qíng", "gǎn", "shēng", "huó", "wō", "hēi", "xīng", "xīng", "yǐ", "qí", "shè", "huì", "jié", "gòu", "hé", "xìng", "xíng", "wèi", "de", "dú", "tè", "mó", "shì", "ér", "wén", "míng", "xīng", "xīng", "jù", "yǒu", "qiáng", "dà", "de", "xué", "xí", "néng", "lì", "hé", "chuàng", "zào", "lì", "duì", "dà", "yuán", "de", "yán", "jiū", "jiē", "shì", "le", "rén", "lèi", "zhì", "lì", "de", "jìn", "huà", "gēn", "yuán", "rán", "ér", "suǒ", "yǒu", "dà", "yuán", "zhǒng", "qún", "dōu", "miàn", "lín", "yán", "zhòng", "wēi", "xié", "qī", "xī", "dì", "sàng", "shī", "fēi", "fǎ", "mào", "yì", "hé", "jí", "bìng", "shǐ", "zhè", "xiē", "wù", "zhǒng", "chǔ", "yú", "miè", "jué", "wēi", "xiǎn", "bǎo", "hù", "dà", "yuán", "xū", "yào", "bǎo", "hù", "qí", "sēn", "lín", "qī", "xī", "dì", "hé", "zhì", "zhǐ", "fēi", "fǎ", "bǔ", "liè", "dòng", "wù", "yuán", "hé", "yán", "jiū", "jī", "gòu", "jìn", "xíng", "le", "bǎo", "hù", "hé", "jiào", "yù", "gōng", "zuò", "guó", "jì", "tiáo", "yuē", "jìn", "zhǐ", "dà", "yuán", "mào", "yì", "dà", "yuán", "de", "wèi", "lái", "qǔ", "jué", "yú", "rén", "lèi", "shì", "fǒu", "yǒu", "jué", "xīn", "bǎo", "hù", "tā", "men"]
  },

  {
    subject: "Animals",
    topic: "Migrations",
    difficulty: "medium",
    title: "Animal Migration Phenomena | 动物迁徙现象",
    content: "许多动物物种进行年度迁徙，跨越数千公里以追寻食物或繁殖机会。迁徙的触发因素包括季节变化、食物可用性和繁殖本能。北美红鹤的迁徙涉及数百万只鸟的协调运动。太平洋岛屿间的海鸟飞行依赖于太阳位置和地球磁场导航。鲸鱼从冷水觅食地迁至温暖的交配繁殖地。斑马和角马在非洲草原的大迁徙涉及数百万头动物。昆虫迁徙如君主蝴蝶代际轮换的路线涉及基因记忆。迁徙在进化上获得了巨大利益，但也冒着极大风险。气候变化改变了迁徙的时间和路线，威胁了适应特定时间表的物种。栖息地破坏切断了迁徙路线。保护迁徙动物需要跨越国界的合作。迁徙是自然界最壮观的现象之一。",
    pinyin: ["xǔ", "duō", "dòng", "wù", "wù", "zhǒng", "jìn", "xíng", "nián", "dù", "qiān", "xǐ", "kuà", "yuè", "shù", "qiān", "gōng", "lǐ", "yǐ", "zhuī", "xún", "shí", "wù", "huò", "fán", "zhí", "jī", "huì", "qiān", "xǐ", "de", "chù", "fā", "yīn", "sù", "bāo", "kuò", "jì", "jié", "biàn", "huà", "shí", "wù", "kě", "yòng", "xìng", "hé", "fán", "zhí", "běn", "néng", "běi", "měi", "hóng", "hè", "de", "qiān", "xǐ", "shè", "jí", "shù", "bǎi", "wàn", "zhǐ", "niǎo", "de", "xié", "tiáo", "yùn", "dòng", "tài", "píng", "yáng", "dǎo", "yǔ", "jiān", "de", "hǎi", "niǎo", "fēi", "xíng", "yī", "lài", "yú", "tài", "yáng", "wèi", "zhì", "hé", "dì", "qiú", "cí", "chǎng", "dǎo", "háng", "jīng", "yú", "cóng", "lěng", "shuǐ", "mì", "shí", "dì", "qiān", "zhì", "wēn", "nuǎn", "de", "jiāo", "pèi", "fán", "zhí", "dì", "bān", "mǎ", "hé", "jiǎo", "mǎ", "zài", "fēi", "zhōu", "cǎo", "yuán", "de", "dà", "qiān", "xǐ", "shè", "jí", "shù", "bǎi", "wàn", "tóu", "dòng", "wù", "kūn", "chóng", "qiān", "xǐ", "rú", "jūn", "zhǔ", "hú", "dié", "dài", "jì", "lún", "huàn", "de", "lù", "xiàn", "shè", "jí", "jī", "yīn", "jì", "yì", "qiān", "xǐ", "zài", "jìn", "huà", "shàng", "huò", "dé", "le", "jù", "dà", "lì", "yì", "dàn", "yě", "mào", "zhe", "jí", "dà", "fēng", "xiǎn", "qì", "hòu", "biàn", "huà", "gǎi", "biàn", "le", "qiān", "xǐ", "de", "shí", "jiān", "hé", "lù", "xiàn", "wēi", "xié", "le", "shì", "yìng", "tè", "dìng", "shí", "jiān", "biǎo", "de", "wù", "zhǒng", "qī", "xī", "dì", "pò", "huài", "qiē", "duàn", "le", "qiān", "xǐ", "lù", "xiàn", "bǎo", "hù", "qiān", "xǐ", "dòng", "wù", "xū", "yào", "kuà", "yuè", "guó", "jiè", "de", "hé", "zuò", "qiān", "xǐ", "shì", "zì", "rán", "jiè", "zuì", "zhuàng", "guān", "de", "xiàn", "xiàng", "zhī", "yī"]
  },

  {
    subject: "Animals",
    topic: "Insects",
    difficulty: "medium",
    title: "Insect Societies & Behavior | 昆虫社会与行为",
    content: "昆虫如蜜蜂、蚂蚁和白蚁形成了高度组织的社会。蜜蜂的蜂巢包含数千个个体，分工精细。蜂后产卵，工蜂收集食物和照顾幼虫，雄蜂与蜂后交配。蜜蜂通过舞蹈与群体交流食物来源。蚂蚁群落使用化学信号（费罗蒙）沟通。白蚁巢穴有复杂的通风系统。昆虫社会的效率来自个体的相对「无脑」但协调一致。集体行为产生了智能涌现。蟑螂、蟋蟀等昆虫有复杂的交配行为和信号系统。捕食者如蜻蜓和蜘蛛（不是昆虫但也是节肢动物）有精细的视觉和狩猎策略。昆虫对生态系统至关重要，作为授粉者、分解者和食物链的一部分。昆虫种群的下降是生态警报。",
    pinyin: ["kūn", "chóng", "rú", "mì", "fēng", "mǎ", "yǐ", "hé", "bái", "yǐ", "xíng", "chéng", "le", "gāo", "dù", "zǔ", "zhī", "de", "shè", "huì", "mì", "fēng", "de", "fēng", "cháo", "bāo", "hán", "shù", "qiān", "gè", "gè", "tǐ", "fēn", "gōng", "jīng", "xì", "fēng", "hòu", "chǎn", "luǎn", "gōng", "fēng", "shōu", "jí", "shí", "wù", "hé", "zhào", "gù", "yòu", "chóng", "xióng", "fēng", "yǔ", "fēng", "hòu", "jiāo", "pèi", "mì", "fēng", "tōng", "guò", "wǔ", "dǎo", "yǔ", "qún", "tǐ", "jiāo", "liú", "shí", "wù", "lái", "yuán", "mǎ", "yǐ", "qún", "luò", "shǐ", "yòng", "huà", "xué", "xìn", "hào", "fèi", "luó", "méng", "gōu", "tōng", "bái", "yǐ", "cháo", "xué", "yǒu", "fù", "zá", "de", "tōng", "fēng", "xì", "tǒng", "kūn", "chóng", "shè", "huì", "de", "xiào", "lǜ", "lái", "zì", "gè", "tǐ", "de", "xiāng", "duì", "wú", "nǎo", "dàn", "xié", "tiáo", "yí", "zhì", "jí", "tǐ", "xíng", "wéi", "chǎn", "shēng", "le", "zhì", "néng", "yǒng", "xiàn", "zhāng", "láng", "xī", "shuài", "děng", "kūn", "chóng", "yǒu", "fù", "zá", "de", "jiāo", "pèi", "xíng", "wéi", "hé", "xìn", "hào", "xì", "tǒng", "bǔ", "shí", "zhě", "rú", "qīng", "tíng", "hé", "zhī", "zhū", "bú", "shì", "kūn", "chóng", "dàn", "yě", "shì", "jié", "zhī", "dòng", "wù", "yǒu", "jīng", "xì", "de", "shì", "jué", "hé", "shòu", "liè", "cè", "lüè", "kūn", "chóng", "duì", "shēng", "tài", "xì", "tǒng", "zhì", "guān", "zhòng", "yào", "zuò", "wéi", "shòu", "fěn", "zhě", "fēn", "jiě", "zhě", "hé", "shí", "wù", "liàn", "de", "yī", "bù", "fèn", "kūn", "chóng", "zhǒng", "qún", "de", "xià", "jiàng", "shì", "shēng", "tài", "jǐng", "bào"]
  },

  {
    subject: "Animals",
    topic: "Birds of Prey",
    difficulty: "medium",
    title: "Birds of Prey: Predators & Adaptations | 猛禽：捕食者与适应",
    content: "鹰、隼和猫头鹰是杰出的捕食者，都具有高度专门的适应。鹰的视力是人类的8倍。隼以其超音速俯冲速度而闻名，可达每小时200英里。猫头鹰的听觉能够定位完全黑暗中的猎物。它们的身体设计优化了能量效率和机动性。爪子可以施加极大的压力。嘴喙尖锐且强大。羽毛设计使飞行无声。这些鸟处于食物链顶端。它们的种群数量反映了整个生态系统的健康。过去，杀虫剂如DDT通过生物富集威胁了猛禽，导致蛋壳变薄。禁止DDT和其他保护措施使许多物种恢复。鹰和隼仍面临栖息地丧失和非法捕猎。保护猛禽需要保护其自然栖息地。",
    pinyin: ["yīng", "sǔn", "hé", "māo", "tóu", "yīng", "shì", "jié", "chū", "de", "bǔ", "shí", "zhě", "dōu", "jù", "yǒu", "gāo", "dù", "zhuān", "mén", "de", "shì", "yìng", "yīng", "de", "shì", "lì", "shì", "rén", "lèi", "de", "bèi", "sǔn", "yǐ", "qí", "chāo", "yīn", "sù", "fǔ", "chōng", "sù", "dù", "ér", "wén", "míng", "kě", "dá", "měi", "xiǎo", "shí", "yīng", "lǐ", "māo", "tóu", "yīng", "de", "tīng", "jué", "néng", "gòu", "dìng", "wèi", "wán", "quán", "hēi", "àn", "zhōng", "de", "liè", "wù", "tā", "men", "de", "shēn", "tǐ", "shè", "jì", "yōu", "huà", "le", "néng", "liàng", "xiào", "lǜ", "hé", "jī", "dòng", "xìng", "zhuǎ", "zi", "kě", "yǐ", "shī", "jiā", "jí", "dà", "de", "yā", "lì", "zuǐ", "huì", "jiān", "ruì", "qiě", "qiáng", "dà", "yǔ", "máo", "shè", "jì", "shǐ", "fēi", "xíng", "wú", "shēng", "zhè", "xiē", "niǎo", "chǔ", "yú", "shí", "wù", "liàn", "dǐng", "duān", "tā", "men", "de", "zhǒng", "qún", "shù", "liàng", "fǎn", "yìng", "le", "zhěng", "gè", "shēng", "tài", "xì", "tǒng", "de", "jiàn", "kāng", "guò", "qù", "shā", "chóng", "jì", "rú", "tōng", "guò", "shēng", "wù", "fù", "jí", "wēi", "xié", "le", "měng", "qín", "dǎo", "zhì", "dàn", "ké", "biàn", "báo", "jìn", "zhǐ", "hé", "qí", "tā", "bǎo", "hù", "cuò", "shī", "shǐ", "xǔ", "duō", "wù", "zhǒng", "huī", "fù", "yīng", "hé", "sǔn", "réng", "miàn", "lín", "qī", "xī", "dì", "sàng", "shī", "hé", "fēi", "fǎ", "bǔ", "liè", "bǎo", "hù", "měng", "qín", "xū", "yào", "bǎo", "hù", "qí", "zì", "rán", "qī", "xī", "dì"]
  },

  {
    subject: "Animals",
    topic: "Domestication",
    difficulty: "medium",
    title: "Animal Domestication History | 动物驯化历史",
    content: "人类对动物的驯化是文明发展的关键。狗是第一种被驯化的动物，约15,000年前从灰狼驯化而来。驯化改变了动物的行为、外观和遗传学。选择性繁殖加强了特定特征。农业社会驯化了羊、牛、马、猪和鸡。驯化动物提供食物、劳动力、毛皮和运输。驯化过程涉及创造人为选择压力。人类改变了动物的栖息地和社会结构。驯化导致了显著的遗传变化。某些驯化特征如垂下的耳朵是各种驯化物种中共同的。现代畜牧业最大化了生产但往往损害了动物福利。可持续和伦理农业试图平衡人类需要和动物福利。驯化改变了人类和动物之间的关系。",
    pinyin: ["rén", "lèi", "duì", "dòng", "wù", "de", "xùn", "huà", "shì", "wén", "míng", "fā", "zhǎn", "de", "guān", "jiàn", "gǒu", "shì", "dì", "yī", "zhǒng", "bèi", "xùn", "huà", "de", "dòng", "wù", "yuē", "nián", "qián", "cóng", "huī", "láng", "xùn", "huà", "ér", "lái", "xùn", "huà", "gǎi", "biàn", "le", "dòng", "wù", "de", "xíng", "wéi", "wài", "guān", "hé", "yí", "chuán", "xué", "xuǎn", "zé", "xìng", "fán", "zhí", "jiā", "qiáng", "le", "tè", "dìng", "tè", "zhēng", "nóng", "yè", "shè", "huì", "xùn", "huà", "le", "yáng", "niú", "mǎ", "zhū", "hé", "jī", "xùn", "huà", "dòng", "wù", "tí", "gōng", "shí", "wù", "láo", "dòng", "lì", "máo", "pí", "hé", "yùn", "shū", "xùn", "huà", "guò", "chéng", "shè", "jí", "chuàng", "zào", "rén", "wéi", "xuǎn", "zé", "yā", "lì", "rén", "lèi", "gǎi", "biàn", "le", "dòng", "wù", "de", "qī", "xī", "dì", "hé", "shè", "huì", "jié", "gòu", "xùn", "huà", "dǎo", "zhì", "le", "xiǎn", "zhù", "de", "yí", "chuán", "biàn", "huà", "mǒu", "xiē", "xùn", "huà", "tè", "zhēng", "rú", "chuí", "xià", "de", "ěr", "duǒ", "shì", "gè", "zhǒng", "xùn", "huà", "wù", "zhǒng", "zhōng", "gòng", "tóng", "de", "xiàn", "dài", "xù", "mù", "yè", "zuì", "dà", "huà", "le", "shēng", "chǎn", "dàn", "wǎng", "wǎng", "sǔn", "hài", "le", "dòng", "wù", "fú", "lì", "kě", "chí", "xù", "hé", "lún", "lǐ", "nóng", "yè", "shì", "tú", "píng", "héng", "rén", "lèi", "xū", "yào", "hé", "dòng", "wù", "fú", "lì", "xùn", "huà", "gǎi", "biàn", "le", "rén", "lèi", "hé", "dòng", "wù", "zhī", "jiān", "de", "guān", "xì"]
  },

  {
    subject: "Animals",
    topic: "Evolution",
    difficulty: "medium",
    title: "Evolution: The Power of Natural Selection | 进化论：自然选择的力量",
    content: "查尔斯·达尔文在1859年出版的《物种起源》中系统阐述了自然选择理论，彻底改变了人类对生命多样性起源的理解。自然选择的逻辑简洁有力：个体间存在遗传变异；有利变异使个体更有可能存活和繁殖；有利变异因此在种群中逐代积累，最终导致物种改变甚至新物种的形成。现代综合进化论将达尔文的自然选择与孟德尔遗传学和分子生物学融合，构建了更完整的进化框架。化石记录、分子系统发育学、比较解剖学和胚胎学从不同角度为进化理论提供了相互印证的证据。值得注意的是，进化并无方向性或目的性——它不是一个不断走向「完美」或「复杂化」的过程，而是物种对当前环境压力的适应性响应。抗生素耐药性的快速演变，是我们在日常生活中可以直接观测到的自然选择运作的鲜活案例。",
    pinyin: ["chá", "ěr", "sī", "dá", "ěr", "wén", "zài", "nián", "chū", "bǎn", "de", "wù", "zhǒng", "qǐ", "yuán", "zhōng", "xì", "tǒng", "chǎn", "shù", "le", "zì", "rán", "xuǎn", "zé", "lǐ", "lùn", "chè", "dǐ", "gǎi", "biàn", "le", "rén", "lèi", "duì", "shēng", "mìng", "duō", "yàng", "xìng", "qǐ", "yuán", "de", "lǐ", "jiě", "zì", "rán", "xuǎn", "zé", "de", "luó", "jí", "jiǎn", "jié", "yǒu", "lì", "gè", "tǐ", "jiān", "cún", "zài", "yí", "chuán", "biàn", "yì", "yǒu", "lì", "biàn", "yì", "shǐ", "gè", "tǐ", "gèng", "yǒu", "kě", "néng", "cún", "huó", "hé", "fán", "zhí", "yǒu", "lì", "biàn", "yì", "yīn", "cǐ", "zài", "zhǒng", "qún", "zhōng", "zhú", "dài", "jī", "lěi", "zuì", "zhōng", "dǎo", "zhì", "wù", "zhǒng", "gǎi", "biàn", "shèn", "zhì", "xīn", "wù", "zhǒng", "de", "xíng", "chéng", "xiàn", "dài", "zōng", "hé", "jìn", "huà", "lùn", "jiāng", "dá", "ěr", "wén", "de", "zì", "rán", "xuǎn", "zé", "yǔ", "mèng", "dé", "ěr", "yí", "chuán", "xué", "hé", "fēn", "zǐ", "shēng", "wù", "xué", "róng", "hé", "gòu", "jiàn", "le", "gèng", "wán", "zhěng", "de", "jìn", "huà", "kuāng", "jià", "huà", "shí", "jì", "lù", "fèn", "zǐ", "xì", "tǒng", "fā", "yù", "xué", "bǐ", "jiào", "jiě", "pōu", "xué", "hé", "pēi", "tāi", "xué", "cóng", "bù", "tóng", "jiǎo", "dù", "wèi", "jìn", "huà", "lǐ", "lùn", "tí", "gōng", "le", "xiāng", "hù", "yìn", "zhèng", "de", "zhèng", "jù", "zhí", "de", "zhù", "yì", "de", "shì", "jìn", "huà", "bìng", "wú", "fāng", "xiàng", "xìng", "huò", "mù", "dì", "xìng", "tā", "bú", "shì", "yí", "gè", "bù", "duàn", "zǒu", "xiàng", "wán", "měi", "huò", "fù", "zá", "huà", "de", "guò", "chéng", "ér", "shì", "wù", "zhǒng", "duì", "dāng", "qián", "huán", "jìng", "yā", "lì", "de", "shì", "yìng", "xìng", "xiǎng", "yìng", "kàng", "shēng", "sù", "nài", "yào", "xìng", "de", "kuài", "sù", "yǎn", "biàn", "shì", "wǒ", "men", "zài", "rì", "cháng", "shēng", "huó", "zhōng", "kě", "yǐ", "zhí", "jiē", "guān", "cè", "dào", "de", "zì", "rán", "xuǎn", "zé", "yùn", "zuò", "de", "xiān", "huó", "àn", "lì"]
  },

  {
    subject: "Animals",
    topic: "Symbiosis",
    difficulty: "medium",
    title: "Symbiotic Relationships in Nature | 自然中的共生关系",
    content: "许多生物依赖于相互依存的关系生存。互利共生中两种物种都获益：蜜蜂与开花植物、清洁鱼与大型鱼。寄生关系中一个物种获益而另一个受害：蚊虫与宿主、跳蚤与狗。竞争关系中物种争夺相同资源。捕食者-猎物关系驱动进化。细菌和真菌与植物根形成共生关系，帮助植物获取营养。动物肠道中的细菌帮助消化。珊瑚与虫黄藻的共生是许多海洋生态系统的基础。共生表明进化不是竞争而是合作。许多复杂生物是来自不同物种的共生体的结果。理解共生帮助我们理解生态系统的复杂性。破坏共生关系会导致生态系统衰退。",
    pinyin: ["xǔ", "duō", "shēng", "wù", "yī", "lài", "yú", "xiāng", "hù", "yī", "cún", "de", "guān", "xì", "shēng", "cún", "hù", "lì", "gòng", "shēng", "zhōng", "liǎng", "zhǒng", "wù", "zhǒng", "dōu", "huò", "yì", "mì", "fēng", "yǔ", "kāi", "huā", "zhí", "wù", "qīng", "jié", "yú", "yǔ", "dà", "xíng", "yú", "jì", "shēng", "guān", "xì", "zhōng", "yí", "gè", "wù", "zhǒng", "huò", "yì", "ér", "lìng", "yí", "gè", "shòu", "hài", "wén", "chóng", "yǔ", "sù", "zhǔ", "tiào", "zǎo", "yǔ", "gǒu", "jìng", "zhēng", "guān", "xì", "zhōng", "wù", "zhǒng", "zhēng", "duó", "xiāng", "tóng", "zī", "yuán", "bǔ", "shí", "zhě", "liè", "wù", "guān", "xì", "qū", "dòng", "jìn", "huà", "xì", "jūn", "hé", "zhēn", "jūn", "yǔ", "zhí", "wù", "gēn", "xíng", "chéng", "gòng", "shēng", "guān", "xì", "bāng", "zhù", "zhí", "wù", "huò", "qǔ", "yíng", "yǎng", "dòng", "wù", "cháng", "dào", "zhōng", "de", "xì", "jūn", "bāng", "zhù", "xiāo", "huà", "shān", "hú", "yǔ", "chóng", "huáng", "zǎo", "de", "gòng", "shēng", "shì", "xǔ", "duō", "hǎi", "yáng", "shēng", "tài", "xì", "tǒng", "de", "jī", "chǔ", "gòng", "shēng", "biǎo", "míng", "jìn", "huà", "bú", "shì", "jìng", "zhēng", "ér", "shì", "hé", "zuò", "xǔ", "duō", "fù", "zá", "shēng", "wù", "shì", "lái", "zì", "bù", "tóng", "wù", "zhǒng", "de", "gòng", "shēng", "tǐ", "de", "jié", "guǒ", "lǐ", "jiě", "gòng", "shēng", "bāng", "zhù", "wǒ", "men", "lǐ", "jiě", "shēng", "tài", "xì", "tǒng", "de", "fù", "zá", "xìng", "pò", "huài", "gòng", "shēng", "guān", "xì", "huì", "dǎo", "zhì", "shēng", "tài", "xì", "tǒng", "shuāi", "tuì"]
  },

  {
    subject: "Animals",
    topic: "Endangered Species",
    difficulty: "medium",
    title: "Conservation of Endangered Species | 濒危物种的保护",
    content: "人为活动已导致物种灭绝速率上升1000倍。栖息地破坏、过度捕猎、污染和气候变化是主要威胁。许多物种已处于灭绝边缘。大象因象牙贸易而被猎杀。穿山甲因鳞片贸易而濒临灭绝。黑犀牛的种群从数百万降至几千。蓝鲸曾被捕鲸业几乎灭绝。保护濒危物种需要多管齐下的方法：保护栖息地、执行捕猎禁令、饲养繁殖计划和国际条约。《濒危野生动植物种国际贸易公约》禁止某些物种的商业贸易。自然保护区为物种提供保护的避难所。人工繁殖帮助一些物种恢复，如加州秃鹰。然而，永久的解决方案需要解决人口增长、贫困和不可持续的消费。所有物种的保护是生物多样性维护的关键。",
    pinyin: ["rén", "wéi", "huó", "dòng", "yǐ", "dǎo", "zhì", "wù", "zhǒng", "miè", "jué", "sù", "lǜ", "shàng", "shēng", "bèi", "qī", "xī", "dì", "pò", "huài", "guò", "dù", "bǔ", "liè", "wū", "rǎn", "hé", "qì", "hòu", "biàn", "huà", "shì", "zhǔ", "yào", "wēi", "xié", "xǔ", "duō", "wù", "zhǒng", "yǐ", "chǔ", "yú", "miè", "jué", "biān", "yuán", "dà", "xiàng", "yīn", "xiàng", "yá", "mào", "yì", "ér", "bèi", "liè", "shā", "chuān", "shān", "jiǎ", "yīn", "lín", "piàn", "mào", "yì", "ér", "bīn", "lín", "miè", "jué", "hēi", "xī", "niú", "de", "zhǒng", "qún", "cóng", "shù", "bǎi", "wàn", "jiàng", "zhì", "jǐ", "qiān", "lán", "jīng", "céng", "bèi", "bǔ", "jīng", "yè", "jī", "hū", "miè", "jué", "bǎo", "hù", "bīn", "wēi", "wù", "zhǒng", "xū", "yào", "duō", "guǎn", "qí", "xià", "de", "fāng", "fǎ", "bǎo", "hù", "qī", "xī", "dì", "zhí", "xíng", "bǔ", "liè", "jìn", "lìng", "sì", "yǎng", "fán", "zhí", "jì", "huà", "hé", "guó", "jì", "tiáo", "yuē", "bīn", "wēi", "yě", "shēng", "dòng", "zhí", "wù", "zhǒng", "guó", "jì", "mào", "yì", "gōng", "yuē", "jìn", "zhǐ", "mǒu", "xiē", "wù", "zhǒng", "de", "shāng", "yè", "mào", "yì", "zì", "rán", "bǎo", "hù", "qū", "wèi", "wù", "zhǒng", "tí", "gōng", "bǎo", "hù", "de", "bì", "nàn", "suǒ", "rén", "gōng", "fán", "zhí", "bāng", "zhù", "yī", "xiē", "wù", "zhǒng", "huī", "fù", "rú", "jiā", "zhōu", "tū", "yīng", "rán", "ér", "yǒng", "jiǔ", "de", "jiě", "jué", "fāng", "àn", "xū", "yào", "jiě", "jué", "rén", "kǒu", "zēng", "zhǎng", "pín", "kùn", "hé", "bù", "kě", "chí", "xù", "de", "xiāo", "fèi", "suǒ", "yǒu", "wù", "zhǒng", "de", "bǎo", "hù", "shì", "shēng", "wù", "duō", "yàng", "xìng", "wéi", "hù", "de", "guān", "jiàn"]
  },

  {
    subject: "Animals",
    topic: "Communication",
    difficulty: "medium",
    title: "Animal Communication Systems | 动物通信系统",
    content: "动物通过多种方式相互交流。声音通信包括鸟歌、鲸鱼歌唱、狼的嚎叫和灵长类的叫声。视觉通信包括肢体语言、颜色变化和信号。化学通信（费罗蒙）在昆虫和哺乳动物中广泛使用。触觉通信在蜜蜂的舞蹈中被利用。电通信在某些鱼类中。大象使用低频声音跨越长距离。乌鸦具有复杂的叫声系统，可能表达特定意义。黑猩猩使用手势和面部表情。通信系统反映了物种的社会复杂性和环境。理解动物通信帮助我们理解它们的思想和社会。通信中的失误或故意欺骗在动物社会中很常见。",
    pinyin: ["dòng", "wù", "tōng", "guò", "duō", "zhǒng", "fāng", "shì", "xiāng", "hù", "jiāo", "liú", "shēng", "yīn", "tōng", "xìn", "bāo", "kuò", "niǎo", "gē", "jīng", "yú", "gē", "chàng", "láng", "de", "háo", "jiào", "hé", "líng", "zhǎng", "lèi", "de", "jiào", "shēng", "shì", "jué", "tōng", "xìn", "bāo", "kuò", "zhī", "tǐ", "yǔ", "yán", "yán", "sè", "biàn", "huà", "hé", "xìn", "hào", "huà", "xué", "tōng", "xìn", "fèi", "luó", "méng", "zài", "kūn", "chóng", "hé", "bǔ", "rǔ", "dòng", "wù", "zhōng", "guǎng", "fàn", "shǐ", "yòng", "chù", "jué", "tōng", "xìn", "zài", "mì", "fēng", "de", "wǔ", "dǎo", "zhōng", "bèi", "lì", "yòng", "diàn", "tōng", "xìn", "zài", "mǒu", "xiē", "yú", "lèi", "zhōng", "dà", "xiàng", "shǐ", "yòng", "dī", "pín", "shēng", "yīn", "kuà", "yuè", "zhǎng", "jù", "lí", "wū", "yā", "jù", "yǒu", "fù", "zá", "de", "jiào", "shēng", "xì", "tǒng", "kě", "néng", "biǎo", "dá", "tè", "dìng", "yì", "yì", "hēi", "xīng", "xīng", "shǐ", "yòng", "shǒu", "shì", "huó", "miàn", "bù", "biǎo", "qíng", "tōng", "xìn", "xì", "tǒng", "fǎn", "yìng", "le", "wù", "zhǒng", "de", "shè", "huì", "fù", "zá", "xìng", "hé", "huán", "jìng", "lǐ", "jiě", "dòng", "wù", "tōng", "xìn", "bāng", "zhù", "wǒ", "men", "lǐ", "jiě", "tā", "men", "de", "sī", "xiǎng", "hé", "shè", "huì", "tōng", "xìn", "zhōng", "de", "shī", "wù", "huò", "gù", "yì", "qī", "piàn", "zài", "dòng", "wù", "shè", "huì", "zhōng", "hěn", "cháng", "jiàn"]
  },

  {
    subject: "Animals",
    topic: "Parasites",
    difficulty: "medium",
    title: "Parasitism & Disease Vectors | 寄生与疾病传播",
    content: "寄生虫是专门适应在宿主体内或体表生活的生物。它们可以是内寄生虫（蠕虫、原虫）或外寄生虫（跳蚤、虱子、蜱虫）。寄生虫感染影响宿主的营养、能量和生殖。某些寄生虫携带疾病病原体。蚊子传播疟疾、登革热和寨卡病毒。苍蝇可传播如睡眠病的疾病。蜱虫传播莱姆病。某些蠕虫导致营养不良和发育迟缓。蜗牛中间宿主一些血吸虫。寄生关系进化了数百万年。寄生虫已开发出躲避免疫系统的复杂策略。宿主也进化了防御。理解寄生虫对公共卫生很重要。疫苗和驱虫药物可预防寄生虫感染。贫困和不卫生的条件使寄生虫感染更普遍。",
    pinyin: ["jì", "shēng", "chóng", "shì", "zhuān", "mén", "shì", "yìng", "zài", "sù", "zhǔ", "tǐ", "nèi", "huò", "tǐ", "biǎo", "shēng", "huó", "de", "shēng", "wù", "tā", "men", "kě", "yǐ", "shì", "nèi", "jì", "shēng", "chóng", "rú", "chóng", "yuán", "chóng", "huò", "wài", "jì", "shēng", "chóng", "tiào", "zǎo", "shī", "zi", "pí", "chóng", "jì", "shēng", "chóng", "gǎn", "rǎn", "yǐng", "xiǎng", "sù", "zhǔ", "de", "yíng", "yǎng", "néng", "liàng", "hé", "shēng", "zhí", "mǒu", "xiē", "jì", "shēng", "chóng", "xié", "dài", "jí", "bìng", "bìng", "yuán", "tǐ", "wén", "zi", "chuán", "bō", "nüè", "jí", "dēng", "gé", "rè", "huo", "zhài", "kǎ", "bìng", "dú", "cāng", "yíng", "kě", "chuán", "bō", "rú", "shuì", "mián", "bìng", "de", "jí", "bìng", "pí", "chóng", "chuán", "bō", "lái", "mǔ", "bìng", "mǒu", "xiē", "rú", "chóng", "dǎo", "zhì", "yíng", "yǎng", "bù", "liáng", "hé", "fā", "yù", "chí", "huǎn", "wō", "niú", "zhōng", "jiān", "sù", "zhǔ", "yī", "xiē", "xuè", "xī", "chóng", "jì", "shēng", "guān", "xì", "jìn", "huà", "le", "shù", "bǎi", "wàn", "nián", "jì", "shēng", "chóng", "yǐ", "kāi", "fā", "chū", "duǒ", "bì", "miǎn", "yì", "xì", "tǒng", "de", "fù", "zá", "cè", "lüè", "sù", "zhǔ", "yě", "jìn", "huà", "le", "fáng", "yù", "lǐ", "jiě", "jì", "shēng", "chóng", "duì", "gōng", "gòng", "wèi", "shēng", "hěn", "zhòng", "yào", "yì", "miáo", "hé", "qū", "chóng", "yào", "wù", "kě", "yù", "fáng", "jì", "shēng", "chóng", "gǎn", "rǎn", "pín", "kùn", "hé", "bù", "wèi", "shēng", "de", "tiáo", "jiàn", "shǐ", "jì", "shēng", "chóng", "gǎn", "rǎn", "gèng", "pǔ", "biàn"]
  },

  {
    subject: "Animals",
    topic: "Animal Cognition",
    difficulty: "medium",
    title: "Animal Intelligence & Consciousness | 动物智力与意识",
    content: "科学研究揭示了许多动物具有超出我们长期假设的智力水平。乌鸦能够解决复杂问题并使用工具。章鱼具有高度可塑性和学习能力。黑猩猩表现出自我意识和远期规划。大象表现出悲伤和同情。狗理解数百个词。鹦鹉能够学习语言。某些鱼类表现出个性和偏好。动物意识仍是哲学和科学辩论的主题。我们如何定义意识？是否只有人类拥有意识？数据表明许多物种具有自我意识的某些方面。对动物认知的理解改变了我们对道德和伦理的思考。如果动物能思考和感受，我们应该改变对待它们的方式。动物福利和伦理考虑越来越受关注。认识动物的心智生活对保护很重要。",
    pinyin: ["kē", "xué", "yán", "jiū", "jiē", "shì", "le", "xǔ", "duō", "dòng", "wù", "jù", "yǒu", "chāo", "chū", "wǒ", "men", "cháng", "qī", "jiǎ", "shè", "de", "zhì", "lì", "shuǐ", "píng", "wū", "yā", "néng", "gòu", "jiě", "jué", "fù", "zá", "wèn", "tí", "bìng", "shǐ", "yòng", "gōng", "jù", "zhāng", "yú", "jù", "yǒu", "gāo", "dù", "kě", "sù", "xìng", "hé", "xué", "xí", "néng", "lì", "hēi", "xīng", "xīng", "biǎo", "xiàn", "chū", "zì", "wǒ", "yì", "shí", "hé", "yuǎn", "qī", "guī", "huà", "dà", "xiàng", "biǎo", "xiàn", "chū", "bēi", "shāng", "hé", "tóng", "qíng", "gǒu", "lǐ", "xiè", "shù", "bǎi", "gè", "cí", "yīng", "wǔ", "néng", "gòu", "xué", "xí", "yǔ", "yán", "mǒu", "xiē", "yú", "lèi", "biǎo", "xiàn", "chū", "gè", "xìng", "hé", "piān", "hǎo", "dòng", "wù", "yì", "shí", "réng", "shì", "zhé", "xué", "hé", "kē", "xué", "biàn", "lùn", "de", "zhǔ", "tí", "wǒ", "men", "rú", "hé", "dìng", "yì", "yì", "shí", "shì", "fǒu", "zhǐ", "yǒu", "rén", "lèi", "yōng", "yǒu", "yì", "shí", "shù", "jù", "biǎo", "míng", "xǔ", "duō", "wù", "zhǒng", "jù", "yǒu", "zì", "wǒ", "yì", "shí", "de", "mǒu", "xiē", "fāng", "miàn", "duì", "dòng", "wù", "rèn", "zhī", "de", "lǐ", "jiě", "gǎi", "biàn", "le", "wǒ", "men", "duì", "dào", "dé", "hé", "lún", "lǐ", "de", "sī", "kǎo", "rú", "guǒ", "dòng", "wù", "néng", "sī", "kǎo", "hé", "gǎn", "shòu", "wǒ", "men", "yīng", "gāi", "gǎi", "biàn", "duì", "dài", "tā", "men", "de", "fāng", "shì", "dòng", "wù", "fú", "lì", "hé", "lún", "lǐ", "kǎo", "lǜ", "yuè", "lái", "yuè", "shòu", "guān", "zhù", "rèn", "shí", "dòng", "wù", "de", "xīn", "zhì", "shēng", "huó", "duì", "bǎo", "hù", "hěn", "zhòng", "yào"]
  },

  {
    subject: "Animals",
    topic: "Marine Mammals",
    difficulty: "medium",
    title: "Whales: Giants of the Ocean | 鲸鱼：海洋的巨人",
    content: "鲸鱼是最大的动物，蓝鲸达到100吨重。鲸鱼是哺乳动物，不是鱼。鲸鱼用肺呼吸，需要上浮获取空气。鲸鱼具有复杂的社会结构和长期关系。鲸鱼的歌声跨越海洋。不同鲸群有不同的「方言」。须鲸过滤食物，而齿鲸捕食大猎物。鲸鱼进行长距离迁徙。商业捕鲸在20世纪中期达到高峰，几乎导致许多物种灭绝。国际捕鲸禁令于1986年实施，但某些国家继续捕鲸。船舶碰撞、海洋污染和渔网纠缠威胁了鲸鱼。气候变化改变了海洋生态系统，影响了鲸鱼的食物来源。鲸鱼保护需要国际合作。鲸鱼对海洋生态的健康至关重要。",
    pinyin: ["jīng", "yú", "shì", "zuì", "dà", "de", "dòng", "wù", "lán", "jīng", "dá", "dào", "dūn", "zhòng", "jīng", "yú", "shì", "bǔ", "rǔ", "dòng", "wù", "bú", "shì", "yú", "jīng", "yú", "yòng", "fèi", "hū", "xī", "xū", "yào", "shàng", "fú", "huò", "qǔ", "kōng", "qì", "jīng", "yú", "jù", "yǒu", "fù", "zá", "de", "shè", "huì", "jié", "gòu", "hé", "cháng", "qī", "guān", "xì", "jīng", "yú", "de", "gē", "shēng", "kuà", "yuè", "hǎi", "yáng", "bù", "tóng", "jīng", "qún", "yǒu", "bù", "tóng", "de", "fāng", "yán", "xū", "jīng", "guò", "lǜ", "shí", "wù", "ér", "chǐ", "jīng", "bǔ", "shí", "dà", "liè", "wù", "jīng", "yú", "jìn", "háng", "zhǎng", "jù", "lí", "qiān", "xǐ", "shāng", "yè", "bǔ", "jīng", "zài", "shì", "jì", "zhōng", "qī", "dá", "dào", "gāo", "fēng", "jī", "hū", "dǎo", "zhì", "xǔ", "duō", "wù", "zhǒng", "miè", "jué", "guó", "jì", "bǔ", "jīng", "jìn", "lìng", "yú", "nián", "shí", "shī", "dàn", "mǒu", "xiē", "guó", "jiā", "jì", "xù", "bǔ", "jīng", "chuán", "bó", "pèng", "zhuàng", "hǎi", "yáng", "wū", "rǎn", "hé", "yú", "wǎng", "jiū", "chán", "wēi", "xié", "le", "jīng", "yú", "qì", "hòu", "biàn", "huà", "gǎi", "biàn", "le", "hǎi", "yáng", "shēng", "tài", "xì", "tǒng", "yǐng", "xiǎng", "le", "jīng", "yú", "de", "shí", "wù", "lái", "yuán", "jīng", "yú", "bǎo", "hù", "xū", "yào", "guó", "jì", "hé", "zuò", "jīng", "yú", "duì", "hǎi", "yáng", "shēng", "tài", "de", "jiàn", "kāng", "zhì", "guān", "zhòng", "yào"]
  },

  {
    subject: "Animals",
    topic: "Desert Animals",
    difficulty: "medium",
    title: "Desert Adaptations | 沙漠动物的适应",
    content: "沙漠是最严酷的环境之一，但许多动物已适应生存。骆驼储存脂肪和水。它们的脚垫防止灼伤。土拨鼠深入地下躲避热度。响尾蛇的热感受器可检测猎物。蝎子的代谢效率极高。壁虎的脚有特殊结构帮助爬行。许多沙漠动物是夜间活跃，避免日间酷热。一些已演化出反射阳光的浅色。沙漠植物和动物形成了适应性强的生态系统。人类活动如过度放牧威胁了沙漠生态。气候变化正在扩大沙漠。沙漠保护区尝试保护这些独特的生态系统。沙漠动物的研究可能为人类适应极端条件提供灵感。",
    pinyin: ["shā", "mò", "shì", "zuì", "yán", "kù", "de", "huán", "jìng", "zhī", "yī", "dàn", "xǔ", "duō", "dòng", "wù", "yǐ", "shì", "yìng", "shēng", "cún", "luò", "tuó", "chǔ", "cún", "zhī", "fáng", "hé", "shuǐ", "tā", "men", "de", "jiǎo", "diàn", "fáng", "zhǐ", "zhuó", "shāng", "tǔ", "bō", "shǔ", "shēn", "rù", "dì", "xià", "duǒ", "bì", "rè", "dù", "xiǎng", "wěi", "shé", "de", "rè", "gǎn", "shòu", "qì", "kě", "jiǎn", "cè", "liè", "wù", "xiē", "zi", "de", "dài", "xiè", "xiào", "lǜ", "jí", "gāo", "bì", "hǔ", "de", "jiǎo", "yǒu", "tè", "shū", "jié", "gòu", "bāng", "zhù", "pá", "xíng", "xǔ", "duō", "shā", "mò", "dòng", "wù", "shì", "yè", "jiān", "huó", "yuè", "bì", "miǎn", "rì", "jiān", "kù", "rè", "yī", "xiē", "yǐ", "yǎn", "huà", "chū", "fǎn", "shè", "yáng", "guāng", "de", "qiǎn", "sè", "shā", "mò", "zhí", "wù", "hé", "dòng", "wù", "xíng", "chéng", "le", "shì", "yìng", "xìng", "qiáng", "de", "shēng", "tài", "xì", "tǒng", "rén", "lèi", "huó", "dòng", "rú", "guò", "dù", "fàng", "mù", "wēi", "xié", "le", "shā", "mò", "shēng", "tài", "qì", "hòu", "biàn", "huà", "zhèng", "zài", "kuò", "dà", "shā", "mò", "shā", "mò", "bǎo", "hù", "qū", "cháng", "shì", "bǎo", "hù", "zhè", "xiē", "dú", "tè", "de", "shēng", "tài", "xì", "tǒng", "shā", "mò", "dòng", "wù", "de", "yán", "jiū", "kě", "néng", "wéi", "rén", "lèi", "shì", "yìng", "jí", "duān", "tiáo", "jiàn", "tí", "gōng", "líng", "gǎn"]
  },

  {
    subject: "Animals",
    topic: "Polar Animals",
    difficulty: "medium",
    title: "Polar Wildlife & Climate Change | 极地野生动物与气候变化",
    content: "北极和南极是地球上最冷的地方，但许多物种已适应。北极熊依赖海冰狩猎海豹。企鹅以其滑稽的步态和社交行为而闻名。海豹和海狮具有厚实的脂肪和特殊的血液循环来保持体温。麝牛和驯鹿有厚实的羊毛。许多极地物种是食肉动物或依赖有限的食物来源。气候变化对极地生态的影响最为严重。北极冰融化威胁了北极熊。南极的磷虾减少威胁了依赖它的鲸鱼和企鹅。极地物种的困境是全球气候变化最可见的后果。极地地区的科学研究监测变化。国际条约保护极地。极地生态的未来取决于全球气候变化的遏制。",
    pinyin: ["běi", "jí", "hé", "nán", "jí", "shì", "dì", "qiú", "shàng", "zuì", "lěng", "de", "dì", "fāng", "dàn", "xǔ", "duō", "wù", "zhǒng", "yǐ", "shì", "yìng", "běi", "jí", "xióng", "yī", "lài", "hǎi", "bīng", "shòu", "liè", "hǎi", "bào", "qǐ", "é", "yǐ", "qí", "huá", "jī", "de", "bù", "tài", "hé", "shè", "jiāo", "háng", "wèi", "ér", "wén", "míng", "hǎi", "bào", "hé", "hǎi", "shī", "jù", "yǒu", "hòu", "shí", "de", "zhī", "fáng", "hé", "tè", "shū", "de", "xuè", "yè", "xún", "huán", "lái", "bǎo", "chí", "tǐ", "wēn", "shè", "niú", "hé", "xùn", "lù", "yǒu", "hòu", "shí", "de", "yáng", "máo", "xǔ", "duō", "jí", "dì", "wù", "zhǒng", "shì", "shí", "ròu", "dòng", "wù", "huò", "yī", "lài", "yǒu", "xiàn", "de", "shí", "wù", "lái", "yuán", "qì", "hòu", "biàn", "huà", "duì", "jí", "dì", "shēng", "tài", "de", "yǐng", "xiǎng", "zuì", "wèi", "yán", "zhòng", "běi", "jí", "bīng", "róng", "huà", "wēi", "xié", "le", "běi", "jí", "xióng", "nán", "jí", "de", "lín", "xiā", "jiǎn", "shǎo", "wēi", "xié", "le", "yī", "lài", "tā", "de", "jīng", "yú", "hé", "qǐ", "é", "jí", "dì", "wù", "zhǒng", "de", "kùn", "jìng", "shì", "quán", "qiú", "qì", "hòu", "biàn", "huà", "zuì", "kě", "jiàn", "de", "hòu", "guǒ", "jí", "dì", "dì", "qū", "de", "kē", "xué", "yán", "jiū", "jiān", "cè", "biàn", "huà", "guó", "jì", "tiáo", "yuē", "bǎo", "hù", "jí", "dì", "jí", "dì", "shēng", "tài", "de", "wèi", "lái", "qǔ", "jué", "yú", "quán", "qiú", "qì", "hòu", "biàn", "huà", "de", "è", "zhì"]
  },

  {
    subject: "Animals",
    topic: "Forest Ecosystems",
    difficulty: "medium",
    title: "Rainforest Biodiversity | 雨林生物多样性",
    content: "热带雨林虽然覆盖地球陆地表面的不到6%，但容纳了超过50%的物种。热带雨林的多层结构创造了不同的栖息地。森林顶层的林冠被阳光浸染。下层是永久的半暗。林地被落叶和腐烂的生物覆盖。这种结构支持了无与伦比的生物多样性。许多物种尚未被发现。雨林与全球气候调节密切相关。砍伐使许多物种面临灭绝。土著人民长期可持续利用雨林。可持续采伐和生态旅游可能提供经济激励保护。国际组织和政府尝试保护剩余的原始雨林。雨林的保护对全球生物多样性和气候都至关重要。",
    pinyin: ["rè", "dài", "yǔ", "lín", "suī", "rán", "fù", "gài", "dì", "qiú", "lù", "dì", "biǎo", "miàn", "de", "bú", "dào", "dàn", "róng", "nà", "le", "chāo", "guò", "de", "wù", "zhǒng", "rè", "dài", "yǔ", "lín", "de", "duō", "céng", "jié", "gòu", "chuàng", "zào", "le", "bù", "tóng", "de", "qī", "xī", "dì", "sēn", "lín", "dǐng", "céng", "de", "lín", "guān", "bèi", "yáng", "guāng", "jìn", "rǎn", "xià", "céng", "shì", "yǒng", "jiǔ", "de", "bàn", "àn", "lín", "dì", "bèi", "luò", "yè", "hé", "fǔ", "làn", "de", "shēng", "wù", "fù", "gài", "zhè", "zhǒng", "jié", "gòu", "zhī", "chí", "liǎo", "wú", "yǔ", "lún", "bǐ", "de", "shēng", "wù", "duō", "yàng", "xìng", "xǔ", "duō", "wù", "zhǒng", "shàng", "wèi", "bèi", "fā", "xiàn", "yǔ", "lín", "yǔ", "quán", "qiú", "qì", "hòu", "tiáo", "jié", "mì", "qiè", "xiāng", "guān", "kǎn", "fá", "shǐ", "xǔ", "duō", "wù", "zhǒng", "miàn", "lín", "miè", "jué", "tǔ", "zhù", "rén", "mín", "cháng", "qī", "kě", "chí", "xù", "lì", "yòng", "yǔ", "lín", "kě", "chí", "xù", "cǎi", "fá", "hé", "shēng", "tài", "lǚ", "yóu", "kě", "néng", "tí", "gōng", "jīng", "jì", "jī", "lì", "bǎo", "hù", "guó", "jì", "zǔ", "zhī", "hé", "zhèng", "fǔ", "cháng", "shì", "bǎo", "hù", "shèng", "yú", "de", "yuán", "shǐ", "yǔ", "lín", "yǔ", "lín", "de", "bǎo", "hù", "duì", "quán", "qiú", "shēng", "wù", "duō", "yàng", "xìng", "hé", "qì", "hòu", "dōu", "zhì", "guān", "zhòng", "yào"]
  }
];
