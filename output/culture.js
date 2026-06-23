const CULTURE_ARTICLES = [
  // ===== EASY CULTURE ARTICLES (15) =====

  {
    subject: "Culture",
    topic: "Spring Festival",
    difficulty: "easy",
    title: "Spring Festival | 春节",
    content: "春节是中国最重要的节日。全家人一起吃饭。孩子们收到红包。红包里有钱。人们放烟花。街上有舞龙和舞狮。大家穿新衣服。互相说新年快乐。到处都是红色的装饰。春节非常热闹。",
    pinyin: ["chūn", "jié", "shì", "zhōng", "guó", "zuì", "zhòng", "yào", "de", "jié", "rì", "quán", "jiā", "rén", "yì", "qǐ", "chī", "fàn", "hái", "zi", "men", "shōu", "dào", "hóng", "bāo", "hóng", "bāo", "lǐ", "yǒu", "qián", "rén", "men", "fàng", "yān", "huā", "jiē", "shàng", "yǒu", "wǔ", "lóng", "hé", "wǔ", "shī", "dà", "jiā", "chuān", "xīn", "yī", "fú", "hù", "xiāng", "shuō", "xīn", "nián", "kuài", "lè", "dào", "chù", "dōu", "shì", "hóng", "sè", "de", "zhuāng", "shì", "chūn", "jié", "fēi", "cháng", "rè", "nào"]
  },

  {
    subject: "Culture",
    topic: "Tea Culture",
    difficulty: "easy",
    title: "Tea | 茶",
    content: "中国人很喜欢喝茶。茶有很多种类。绿茶是最常见的。茶对身体很好。喝茶可以让人放松。朋友来了我们泡茶招待。茶叶泡在热水里。等一会儿就可以喝了。中国是茶的发源地。",
    pinyin: ["zhōng", "guó", "rén", "hěn", "xǐ", "huān", "hē", "chá", "chá", "yǒu", "hěn", "duō", "zhǒng", "lèi", "lǜ", "chá", "shì", "zuì", "cháng", "jiàn", "de", "chá", "duì", "shēn", "tǐ", "hěn", "hǎo", "hē", "chá", "kě", "yǐ", "ràng", "rén", "fàng", "sōng", "péng", "yǒu", "lái", "le", "wǒ", "men", "pào", "chá", "zhāo", "dài", "chá", "yè", "pào", "zài", "rè", "shuǐ", "lǐ", "děng", "yī", "huì", "er", "jiù", "kě", "yǐ", "hē", "le", "zhōng", "guó", "shì", "chá", "de", "fā", "yuán", "dì"]
  },

  {
    subject: "Culture",
    topic: "Chinese Characters",
    difficulty: "easy",
    title: "Chinese Characters | 汉字",
    content: "汉字是中国的文字。有很多汉字。学汉字需要时间。每个汉字有一个意思。汉字很美。我们可以用汉字写诗。书法是用毛笔写汉字。好的书法像艺术。汉字是中国文化的重要部分。",
    pinyin: ["hàn", "zì", "shì", "zhōng", "guó", "de", "wén", "zì", "yǒu", "hěn", "duō", "hàn", "zì", "xué", "hàn", "zì", "xū", "yào", "shí", "jiān", "měi", "gè", "hàn", "zì", "yǒu", "yí", "gè", "yì", "si", "hàn", "zì", "hěn", "měi", "wǒ", "men", "kě", "yǐ", "yòng", "hàn", "zì", "xiě", "shī", "shū", "fǎ", "shì", "yòng", "máo", "bǐ", "xiě", "hàn", "zì", "hǎo", "de", "shū", "fǎ", "xiàng", "yì", "shù", "hàn", "zì", "shì", "zhōng", "guó", "wén", "huà", "de", "zhòng", "yào", "bù", "fèn"]
  },

  {
    subject: "Culture",
    topic: "Martial Arts",
    difficulty: "easy",
    title: "Martial Arts | 武术",
    content: "武术是中国传统的运动。功夫很有名。功夫教人战斗技巧。但也教人纪律和尊重。有很多种武术。太极很流行。它慢而优雅。少林功夫又快又强。武术强化身体。也强化心智。",
    pinyin: ["wǔ", "shù", "shì", "zhōng", "guó", "chuán", "tǒng", "de", "yùn", "dòng", "gōng", "fu", "hěn", "yǒu", "míng", "gōng", "fu", "jiào", "rén", "zhàn", "dòu", "jì", "qiǎo", "dàn", "yě", "jiào", "rén", "jì", "lǜ", "hé", "zūn", "zhòng", "yǒu", "hěn", "duō", "zhǒng", "wǔ", "shù", "tài", "jí", "hěn", "liú", "xíng", "tā", "màn", "ér", "yōu", "yǎ", "shào", "lín", "gōng", "fu", "yòu", "kuài", "yòu", "qiáng", "wǔ", "shù", "qiáng", "huà", "shēn", "tǐ", "yě", "qiáng", "huà", "xīn", "zhì"]
  },

  {
    subject: "Culture",
    topic: "Dragon Boat Festival",
    difficulty: "easy",
    title: "Dragon Boat Festival | 端午节",
    content: "端午节是在五月五日。人们吃粽子。粽子用竹叶包裹。里面有米和馅料。人们也赛龙舟。龙舟在水上竞争。很多人齐力划船。音乐和鼓声很热闹。这个节日纪念古代的诗人屈原。",
    pinyin: ["duān", "wǔ", "jié", "shì", "zài", "wǔ", "yuè", "wǔ", "rì", "rén", "men", "chī", "zòng", "zi", "zòng", "zi", "yòng", "zhú", "yè", "bāo", "guǒ", "lǐ", "miàn", "yǒu", "mǐ", "hé", "xiàn", "liào", "rén", "men", "yě", "sài", "lóng", "zhōu", "lóng", "zhōu", "zài", "shuǐ", "shàng", "jìng", "zhēng", "hěn", "duō", "rén", "qí", "lì", "huá", "chuán", "yīn", "yuè", "hé", "gǔ", "shēng", "hěn", "rè", "nào", "zhè", "ge", "jié", "rì", "jì", "niàn", "gǔ", "dài", "de", "shī", "rén", "qū", "yuán"]
  },

  {
    subject: "Culture",
    topic: "Mid-Autumn Festival",
    difficulty: "easy",
    title: "Mid-Autumn Festival | 中秋节",
    content: "中秋节在秋天。人们看月亮。月亮很圆很亮。家人一起团聚。吃月饼。月饼很甜很好吃。有的月饼里有蛋黄。有的有豆沙。小孩子拿灯笼。彩色灯笼很漂亮。",
    pinyin: ["zhōng", "qiū", "jié", "zài", "qiū", "tiān", "rén", "men", "kàn", "yuè", "liàng", "yuè", "liàng", "hěn", "yuán", "hěn", "liàng", "jiā", "rén", "yì", "qǐ", "tuán", "jù", "chī", "yuè", "bǐng", "yuè", "bǐng", "hěn", "tián", "hěn", "hǎo", "chī", "yǒu", "de", "yuè", "bǐng", "lǐ", "yǒu", "dàn", "huáng", "yǒu", "de", "yǒu", "dòu", "shā", "xiǎo", "hái", "zi", "ná", "dēng", "lóng", "cǎi", "sè", "dēng", "lóng", "hěn", "piào", "liàng"]
  },

  {
    subject: "Culture",
    topic: "Traditional Clothing",
    difficulty: "easy",
    title: "Traditional Clothing | 传统服装",
    content: "中国有很多传统服装。汉服是古代的衣服。汉服很复杂有很多层。旗袍是另一种传统服装。它很优雅。适合女性。很多民族有自己的服装。服装有美丽的图案。传统服装是文化的一部分。",
    pinyin: ["zhōng", "guó", "yǒu", "hěn", "duō", "chuán", "tǒng", "fú", "zhuāng", "hàn", "fú", "shì", "gǔ", "dài", "de", "yī", "fú", "hàn", "fú", "hěn", "fù", "zá", "yǒu", "hěn", "duō", "céng", "qí", "páo", "shì", "lìng", "yī", "zhǒng", "chuán", "tǒng", "fú", "zhuāng", "tā", "hěn", "yōu", "yǎ", "shì", "hé", "nǚ", "xìng", "hěn", "duō", "mín", "zú", "yǒu", "zì", "jǐ", "de", "fú", "zhuāng", "fú", "zhuāng", "yǒu", "měi", "lì", "de", "tú", "àn", "chuán", "tǒng", "fú", "zhuāng", "shì", "wén", "huà", "de", "yī", "bù", "fèn"]
  },

  {
    subject: "Culture",
    topic: "Poetry",
    difficulty: "easy",
    title: "Chinese Poetry | 中国诗歌",
    content: "中国有很久的诗歌历史。诗歌用词很精妙。诗歌可以很短或很长。古代诗人写了很多有名的诗。诗歌说的是爱、自然和生活。人们在特别的时刻朗诵诗歌。诗歌可以唱。很多歌曲是诗歌。",
    pinyin: ["zhōng", "guó", "yǒu", "hěn", "jiǔ", "de", "shī", "gē", "lì", "shǐ", "shī", "gē", "yòng", "cí", "hěn", "jīng", "miào", "shī", "gē", "kě", "yǐ", "hěn", "duǎn", "huò", "hěn", "zhǎng", "gǔ", "dài", "shī", "rén", "xiě", "le", "hěn", "duō", "yǒu", "míng", "de", "shī", "shī", "gē", "shuō", "de", "shì", "ài", "zì", "rán", "hé", "shēng", "huó", "rén", "men", "zài", "tè", "bié", "de", "shí", "kè", "lǎng", "sòng", "shī", "gē", "shī", "gē", "kě", "yǐ", "chàng", "hěn", "duō", "gē", "qǔ", "shì", "shī", "gē"]
  },

  {
    subject: "Culture",
    topic: "Calligraphy",
    difficulty: "easy",
    title: "Calligraphy | 书法",
    content: "书法是艺术性地写字。用毛笔和墨。这需要很多练习。书法家花年来学习。好的书法美丽优雅。书法表现了人的性格。有的书法是楷书。有的是草书。书法是中国文化的精华。",
    pinyin: ["shū", "fǎ", "shì", "yì", "shù", "xìng", "dì", "xiě", "zì", "yòng", "máo", "bǐ", "hé", "mò", "zhè", "xū", "yào", "hěn", "duō", "liàn", "xí", "shū", "fǎ", "jiā", "huā", "nián", "lái", "xué", "xí", "hǎo", "de", "shū", "fǎ", "měi", "lì", "yōu", "yǎ", "shū", "fǎ", "biǎo", "xiàn", "le", "rén", "de", "xìng", "gé", "yǒu", "de", "shū", "fǎ", "shì", "kǎi", "shū", "yǒu", "de", "shì", "cǎo", "shū", "shū", "fǎ", "shì", "zhōng", "guó", "wén", "huà", "de", "jīng", "huá"]
  },

  {
    subject: "Culture",
    topic: "Confucianism",
    difficulty: "easy",
    title: "Confucianism | 儒家思想",
    content: "儒家思想来自孔子。孔子教人道德和礼仪。儒家强调尊重。尊重父母、长辈和规则。儒家也强调学习。学习让我们更聪明更好。儒家影响了中国文化很多年。今天儒家思想仍然很重要。",
    pinyin: ["rú", "jiā", "sī", "xiǎng", "lái", "zì", "kǒng", "zi", "kǒng", "zi", "jiào", "rén", "dào", "dé", "hé", "lǐ", "yí", "rú", "jiā", "qiáng", "diào", "zūn", "zhòng", "zūn", "zhòng", "fù", "mǔ", "zhǎng", "bèi", "hé", "guī", "zé", "rú", "jiā", "yě", "qiáng", "diào", "xué", "xí", "xué", "xí", "ràng", "wǒ", "men", "gèng", "cōng", "míng", "gèng", "hǎo", "rú", "jiā", "yǐng", "xiǎng", "le", "zhōng", "guó", "wén", "huà", "hěn", "duō", "nián", "jīn", "tiān", "rú", "jiā", "sī", "xiǎng", "réng", "rán", "hěn", "zhòng", "yào"]
  },

  {
    subject: "Culture",
    topic: "Paper Cutting",
    difficulty: "easy",
    title: "Paper Cutting | 剪纸",
    content: "剪纸是中国传统艺术。用纸和剪刀。剪出很多图案和图形。剪纸可以很精美。图案通常是动物、花朵和吉祥符号。剪纸用于装饰。特别是春节。红色的剪纸很吉利。剪纸需要耐心和技巧。",
    pinyin: ["jiǎn", "zhǐ", "shì", "zhōng", "guó", "chuán", "tǒng", "yì", "shù", "yòng", "zhǐ", "hé", "jiǎn", "dāo", "jiǎn", "chū", "hěn", "duō", "tú", "àn", "hé", "tú", "xíng", "jiǎn", "zhǐ", "kě", "yǐ", "hěn", "jīng", "měi", "tú", "àn", "tōng", "cháng", "shì", "dòng", "wù", "huā", "duǒ", "hé", "jí", "xiáng", "fú", "hào", "jiǎn", "zhǐ", "yòng", "yú", "zhuāng", "shì", "tè", "bié", "shì", "chūn", "jié", "hóng", "sè", "de", "jiǎn", "zhǐ", "hěn", "jí", "lì", "jiǎn", "zhǐ", "xū", "yào", "nài", "xīn", "hé", "jì", "qiǎo"]
  },

  {
    subject: "Culture",
    topic: "Painting",
    difficulty: "easy",
    title: "Chinese Painting | 中国画",
    content: "中国画有特别的风格。用毛笔和墨。颜色通常是黑白灰。画通常是山水、人物或花鸟。中国画强调意境。意思是感受而不是完全逼真。一个好的中国画能让你想象很多。艺术家花很多年学习。",
    pinyin: ["zhōng", "guó", "huà", "yǒu", "tè", "bié", "de", "fēng", "gé", "yòng", "máo", "bǐ", "hé", "mò", "yán", "sè", "tōng", "cháng", "shì", "hēi", "bái", "huī", "huà", "tōng", "cháng", "shì", "shān", "shuǐ", "rén", "wù", "huò", "huā", "niǎo", "zhōng", "guó", "huà", "qiáng", "diào", "yì", "jìng", "yì", "si", "shì", "gǎn", "shòu", "ér", "bú", "shì", "wán", "quán", "bī", "zhēn", "yí", "gè", "hǎo", "de", "zhōng", "guó", "huà", "néng", "ràng", "nǐ", "xiǎng", "xiàng", "hěn", "duō", "yì", "shù", "jiā", "huā", "hěn", "duō", "nián", "xué", "xí"]
  },

  {
    subject: "Culture",
    topic: "Proverbs",
    difficulty: "easy",
    title: "Chinese Proverbs | 中国谚语",
    content: "谚语是智慧的简短说法。中国有很多著名的谚语。\"一寸光阴一寸金\"意思是时间很宝贵。\"滴水穿石\"意思是坚持很重要。谚语帮助我们学习。很多谚语说的是道德或生活智慧。小孩子学习谚语。谚语是中国文化的宝藏。",
    pinyin: ["yàn", "yǔ", "shì", "zhì", "huì", "de", "jiǎn", "duǎn", "shuō", "fǎ", "zhōng", "guó", "yǒu", "hěn", "duō", "zhù", "míng", "de", "yàn", "yǔ", "yī", "cùn", "guāng", "yīn", "yī", "cùn", "jīn", "yì", "si", "shì", "shí", "jiān", "hěn", "bǎo", "guì", "dī", "shuǐ", "chuān", "shí", "yì", "si", "shì", "jiān", "chí", "hěn", "zhòng", "yào", "yàn", "yǔ", "bāng", "zhù", "wǒ", "men", "xué", "xí", "hěn", "duō", "yàn", "yǔ", "shuō", "de", "shì", "dào", "dé", "huò", "shēng", "huó", "zhì", "huì", "xiǎo", "hái", "zi", "xué", "xí", "yàn", "yǔ", "yàn", "yǔ", "shì", "zhōng", "guó", "wén", "huà", "de", "bǎo", "zàng"]
  },

  {
    subject: "Culture",
    topic: "Ceramics",
    difficulty: "easy",
    title: "Chinese Ceramics | 陶瓷",
    content: "中国陶瓷很有名。中国发明了瓷器。瓷器很坚硬又美。古代中国的陶瓷被世界欣赏。青瓷很漂亮。白瓷很优雅。瓷器上有美丽的图案。瓷器是中国艺术的杰作。今天人们仍然收集古瓷。",
    pinyin: ["zhōng", "guó", "táo", "cí", "hěn", "yǒu", "míng", "zhōng", "guó", "fā", "míng", "le", "cí", "qì", "cí", "qì", "hěn", "jiān", "yìng", "yòu", "měi", "gǔ", "dài", "zhōng", "guó", "de", "táo", "cí", "bèi", "shì", "jiè", "xīn", "shǎng", "qīng", "cí", "hěn", "piào", "liàng", "bái", "cí", "hěn", "yōu", "yǎ", "cí", "qì", "shàng", "yǒu", "měi", "lì", "de", "tú", "àn", "cí", "qì", "shì", "zhōng", "guó", "yì", "shù", "de", "jié", "zuò", "jīn", "tiān", "rén", "men", "réng", "rán", "shōu", "jí", "gǔ", "cí"]
  },

  {
    subject: "Culture",
    topic: "Family Values",
    difficulty: "easy",
    title: "Family Traditions | 家庭传统",
    content: "家庭对中国文化很重要。家人一起生活和工作。尊重长辈是传统。年长的人受到尊敬。家人一起吃饭。这是重要的时间。父母照顾孩子。孩子照顾父母当他们老的时候。家庭教人关心、诚实和责任。",
    pinyin: ["jiā", "tíng", "duì", "zhōng", "guó", "wén", "huà", "hěn", "zhòng", "yào", "jiā", "rén", "yì", "qǐ", "shēng", "huó", "hé", "gōng", "zuò", "zūn", "zhòng", "zhǎng", "bèi", "shì", "chuán", "tǒng", "nián", "zhǎng", "de", "rén", "shòu", "dào", "zūn", "jìng", "jiā", "rén", "yì", "qǐ", "chī", "fàn", "zhè", "shì", "zhòng", "yào", "de", "shí", "jiān", "fù", "mǔ", "zhào", "gù", "hái", "zi", "hái", "zi", "zhào", "gù", "fù", "mǔ", "dāng", "tā", "men", "lǎo", "de", "shí", "hòu", "jiā", "tíng", "jiào", "rén", "guān", "xīn", "chéng", "shí", "hé", "zé", "rèn"]
  },

  // ===== MEDIUM CULTURE ARTICLES (20) =====

  {
    subject: "Culture",
    topic: "Spring Festival",
    difficulty: "medium",
    title: "Cultural Significance of Spring Festival | 春节习俗的文化意义",
    content: "春节是农历新年，蕴含着中华民族对家庭团圆和辞旧迎新的深厚情感。除夕夜的年夜饭是节日的核心仪式，饺子、鱼、年糕等传统食物各有寓意：饺子形似古代元宝，象征财富；鱼谐音「余」，寓意年年有余；年糕则寓意步步高升。贴春联和窗花是驱邪迎福的传统，红色代表喜庆与旺盛的生命力。压岁钱的习俗据说源于「压胜钱」，以铜钱震慑恶鬼，后演变为长辈向晚辈传递祝福的方式。舞龙舞狮则源于古老的驱邪祈福习俗，震耳欲聋的爆竹声据说能驱走传说中年兽。随着时代变迁，春晚、抢红包等新习俗融入了传统框架，使春节在保留文化内核的同时不断焕发新的活力。",
    pinyin: ["chūn", "jié", "shì", "nóng", "lì", "xīn", "nián", "yùn", "hán", "zhe", "zhōng", "huá", "mín", "zú", "duì", "jiā", "tíng", "tuán", "yuán", "hé", "cí", "jiù", "yíng", "xīn", "de", "shēn", "hòu", "qíng", "gǎn", "chú", "xī", "yè", "de", "nián", "yè", "fàn", "shì", "jié", "rì", "de", "hé", "xīn", "yí", "shì", "jiǎo", "zi", "yú", "nián", "gāo", "děng", "chuán", "tǒng", "shí", "wù", "gè", "yǒu", "yù", "yì", "jiǎo", "zi", "xíng", "sì", "gǔ", "dài", "yuán", "bǎo", "xiàng", "zhēng", "cái", "fù", "yú", "xié", "yīn", "yú", "yù", "yì", "nián", "nián", "yǒu", "yú", "nián", "gāo", "zé", "yù", "yì", "bù", "bù", "gāo", "shēng", "tiē", "chūn", "lián", "hé", "chuāng", "huā", "shì", "qū", "xié", "yíng", "fú", "de", "chuán", "tǒng", "hóng", "sè", "dài", "biǎo", "xǐ", "qìng", "yǔ", "wàng", "shèng", "de", "shēng", "mìng", "lì", "yā", "suì", "qián", "de", "xí", "sú", "jù", "shuō", "yuán", "yú", "yā", "shèng", "qián", "yǐ", "tóng", "qián", "zhèn", "shè", "è", "guǐ", "hòu", "yǎn", "biàn", "wèi", "zhǎng", "bèi", "xiàng", "wǎn", "bèi", "chuán", "dì", "zhù", "fú", "de", "fāng", "shì", "wǔ", "lóng", "wǔ", "shī", "zé", "yuán", "yú", "gǔ", "lǎo", "de", "qū", "xié", "qí", "fú", "xí", "sú", "zhèn", "ěr", "yù", "lóng", "de", "bào", "zhú", "shēng", "jù", "shuō", "néng", "qū", "zǒu", "chuán", "shuō", "zhōng", "nián", "shòu", "suí", "zhe", "shí", "dài", "biàn", "qiān", "chūn", "wǎn", "qiǎng", "hóng", "bāo", "děng", "xīn", "xí", "sú", "róng", "rù", "le", "chuán", "tǒng", "kuāng", "jià", "shǐ", "chūn", "jié", "zài", "bǎo", "liú", "wén", "huà", "nèi", "hé", "de", "tóng", "shí", "bù", "duàn", "huàn", "fā", "xīn", "de", "huó", "lì"]
  },

  {
    subject: "Culture",
    topic: "Tea Culture",
    difficulty: "medium",
    title: "Chinese Tea Culture | 中国茶文化",
    content: "茶是中国文化的重要组成部分，有着超过四千年的历史。相传茶叶由神农氏发现，起初作为药用，后逐渐演变为日常饮品。中国茶按制作工艺分为绿茶、白茶、黄茶、乌龙茶、红茶和黑茶六大类，各有独特的色香味。功夫茶道将泡茶提升为一种精致的仪式艺术，从茶具的选择、水温的控制到冲泡的手法，每一个环节都有严格讲究。茶馆是中国传统社会重要的公共空间，人们在此谈生意、叙旧情、听说书。茶在中国社会中承载着深厚的礼仪功能——以茶待客是尊重与热情的表达，晚辈为长辈斟茶是孝道的体现。如今，茶文化已随着中国与世界的交流而传播至全球各地。",
    pinyin: ["chá", "shì", "zhōng", "guó", "wén", "huà", "de", "zhòng", "yào", "zǔ", "chéng", "bù", "fèn", "yǒu", "zhe", "chāo", "guò", "sì", "qiān", "nián", "de", "lì", "shǐ", "xiāng", "chuán", "chá", "yè", "yóu", "shén", "nóng", "shì", "fā", "xiàn", "qǐ", "chū", "zuò", "wéi", "yào", "yòng", "hòu", "zhú", "jiàn", "yǎn", "biàn", "wèi", "rì", "cháng", "yǐn", "pǐn", "zhōng", "guó", "chá", "àn", "zhì", "zuò", "gōng", "yì", "fēn", "wéi", "lǜ", "chá", "bái", "chá", "huáng", "chá", "wū", "lóng", "chá", "hóng", "chá", "hé", "hēi", "chá", "liù", "dà", "lèi", "gè", "yǒu", "dú", "tè", "de", "sè", "xiāng", "wèi", "gōng", "fū", "chá", "dào", "jiāng", "pào", "chá", "tí", "shēng", "wèi", "yī", "zhǒng", "jīng", "zhì", "de", "yí", "shì", "yì", "shù", "cóng", "chá", "jù", "de", "xuǎn", "zé", "shuǐ", "wēn", "de", "kòng", "zhì", "dào", "chōng", "pào", "de", "shǒu", "fǎ", "měi", "yí", "gè", "huán", "jié", "dōu", "yǒu", "yán", "gé", "jiǎng", "jiū", "chá", "guǎn", "shì", "zhōng", "guó", "chuán", "tǒng", "shè", "huì", "zhòng", "yào", "de", "gōng", "gòng", "kōng", "jiān", "rén", "men", "zài", "cǐ", "tán", "shēng", "yì", "xù", "jiù", "qíng", "tīng", "shuō", "shū", "chá", "zài", "zhōng", "guó", "shè", "huì", "zhōng", "chéng", "zài", "zhe", "shēn", "hòu", "de", "lǐ", "yí", "gōng", "néng", "yǐ", "chá", "dài", "kè", "shì", "zūn", "zhòng", "yǔ", "rè", "qíng", "de", "biǎo", "dá", "wǎn", "bèi", "wèi", "zhǎng", "bèi", "zhēn", "chá", "shì", "xiào", "dào", "de", "tǐ", "xiàn", "rú", "jīn", "chá", "wén", "huà", "yǐ", "suí", "zhe", "zhōng", "guó", "yǔ", "shì", "jiè", "de", "jiāo", "liú", "ér", "chuán", "bō", "zhì", "quán", "qiú", "gè", "dì"]
  },

  {
    subject: "Culture",
    topic: "Silk Road",
    difficulty: "medium",
    title: "Civilization Exchange on the Silk Road | 丝绸之路上的文明交流",
    content: "丝绸之路不仅是一条贸易通道，更是连接东西方文明的文化桥梁。这条起始于中国长安、延伸至地中海沿岸的贸易网络，在汉唐时期达到鼎盛。沿途交换的不仅是丝绸、香料、玻璃器和金银器等物质商品，更有宗教信仰、科学知识、艺术风格和农业技术的深远传播。佛教经由丝绸之路从印度传入中国，在中华文化中生根发芽，并最终演变为具有鲜明中国特色的禅宗。造纸术和印刷术经由这条通道向西传播，在一定程度上推动了欧洲文艺复兴的知识普及。马可波罗的游记向欧洲人描绘了神秘东方的富庶，激发了大航海时代的探索热情。丝绸之路的历史提醒我们，文明的进步从来不是孤立完成的，而是在交流与碰撞中共同推进的。",
    pinyin: ["sī", "chóu", "zhī", "lù", "bù", "jǐn", "shì", "yī", "tiáo", "mào", "yì", "tōng", "dào", "gèng", "shì", "lián", "jiē", "dōng", "xī", "fāng", "wén", "míng", "de", "wén", "huà", "qiáo", "liáng", "zhè", "tiáo", "qǐ", "shǐ", "yú", "zhōng", "guó", "cháng", "ān", "yán", "shēn", "zhì", "dì", "zhōng", "hǎi", "yán", "àn", "de", "mào", "yì", "wǎng", "luò", "zài", "hàn", "táng", "shí", "qī", "dá", "dào", "dǐng", "shèng", "yán", "tú", "jiāo", "huàn", "de", "bù", "jǐn", "shì", "sī", "chóu", "xiāng", "liào", "bō", "lí", "qì", "hé", "jīn", "yín", "qì", "děng", "wù", "zhì", "shāng", "pǐn", "gèng", "yǒu", "zōng", "jiào", "xìn", "yǎng", "kē", "xué", "zhī", "shí", "yì", "shù", "fēng", "gé", "hé", "nóng", "yè", "jì", "shù", "de", "shēn", "yuǎn", "chuán", "bō", "fó", "jiào", "jīng", "yóu", "sī", "chóu", "zhī", "lù", "cóng", "yìn", "dù", "chuán", "rù", "zhōng", "guó", "zài", "zhōng", "huá", "wén", "huà", "zhōng", "shēng", "gēn", "fā", "yá", "bìng", "zuì", "zhōng", "yǎn", "biàn", "wèi", "jù", "yǒu", "xiān", "míng", "zhōng", "guó", "tè", "sè", "de", "chán", "zōng", "zào", "zhǐ", "shù", "hé", "yìn", "shuā", "shù", "jīng", "yóu", "zhè", "tiáo", "tōng", "dào", "xiàng", "xī", "chuán", "bō", "zài", "yí", "dìng", "chéng", "dù", "shàng", "tuī", "dòng", "le", "ōu", "zhōu", "wén", "yì", "fù", "xīng", "de", "zhī", "shí", "pǔ", "jí", "mǎ", "kě", "bō", "luó", "de", "yóu", "jì", "xiàng", "ōu", "zhōu", "rén", "miáo", "huì", "le", "shén", "mì", "dōng", "fāng", "de", "fù", "shù", "jī", "fā", "le", "dà", "háng", "hǎi", "shí", "dài", "de", "tàn", "suǒ", "rè", "qíng", "sī", "chóu", "zhī", "lù", "de", "lì", "shǐ", "tí", "xǐng", "wǒ", "men", "wén", "míng", "de", "jìn", "bù", "cóng", "lái", "bú", "shì", "gū", "lì", "wán", "chéng", "de", "ér", "shì", "zài", "jiāo", "liú", "yǔ", "pèng", "zhuàng", "zhōng", "gòng", "tóng", "tuī", "jìn", "de"]
  },

  {
    subject: "Culture",
    topic: "Traditional Architecture",
    difficulty: "medium",
    title: "Chinese Architecture: Harmony & Balance | 中国建筑的和谐与平衡",
    content: "中国古代建筑体现了对平衡、对称和人与自然和谐的深刻追求。传统建筑遵循风水原理，强调建筑与周围环境的融合。四合院是典型的住宅形式，以内庭为中心，四面建筑环绕，象征着聚合与安定。斗拱是中国建筑的独特结构，通过木质构件的巧妙拼接实现了大跨度覆盖而无需内柱支撑。飞檐翘角既具有审美意义，也有实用的防雨功能。宫殿和寺庙建筑采用中轴对称布局，正殿至高，侧殿递减，体现了等级制度。故宫的建筑群以紫禁城为中心，布局精密，每一个细节都经过精心设计。传统建筑材料主要是木材，这既是因为中国森林资源丰富，也反映了对自然材料的偏好。颜色的选择也有象征意义：皇家建筑多用金色和红色象征权力与喜庆。",
    pinyin: ["zhōng", "guó", "gǔ", "dài", "jiàn", "zhù", "tǐ", "xiàn", "le", "duì", "píng", "héng", "duì", "chèn", "hé", "rén", "yǔ", "zì", "rán", "hé", "xié", "de", "shēn", "kè", "zhuī", "qiú", "chuán", "tǒng", "jiàn", "zhù", "zūn", "xún", "fēng", "shuǐ", "yuán", "lǐ", "qiáng", "diào", "jiàn", "zhù", "yǔ", "zhōu", "wéi", "huán", "jìng", "de", "róng", "hé", "sì", "hé", "yuàn", "shì", "diǎn", "xíng", "de", "zhù", "zhái", "xíng", "shì", "yǐ", "nèi", "tíng", "wèi", "zhōng", "xīn", "sì", "miàn", "jiàn", "zhù", "huán", "rào", "xiàng", "zhēng", "zhe", "jù", "hé", "yǔ", "ān", "dìng", "dǒu", "gǒng", "shì", "zhōng", "guó", "jiàn", "zhù", "de", "dú", "tè", "jié", "gòu", "tōng", "guò", "mù", "zhì", "gòu", "jiàn", "de", "qiǎo", "miào", "pīn", "jiē", "shí", "xiàn", "le", "dà", "kuà", "dù", "fù", "gài", "ér", "wú", "xū", "nèi", "zhù", "zhī", "chēng", "fēi", "yán", "qiào", "jiǎo", "jì", "jù", "yǒu", "shěn", "měi", "yì", "yì", "yě", "yǒu", "shí", "yòng", "de", "fáng", "yǔ", "gōng", "néng", "gōng", "diàn", "hé", "sì", "miào", "jiàn", "zhù", "cǎi", "yòng", "zhōng", "zhóu", "duì", "chèn", "bù", "jú", "zhèng", "diàn", "zhì", "gāo", "cè", "diàn", "dì", "jiǎn", "tǐ", "xiàn", "le", "děng", "jí", "zhì", "dù", "gù", "gōng", "de", "jiàn", "zhù", "qún", "yǐ", "zǐ", "jìn", "chéng", "wèi", "zhōng", "xīn", "bù", "jú", "jīng", "mì", "měi", "yí", "gè", "xì", "jié", "dōu", "jīng", "guò", "jīng", "xīn", "shè", "jì", "chuán", "tǒng", "jiàn", "zhù", "cái", "liào", "zhǔ", "yào", "shì", "mù", "cái", "zhè", "jì", "shì", "yīn", "wèi", "zhōng", "guó", "sēn", "lín", "zī", "yuán", "fēng", "fù", "yě", "fǎn", "yìng", "le", "duì", "zì", "rán", "cái", "liào", "de", "piān", "hǎo", "yán", "sè", "de", "xuǎn", "zé", "yě", "yǒu", "xiàng", "zhēng", "yì", "yì", "huáng", "jiā", "jiàn", "zhù", "duō", "yòng", "jīn", "sè", "hé", "hóng", "sè", "xiàng", "zhēng", "quán", "lì", "yǔ", "xǐ", "qìng"]
  },

  {
    subject: "Culture",
    topic: "Martial Arts",
    difficulty: "medium",
    title: "Martial Arts Philosophy & Discipline | 武术哲学与修养",
    content: "中国武术不仅是战斗技能，更是蕴含着深刻哲学的修行体系。太极体现了道家的「阴阳平衡」理念，通过缓慢流畅的动作达到身心合一。少林功夫融合了禅宗思想，强调「禅武合一」，认为武术修行是精神开悟的途径。内家拳如八卦掌和形意拳强调意念的作用，认为思想可以引导身体运动。武术的训练不仅锻炼身体，更强调品格修养。武德是武术中最高的原则，包括谦虚、尊师、守法和助人。武术家通过日复一日的练习培养耐心、专注和纪律。现代武术既保留了传统功夫的精髓，也融入了竞技体育的规范。武术电影在全球推广了中国武术文化。国际武术联合会已将武术纳入竞技体系。",
    pinyin: ["zhōng", "guó", "wǔ", "shù", "bù", "jǐn", "shì", "zhàn", "dòu", "jì", "néng", "gèng", "shì", "yùn", "hán", "zhe", "shēn", "kè", "zhé", "xué", "de", "xiū", "xíng", "tǐ", "xì", "tài", "jí", "tǐ", "xiàn", "le", "dào", "jiā", "de", "yīn", "yáng", "píng", "héng", "lǐ", "niàn", "tōng", "guò", "huǎn", "màn", "liú", "chàng", "de", "dòng", "zuò", "dá", "dào", "shēn", "xīn", "hé", "yī", "shào", "lín", "gōng", "fu", "róng", "hé", "le", "chán", "zōng", "sī", "xiǎng", "qiáng", "diào", "chán", "wǔ", "hé", "yī", "rèn", "wéi", "wǔ", "shù", "xiū", "xíng", "shì", "jīng", "shén", "kāi", "wù", "de", "tú", "jìng", "nèi", "jiā", "quán", "rú", "bā", "guà", "zhǎng", "hé", "xíng", "yì", "quán", "qiáng", "diào", "yì", "niàn", "de", "zuò", "yòng", "rèn", "wéi", "sī", "xiǎng", "kě", "yǐ", "yǐn", "dǎo", "shēn", "tǐ", "yùn", "dòng", "wǔ", "shù", "de", "xùn", "liàn", "bù", "jǐn", "duàn", "liàn", "shēn", "tǐ", "gèng", "qiáng", "diào", "pǐn", "gé", "xiū", "yǎng", "wǔ", "dé", "shì", "wǔ", "shù", "zhōng", "zuì", "gāo", "de", "yuán", "zé", "bāo", "kuò", "qiān", "xū", "zūn", "shī", "shǒu", "fǎ", "hé", "zhù", "rén", "wǔ", "shù", "jiā", "tōng", "guò", "rì", "fù", "yí", "rì", "de", "liàn", "xí", "péi", "yǎng", "nài", "xīn", "zhuān", "zhù", "hé", "jì", "lǜ", "xiàn", "dài", "wǔ", "shù", "jì", "bǎo", "liú", "le", "chuán", "tǒng", "gōng", "fu", "de", "jīng", "suǐ", "yě", "róng", "rù", "le", "jìng", "jì", "tǐ", "yù", "de", "guī", "fàn", "wǔ", "shù", "diàn", "yǐng", "zài", "quán", "qiú", "tuī", "guǎng", "le", "zhōng", "guó", "wǔ", "shù", "wén", "huà", "guó", "jì", "wǔ", "shù", "lián", "hé", "huì", "yǐ", "jiāng", "wǔ", "shù", "nà", "rù", "jìng", "jì", "tǐ", "xì"]
  },

  {
    subject: "Culture",
    topic: "Chinese Medicine",
    difficulty: "medium",
    title: "Traditional Chinese Medicine: Holistic Healing | 中医：整体治疗理念",
    content: "中医是世界上最古老的医学体系之一，距今已有两千多年历史。中医的核心理念是「整体观念」——将人体看作一个有机整体，疾病来自身体各部分的失衡。「阴阳」「五行」等哲学概念是中医理论的基础。中医诊断包括「四诊」：望诊（观察）、闻诊（听觉和嗅觉）、问诊（询问）和切诊（触摸和把脉）。把脉是中医独特的诊断手段，医生通过感受脉象的速度、强度和质地判断病情。中医治疗包括中药、针灸、拔罐、推拿等多种方法。中药以天然物质（主要是植物）为原料，通过配伍组合发挥整体疗效。针灸通过刺激特定的穴位调理气血，已被世界卫生组织认可。现代研究逐渐揭示了中医的科学机制，许多中医药已被现代医学接纳。",
    pinyin: ["zhōng", "yī", "shì", "shì", "jiè", "shàng", "zuì", "gǔ", "lǎo", "de", "yī", "xué", "tǐ", "xì", "zhī", "yī", "jù", "jīn", "yǐ", "yǒu", "liǎng", "qiān", "duō", "nián", "lì", "shǐ", "zhōng", "yī", "de", "hé", "xīn", "lǐ", "niàn", "shì", "zhěng", "tǐ", "guān", "niàn", "jiāng", "rén", "tǐ", "kàn", "zuò", "yí", "gè", "yǒu", "jī", "zhěng", "tǐ", "jí", "bìng", "lái", "zì", "shēn", "tǐ", "gè", "bù", "fèn", "de", "shī", "héng", "yīn", "yáng", "wǔ", "xíng", "děng", "zhé", "xué", "gài", "niàn", "shì", "zhōng", "yī", "lǐ", "lùn", "de", "jī", "chǔ", "zhōng", "yī", "zhěn", "duàn", "bāo", "kuò", "sì", "zhěn", "wàng", "zhěn", "guān", "chá", "wén", "zhěn", "tīng", "jué", "hé", "xiù", "jué", "wèn", "zhěn", "xún", "wèn", "hé", "qiè", "zhěn", "chù", "mō", "hé", "bǎ", "mài", "bǎ", "mài", "shì", "zhōng", "yī", "dú", "tè", "de", "zhěn", "duàn", "shǒu", "duàn", "yī", "shēng", "tōng", "guò", "gǎn", "shòu", "mài", "xiàng", "de", "sù", "dù", "qiáng", "dù", "hé", "zhì", "dì", "pàn", "duàn", "bìng", "qíng", "zhōng", "yī", "zhì", "liáo", "bāo", "kuò", "zhōng", "yào", "zhēn", "jiǔ", "bá", "guàn", "tuī", "ná", "děng", "duō", "zhǒng", "fāng", "fǎ", "zhōng", "yào", "yǐ", "tiān", "rán", "wù", "zhì", "zhǔ", "yào", "shì", "zhí", "wù", "wèi", "yuán", "liào", "tōng", "guò", "pèi", "wǔ", "zǔ", "hé", "fā", "huī", "zhěng", "tǐ", "liáo", "xiào", "zhēn", "jiǔ", "tōng", "guò", "cì", "jī", "tè", "dìng", "de", "xué", "wèi", "tiáo", "lǐ", "qì", "xuè", "yǐ", "bèi", "shì", "jiè", "wèi", "shēng", "zǔ", "zhī", "rèn", "kě", "xiàn", "dài", "yán", "jiū", "zhú", "jiàn", "jiē", "shì", "le", "zhōng", "yī", "de", "kē", "xué", "jī", "zhì", "xǔ", "duō", "zhōng", "yī", "yào", "yǐ", "bèi", "xiàn", "dài", "yī", "xué", "jiē", "nà"]
  },

  {
    subject: "Culture",
    topic: "Festival Cuisine",
    difficulty: "medium",
    title: "Festival Foods & Their Meanings | 节日食物的文化含义",
    content: "中国饮食文化将食物赋予了深刻的象征意义。春节吃鱼象征「年年有余」；吃饺子象征团圆和财富；吃年糕代表「步步高升」。端午节吃粽子纪念屈原的投江；吃咸鸭蛋和雄黄酒是为了驱邪。中秋节的月饼象征家庭团圆，其圆形代表完美。冬至吃汤圆和饺子，象征一家人团聚。不同地区有不同的节日食物，反映了地方特色和文化多样性。制作这些食物本身也是仪式的一部分——全家人一起准备、烹饪和品尝食物，加强了家庭纽带。食物的颜色、形状和名字都蕴含着祝福和期待。现代的节日美食既保留了传统做法，也融入了创意和改进。美食承载了文化，传递了情感，是中国文化最直接、最温暖的表达。",
    pinyin: ["zhōng", "guó", "yǐn", "shí", "wén", "huà", "jiāng", "shí", "wù", "fù", "yǔ", "le", "shēn", "kè", "de", "xiàng", "zhēng", "yì", "yì", "chūn", "jié", "chī", "yú", "xiàng", "zhēng", "nián", "nián", "yǒu", "yú", "chī", "jiǎo", "zi", "xiàng", "zhēng", "tuán", "yuán", "hé", "cái", "fù", "chī", "nián", "gāo", "dài", "biǎo", "bù", "bù", "gāo", "shēng", "duān", "wǔ", "jié", "chī", "zòng", "zi", "jì", "niàn", "qū", "yuán", "de", "tóu", "jiāng", "chī", "xián", "yā", "dàn", "hé", "xióng", "huáng", "jiǔ", "shì", "wèi", "le", "qū", "xié", "zhōng", "qiū", "jié", "de", "yuè", "bǐng", "xiàng", "zhēng", "jiā", "tíng", "tuán", "yuán", "qí", "yuán", "xíng", "dài", "biǎo", "wán", "měi", "dōng", "zhì", "chī", "tāng", "yuán", "hé", "jiǎo", "zi", "xiàng", "zhēng", "yī", "jiā", "rén", "tuán", "jù", "bù", "tóng", "dì", "qū", "yǒu", "bù", "tóng", "de", "jié", "rì", "shí", "wù", "fǎn", "yìng", "le", "dì", "fāng", "tè", "sè", "hé", "wén", "huà", "duō", "yàng", "xìng", "zhì", "zuò", "zhè", "xiē", "shí", "wù", "běn", "shēn", "yě", "shì", "yí", "shì", "de", "yī", "bù", "fèn", "quán", "jiā", "rén", "yì", "qǐ", "zhǔn", "bèi", "pēng", "rèn", "hé", "pǐn", "cháng", "shí", "wù", "jiā", "qiáng", "le", "jiā", "tíng", "niǔ", "dài", "shí", "wù", "de", "yán", "sè", "xíng", "zhuàng", "hé", "míng", "zì", "dōu", "yùn", "hán", "zhe", "zhù", "fú", "hé", "qī", "dài", "xiàn", "dài", "de", "jié", "rì", "měi", "shí", "jì", "bǎo", "liú", "le", "chuán", "tǒng", "zuò", "fǎ", "yě", "róng", "rù", "le", "chuàng", "yì", "hé", "gǎi", "jìn", "měi", "shí", "chéng", "zài", "le", "wén", "huà", "chuán", "dì", "le", "qíng", "gǎn", "shì", "zhōng", "guó", "wén", "huà", "zuì", "zhí", "jiē", "zuì", "wēn", "nuǎn", "de", "biǎo", "dá"]
  },

  {
    subject: "Culture",
    topic: "Literature",
    difficulty: "medium",
    title: "Chinese Classical Literature | 中国古典文学",
    content: "中国古典文学是世界文学宝库中的瑰宝。四大名著——《红楼梦》《三国演义》《西游记》《水浒传》——代表了小说创作的高峰，它们复杂的叙事结构、栩栩如生的人物和深刻的社会评论至今仍为读者所赞赏。诗歌方面，唐诗和宋词是公认的艺术高峰，李白、杜甫、苏轼等大师的作品蕴含了中国人对自然、人生和历史的最深刻的思考。散文传统源远流长，从先秦诸子的论述文到唐宋古文运动中柳宗元、韩愈的散文，再到明清小品文，各具风采。戏剧包括京剧、昆曲等传统形式，融合了表演、音乐、舞蹈和美术的综合艺术。这些文学形式不仅是艺术作品，也是文化智慧和历史记录。许多经典文学作品被翻译成多种语言，向世界展现了中国文明的深度和广度。",
    pinyin: ["zhōng", "guó", "gǔ", "diǎn", "wén", "xué", "shì", "shì", "jiè", "wén", "xué", "bǎo", "kù", "zhōng", "de", "guī", "bǎo", "sì", "dà", "míng", "zhù", "hóng", "lóu", "mèng", "sān", "guó", "yǎn", "yì", "xī", "yóu", "jì", "shuǐ", "hǔ", "zhuàn", "dài", "biǎo", "le", "xiǎo", "shuō", "chuàng", "zuò", "de", "gāo", "fēng", "tā", "men", "fù", "zá", "de", "xù", "shì", "jié", "gòu", "xǔ", "xǔ", "rú", "shēng", "de", "rén", "wù", "hé", "shēn", "kè", "de", "shè", "huì", "píng", "lùn", "zhì", "jīn", "réng", "wèi", "dú", "zhě", "suǒ", "zàn", "shǎng", "shī", "gē", "fāng", "miàn", "táng", "shī", "hé", "sòng", "cí", "shì", "gōng", "rèn", "de", "yì", "shù", "gāo", "fēng", "lǐ", "bái", "dù", "fǔ", "sū", "shì", "děng", "dà", "shī", "de", "zuò", "pǐn", "yùn", "hán", "le", "zhōng", "guó", "rén", "duì", "zì", "rán", "rén", "shēng", "hé", "lì", "shǐ", "de", "zuì", "shēn", "kè", "de", "sī", "kǎo", "sǎn", "wén", "chuán", "tǒng", "yuán", "yuǎn", "liú", "cháng", "cóng", "xiān", "qín", "zhū", "zi", "de", "lùn", "shù", "wén", "dào", "táng", "sòng", "gǔ", "wén", "yùn", "dòng", "zhōng", "liǔ", "zōng", "yuán", "hán", "yù", "de", "sǎn", "wén", "zài", "dào", "míng", "qīng", "xiǎo", "pǐn", "wén", "gè", "jù", "fēng", "cǎi", "xì", "jù", "bāo", "kuò", "jīng", "jù", "kūn", "qǔ", "děng", "chuán", "tǒng", "xíng", "shì", "róng", "hé", "le", "biǎo", "yǎn", "yīn", "yuè", "wǔ", "dǎo", "hé", "měi", "shù", "de", "zōng", "hé", "yì", "shù", "zhè", "xiē", "wén", "xué", "xíng", "shì", "bù", "jǐn", "shì", "yì", "shù", "zuò", "pǐn", "yě", "shì", "wén", "huà", "zhì", "huì", "hé", "lì", "shǐ", "jì", "lù", "xǔ", "duō", "jīng", "diǎn", "wén", "xué", "zuò", "pǐn", "bèi", "fān", "yì", "chéng", "duō", "zhǒng", "yǔ", "yán", "xiàng", "shì", "jiè", "zhǎn", "xiàn", "le", "zhōng", "guó", "wén", "míng", "de", "shēn", "dù", "hé", "guǎng", "dù"]
  },

  {
    subject: "Culture",
    topic: "Ceramics",
    difficulty: "medium",
    title: "History of Chinese Ceramics | 中国陶瓷的历史",
    content: "中国陶瓷发展历史悠久，从新石器时代的陶器到商周的夏鼎，再到瓷器的发明，每个时期都有杰出的成就。瓷器的发明是中国对世界文明的重大贡献。早期的青瓷和白瓷已经达到了相当高的技艺水平。景德镇成为瓷都，其生产的瓷器质量和产量都居世界领先。青花瓷以其蓝白色彩和精细的图案闻名，既有中国古典风格，也融合了伊斯兰文化元素。五彩瓷则采用多种颜色绘制复杂的图案。粉彩是清代的创新，运用西方透视法创造出立体感。陶瓷制作涉及选料、成型、装饰和烧制等多个复杂环节，每一步都需要高度的技巧。古陶瓷是国际收藏品市场上最受追捧的文物之一，代表了人类艺术和技术成就的高度。",
    pinyin: ["zhōng", "guó", "táo", "cí", "fā", "zhǎn", "lì", "shǐ", "yōu", "jiǔ", "cóng", "xīn", "shí", "qì", "shí", "dài", "de", "táo", "qì", "dào", "shāng", "zhōu", "de", "xià", "dǐng", "zài", "dào", "cí", "qì", "de", "fā", "míng", "měi", "gè", "shí", "qī", "dōu", "yǒu", "jié", "chū", "de", "chéng", "jiù", "cí", "qì", "de", "fā", "míng", "shì", "zhōng", "guó", "duì", "shì", "jiè", "wén", "míng", "de", "zhòng", "dà", "gòng", "xiàn", "zǎo", "qī", "de", "qīng", "cí", "hé", "bái", "cí", "yǐ", "jīng", "dá", "dào", "le", "xiāng", "dāng", "gāo", "de", "jì", "yì", "shuǐ", "píng", "jǐng", "dé", "zhèn", "chéng", "wéi", "cí", "dōu", "qí", "shēng", "chǎn", "de", "cí", "qì", "zhì", "liàng", "hé", "chǎn", "liàng", "dōu", "jū", "shì", "jiè", "lǐng", "xiān", "qīng", "huā", "cí", "yǐ", "qí", "lán", "bái", "sè", "cǎi", "hé", "jīng", "xì", "de", "tú", "àn", "wén", "míng", "jì", "yǒu", "zhōng", "guó", "gǔ", "diǎn", "fēng", "gé", "yě", "róng", "hé", "le", "yī", "sī", "lán", "wén", "huà", "yuán", "sù", "wǔ", "cǎi", "cí", "zé", "cǎi", "yòng", "duō", "zhǒng", "yán", "sè", "huì", "zhì", "fù", "zá", "de", "tú", "àn", "fěn", "cǎi", "shì", "qīng", "dài", "de", "chuàng", "xīn", "yùn", "yòng", "xī", "fāng", "tòu", "shì", "fǎ", "chuàng", "zào", "chū", "lì", "tǐ", "gǎn", "táo", "cí", "zhì", "zuò", "shè", "jí", "xuǎn", "liào", "chéng", "xíng", "zhuāng", "shì", "hé", "shāo", "zhì", "děng", "duō", "gè", "fù", "zá", "huán", "jié", "měi", "yī", "bù", "dōu", "xū", "yào", "gāo", "dù", "de", "jì", "qiǎo", "gǔ", "táo", "cí", "shì", "guó", "jì", "shōu", "cáng", "pǐn", "shì", "chǎng", "shàng", "zuì", "shòu", "zhuī", "pěng", "de", "wén", "wù", "zhī", "yí", "dài", "biǎo", "le", "rén", "lèi", "yì", "shù", "hé", "jì", "shù", "chéng", "jiù", "de", "gāo", "dù"]
  },

  {
    subject: "Culture",
    topic: "Costume Evolution",
    difficulty: "medium",
    title: "Evolution of Chinese Dress | 中国服装的演变",
    content: "中国服装在历代演变中既继承了传统，也不断创新。汉服是汉民族的传统服装，以宽大、飘逸、不用纽扣为特点。马甲、对襟、交领等款式在不同朝代有所变化。唐代的服装宽松华丽，反映了开放包容的文化态度。宋代服装趋于保守，纹饰更加精细。明清时期，特别是清代，受满族文化影响，产生了新的款式。旗袍是20世纪初期演变而来的服装，结合了西方剪裁技术和中国传统审美，成为中国女性的象征。五十年代以后，中山装、列宁装等成为主流，反映了社会变革。改革开放后，服装风格日趋多样化，传统与现代相融合。近年来，汉服复兴成为文化现象，年轻人对传统服装的兴趣重新被唤起。服装的演变不仅反映了审美标准的变化，更反映了社会观念、经济条件和文化自信的演变。",
    pinyin: ["zhōng", "guó", "fú", "zhuāng", "zài", "lì", "dài", "yǎn", "biàn", "zhōng", "jì", "jì", "chéng", "le", "chuán", "tǒng", "yě", "bù", "duàn", "chuàng", "xīn", "hàn", "fú", "shì", "hàn", "mín", "zú", "de", "chuán", "tǒng", "fú", "zhuāng", "yǐ", "kuān", "dà", "piāo", "yì", "bù", "yòng", "niǔ", "kòu", "wèi", "tè", "diǎn", "mǎ", "jiǎ", "duì", "jīn", "jiāo", "lǐng", "děng", "kuǎn", "shì", "zài", "bù", "tóng", "cháo", "dài", "yǒu", "suǒ", "biàn", "huà", "táng", "dài", "de", "fú", "zhuāng", "kuān", "sōng", "huá", "lì", "fǎn", "yìng", "le", "kāi", "fàng", "bāo", "róng", "de", "wén", "huà", "tài", "dù", "sòng", "dài", "fú", "zhuāng", "qū", "yú", "bǎo", "shǒu", "wén", "shì", "gèng", "jiā", "jīng", "xì", "míng", "qīng", "shí", "qī", "tè", "bié", "shì", "qīng", "dài", "shòu", "mǎn", "zú", "wén", "huà", "yǐng", "xiǎng", "chǎn", "shēng", "le", "xīn", "de", "kuǎn", "shì", "qí", "páo", "shì", "shì", "jì", "chū", "qī", "yǎn", "biàn", "ér", "lái", "de", "fú", "zhuāng", "jié", "hé", "le", "xī", "fāng", "jiǎn", "cái", "jì", "shù", "hé", "zhōng", "guó", "chuán", "tǒng", "shěn", "měi", "chéng", "wéi", "zhōng", "guó", "nǚ", "xìng", "de", "xiàng", "zhēng", "wǔ", "shí", "nián", "dài", "yǐ", "hòu", "zhōng", "shān", "zhuāng", "liè", "níng", "zhuāng", "děng", "chéng", "wéi", "zhǔ", "liú", "fǎn", "yìng", "le", "shè", "huì", "biàn", "gé", "gǎi", "gé", "kāi", "fàng", "hòu", "fú", "zhuāng", "fēng", "gé", "rì", "qū", "duō", "yàng", "huà", "chuán", "tǒng", "yǔ", "xiàn", "dài", "xiāng", "róng", "hé", "jìn", "nián", "lái", "hàn", "fú", "fù", "xīng", "chéng", "wéi", "wén", "huà", "xiàn", "xiàng", "nián", "qīng", "rén", "duì", "chuán", "tǒng", "fú", "zhuāng", "de", "xìng", "qù", "chóng", "xīn", "bèi", "huàn", "qǐ", "fú", "zhuāng", "de", "yǎn", "biàn", "bù", "jǐn", "fǎn", "yìng", "le", "shěn", "měi", "biāo", "zhǔn", "de", "biàn", "huà", "gèng", "fǎn", "yìng", "le", "shè", "huì", "guān", "niàn", "jīng", "jì", "tiáo", "jiàn", "hé", "wén", "huà", "zì", "xìn", "de", "yǎn", "biàn"]
  },

  {
    subject: "Culture",
    topic: "Philosophy",
    difficulty: "medium",
    title: "Taoism & Natural Philosophy | 道教与自然哲学",
    content: "道教是中国本土宗教，起源于先秦道家哲学。道教强调「道」——自然界的根本原则和宇宙的统一基础。「无为而治」是道家的核心理念，主张顺应自然而不强制改变。道教融合了民间信仰、神仙崇拜和修养实践。修道者通过修炼（静坐冥想、呼吸吐纳、食气辟谷等）追求长生不老或羽化成仙。道教对中医、武术、书法等传统文化产生了深远影响。道教的建筑——道观——独特的设计体现了宇宙秩序的理解。道教的节日和仪式融合了传统民俗和哲学思想。八卦、阴阳符号是道教的重要文化象征。在现代社会，道教依然对环境保护和生态平衡的观念有指导意义。道教对东亚各地的文化产生了广泛影响。",
    pinyin: ["dào", "jiào", "shì", "zhōng", "guó", "běn", "tǔ", "zōng", "jiào", "qǐ", "yuán", "yú", "xiān", "qín", "dào", "jiā", "zhé", "xué", "dào", "jiào", "qiáng", "diào", "dào", "zì", "rán", "jiè", "de", "gēn", "běn", "yuán", "zé", "hé", "yǔ", "zhòu", "de", "tǒng", "yī", "jī", "chǔ", "wú", "wéi", "ér", "zhì", "shì", "dào", "jiā", "de", "hé", "xīn", "lǐ", "niàn", "zhǔ", "zhāng", "shùn", "yìng", "zì", "rán", "ér", "bù", "qiáng", "zhì", "gǎi", "biàn", "dào", "jiào", "róng", "hé", "le", "mín", "jiān", "xìn", "yǎng", "shén", "xiān", "chóng", "bài", "hé", "xiū", "yǎng", "shí", "jiàn", "xiū", "dào", "zhě", "tōng", "guò", "xiū", "liàn", "jìng", "zuò", "míng", "xiǎng", "hū", "xī", "tǔ", "nà", "shí", "qì", "bì", "gǔ", "děng", "zhuī", "qiú", "cháng", "shēng", "bù", "lǎo", "huò", "yǔ", "huà", "chéng", "xiān", "dào", "jiào", "duì", "zhōng", "yī", "wǔ", "shù", "shū", "fǎ", "děng", "chuán", "tǒng", "wén", "huà", "chǎn", "shēng", "le", "shēn", "yuǎn", "yǐng", "xiǎng", "dào", "jiào", "de", "jiàn", "zhù", "dào", "guàn", "dú", "tè", "de", "shè", "jì", "tǐ", "xiàn", "le", "yǔ", "zhòu", "zhì", "xù", "de", "lǐ", "jiě", "dào", "jiào", "de", "jié", "rì", "hé", "yí", "shì", "róng", "hé", "le", "chuán", "tǒng", "mín", "sú", "hé", "zhé", "xué", "sī", "xiǎng", "bā", "guà", "yīn", "yáng", "fú", "hào", "shì", "dào", "jiào", "de", "zhòng", "yào", "wén", "huà", "xiàng", "zhēng", "zài", "xiàn", "dài", "shè", "huì", "dào", "jiào", "yī", "rán", "duì", "huán", "jìng", "bǎo", "hù", "hé", "shēng", "tài", "píng", "héng", "de", "guān", "niàn", "yǒu", "zhǐ", "dǎo", "yì", "yì", "dào", "jiào", "duì", "dōng", "yà", "gè", "dì", "de", "wén", "huà", "chǎn", "shēng", "le", "guǎng", "fàn", "yǐng", "xiǎng"]
  },

  {
    subject: "Culture",
    topic: "Painting",
    difficulty: "medium",
    title: "Development of Chinese Painting | 中国绘画的发展",
    content: "中国绘画有着独特的美学理论和表现手法。山水画是中国绘画的代表，表达了对自然的敬畏和对人生的思考。人物画、花鸟画各有其独特的传统和技法。画家强调「意境」而非绝对的写实性——一笔一画都要传达精神内核。书画同源，绘画常常与书法结合，题字和印章是画作的重要组成部分。颜色运用也有讲究：中国传统色彩学将色彩分为十几种，每种都有具体的名称和文化内涵。材料方面，传统中国画使用宣纸和国画颜料，这些材料的特性决定了艺术效果。不同时代的画家风格各异，但都遵循某些基本原则：构图平衡、笔墨精妙、意蕴深远。现代中国绘画既保留了传统精髓，也吸收了西方艺术的元素，形成了新的创作方向。中国绘画对日本、朝鲜等邻国的艺术产生了深远影响。",
    pinyin: ["zhōng", "guó", "huì", "huà", "yǒu", "zhe", "dú", "tè", "de", "měi", "xué", "lǐ", "lùn", "hé", "biǎo", "xiàn", "shǒu", "fǎ", "shān", "shuǐ", "huà", "shì", "zhōng", "guó", "huì", "huà", "de", "dài", "biǎo", "biǎo", "dá", "le", "duì", "zì", "rán", "de", "jìng", "wèi", "hé", "duì", "rén", "shēng", "de", "sī", "kǎo", "rén", "wù", "huà", "huā", "niǎo", "huà", "gè", "yǒu", "qí", "dú", "tè", "de", "chuán", "tǒng", "hé", "jì", "fǎ", "huà", "jiā", "qiáng", "diào", "yì", "jìng", "ér", "fēi", "jué", "duì", "de", "xiě", "shí", "xìng", "yī", "bǐ", "yī", "huà", "dōu", "yào", "chuán", "dá", "jīng", "shén", "nèi", "hé", "shū", "huà", "tóng", "yuán", "huì", "huà", "cháng", "cháng", "yǔ", "shū", "fǎ", "jié", "hé", "tí", "zì", "hé", "yìn", "zhāng", "shì", "huà", "zuò", "de", "zhòng", "yào", "zǔ", "chéng", "bù", "fèn", "yán", "sè", "yùn", "yòng", "yě", "yǒu", "jiǎng", "jiū", "zhōng", "guó", "chuán", "tǒng", "sè", "cǎi", "xué", "jiāng", "sè", "cǎi", "fēn", "wéi", "shí", "jǐ", "zhǒng", "měi", "zhǒng", "dōu", "yǒu", "jù", "tǐ", "de", "míng", "chēng", "hé", "wén", "huà", "nèi", "hán", "cái", "liào", "fāng", "miàn", "chuán", "tǒng", "zhōng", "guó", "huà", "shǐ", "yòng", "xuān", "zhǐ", "hé", "guó", "huà", "yán", "liào", "zhè", "xiē", "cái", "liào", "de", "tè", "xìng", "jué", "dìng", "le", "yì", "shù", "xiào", "guǒ", "bù", "tóng", "shí", "dài", "de", "huà", "jiā", "fēng", "gé", "gè", "yì", "dàn", "dōu", "zūn", "xún", "mǒu", "xiē", "jī", "běn", "yuán", "zé", "gòu", "tú", "píng", "héng", "bǐ", "mò", "jīng", "miào", "yì", "yùn", "shēn", "yuǎn", "xiàn", "dài", "zhōng", "guó", "huì", "huà", "jì", "bǎo", "liú", "le", "chuán", "tǒng", "jīng", "suǐ", "yě", "xī", "shōu", "le", "xī", "fāng", "yì", "shù", "de", "yuán", "sù", "xíng", "chéng", "le", "xīn", "de", "chuàng", "zuò", "fāng", "xiàng", "zhōng", "guó", "huì", "huà", "duì", "rì", "běn", "cháo", "xiān", "děng", "lín", "guó", "de", "yì", "shù", "chǎn", "shēng", "le", "shēn", "yuǎn", "yǐng", "xiǎng"]
  },

  {
    subject: "Culture",
    topic: "Family Structure",
    difficulty: "medium",
    title: "Family Structure & Social Hierarchy | 家族结构与社会等级",
    content: "在中国传统社会中，家族不仅是生活单位，也是经济和社会单位。宗族制度基于血缘关系，由父系血统组织。族长掌握家族事务，享有最高权威。长幼有序、男女有别是家族等级的基本原则。儒家伦理强调「三纲五常」：国君为臣纲、父为子纲、夫为妻纲，以及父义、母慈、兄友、弟恭、子孝。这一体系贯穿于整个中国传统社会。家族内部有详细的分工：长辈做决定，年轻一代执行；男性主外，女性主内。科举制的出现提供了社会流动的机会，通过教育和考试选拔人才打破了严格的世袭制。大家族住在一起，共同生活和共享资源。家族有自己的族规和族训，维护家族利益和名誉。虽然现代社会的家族结构已发生巨大变化，但传统家族观念对当代中国社会仍有影响。孝道和家庭责任仍然是核心价值观。",
    pinyin: ["zài", "zhōng", "guó", "chuán", "tǒng", "shè", "huì", "zhōng", "jiā", "zú", "bù", "jǐn", "shì", "shēng", "huó", "dān", "wèi", "yě", "shì", "jīng", "jì", "hé", "shè", "huì", "dān", "wèi", "zōng", "zú", "zhì", "dù", "jī", "yú", "xuè", "yuán", "guān", "xì", "yóu", "fù", "xì", "xuè", "tǒng", "zǔ", "zhī", "zú", "zhǎng", "zhǎng", "wò", "jiā", "zú", "shì", "wù", "xiǎng", "yǒu", "zuì", "gāo", "quán", "wēi", "zhǎng", "yòu", "yǒu", "xù", "nán", "nǚ", "yǒu", "bié", "shì", "jiā", "zú", "děng", "jí", "de", "jī", "běn", "yuán", "zé", "rú", "jiā", "lún", "lǐ", "qiáng", "diào", "sān", "gāng", "wǔ", "cháng", "guó", "jūn", "wèi", "chén", "gāng", "fù", "wèi", "zi", "gāng", "fū", "wèi", "qī", "gāng", "yǐ", "jí", "fù", "yì", "mǔ", "cí", "xiōng", "yǒu", "dì", "gōng", "zi", "xiào", "zhè", "yī", "tǐ", "xì", "guàn", "chuān", "yú", "zhěng", "gè", "zhōng", "guó", "chuán", "tǒng", "shè", "huì", "jiā", "zú", "nèi", "bù", "yǒu", "xiáng", "xì", "de", "fēn", "gōng", "zhǎng", "bèi", "zuò", "jué", "dìng", "nián", "qīng", "yí", "dài", "zhí", "xíng", "nán", "xìng", "zhǔ", "wài", "nǚ", "xìng", "zhǔ", "nèi", "kē", "jǔ", "zhì", "de", "chū", "xiàn", "tí", "gōng", "le", "shè", "huì", "liú", "dòng", "de", "jī", "huì", "tōng", "guò", "jiào", "yù", "hé", "kǎo", "shì", "xuǎn", "bá", "rén", "cái", "dǎ", "pò", "le", "yán", "gé", "de", "shì", "xí", "zhì", "dà", "jiā", "zú", "zhù", "zài", "yì", "qǐ", "gòng", "tóng", "shēng", "huó", "hé", "gòng", "xiǎng", "zī", "yuán", "jiā", "zú", "yǒu", "zì", "jǐ", "de", "zú", "guī", "hé", "zú", "xùn", "wéi", "hù", "jiā", "zú", "lì", "yì", "hé", "míng", "yù", "suī", "rán", "xiàn", "dài", "shè", "huì", "de", "jiā", "zú", "jié", "gòu", "yǐ", "fā", "shēng", "jù", "dà", "biàn", "huà", "dàn", "chuán", "tǒng", "jiā", "zú", "guān", "niàn", "duì", "dāng", "dài", "zhōng", "guó", "shè", "huì", "réng", "yǒu", "yǐng", "xiǎng", "xiào", "dào", "hé", "jiā", "tíng", "zé", "rèn", "réng", "rán", "shì", "hé", "xīn", "jià", "zhí", "guān"]
  },

  {
    subject: "Culture",
    topic: "Religion",
    difficulty: "medium",
    title: "Buddhism in Chinese Culture | 佛教在中国文化中的影响",
    content: "佛教于公元一世纪传入中国，经过数百年的传播和演变，最终与中国本土文化完全融合。中国佛教形成了自己独特的特点和学派。禅宗是最具中国特色的佛教流派，强调「见性成佛」和「顿悟」，以简洁的语言和公案开启学人的智慧。禅宗思想对中国的哲学、艺术和文学产生了深远影响。佛教建筑——寺院和佛塔——已成为中国建筑文化的重要组成部分。佛教文学和艺术——包括经文翻译、绘画和雕刻——代表了中国文化最高成就。佛教节日如浴佛节、观音诞辰等被广泛庆祝。佛教伦理强调慈悲和戒律，对普通民众的道德生活有指导作用。许多文人墨客皈依佛教或对禅宗哲学感兴趣。历史上，虽然曾有过一些反对佛教的运动，但佛教最终被中国社会接纳和尊重。现代中国仍有许多信徒和寺院，佛教文化持续传承。",
    pinyin: ["fó", "jiào", "yú", "gōng", "yuán", "yī", "shì", "jì", "chuán", "rù", "zhōng", "guó", "jīng", "guò", "shù", "bǎi", "nián", "de", "chuán", "bō", "hé", "yǎn", "biàn", "zuì", "zhōng", "yǔ", "zhōng", "guó", "běn", "tǔ", "wén", "huà", "wán", "quán", "róng", "hé", "zhōng", "guó", "fó", "jiào", "xíng", "chéng", "le", "zì", "jǐ", "dú", "tè", "de", "tè", "diǎn", "hé", "xué", "pài", "chán", "zōng", "shì", "zuì", "jù", "zhōng", "guó", "tè", "sè", "de", "fó", "jiào", "liú", "pài", "qiáng", "diào", "jiàn", "xìng", "chéng", "fó", "hé", "dùn", "wù", "yǐ", "jiǎn", "jié", "de", "yǔ", "yán", "hé", "gōng", "àn", "kāi", "qǐ", "xué", "rén", "de", "zhì", "huì", "chán", "zōng", "sī", "xiǎng", "duì", "zhōng", "guó", "de", "zhé", "xué", "yì", "shù", "hé", "wén", "xué", "chǎn", "shēng", "le", "shēn", "yuǎn", "yǐng", "xiǎng", "fó", "jiào", "jiàn", "zhù", "sì", "yuàn", "hé", "fó", "tǎ", "yǐ", "chéng", "wéi", "zhōng", "guó", "jiàn", "zhù", "wén", "huà", "de", "zhòng", "yào", "zǔ", "chéng", "bù", "fèn", "fó", "jiào", "wén", "xué", "hé", "yì", "shù", "bāo", "kuò", "jīng", "wén", "fān", "yì", "huì", "huà", "hé", "diāo", "kè", "dài", "biǎo", "le", "zhōng", "guó", "wén", "huà", "zuì", "gāo", "chéng", "jiù", "fó", "jiào", "jié", "rì", "rú", "yù", "fó", "jié", "guān", "yīn", "dàn", "chén", "děng", "bèi", "guǎng", "fàn", "qìng", "zhù", "fó", "jiào", "lún", "lǐ", "qiáng", "diào", "cí", "bēi", "hé", "jiè", "lǜ", "duì", "pǔ", "tōng", "mín", "zhòng", "de", "dào", "dé", "shēng", "huó", "yǒu", "zhǐ", "dǎo", "zuò", "yòng", "xǔ", "duō", "wén", "rén", "mò", "kè", "guī", "yī", "fó", "jiào", "huò", "duì", "chán", "zōng", "zhé", "xué", "gǎn", "xìng", "qù", "lì", "shǐ", "shàng", "suī", "rán", "céng", "yǒu", "guò", "yī", "xiē", "fǎn", "duì", "fó", "jiào", "de", "yùn", "dòng", "dàn", "fó", "jiào", "zuì", "zhōng", "bèi", "zhōng", "guó", "shè", "huì", "jiē", "nà", "hé", "zūn", "chóng", "xiàn", "dài", "zhōng", "guó", "réng", "yǒu", "xǔ", "duō", "xìn", "tú", "hé", "sì", "yuàn", "fó", "jiào", "wén", "huà", "chí", "xù", "chuán", "chéng"]
  },

  {
    subject: "Culture",
    topic: "Calligraphy",
    difficulty: "medium",
    title: "Art of Calligraphy: Expression & Meditation | 书法艺术的修养与冥想",
    content: "书法不仅是文字的记录，更是精神修养和艺术创作的高度融合。书法家通过笔墨的运动表达个人的修为和艺术追求。不同的书体有不同的特点和历史发展过程。篆书古朴庄重，隶书端庄大气，楷书规范清晰，行书流畅生动，草书奔放自由。每种书体的学习都是一个漫长的过程，需要持之以恒的练习。书法的评价标准包括笔法、结构、章法和气韵。「笔法」指笔画的表现力；「结构」指字的形态；「章法」指整体布局；「气韵」指作品的精神气质。书法实践是一种冥想形式，书法家在创作过程中进入心流状态，忘却外界干扰。古今书法大家如王羲之、颜真卿、苏轼等的作品被视为艺术瑰宝。书法与国画常常结合，题字和印章增加了作品的文化品味。现代书法既继承传统，也进行创新实验。学习书法被认为可以培养品格、增强定力。",
    pinyin: ["shū", "fǎ", "bù", "jǐn", "shì", "wén", "zì", "de", "jì", "lù", "gèng", "shì", "jīng", "shén", "xiū", "yǎng", "hé", "yì", "shù", "chuàng", "zuò", "de", "gāo", "dù", "róng", "hé", "shū", "fǎ", "jiā", "tōng", "guò", "bǐ", "mò", "de", "yùn", "dòng", "biǎo", "dá", "gè", "rén", "de", "xiū", "wèi", "hé", "yì", "shù", "zhuī", "qiú", "bù", "tóng", "de", "shū", "tǐ", "yǒu", "bù", "tóng", "de", "tè", "diǎn", "hé", "lì", "shǐ", "fā", "zhǎn", "guò", "chéng", "zhuàn", "shū", "gǔ", "piáo", "zhuāng", "zhòng", "lì", "shū", "duān", "zhuāng", "dà", "qì", "kǎi", "shū", "guī", "fàn", "qīng", "xī", "xíng", "shū", "liú", "chàng", "shēng", "dòng", "cǎo", "shū", "bēn", "fàng", "zì", "yóu", "měi", "zhǒng", "shū", "tǐ", "de", "xué", "xí", "dōu", "shì", "yí", "gè", "màn", "cháng", "de", "guò", "chéng", "xū", "yào", "chí", "zhī", "yǐ", "héng", "de", "liàn", "xí", "shū", "fǎ", "de", "píng", "jià", "biāo", "zhǔn", "bāo", "kuò", "bǐ", "fǎ", "jié", "gòu", "zhāng", "fǎ", "hé", "qì", "yùn", "bǐ", "fǎ", "zhǐ", "bǐ", "huà", "de", "biǎo", "xiàn", "lì", "jié", "gòu", "zhǐ", "zì", "de", "xíng", "tài", "zhāng", "fǎ", "zhǐ", "zhěng", "tǐ", "bù", "jú", "qì", "yùn", "zhǐ", "zuò", "pǐn", "de", "jīng", "shén", "qì", "zhì", "shū", "fǎ", "shí", "jiàn", "shì", "yī", "zhǒng", "míng", "xiǎng", "xíng", "shì", "shū", "fǎ", "jiā", "zài", "chuàng", "zuò", "guò", "chéng", "zhōng", "jìn", "rù", "xīn", "liú", "zhuàng", "tài", "wàng", "què", "wài", "jiè", "gān", "rǎo", "gǔ", "jīn", "shū", "fǎ", "dà", "jiā", "rú", "wáng", "xī", "zhī", "yán", "zhēn", "qīng", "sū", "shì", "děng", "de", "zuò", "pǐn", "bèi", "shì", "wéi", "yì", "shù", "guī", "bǎo", "shū", "fǎ", "yǔ", "guó", "huà", "cháng", "cháng", "jié", "hé", "tí", "zì", "hé", "yìn", "zhāng", "zēng", "jiā", "le", "zuò", "pǐn", "de", "wén", "huà", "pǐn", "wèi", "xiàn", "dài", "shū", "fǎ", "jì", "jì", "chéng", "chuán", "tǒng", "yě", "jìn", "xíng", "chuàng", "xīn", "shí", "yàn", "xué", "xí", "shū", "fǎ", "bèi", "rèn", "wéi", "kě", "yǐ", "péi", "yǎng", "pǐn", "gé", "zēng", "qiáng", "dìng", "lì"]
  },

  {
    subject: "Culture",
    topic: "Poetry Genres",
    difficulty: "medium",
    title: "Classical Poetry Forms | 古典诗歌的形式",
    content: "中国古典诗歌形式多样，各有其特定的规则和审美标准。古体诗（古诗）没有严格的格律限制，内容和形式相对自由。近体诗包括律诗和绝句，有严格的平仄规则、韵脚位置和句数限制。律诗通常是八句，分为首联、颔联、颈联、尾联四个部分。绝句是四句，有更紧凑的结构。词是伴奏的诗歌，分为小令、中调和长调，有特定的词牌（曲调名称）。填词需要按照词牌的韵脚和平仄要求进行创作。曲包括元曲和明清曲，是更自由的形式。诗歌中的对仗——用结构和意义相对应的句子——是高级技巧。比喻、拟人、排比等修辞手法增加了诗歌的表现力。名句的传诵已达千年以上，说明了诗歌的生命力。现代诗歌虽然打破了古典形式的限制，但许多现代诗人仍致力于保留和发展古典诗歌传统。",
    pinyin: ["zhōng", "guó", "gǔ", "diǎn", "shī", "gē", "xíng", "shì", "duō", "yàng", "gè", "yǒu", "qí", "tè", "dìng", "de", "guī", "zé", "hé", "shěn", "měi", "biāo", "zhǔn", "gǔ", "tǐ", "shī", "gǔ", "shī", "méi", "yǒu", "yán", "gé", "de", "gé", "lǜ", "xiàn", "zhì", "nèi", "róng", "hé", "xíng", "shì", "xiāng", "duì", "zì", "yóu", "jìn", "tǐ", "shī", "bāo", "kuò", "lǜ", "shī", "hé", "jué", "jù", "yǒu", "yán", "gé", "de", "píng", "zè", "guī", "zé", "yùn", "jiǎo", "wèi", "zhì", "hé", "jù", "shù", "xiàn", "zhì", "lǜ", "shī", "tōng", "cháng", "shì", "bā", "jù", "fēn", "wéi", "shǒu", "lián", "hàn", "lián", "jǐng", "lián", "wěi", "lián", "sì", "gè", "bù", "fèn", "jué", "jù", "shì", "sì", "jù", "yǒu", "gèng", "jǐn", "còu", "de", "jié", "gòu", "cí", "shì", "bàn", "zòu", "de", "shī", "gē", "fēn", "wéi", "xiǎo", "lìng", "zhōng", "tiáo", "hé", "cháng", "diào", "yǒu", "tè", "dìng", "de", "cí", "pái", "qǔ", "diào", "míng", "chēng", "tián", "cí", "xū", "yào", "àn", "zhào", "cí", "pái", "de", "yùn", "jiǎo", "hé", "píng", "zè", "yāo", "qiú", "jìn", "xíng", "chuàng", "zuò", "qū", "bāo", "kuò", "yuán", "qǔ", "hé", "míng", "qīng", "qū", "shì", "gèng", "zì", "yóu", "de", "xíng", "shì", "shī", "gē", "zhōng", "de", "duì", "zhàng", "yòng", "jié", "gòu", "hé", "yì", "yì", "xiāng", "duì", "yīng", "de", "jù", "zi", "shì", "gāo", "jí", "jì", "qiǎo", "bǐ", "yù", "nǐ", "rén", "pái", "bǐ", "děng", "xiū", "cí", "shǒu", "fǎ", "zēng", "jiā", "le", "shī", "gē", "de", "biǎo", "xiàn", "lì", "míng", "jù", "de", "chuán", "sòng", "yǐ", "dá", "qiān", "nián", "yǐ", "shàng", "shuō", "míng", "le", "shī", "gē", "de", "shēng", "mìng", "lì", "xiàn", "dài", "shī", "gē", "suī", "rán", "dǎ", "pò", "le", "gǔ", "diǎn", "xíng", "shì", "de", "xiàn", "zhì", "dàn", "xǔ", "duō", "xiàn", "dài", "shī", "rén", "réng", "zhì", "lì", "yú", "bǎo", "liú", "hé", "fā", "zhǎn", "gǔ", "diǎn", "shī", "gē", "chuán", "tǒng"]
  },

  {
    subject: "Culture",
    topic: "Landscape Design",
    difficulty: "medium",
    title: "Chinese Garden Design Philosophy | 中国园林设计哲学",
    content: "中国园林是以自然风景为基础的艺术创作，在限定的空间内再现自然美景。园林设计遵循「虽由人作，宛如天成」的原则——人工的设计应该看起来像自然的。山、水、建筑、植物的配置都有深层的哲学意蕴。山象征永恒和稳定，水象征流动和变化，二者的结合代表了道家的阴阳平衡。亭、阁、廊等建筑不仅是供人休息的场所，也是观赏景物的视点。造景手法包括借景（利用园外景物）、对景（设置相对的景观）、隔景（用建筑或植物分隔空间）。植物选择讲究象征意义：梅代表坚强，兰代表高洁，竹代表谦虚，菊代表高尚。石头特别重要，大型奇石可以成为园林的焦点。水体设计考虑到视觉流线和动作动线。颜色、质地和季节变化都是设计的考量因素。苏州园林是中国园林艺术的典范，被认为是最高的审美成就。园林设计体现了中国人对理想生活环境的构想和对自然的深刻理解。",
    pinyin: ["zhōng", "guó", "yuán", "lín", "shì", "yǐ", "zì", "rán", "fēng", "jǐng", "wèi", "jī", "chǔ", "de", "yì", "shù", "chuàng", "zuò", "zài", "xiàn", "dìng", "de", "kōng", "jiān", "nèi", "zài", "xiàn", "zì", "rán", "měi", "jǐng", "yuán", "lín", "shè", "jì", "zūn", "xún", "suī", "yóu", "rén", "zuò", "wǎn", "rú", "tiān", "chéng", "de", "yuán", "zé", "rén", "gōng", "de", "shè", "jì", "yīng", "gāi", "kàn", "qǐ", "lái", "xiàng", "zì", "rán", "de", "shān", "shuǐ", "jiàn", "zhù", "zhí", "wù", "de", "pèi", "zhì", "dōu", "yǒu", "shēn", "céng", "de", "zhé", "xué", "yì", "yùn", "shān", "xiàng", "zhēng", "yǒng", "héng", "hé", "wěn", "dìng", "shuǐ", "xiàng", "zhēng", "liú", "dòng", "hé", "biàn", "huà", "èr", "zhě", "de", "jié", "hé", "dài", "biǎo", "le", "dào", "jiā", "de", "yīn", "yáng", "píng", "héng", "tíng", "gé", "láng", "děng", "jiàn", "zhù", "bù", "jǐn", "shì", "gōng", "rén", "xiū", "xī", "de", "chǎng", "suǒ", "yě", "shì", "guān", "shǎng", "jǐng", "wù", "de", "shì", "diǎn", "zào", "jǐng", "shǒu", "fǎ", "bāo", "kuò", "jiè", "jǐng", "lì", "yòng", "yuán", "wài", "jǐng", "wù", "duì", "jǐng", "shè", "zhì", "xiāng", "duì", "de", "jǐng", "guān", "gé", "jǐng", "yòng", "jiàn", "zhù", "huò", "zhí", "wù", "fēn", "gé", "kōng", "jiān", "zhí", "wù", "xuǎn", "zé", "jiǎng", "jiū", "xiàng", "zhēng", "yì", "yì", "méi", "dài", "biǎo", "jiān", "qiáng", "lán", "dài", "biǎo", "gāo", "jié", "zhú", "dài", "biǎo", "qiān", "xū", "jú", "dài", "biǎo", "gāo", "shàng", "shí", "tou", "tè", "bié", "zhòng", "yào", "dà", "xíng", "qí", "shí", "kě", "yǐ", "chéng", "wéi", "yuán", "lín", "de", "jiāo", "diǎn", "shuǐ", "tǐ", "shè", "jì", "kǎo", "lǜ", "dào", "shì", "jué", "liú", "xiàn", "hé", "dòng", "zuò", "dòng", "xiàn", "yán", "sè", "zhì", "dì", "hé", "jì", "jié", "biàn", "huà", "dōu", "shì", "shè", "jì", "de", "kǎo", "liáng", "yīn", "sù", "sū", "zhōu", "yuán", "lín", "shì", "zhōng", "guó", "yuán", "lín", "yì", "shù", "de", "diǎn", "fàn", "bèi", "rèn", "wéi", "shì", "zuì", "gāo", "de", "shěn", "měi", "chéng", "jiù", "yuán", "lín", "shè", "jì", "tǐ", "xiàn", "le", "zhōng", "guó", "rén", "duì", "lǐ", "xiǎng", "shēng", "huó", "huán", "jìng", "de", "gòu", "xiǎng", "hé", "duì", "zì", "rán", "de", "shēn", "kè", "lǐ", "jiě"]
  },

  {
    subject: "Culture",
    topic: "Dance",
    difficulty: "medium",
    title: "Traditional Chinese Dance Forms | 中国传统舞蹈",
    content: "中国古典舞是表达文化底蕴和精神追求的艺术形式。舞蹈融合了武术的力量、戏曲的表演和民间传统的诗意。古典舞强调「身韵」——身体的表现力和内在的精神意蕴。对舞姿的要求包括「圆、软、轻、飘、翻、快、美」等。民族民间舞保留了各民族的特色，藏族的「锅庄」、新疆的「掌舞」各具风情。舞蹈的创作常常以传统故事为题材，如敦煌飞天舞、嫦娥奔月等。服装和道具是舞蹈表现的重要组成部分，绸缎的飘动增加了视觉美感。音乐的节奏和旋律指导舞蹈的动作和情感表达。舞蹈队形的变化创造了多层次的视觉效果。现代舞蹈编创融合了传统元素和当代观念。舞蹈教育注重培养舞者的气质和修养。国家级舞蹈比赛和国际舞蹈节促进了舞蹈艺术的交流和发展。",
    pinyin: ["zhōng", "guó", "gǔ", "diǎn", "wǔ", "shì", "biǎo", "dá", "wén", "huà", "dǐ", "yùn", "hé", "jīng", "shén", "zhuī", "qiú", "de", "yì", "shù", "xíng", "shì", "wǔ", "dǎo", "róng", "hé", "le", "wǔ", "shù", "de", "lì", "liàng", "xì", "qǔ", "de", "biǎo", "yǎn", "hé", "mín", "jiān", "chuán", "tǒng", "de", "shī", "yì", "gǔ", "diǎn", "wǔ", "qiáng", "diào", "shēn", "yùn", "shēn", "tǐ", "de", "biǎo", "xiàn", "lì", "hé", "nèi", "zài", "de", "jīng", "shén", "yì", "yùn", "duì", "wǔ", "zī", "de", "yāo", "qiú", "bāo", "kuò", "yuán", "ruǎn", "qīng", "piāo", "fān", "kuài", "měi", "děng", "mín", "zú", "mín", "jiān", "wǔ", "bǎo", "liú", "le", "gè", "mín", "zú", "de", "tè", "sè", "zàng", "zú", "de", "guō", "zhuāng", "xīn", "jiāng", "de", "zhǎng", "wǔ", "gè", "jù", "fēng", "qíng", "wǔ", "dǎo", "de", "chuàng", "zuò", "cháng", "cháng", "yǐ", "chuán", "tǒng", "gù", "shì", "wèi", "tí", "cái", "rú", "dūn", "huáng", "fēi", "tiān", "wǔ", "cháng", "é", "bēn", "yuè", "děng", "fú", "zhuāng", "hé", "dào", "jù", "shì", "wǔ", "dǎo", "biǎo", "xiàn", "de", "zhòng", "yào", "zǔ", "chéng", "bù", "fèn", "chóu", "duàn", "de", "piāo", "dòng", "zēng", "jiā", "le", "shì", "jué", "měi", "gǎn", "yīn", "yuè", "de", "jié", "zòu", "hé", "xuán", "lǜ", "zhǐ", "dǎo", "wǔ", "dǎo", "de", "dòng", "zuò", "hé", "qíng", "gǎn", "biǎo", "dá", "wǔ", "dǎo", "duì", "xíng", "de", "biàn", "huà", "chuàng", "zào", "le", "duō", "céng", "cì", "de", "shì", "jué", "xiào", "guǒ", "xiàn", "dài", "wǔ", "dǎo", "biān", "chuàng", "róng", "hé", "le", "chuán", "tǒng", "yuán", "sù", "hé", "dāng", "dài", "guān", "niàn", "wǔ", "dǎo", "jiào", "yù", "zhù", "zhòng", "péi", "yǎng", "wǔ", "zhě", "de", "qì", "zhì", "hé", "xiū", "yǎng", "guó", "jiā", "jí", "wǔ", "dǎo", "bǐ", "sài", "hé", "guó", "jì", "wǔ", "dǎo", "jié", "cù", "jìn", "le", "wǔ", "dǎo", "yì", "shù", "de", "jiāo", "liú", "hé", "fā", "zhǎn"]
  },

  {
    subject: "Culture",
    topic: "Feng Shui",
    difficulty: "medium",
    title: "Feng Shui: Spatial Harmony | 风水学：空间与和谐",
    content: "风水学是中国古代关于居住环境和城市规划的知识体系。基本原理包括「天地人和」和「阴阳五行」。风水认为环境的地理特征和能量流动影响住户的健康和运势。选择建造地点时考虑山水格局、地形地势和朝向。房屋内部布置也遵循风水原则：大门的位置、卧室和厨房的安排、家具的摆放都有讲究。颜色、材质和数字也有象征意义，例如红色代表幸运，8代表财富。风水的核心是寻求平衡和和谐，避免过度或不足。虽然现代科学对风水的解释仍有争议，但许多风水原则与现代建筑学和人体心理学有共鸣。例如，良好的采光和通风确实改善了居住环境；视觉平衡创造了舒适感。许多建筑师和设计师在实践中吸收风水的原则。风水文化至今在华人社会中保有生命力，显示了其对生活的深刻影响。",
    pinyin: ["fēng", "shuǐ", "xué", "shì", "zhōng", "guó", "gǔ", "dài", "guān", "yú", "jū", "zhù", "huán", "jìng", "hé", "chéng", "shì", "guī", "huà", "de", "zhī", "shí", "tǐ", "xì", "jī", "běn", "yuán", "lǐ", "bāo", "kuò", "tiān", "dì", "rén", "hé", "hé", "yīn", "yáng", "wǔ", "xíng", "fēng", "shuǐ", "rèn", "wéi", "huán", "jìng", "de", "dì", "lǐ", "tè", "zhēng", "hé", "néng", "liàng", "liú", "dòng", "yǐng", "xiǎng", "zhù", "hù", "de", "jiàn", "kāng", "hé", "yùn", "shì", "xuǎn", "zé", "jiàn", "zào", "dì", "diǎn", "shí", "kǎo", "lǜ", "shān", "shuǐ", "gé", "jú", "dì", "xíng", "dì", "shì", "hé", "cháo", "xiàng", "fáng", "wū", "nèi", "bù", "bù", "zhì", "yě", "zūn", "xún", "fēng", "shuǐ", "yuán", "zé", "dà", "mén", "de", "wèi", "zhì", "wò", "shì", "hé", "chú", "fáng", "de", "ān", "pái", "jiā", "jù", "de", "bǎi", "fàng", "dōu", "yǒu", "jiǎng", "jiū", "yán", "sè", "cái", "zhì", "hé", "shù", "zì", "yě", "yǒu", "xiàng", "zhēng", "yì", "yì", "lì", "rú", "hóng", "sè", "dài", "biǎo", "xìng", "yùn", "dài", "biǎo", "cái", "fù", "fēng", "shuǐ", "de", "hé", "xīn", "shì", "xún", "qiú", "píng", "héng", "hé", "hé", "xié", "bì", "miǎn", "guò", "dù", "huò", "bù", "zú", "suī", "rán", "xiàn", "dài", "kē", "xué", "duì", "fēng", "shuǐ", "de", "jiě", "shì", "réng", "yǒu", "zhēng", "yì", "dàn", "xǔ", "duō", "fēng", "shuǐ", "yuán", "zé", "yǔ", "xiàn", "dài", "jiàn", "zhù", "xué", "hé", "rén", "tǐ", "xīn", "lǐ", "xué", "yǒu", "gòng", "míng", "lì", "rú", "liáng", "hǎo", "de", "cǎi", "guāng", "hé", "tōng", "fēng", "què", "shí", "gǎi", "shàn", "le", "jū", "zhù", "huán", "jìng", "shì", "jué", "píng", "héng", "chuàng", "zào", "le", "shū", "shì", "gǎn", "xǔ", "duō", "jiàn", "zhù", "shī", "hé", "shè", "jì", "shī", "zài", "shí", "jiàn", "zhōng", "xī", "shōu", "fēng", "shuǐ", "de", "yuán", "zé", "fēng", "shuǐ", "wén", "huà", "zhì", "jīn", "zài", "huá", "rén", "shè", "huì", "zhōng", "bǎo", "yǒu", "shēng", "mìng", "lì", "xiǎn", "shì", "le", "qí", "duì", "shēng", "huó", "de", "shēn", "kè", "yǐng", "xiǎng"]
  }
];
