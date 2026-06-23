const HEALTH_ARTICLES = [
  // ===== EASY HEALTH ARTICLES (15) =====

  {
    subject: "Health & Medicine",
    topic: "Vaccines",
    difficulty: "easy",
    title: "Vaccines | 疫苗",
    content: "疫苗可以保护我们不生病。打疫苗不太舒服。但是打了以后身体更强。疫苗帮助身体认识病菌。以后如果病菌来了，身体就能打败它。小孩子需要打很多疫苗。天花这种病因为疫苗消失了。疫苗救了很多人的命。",
    pinyin: ["yì", "miáo", "kě", "yǐ", "bǎo", "hù", "wǒ", "men", "bù", "shēng", "bìng", "dǎ", "yì", "miáo", "bù", "tài", "shū", "fú", "dàn", "shì", "dǎ", "le", "yǐ", "hòu", "shēn", "tǐ", "gèng", "qiáng", "yì", "miáo", "bāng", "zhù", "shēn", "tǐ", "rèn", "shí", "bìng", "jūn", "yǐ", "hòu", "rú", "guǒ", "bìng", "jūn", "lái", "le", "shēn", "tǐ", "jiù", "néng", "dǎ", "bài", "tā", "xiǎo", "hái", "zi", "xū", "yào", "dǎ", "hěn", "duō", "yì", "miáo", "tiān", "huā", "zhè", "zhǒng", "bìng", "yīn", "wèi", "yì", "miáo", "xiāo", "shī", "le", "yì", "miáo", "jiù", "le", "hěn", "duō", "rén", "de", "mìng"]
  },

  {
    subject: "Health & Medicine",
    topic: "Exercise",
    difficulty: "easy",
    title: "Exercise | 运动",
    content: "运动对身体很好。我们每天应该运动。跑步、游泳、踢球都是很好的运动。运动让我们的心更强。也让肌肉更健康。运动让我们感到快乐。有时候我们累了不想动。但是运动过后我们会感到很好。",
    pinyin: ["yùn", "dòng", "duì", "shēn", "tǐ", "hěn", "hǎo", "wǒ", "men", "měi", "tiān", "yīng", "gāi", "yùn", "dòng", "pǎo", "bù", "yóu", "yǒng", "tī", "qiú", "dōu", "shì", "hěn", "hǎo", "de", "yùn", "dòng", "yùn", "dòng", "ràng", "wǒ", "men", "de", "xīn", "gèng", "qiáng", "yě", "ràng", "jī", "ròu", "gèng", "jiàn", "kāng", "yùn", "dòng", "ràng", "wǒ", "men", "gǎn", "dào", "kuài", "lè", "yǒu", "shí", "hòu", "wǒ", "men", "lèi", "le", "bù", "xiǎng", "dòng", "dàn", "shì", "yùn", "dòng", "guò", "hòu", "wǒ", "men", "huì", "gǎn", "dào", "hěn", "hǎo"]
  },

  {
    subject: "Health & Medicine",
    topic: "Nutrition",
    difficulty: "easy",
    title: "Healthy Eating | 健康饮食",
    content: "吃的好对身体很重要。我们需要吃很多不同的食物。蔬菜很好。水果也很好。肉、蛋、牛奶都有营养。太多糖不好。太多油也不好。好的饮食让我们健康强壮。",
    pinyin: ["chī", "de", "hǎo", "duì", "shēn", "tǐ", "hěn", "zhòng", "yào", "wǒ", "men", "xū", "yào", "chī", "hěn", "duō", "bù", "tóng", "de", "shí", "wù", "shū", "cài", "hěn", "hǎo", "shuǐ", "guǒ", "yě", "hěn", "hǎo", "ròu", "dàn", "niú", "nǎi", "dōu", "yǒu", "yíng", "yǎng", "tài", "duō", "táng", "bù", "hǎo", "tài", "duō", "yóu", "yě", "bù", "hǎo", "hǎo", "de", "yǐn", "shí", "ràng", "wǒ", "men", "jiàn", "kāng", "qiáng", "zhuàng"]
  },

  {
    subject: "Health & Medicine",
    topic: "Sleep",
    difficulty: "easy",
    title: "Sleep | 睡眠",
    content: "睡眠很重要。我们每天需要睡够。好的睡眠让我们白天有精力。睡眠帮助身体修复。睡眠也帮助大脑记住新东西。小孩子需要睡得很多。大人也需要睡足。没有足够睡眠会影响健康。",
    pinyin: ["shuì", "mián", "hěn", "zhòng", "yào", "wǒ", "men", "měi", "tiān", "xū", "yào", "shuì", "gòu", "hǎo", "de", "shuì", "mián", "ràng", "wǒ", "men", "bái", "tiān", "yǒu", "jīng", "lì", "shuì", "mián", "bāng", "zhù", "shēn", "tǐ", "xiū", "fù", "shuì", "mián", "yě", "bāng", "zhù", "dà", "nǎo", "jì", "zhù", "xīn", "dōng", "xī", "xiǎo", "hái", "zi", "xū", "yào", "shuì", "dé", "hěn", "duō", "dà", "rén", "yě", "xū", "yào", "shuì", "zú", "méi", "yǒu", "zú", "gòu", "shuì", "mián", "huì", "yǐng", "xiǎng", "jiàn", "kāng"]
  },

  {
    subject: "Health & Medicine",
    topic: "Mental Health",
    difficulty: "easy",
    title: "Mental Health | 心理健康",
    content: "心理健康和身体健康一样重要。我们有时候会感到难过或者紧张。这是正常的。但如果持续很久就需要帮助。朋友和家人可以帮我们。也可以找医生或心理咨询师。放松、锻炼和好的睡眠都能帮助我们。",
    pinyin: ["xīn", "lǐ", "jiàn", "kāng", "hé", "shēn", "tǐ", "jiàn", "kāng", "yī", "yàng", "zhòng", "yào", "wǒ", "men", "yǒu", "shí", "hòu", "huì", "gǎn", "dào", "nán", "guò", "huò", "zhě", "jǐn", "zhāng", "zhè", "shì", "zhèng", "cháng", "de", "dàn", "rú", "guǒ", "chí", "xù", "hěn", "jiǔ", "jiù", "xū", "yào", "bāng", "zhù", "péng", "yǒu", "hé", "jiā", "rén", "kě", "yǐ", "bāng", "wǒ", "men", "yě", "kě", "yǐ", "zhǎo", "yī", "shēng", "huò", "xīn", "lǐ", "zī", "xún", "shī", "fàng", "sōng", "duàn", "liàn", "hé", "hǎo", "de", "shuì", "mián", "dōu", "néng", "bāng", "zhù", "wǒ", "men"]
  },

  {
    subject: "Health & Medicine",
    topic: "Dental Health",
    difficulty: "easy",
    title: "Dental Care | 牙齿健康",
    content: "牙齿很重要。我们需要刷牙。每天刷两次牙。吃完饭要刷牙。用牙线清理牙齿。不要吃太多糖。定期看牙医。好的牙齿让我们能好好吃饭。也让我们笑得更美。",
    pinyin: ["yá", "chǐ", "hěn", "zhòng", "yào", "wǒ", "men", "xū", "yào", "shuā", "yá", "měi", "tiān", "shuā", "liǎng", "cì", "yá", "chī", "wán", "fàn", "yào", "shuā", "yá", "yòng", "yá", "xiàn", "qīng", "lǐ", "yá", "chǐ", "bú", "yào", "chī", "tài", "duō", "táng", "dìng", "qī", "kàn", "yá", "yī", "hǎo", "de", "yá", "chǐ", "ràng", "wǒ", "men", "néng", "hǎo", "hǎo", "chī", "fàn", "yě", "ràng", "wǒ", "men", "xiào", "dé", "gèng", "měi"]
  },

  {
    subject: "Health & Medicine",
    topic: "Hygiene",
    difficulty: "easy",
    title: "Personal Hygiene | 个人卫生",
    content: "卫生很重要。我们需要经常洗手。特别是在吃饭前和上厕所后。洗澡保持身体清洁。勤换衣服。剪指甲。好的卫生习惯防止疾病。保持清洁让我们和别人都更健康。",
    pinyin: ["wèi", "shēng", "hěn", "zhòng", "yào", "wǒ", "men", "xū", "yào", "jīng", "cháng", "xǐ", "shǒu", "tè", "bié", "shì", "zài", "chī", "fàn", "qián", "hé", "shàng", "cè", "suǒ", "hòu", "xǐ", "zǎo", "bǎo", "chí", "shēn", "tǐ", "qīng", "jié", "qín", "huàn", "yī", "fú", "jiǎn", "zhǐ", "jiǎ", "hǎo", "de", "wèi", "shēng", "xí", "guàn", "fáng", "zhǐ", "jí", "bìng", "bǎo", "chí", "qīng", "jié", "ràng", "wǒ", "men", "hé", "bié", "rén", "dōu", "gèng", "jiàn", "kāng"]
  },

  {
    subject: "Health & Medicine",
    topic: "Allergy",
    difficulty: "easy",
    title: "Allergies | 过敏",
    content: "有些人对某些东西过敏。花粉、宠物或者某些食物会引起过敏。过敏会让我们打喷嚏或者痒。过敏很不舒服。医生可以帮我们。有些药能减轻过敏症状。了解自己的过敏很重要。",
    pinyin: ["yǒu", "xiē", "rén", "duì", "mǒu", "xiē", "dōng", "xī", "guò", "mǐn", "huā", "fěn", "chǒng", "wù", "huò", "zhě", "mǒu", "xiē", "shí", "wù", "huì", "yǐn", "qǐ", "guò", "mǐn", "guò", "mǐn", "huì", "ràng", "wǒ", "men", "dǎ", "pēn", "tì", "huò", "zhě", "yǎng", "guò", "mǐn", "hěn", "bù", "shū", "fú", "yī", "shēng", "kě", "yǐ", "bāng", "wǒ", "men", "yǒu", "xiē", "yào", "néng", "jiǎn", "qīng", "guò", "mǐn", "zhèng", "zhuàng", "liǎo", "jiě", "zì", "jǐ", "de", "guò", "mǐn", "hěn", "zhòng", "yào"]
  },

  {
    subject: "Health & Medicine",
    topic: "First Aid",
    difficulty: "easy",
    title: "First Aid Basics | 急救基础",
    content: "急救很重要。如果有人受伤，我们需要帮助。简单的伤口要清洁包扎。烧伤要用冷水。如果很严重要打急救电话。学会基本的急救能救命。学校和社区经常教急救课程。",
    pinyin: ["jí", "jiù", "hěn", "zhòng", "yào", "rú", "guǒ", "yǒu", "rén", "shòu", "shāng", "wǒ", "men", "xū", "yào", "bāng", "zhù", "jiǎn", "dān", "de", "shāng", "kǒu", "yào", "qīng", "jié", "bāo", "zā", "shāo", "shāng", "yào", "yòng", "lěng", "shuǐ", "rú", "guǒ", "hěn", "yán", "zhòng", "yào", "dǎ", "jí", "jiù", "diàn", "huà", "xué", "huì", "jī", "běn", "de", "jí", "jiù", "néng", "jiù", "mìng", "xué", "xiào", "hé", "shè", "qū", "jīng", "cháng", "jiào", "jí", "jiù", "kè", "chéng"]
  },

  {
    subject: "Health & Medicine",
    topic: "Heart Health",
    difficulty: "easy",
    title: "Heart Health | 心脏健康",
    content: "心脏很重要。它每天跳动。心脏把血液送到全身。我们需要照顾心脏。运动对心脏很好。吃健康的食物也对心脏好。减少盐和油。不要吸烟。健康的心脏让我们活得更久。",
    pinyin: ["xīn", "zàng", "hěn", "zhòng", "yào", "tā", "měi", "tiān", "tiào", "dòng", "xīn", "zàng", "bǎ", "xuè", "yè", "sòng", "dào", "quán", "shēn", "wǒ", "men", "xū", "yào", "zhào", "gù", "xīn", "zàng", "yùn", "dòng", "duì", "xīn", "zàng", "hěn", "hǎo", "chī", "jiàn", "kāng", "de", "shí", "wù", "yě", "duì", "xīn", "zàng", "hǎo", "jiǎn", "shǎo", "yán", "hé", "yóu", "bú", "yào", "xī", "yān", "jiàn", "kāng", "de", "xīn", "zàng", "ràng", "wǒ", "men", "huó", "dé", "gèng", "jiǔ"]
  },

  {
    subject: "Health & Medicine",
    topic: "Respiratory Health",
    difficulty: "easy",
    title: "Lung Health | 肺健康",
    content: "肺帮我们呼吸。肺很重要。新鲜空气对肺好。不要吸烟。污染的空气不好。运动让肺更强。有时候肺会生病。感冒、流感都会影响肺。咳嗽很多天要看医生。",
    pinyin: ["fèi", "bāng", "wǒ", "men", "hū", "xī", "fèi", "hěn", "zhòng", "yào", "xīn", "xiān", "kōng", "qì", "duì", "fèi", "hǎo", "bù", "yào", "xī", "yān", "wū", "rǎn", "de", "kōng", "qì", "bù", "hǎo", "yùn", "dòng", "ràng", "fèi", "gèng", "qiáng", "yǒu", "shí", "hòu", "fèi", "huì", "shēng", "bìng", "gǎn", "mào", "liú", "gǎn", "dū", "huì", "yǐng", "xiǎng", "fèi", "ké", "sòu", "hěn", "duō", "tiān", "yào", "kàn", "yī", "shēng"]
  },

  {
    subject: "Health & Medicine",
    topic: "Bone Health",
    difficulty: "easy",
    title: "Bone Health | 骨骼健康",
    content: "骨骼支撑我们的身体。骨骼需要钙和维生素D。奶制品、鱼、绿色蔬菜有很多钙。阳光帮助我们的身体制造维生素D。运动使骨骼强壮。小时候照顾骨骼很重要。老年人也需要强壮的骨骼。",
    pinyin: ["gǔ", "gé", "zhī", "chēng", "wǒ", "men", "de", "shēn", "tǐ", "gǔ", "gé", "xū", "yào", "gài", "hé", "wéi", "shēng", "sù", "nǎi", "zhì", "pǐn", "yú", "lǜ", "sè", "shū", "cài", "yǒu", "hěn", "duō", "gài", "yáng", "guāng", "bāng", "zhù", "wǒ", "men", "de", "shēn", "tǐ", "zhì", "zào", "wéi", "shēng", "sù", "yùn", "dòng", "shǐ", "gǔ", "gé", "qiáng", "zhuàng", "xiǎo", "shí", "hòu", "zhào", "gù", "gǔ", "gé", "hěn", "zhòng", "yào", "lǎo", "nián", "rén", "yě", "xū", "yào", "qiáng", "zhuàng", "de", "gǔ", "gé"]
  },

  {
    subject: "Health & Medicine",
    topic: "Immune System",
    difficulty: "easy",
    title: "Immune System | 免疫系统",
    content: "免疫系统保护我们不得病。它像身体的防卫队。好的睡眠、运动、清洁、疫苗都帮助免疫系统。有时候免疫系统太强会导致过敏。有时候太弱我们容易生病。保持健康的生活方式对免疫系统很重要。",
    pinyin: ["miǎn", "yì", "xì", "tǒng", "bǎo", "hù", "wǒ", "men", "bù", "dé", "bìng", "tā", "xiàng", "shēn", "tǐ", "de", "fáng", "wèi", "duì", "hǎo", "de", "shuì", "mián", "yùn", "dòng", "qīng", "jié", "yì", "miáo", "dōu", "bāng", "zhù", "miǎn", "yì", "xì", "tǒng", "yǒu", "shí", "hòu", "miǎn", "yì", "xì", "tǒng", "tài", "qiáng", "huì", "dǎo", "zhì", "guò", "mǐn", "yǒu", "shí", "hòu", "tài", "ruò", "wǒ", "men", "róng", "yì", "shēng", "bìng", "bǎo", "chí", "jiàn", "kāng", "de", "shēng", "huó", "fāng", "shì", "duì", "miǎn", "yì", "xì", "tǒng", "hěn", "zhòng", "yào"]
  },

  {
    subject: "Health & Medicine",
    topic: "Vision",
    difficulty: "easy",
    title: "Eye Health | 眼睛健康",
    content: "眼睛让我们看到世界。我们需要保护眼睛。不要看屏幕太久。定期休息。多吃有益眼睛的食物。胡萝卜、绿色蔬菜很好。定期检查眼睛。如果看不清要戴眼镜。",
    pinyin: ["yǎn", "jīng", "ràng", "wǒ", "men", "kàn", "dào", "shì", "jiè", "wǒ", "men", "xū", "yào", "bǎo", "hù", "yǎn", "jīng", "bú", "yào", "kàn", "píng", "mù", "tài", "jiǔ", "dìng", "qī", "xiū", "xī", "duō", "chī", "yǒu", "yì", "yǎn", "jīng", "de", "shí", "wù", "hú", "luó", "bo", "lǜ", "sè", "shū", "cài", "hěn", "hǎo", "dìng", "qī", "jiǎn", "chá", "yǎn", "jīng", "rú", "guǒ", "kàn", "bù", "qīng", "yào", "dài", "yǎn", "jìng"]
  },

  {
    subject: "Health & Medicine",
    topic: "Chronic Disease",
    difficulty: "easy",
    title: "Chronic Diseases | 慢性病",
    content: "有些病会持续很久。我们叫它们慢性病。糖尿病、高血压、心脏病都是。慢性病需要长期照顾。医生检查、吃药、改变生活方式都很重要。好的饮食和运动能帮助控制慢性病。定期检查很重要。",
    pinyin: ["yǒu", "xiē", "bìng", "huì", "chí", "xù", "hěn", "jiǔ", "wǒ", "men", "jiào", "tā", "men", "màn", "xìng", "bìng", "táng", "niào", "bìng", "gāo", "xuè", "yā", "xīn", "zàng", "bìng", "dōu", "shì", "màn", "xìng", "bìng", "xū", "yào", "cháng", "qī", "zhào", "gù", "yī", "shēng", "jiǎn", "chá", "chī", "yào", "gǎi", "biàn", "shēng", "huó", "fāng", "shì", "dōu", "hěn", "zhòng", "yào", "hǎo", "de", "yǐn", "shí", "hé", "yùn", "dòng", "néng", "bāng", "zhù", "kòng", "zhì", "màn", "xìng", "bìng", "dìng", "qī", "jiǎn", "chá", "hěn", "zhòng", "yào"]
  },

  // ===== MEDIUM HEALTH ARTICLES (20) =====

  {
    subject: "Health & Medicine",
    topic: "mRNA Vaccines",
    difficulty: "medium",
    title: "mRNA Vaccine Breakthrough | mRNA疫苗技术的突破",
    content: "新冠疫情期间，mRNA疫苗技术在全球范围内实现了前所未有的快速大规模应用，彻底改变了公众对这项技术的认知。mRNA疫苗的原理是将编码病毒蛋白（如新冠病毒刺突蛋白）的信使RNA送入人体细胞，指导细胞自行合成抗原，进而激活免疫系统产生抗体。与传统疫苗相比，mRNA疫苗不含活病毒，不会整合进基因组，且研发周期大幅缩短。辉瑞-BioNTech和Moderna的疫苗分别在不到一年时间内完成了从序列设计到紧急授权，创造了疫苗研发史上的速度纪录。值得关注的是，mRNA疫苗的成功并非偶然：它建立在数十年来卡塔林·考里科和德鲁·韦斯曼等科学家在核苷修饰和脂质纳米颗粒递送技术上的长期积累之上，两人因此荣获2023年诺贝尔生理学或医学奖。这一技术平台有望扩展至癌症个性化疫苗等更多领域。",
    pinyin: ["xīn", "guān", "yì", "qíng", "qī", "jiān", "yì", "miáo", "jì", "shù", "zài", "quán", "qiú", "fàn", "wéi", "nèi", "shí", "xiàn", "le", "qián", "suǒ", "wèi", "yǒu", "de", "kuài", "sù", "dà", "guī", "mó", "yìng", "yòng", "chè", "dǐ", "gǎi", "biàn", "le", "gōng", "zhòng", "duì", "zhè", "xiàng", "jì", "shù", "de", "rèn", "zhī", "yì", "miáo", "de", "yuán", "lǐ", "shì", "jiāng", "biān", "mǎ", "bìng", "dú", "dàn", "bái", "rú", "xīn", "guān", "bìng", "dú", "cì", "tū", "dàn", "bái", "de", "xìn", "shǐ", "sòng", "rù", "rén", "tǐ", "xì", "bāo", "zhǐ", "dǎo", "xì", "bāo", "zì", "xíng", "hé", "chéng", "kàng", "yuán", "jìn", "ér", "jī", "huó", "miǎn", "yì", "xì", "tǒng", "chǎn", "shēng", "kàng", "tǐ", "yǔ", "chuán", "tǒng", "yì", "miáo", "xiāng", "bǐ", "yì", "miáo", "bù", "hán", "huó", "bìng", "dú", "bú", "huì", "zhěng", "hé", "jìn", "jī", "yīn", "zǔ", "qiě", "yán", "fā", "zhōu", "qī", "dà", "fú", "suō", "duǎn", "huī", "ruì", "hé", "de", "yì", "miáo", "fēn", "bié", "zài", "bú", "dào", "yī", "nián", "shí", "jiān", "nèi", "wán", "chéng", "le", "cóng", "xù", "liè", "shè", "jì", "dào", "jǐn", "jí", "shòu", "quán", "chuàng", "zào", "le", "yì", "miáo", "yán", "fā", "shǐ", "shàng", "de", "sù", "dù", "jì", "lù", "zhí", "de", "guān", "zhù", "de", "shì", "yì", "miáo", "de", "chéng", "gōng", "bìng", "fēi", "ǒu", "rán", "tā", "jiàn", "lì", "zài", "shù", "shí", "nián", "lái", "kǎ", "tǎ", "lín", "kǎo", "lǐ", "kē", "hé", "dé", "lǔ", "wéi", "sī", "màn", "děng", "kē", "xué", "jiā", "zài", "hé", "gān", "xiū", "shì", "hé", "zhī", "zhì", "nà", "mǐ", "kē", "lì", "dì", "sòng", "jì", "shù", "shàng", "de", "cháng", "qī", "jī", "lěi", "zhī", "shàng", "liǎng", "rén", "yīn", "cǐ", "róng", "huò", "nián", "nuò", "bèi", "ěr", "shēng", "lǐ", "xué", "huò", "yī", "xué", "jiǎng", "zhè", "yī", "jì", "shù", "píng", "tái", "yǒu", "wàng", "kuò", "zhǎn", "zhì", "ái", "zhèng", "gè", "xìng", "huà", "yì", "miáo", "děng", "gèng", "duō", "lǐng", "yù"]
  },

  {
    subject: "Health & Medicine",
    topic: "Sleep Science",
    difficulty: "medium",
    title: "The Science of Sleep | 睡眠的科学",
    content: "睡眠是人体维持健康不可或缺的生理过程，但其深层机制长期以来被科学所忽视。健康成人每晚需要7至9小时的睡眠，经历多个NREM和REM交替的睡眠周期。NREM深度睡眠阶段，大脑的淋巴系统活跃清除代谢废物，包括与阿尔茨海默症相关的β-淀粉样蛋白；REM快眼动睡眠则与记忆巩固和情绪加工密切相关，梦境主要发生于此阶段。长期睡眠不足会显著削弱免疫功能、认知能力和情绪调节，并增加心血管疾病、糖尿病和肥胖的风险。现代社会的人工照明、屏幕蓝光、咖啡因摄入和不规律作息，系统性地干扰着昼夜节律——这一由视交叉上核调控的约24小时内源性生物钟。睡眠医学专家建议保持固定的就寝和起床时间、营造黑暗凉爽的睡眠环境，并在睡前一小时减少电子设备使用。",
    pinyin: ["shuì", "mián", "shì", "rén", "tǐ", "wéi", "chí", "jiàn", "kāng", "bù", "kě", "huò", "quē", "de", "shēng", "lǐ", "guò", "chéng", "dàn", "qí", "shēn", "céng", "jī", "zhì", "cháng", "qī", "yǐ", "lái", "bèi", "kē", "xué", "suǒ", "hū", "shì", "jiàn", "kāng", "chéng", "rén", "měi", "wǎn", "xū", "yào", "zhì", "xiǎo", "shí", "de", "shuì", "mián", "jīng", "lì", "duō", "gè", "hé", "jiāo", "tì", "de", "shuì", "mián", "zhōu", "qī", "shēn", "dù", "shuì", "mián", "jiē", "duàn", "dà", "nǎo", "de", "lín", "bā", "xì", "tǒng", "huó", "yuè", "qīng", "chú", "dài", "xiè", "fèi", "wù", "bāo", "kuò", "yǔ", "ā", "ěr", "cí", "hǎi", "mò", "zhèng", "xiāng", "guān", "de", "diàn", "fěn", "yàng", "dàn", "bái", "kuài", "yǎn", "dòng", "shuì", "mián", "zé", "yǔ", "jì", "yì", "gǒng", "gù", "hé", "qíng", "xù", "jiā", "gōng", "mì", "qiè", "xiāng", "guān", "mèng", "jìng", "zhǔ", "yào", "fā", "shēng", "yú", "cǐ", "jiē", "duàn", "zhǎng", "qī", "shuì", "mián", "bù", "zú", "huì", "xiǎn", "zhù", "xuē", "ruò", "miǎn", "yì", "gōng", "néng", "rèn", "zhī", "néng", "lì", "hé", "qíng", "xù", "tiáo", "jié", "bìng", "zēng", "jiā", "xīn", "xuè", "guǎn", "jí", "bìng", "táng", "niào", "bìng", "hé", "féi", "pàng", "de", "fēng", "xiǎn", "xiàn", "dài", "shè", "huì", "de", "rén", "gōng", "zhào", "míng", "píng", "mù", "lán", "guāng", "kā", "fēi", "yīn", "shè", "rù", "hé", "bù", "guī", "lǜ", "zuò", "xī", "xì", "tǒng", "xìng", "dì", "gān", "rǎo", "zhe", "zhòu", "yè", "jié", "lǜ", "zhè", "yī", "yóu", "shì", "jiāo", "chā", "shàng", "hé", "tiáo", "kòng", "de", "yuē", "xiǎo", "shí", "nèi", "yuán", "xìng", "shēng", "wù", "zhōng", "shuì", "mián", "yī", "xué", "zhuān", "jiā", "jiàn", "yì", "bǎo", "chí", "gù", "dìng", "de", "jiù", "qǐn", "hé", "qǐ", "chuáng", "shí", "jiān", "yíng", "zào", "hēi", "àn", "liáng", "shuǎng", "de", "shuì", "mián", "huán", "jìng", "bìng", "zài", "shuì", "qián", "yī", "xiǎo", "shí", "jiǎn", "shǎo", "diàn", "zi", "shè", "bèi", "shǐ", "yòng"]
  },

  {
    subject: "Health & Medicine",
    topic: "Nutrition Science",
    difficulty: "medium",
    title: "Nutritional Biochemistry | 营养学的生化基础",
    content: "人体的所有细胞和组织都由摄入的食物构成。营养学研究食物如何被消化、吸收和利用。碳水化合物被分解为葡萄糖，提供快速能量；蛋白质被分解为氨基酸，用于构建和修复组织；脂肪提供浓缩能量并在激素合成中发挥关键作用。维生素和矿物质虽然需要量不大，但催化了数百种生化反应。例如，维生素B12是合成DNA和形成红细胞所必需的；钙和磷是构建骨骼的主要成分；铁是血红蛋白的核心，负责运输氧气。现代营养学已从简单的卡路里计数进化为对微生物群落、遗传表达和代谢个体化的理解。肠道微生物群不仅帮助消化，还参与免疫调节、神经递质合成和代谢。同一种饮食对不同遗传背景的人产生的效果差异很大——个性化营养是营养医学的新前沿。",
    pinyin: ["rén", "tǐ", "de", "suǒ", "yǒu", "xì", "bāo", "hé", "zǔ", "zhī", "dōu", "yóu", "shè", "rù", "de", "shí", "wù", "gòu", "chéng", "yíng", "yǎng", "xué", "yán", "jiū", "shí", "wù", "rú", "hé", "bèi", "xiāo", "huà", "xī", "shōu", "hé", "lì", "yòng", "tàn", "shuǐ", "huà", "hé", "wù", "bèi", "fēn", "jiě", "wèi", "pú", "táo", "táng", "tí", "gōng", "kuài", "sù", "néng", "liàng", "dàn", "bái", "zhì", "bèi", "fēn", "jiě", "wèi", "ān", "jī", "suān", "yòng", "yú", "gòu", "jiàn", "hé", "xiū", "fù", "zǔ", "zhī", "zhī", "fáng", "tí", "gōng", "nóng", "suō", "néng", "liàng", "bìng", "zài", "jī", "sù", "hé", "chéng", "zhōng", "fā", "huī", "guān", "jiàn", "zuò", "yòng", "wéi", "shēng", "sù", "hé", "kuàng", "wù", "zhì", "suī", "rán", "xū", "yào", "liàng", "bù", "dà", "dàn", "cuī", "huà", "le", "shù", "bǎi", "zhǒng", "shēng", "huà", "fǎn", "yìng", "lì", "rú", "wéi", "shēng", "sù", "shì", "hé", "chéng", "hé", "xíng", "chéng", "hóng", "xì", "bāo", "suǒ", "bì", "xū", "de", "gài", "hé", "lín", "shì", "gòu", "jiàn", "gǔ", "gé", "de", "zhǔ", "yào", "chéng", "fèn", "tiě", "shì", "xuè", "hóng", "dàn", "bái", "de", "hé", "xīn", "fù", "zé", "yùn", "shū", "yǎng", "qì", "xiàn", "dài", "yíng", "yǎng", "xué", "yǐ", "cóng", "jiǎn", "dān", "de", "kǎ", "lù", "lǐ", "jì", "shù", "jìn", "huà", "wèi", "duì", "wēi", "shēng", "wù", "qún", "luò", "yí", "chuán", "biǎo", "dá", "hé", "dài", "xiè", "gè", "tǐ", "huà", "de", "lǐ", "jiě", "cháng", "dào", "wēi", "shēng", "wù", "qún", "bù", "jǐn", "bāng", "zhù", "xiāo", "huà", "hái", "cān", "yù", "miǎn", "yì", "tiáo", "jié", "shén", "jīng", "dì", "zhì", "hé", "chéng", "hé", "dài", "xiè", "tóng", "yī", "zhǒng", "yǐn", "shí", "duì", "bù", "tóng", "yí", "chuán", "bèi", "jǐng", "de", "rén", "chǎn", "shēng", "de", "xiào", "guǒ", "chā", "yì", "hěn", "dà", "gè", "xìng", "huà", "yíng", "yǎng", "shì", "yíng", "yǎng", "yī", "xué", "de", "xīn", "qián", "yán"]
  },

  {
    subject: "Health & Medicine",
    topic: "Cardiovascular Health",
    difficulty: "medium",
    title: "Cardiovascular Disease Prevention | 心血管疾病的预防",
    content: "心血管疾病是全球领先的死因。心脏病和中风通常源于动脉中的斑块堆积，这个过程称为动脉粥样硬化。危险因素包括高血压、高胆固醇、吸烟、糖尿病和肥胖。生活方式干预是最有效的预防手段：定期运动，特别是有氧运动，可以改善心脏功能和血管弹性；地中海式饮食（富含橄榄油、鱼、蔬菜）降低心脏病风险；控制盐摄入降低血压；戒烟立即降低心脏病风险。药物治疗包括他汀类降低胆固醇、ACE抑制剂控制血压和阿司匹林预防血栓。最新的研究表明，炎症在动脉粥样硬化中扮演关键角色，抗炎饮食和减少压力也是重要的预防策略。",
    pinyin: ["xīn", "xuè", "guǎn", "jí", "bìng", "shì", "quán", "qiú", "lǐng", "xiān", "de", "sǐ", "yīn", "xīn", "zàng", "bìng", "hé", "zhòng", "fēng", "tōng", "cháng", "yuán", "yú", "dòng", "mài", "zhōng", "de", "bān", "kuài", "duī", "jī", "zhè", "ge", "guò", "chéng", "chēng", "wéi", "dòng", "mài", "zhōu", "yàng", "yìng", "huà", "wēi", "xiǎn", "yīn", "sù", "bāo", "kuò", "gāo", "xuè", "yā", "gāo", "dǎn", "gù", "chún", "xī", "yān", "táng", "niào", "bìng", "hé", "féi", "pàng", "shēng", "huó", "fāng", "shì", "gān", "yù", "shì", "zuì", "yǒu", "xiào", "de", "yù", "fáng", "shǒu", "duàn", "dìng", "qī", "yùn", "dòng", "tè", "bié", "shì", "yǒu", "yǎng", "yùn", "dòng", "kě", "yǐ", "gǎi", "shàn", "xīn", "zàng", "gōng", "néng", "hé", "xuè", "guǎn", "tán", "xìng", "dì", "zhōng", "hǎi", "shì", "yǐn", "shí", "fù", "hán", "gǎn", "lǎn", "yóu", "yú", "shū", "cài", "jiàng", "dī", "xīn", "zàng", "bìng", "fēng", "xiǎn", "kòng", "zhì", "yán", "shè", "rù", "jiàng", "dī", "xuè", "yā", "jiè", "yān", "lì", "jí", "jiàng", "dī", "xīn", "zàng", "bìng", "fēng", "xiǎn", "yào", "wù", "zhì", "liáo", "bāo", "kuò", "tā", "tīng", "lèi", "jiàng", "dī", "dǎn", "gù", "chún", "yì", "zhì", "jì", "kòng", "zhì", "xuè", "yā", "hé", "ā", "sī", "pǐ", "lín", "yù", "fáng", "xuè", "shuān", "zuì", "xīn", "de", "yán", "jiū", "biǎo", "míng", "yán", "zhèng", "zài", "dòng", "mài", "zhōu", "yàng", "yìng", "huà", "zhōng", "bàn", "yǎn", "guān", "jiàn", "jué", "sè", "kàng", "yán", "yǐn", "shí", "hé", "jiǎn", "shǎo", "yā", "lì", "yě", "shì", "zhòng", "yào", "de", "yù", "fáng", "cè", "lüè"]
  },

  {
    subject: "Health & Medicine",
    topic: "Diabetes Management",
    difficulty: "medium",
    title: "Type 2 Diabetes: Prevention & Management | 2型糖尿病的预防与管理",
    content: "2型糖尿病是全球流行最广的代谢疾病，与肥胖、久坐和不健康饮食密切相关。在这种疾病中，胰岛素抵抗导致血糖升高，胰岛β细胞最终失能。早期干预至关重要：强化生活方式改变可使未来糖尿病患者中约58%的人维持正常血糖。有效的干预包括每周至少150分钟中等强度运动，减重5-10%，以及低血糖指数饮食。降糖药物包括二甲双胍（改善胰岛素敏感性）、GLP-1激动剂（促进胰岛素分泌）和SGLT2抑制剂（增加肾脏排糖）。令人欣喜的是，新型GLP-1激动剂不仅控制血糖，还显示出心血管保护效应。精准医学方法正在识别特定患者对某些药物的最佳反应。持续血糖监测设备和人工智能算法的结合，正在使糖尿病管理从被动式医学向主动式自我管理转变。",
    pinyin: ["xíng", "táng", "niào", "bìng", "shì", "quán", "qiú", "liú", "xíng", "zuì", "guǎng", "de", "dài", "xiè", "jí", "bìng", "yǔ", "féi", "pàng", "jiǔ", "zuò", "hé", "bù", "jiàn", "kāng", "yǐn", "shí", "mì", "qiè", "xiāng", "guān", "zài", "zhè", "zhǒng", "jí", "bìng", "zhōng", "yí", "dǎo", "sù", "dǐ", "kàng", "dǎo", "zhì", "xuè", "táng", "shēng", "gāo", "yí", "dǎo", "xì", "bāo", "zuì", "zhōng", "shī", "néng", "zǎo", "qī", "gān", "yù", "zhì", "guān", "zhòng", "yào", "qiáng", "huà", "shēng", "huó", "fāng", "shì", "gǎi", "biàn", "kě", "shǐ", "wèi", "lái", "táng", "niào", "bìng", "huàn", "zhě", "zhōng", "yuē", "de", "rén", "wéi", "chí", "zhèng", "cháng", "xuè", "táng", "yǒu", "xiào", "de", "gān", "yù", "bāo", "kuò", "měi", "zhōu", "zhì", "shǎo", "fēn", "zhōng", "zhōng", "děng", "qiáng", "dù", "yùn", "dòng", "jiǎn", "zhòng", "yǐ", "jí", "dī", "xuè", "táng", "zhǐ", "shù", "yǐn", "shí", "jiàng", "táng", "yào", "wù", "bāo", "kuò", "èr", "jiǎ", "shuāng", "guā", "gǎi", "shàn", "yí", "dǎo", "sù", "mǐn", "gǎn", "xìng", "jī", "dòng", "jì", "cù", "jìn", "yí", "dǎo", "sù", "fēn", "mì", "hé", "yì", "zhì", "jì", "zēng", "jiā", "shèn", "zàng", "pái", "táng", "lìng", "rén", "xīn", "xǐ", "de", "shì", "xīn", "xíng", "jī", "dòng", "jì", "bù", "jǐn", "kòng", "zhì", "xuè", "táng", "hái", "xiǎn", "shì", "chū", "xīn", "xuè", "guǎn", "bǎo", "hù", "xiào", "yìng", "jīng", "zhǔn", "yī", "xué", "fāng", "fǎ", "zhèng", "zài", "shí", "bié", "tè", "dìng", "huàn", "zhě", "duì", "mǒu", "xiē", "yào", "wù", "de", "zuì", "jiā", "fǎn", "yìng", "chí", "xù", "xuè", "táng", "jiān", "cè", "shè", "bèi", "hé", "rén", "gōng", "zhì", "néng", "suàn", "fǎ", "de", "jié", "hé", "zhèng", "zài", "shǐ", "táng", "niào", "bìng", "guǎn", "lǐ", "cóng", "bèi", "dòng", "shì", "yī", "xué", "xiàng", "zhǔ", "dòng", "shì", "zì", "wǒ", "guǎn", "lǐ", "zhuǎn", "biàn"]
  },

  {
    subject: "Health & Medicine",
    topic: "Cancer Biology",
    difficulty: "medium",
    title: "Cancer: Cell Biology & Treatments | 癌症的细胞生物学与治疗",
    content: "癌症是细胞失控生长的疾病。正常细胞有严格的分裂次数限制，癌细胞突破了这些限制。癌变涉及多步骤的遗传改变：原癌基因被激活、肿瘤抑制基因失效、DNA修复机制崩溃。癌细胞逃避免疫系统、促进血管生成以获取营养、以及向远处转移的能力，使癌症极为难治。传统治疗包括手术切除肿瘤、化疗（毒害快速分裂的细胞）和放疗（使用辐射摧毁癌细胞）。近十年来，免疫疗法和靶向治疗带来了突破。免疫检查点抑制剂解除了癌细胞对免疫系统的伪装，使免疫系统能够识别和消灭癌细胞。靶向治疗针对特定的癌症突变，如HER2过表达的乳腺癌或EGFR突变的肺癌。液体活检技术可早期检测循环肿瘤DNA。个体化治疗——根据肿瘤的特定遗传特征量身定制治疗——是现代肿瘤学的方向。",
    pinyin: ["ái", "zhèng", "shì", "xì", "bāo", "shī", "kòng", "shēng", "zhǎng", "de", "jí", "bìng", "zhèng", "cháng", "xì", "bāo", "yǒu", "yán", "gé", "de", "fēn", "liè", "cì", "shù", "xiàn", "zhì", "ái", "xì", "bāo", "tū", "pò", "le", "zhè", "xiē", "xiàn", "zhì", "ái", "biàn", "shè", "jí", "duō", "bù", "zhòu", "de", "yí", "chuán", "gǎi", "biàn", "yuán", "ái", "jī", "yīn", "bèi", "jī", "huó", "zhǒng", "liú", "yì", "zhì", "jī", "yīn", "shī", "xiào", "xiū", "fù", "jī", "zhì", "bēng", "kuì", "ái", "xì", "bāo", "táo", "bì", "miǎn", "yì", "xì", "tǒng", "cù", "jìn", "xuè", "guǎn", "shēng", "chéng", "yǐ", "huò", "qǔ", "yíng", "yǎng", "yǐ", "jí", "xiàng", "yuǎn", "chù", "zhuǎn", "yí", "de", "néng", "lì", "shǐ", "ái", "zhèng", "jí", "wéi", "nán", "zhì", "chuán", "tǒng", "zhì", "liáo", "bāo", "kuò", "shǒu", "shù", "qiē", "chú", "zhǒng", "liú", "huà", "liáo", "dú", "hài", "kuài", "sù", "fēn", "liè", "de", "xì", "bāo", "hé", "fàng", "liáo", "shǐ", "yòng", "fú", "shè", "cuī", "huǐ", "ái", "xì", "bāo", "jìn", "shí", "nián", "lái", "miǎn", "yì", "liáo", "fǎ", "hé", "bǎ", "xiàng", "zhì", "liáo", "dài", "lái", "le", "tū", "pò", "miǎn", "yì", "jiǎn", "chá", "diǎn", "yì", "zhì", "jì", "jiě", "chú", "le", "ái", "xì", "bāo", "duì", "miǎn", "yì", "xì", "tǒng", "de", "wěi", "zhuāng", "shǐ", "miǎn", "yì", "xì", "tǒng", "néng", "gòu", "shí", "bié", "hé", "xiāo", "miè", "ái", "xì", "bāo", "bǎ", "xiàng", "zhì", "liáo", "zhēn", "duì", "tè", "dìng", "de", "ái", "zhèng", "tū", "biàn", "rú", "guò", "biǎo", "dá", "de", "rǔ", "xiàn", "ái", "huò", "tū", "biàn", "de", "fèi", "ái", "yè", "tǐ", "huó", "jiǎn", "jì", "shù", "kě", "zǎo", "qī", "jiǎn", "cè", "xún", "huán", "zhǒng", "liú", "gè", "tǐ", "huà", "zhì", "liáo", "gēn", "jù", "zhǒng", "liú", "de", "tè", "dìng", "yí", "chuán", "tè", "zhēng", "liàng", "shēn", "dìng", "zhì", "zhì", "liáo", "shì", "xiàn", "dài", "zhǒng", "liú", "xué", "de", "fāng", "xiàng"]
  },

  {
    subject: "Health & Medicine",
    topic: "Mental Disorder",
    difficulty: "medium",
    title: "Depression: Neurobiology & Treatment | 抑郁症的神经生物学与治疗",
    content: "抑郁症是全球第四大疾病负担，影响超过3亿人。其神经生物学基础涉及脑内多种神经递质的失衡，特别是血清素、去甲肾上腺素和多巴胺。多因素理论认为，遗传易感性、童年创伤、慢性压力和脑部结构异常（如海马体萎缩）相互作用导致抑郁症。选择性血清素再摄取抑制剂（SSRIs）是主流治疗药物，通过防止脑脊液中血清素的再摄取来增加其浓度。心理治疗，特别是认知行为疗法（CBT），通过识别和改变负面思维模式和行为模式而有效。新兴治疗包括ketamine（NMDA受体拮抗剂）对难治性抑郁症的快速起效和心理迷幻药物如psilocybin在结合心理治疗下的潜力。大脑刺激疗法如经颅磁刺激和深脑刺激对某些患者有效。识别个人的具体抑郁亚型——如内源性、反应性、双极——有助于个性化治疗选择。",
    pinyin: ["yì", "yù", "zhèng", "shì", "quán", "qiú", "dì", "sì", "dà", "jí", "bìng", "fù", "dān", "yǐng", "xiǎng", "chāo", "guò", "yì", "rén", "qí", "shén", "jīng", "shēng", "wù", "xué", "jī", "chǔ", "shè", "jí", "nǎo", "nèi", "duō", "zhǒng", "shén", "jīng", "dì", "zhì", "dì", "shī", "héng", "tè", "bié", "shì", "xuè", "qīng", "sù", "qù", "jiǎ", "shèn", "shàng", "xiàn", "sù", "hé", "duō", "bā", "àn", "duō", "yīn", "sù", "lǐ", "lùn", "rèn", "wéi", "yí", "chuán", "yì", "gǎn", "xìng", "tóng", "nián", "chuāng", "shāng", "màn", "xìng", "yā", "lì", "hé", "nǎo", "bù", "jié", "gòu", "yì", "cháng", "rú", "hǎi", "mǎ", "tǐ", "wēi", "suō", "xiāng", "hù", "zuò", "yòng", "dǎo", "zhì", "yì", "yù", "zhèng", "xuǎn", "zé", "xìng", "xuè", "qīng", "sù", "zài", "shè", "qǔ", "yì", "zhì", "jì", "shì", "zhǔ", "liú", "zhì", "liáo", "yào", "wù", "tōng", "guò", "fáng", "zhǐ", "nǎo", "jí", "yè", "zhōng", "xuè", "qīng", "sù", "de", "zài", "shè", "qǔ", "lái", "zēng", "jiā", "qí", "nóng", "dù", "xīn", "lǐ", "zhì", "liáo", "tè", "bié", "shì", "rèn", "zhī", "xíng", "wéi", "liáo", "fǎ", "tōng", "guò", "shí", "bié", "hé", "gǎi", "biàn", "fù", "miàn", "sī", "wéi", "mó", "shì", "hé", "xíng", "wéi", "mó", "shì", "ér", "yǒu", "xiào", "xīn", "xīng", "zhì", "liáo", "bāo", "kuò", "shòu", "tǐ", "jié", "kàng", "jì", "duì", "nán", "zhì", "xìng", "yì", "yù", "zhèng", "de", "kuài", "sù", "qǐ", "xiào", "hé", "xīn", "lǐ", "mí", "huàn", "yào", "wù", "rú", "zài", "jié", "hé", "xīn", "lǐ", "zhì", "liáo", "xià", "de", "qián", "lì", "dà", "nǎo", "cì", "jī", "liáo", "fǎ", "rú", "jīng", "lú", "cí", "cì", "jī", "hé", "shēn", "nǎo", "cì", "jī", "duì", "mǒu", "xiē", "huàn", "zhě", "yǒu", "xiào", "shí", "bié", "gè", "rén", "de", "jù", "tǐ", "yì", "yù", "yà", "xíng", "rú", "nèi", "yuán", "xìng", "fǎn", "yìng", "xìng", "shuāng", "jí", "yǒu", "zhù", "yú", "gè", "xìng", "huà", "zhì", "liáo", "xuǎn", "zé"]
  },

  {
    subject: "Health & Medicine",
    topic: "Infection Disease",
    difficulty: "medium",
    title: "Antibiotics & Resistance Crisis | 抗生素与耐药性危机",
    content: "抗生素是二十世纪最伟大的医学发现之一，已救治数十亿患者。然而，过度使用和滥用已导致多重耐药菌的出现。细菌通过几种机制获得耐药性：降低抗生素摄入、产生灭活抗生素的酶、改变抗生素靶点或主动泵出抗生素。常见的耐药菌包括耐甲氧西林金黄色葡萄球菌（MRSA）和产超广谱β-内酰胺酶的大肠杆菌。全球每年有超过70万人因耐药菌感染而死亡。感染和平凡手术成为高风险，因为无法预防和治疗感染。应对策略包括合理使用抗生素（遵循医嘱、完成疗程）、改进卫生条件、加强疫苗接种、以及开发新型抗菌药物。研究方向包括噬菌体疗法（使用病毒感染细菌）、基因编辑和新类型抗生素的设计。",
    pinyin: ["kàng", "shēng", "sù", "shì", "èr", "shí", "shì", "jì", "zuì", "wěi", "dà", "de", "yī", "xué", "fā", "xiàn", "zhī", "yī", "yǐ", "jiù", "zhì", "shù", "shí", "yì", "huàn", "zhě", "rán", "ér", "guò", "dù", "shǐ", "yòng", "hé", "làn", "yòng", "yǐ", "dǎo", "zhì", "duō", "zhòng", "nài", "yào", "jūn", "de", "chū", "xiàn", "xì", "jūn", "tōng", "guò", "jǐ", "zhǒng", "jī", "zhì", "huò", "dé", "nài", "yào", "xìng", "jiàng", "dī", "kàng", "shēng", "sù", "shè", "rù", "chǎn", "shēng", "miè", "huó", "kàng", "shēng", "sù", "de", "méi", "gǎi", "biàn", "kàng", "shēng", "sù", "bǎ", "diǎn", "huò", "zhǔ", "dòng", "bèng", "chū", "kàng", "shēng", "sù", "cháng", "jiàn", "de", "nài", "yào", "jūn", "bāo", "kuò", "nài", "jiǎ", "yǎng", "xī", "lín", "jīn", "huáng", "sè", "pú", "táo", "qiú", "jūn", "hé", "chǎn", "chāo", "guǎng", "pǔ", "nèi", "xiān", "àn", "méi", "de", "dà", "cháng", "gǎn", "jūn", "quán", "qiú", "měi", "nián", "yǒu", "chāo", "guò", "wàn", "rén", "yīn", "nài", "yào", "jūn", "gǎn", "rǎn", "ér", "sǐ", "wáng", "gǎn", "rǎn", "hé", "píng", "fán", "shǒu", "shù", "chéng", "wéi", "gāo", "fēng", "xiǎn", "yīn", "wèi", "wú", "fǎ", "yù", "fáng", "hé", "zhì", "liáo", "gǎn", "rǎn", "yìng", "duì", "cè", "lüè", "bāo", "kuò", "hé", "lǐ", "shǐ", "yòng", "kàng", "shēng", "sù", "zūn", "xún", "yī", "zhǔ", "wán", "chéng", "liáo", "chéng", "gǎi", "jìn", "wèi", "shēng", "tiáo", "jiàn", "jiā", "qiáng", "yì", "miáo", "jiē", "zhǒng", "yǐ", "jí", "kāi", "fā", "xīn", "xíng", "kàng", "jūn", "yào", "wù", "yán", "jiū", "fāng", "xiàng", "bāo", "kuò", "shì", "jūn", "tǐ", "liáo", "fǎ", "shǐ", "yòng", "bìng", "dú", "gǎn", "rǎn", "xì", "jūn", "jī", "yīn", "biān", "jí", "hé", "xīn", "lèi", "xíng", "kàng", "shēng", "sù", "de", "shè", "jì"]
  },

  {
    subject: "Health & Medicine",
    topic: "Aging Biology",
    difficulty: "medium",
    title: "Aging: Science & Longevity | 衰老的生物学与长寿",
    content: "衰老是所有生物面临的基本过程。在分子水平，衰老涉及DNA损伤积累、端粒缩短、线粒体功能障碍、蛋白质错误折叠和干细胞衰竭。关键的衰老通道包括mTOR（哺乳动物雷帕霉素靶点）、胰岛素信号和NAD+代谢。长寿相关的基因如Sirtuins和FOXO被发现能延长多种生物的寿命。环境因素也极为重要：热量限制在动物模型中延长寿命，运动改善代谢健康，社交联系与健康结果相关。蓝区（日本冲绳、意大利撒丁岛等长寿人群集中区）的研究表明，植物性饮食、社区参与和低压力环境是长寿的关键。血液年轻化研究显示，年轻血液的成分可以部分逆转衰老。目前的抗衰老干预包括二甲双胍（可能延长非糖尿病人群的寿命）和血清素修复化合物。精准长寿医学致力于根据个人生物标志物量身定制干预。",
    pinyin: ["shuāi", "lǎo", "shì", "suǒ", "yǒu", "shēng", "wù", "miàn", "lín", "de", "jī", "běn", "guò", "chéng", "zài", "fèn", "zǐ", "shuǐ", "píng", "shuāi", "lǎo", "shè", "jí", "sǔn", "shāng", "jī", "lěi", "duān", "lì", "suō", "duǎn", "xiàn", "lì", "tǐ", "gōng", "néng", "zhàng", "ài", "dàn", "bái", "zhì", "cuò", "wù", "zhé", "dié", "hé", "gàn", "xì", "bāo", "shuāi", "jié", "guān", "jiàn", "de", "shuāi", "lǎo", "tōng", "dào", "bāo", "kuò", "bǔ", "rǔ", "dòng", "wù", "léi", "pà", "méi", "sù", "bǎ", "diǎn", "yí", "dǎo", "sù", "xìn", "hào", "hé", "dài", "xiè", "cháng", "shòu", "xiāng", "guān", "de", "jī", "yīn", "rú", "hé", "bèi", "fā", "xiàn", "néng", "yán", "cháng", "duō", "zhǒng", "shēng", "wù", "de", "shòu", "mìng", "huán", "jìng", "yīn", "sù", "yě", "jí", "wéi", "zhòng", "yào", "rè", "liàng", "xiàn", "zhì", "zài", "dòng", "wù", "mó", "xíng", "zhōng", "yán", "cháng", "shòu", "mìng", "yùn", "dòng", "gǎi", "shàn", "dài", "xiè", "jiàn", "kāng", "shè", "jiāo", "lián", "xì", "yǔ", "jiàn", "kāng", "jié", "guǒ", "xiāng", "guān", "lán", "qū", "rì", "běn", "chōng", "shéng", "yì", "dà", "lì", "sā", "dīng", "dǎo", "děng", "cháng", "shòu", "rén", "qún", "jí", "zhōng", "qū", "de", "yán", "jiū", "biǎo", "míng", "zhí", "wù", "xìng", "yǐn", "shí", "shè", "qū", "cān", "yù", "hé", "dī", "yā", "lì", "huán", "jìng", "shì", "cháng", "shòu", "de", "guān", "jiàn", "xuè", "yè", "nián", "qīng", "huà", "yán", "jiū", "xiǎn", "shì", "nián", "qīng", "xuè", "yè", "de", "chéng", "fèn", "kě", "yǐ", "bù", "fèn", "nì", "zhuǎn", "shuāi", "lǎo", "mù", "qián", "de", "kàng", "shuāi", "lǎo", "gān", "yù", "bāo", "kuò", "èr", "jiǎ", "shuāng", "guā", "kě", "néng", "yán", "cháng", "fēi", "táng", "niào", "bìng", "rén", "qún", "de", "shòu", "mìng", "hé", "xuè", "qīng", "sù", "xiū", "fù", "huà", "hé", "wù", "jīng", "zhǔn", "cháng", "shòu", "yī", "xué", "zhì", "lì", "yú", "gēn", "jù", "gè", "rén", "shēng", "wù", "biāo", "zhì", "wù", "liàng", "shēn", "dìng", "zhì", "gān", "yù"]
  },

  {
    subject: "Health & Medicine",
    topic: "Neurodegenerative",
    difficulty: "medium",
    title: "Alzheimer's Disease: Mechanisms & Therapies | 阿尔茨海默病的发病机制与疗法",
    content: "阿尔茨海默病是进行性神经退行性疾病，导致记忆丧失、认知能力下降和最终的完全失能。病理特征是脑内β-淀粉样蛋白斑块和tau蛋白缠结的积累。淀粉样蛋白级联假说认为，Aβ积累引发炎症反应、氧化应激和神经元死亡。tau蛋白本来稳定微管，但过度磷酸化后聚集成纠缠物，破坏神经元。神经影像技术如PET扫描可检测这些病理变化。近期突破包括抗体疗法如aducanumab和lecanemab，通过清除Aβ来减缓认知衰退。血液生物标志物如p-tau和Aβ42比例现在可用于早期诊断。生活方式干预——包括认知训练、体育锻炼、地中海式饮食和充足睡眠——在早期阶段有预防效果。开发血脑屏障穿透的新型疗法和针对tau的治疗仍是重点。",
    pinyin: ["ā", "ěr", "cí", "hǎi", "mò", "bìng", "shì", "jìn", "xíng", "xìng", "shén", "jīng", "tuì", "xíng", "xìng", "jí", "bìng", "dǎo", "zhì", "jì", "yì", "sàng", "shī", "rèn", "zhī", "néng", "lì", "xià", "jiàng", "hé", "zuì", "zhōng", "de", "wán", "quán", "shī", "néng", "bìng", "lǐ", "tè", "zhēng", "shì", "nǎo", "nèi", "diàn", "fěn", "yàng", "dàn", "bái", "bān", "kuài", "hé", "dàn", "bái", "chán", "jié", "de", "jī", "lěi", "diàn", "fěn", "yàng", "dàn", "bái", "jí", "lián", "jiǎ", "shuō", "rèn", "wéi", "jī", "lěi", "yǐn", "fā", "yán", "zhèng", "fǎn", "yìng", "yǎng", "huà", "yīng", "jī", "hé", "shén", "jīng", "yuán", "sǐ", "wáng", "dàn", "bái", "běn", "lái", "wěn", "dìng", "wēi", "guǎn", "dàn", "guò", "dù", "lín", "suān", "huà", "hòu", "jù", "jí", "chéng", "jiū", "chán", "wù", "pò", "huài", "shén", "jīng", "yuán", "shén", "jīng", "yǐng", "xiàng", "jì", "shù", "rú", "sǎo", "miáo", "kě", "jiǎn", "cè", "zhè", "xiē", "bìng", "lǐ", "biàn", "huà", "jìn", "qī", "tū", "pò", "bāo", "kuò", "kàng", "tǐ", "liáo", "fǎ", "rú", "hé", "tōng", "guò", "qīng", "chú", "lái", "jiǎn", "huǎn", "rèn", "zhī", "shuāi", "tuì", "xuè", "yè", "shēng", "wù", "biāo", "zhì", "wù", "rú", "hé", "bǐ", "lì", "xiàn", "zài", "kě", "yòng", "yú", "zǎo", "qī", "zhěn", "duàn", "shēng", "huó", "fāng", "shì", "gān", "yù", "bāo", "kuò", "rèn", "zhī", "xùn", "liàn", "tǐ", "yù", "duàn", "liàn", "dì", "zhōng", "hǎi", "shì", "yǐn", "shí", "hé", "chōng", "zú", "shuì", "mián", "zài", "zǎo", "qī", "jiē", "duàn", "yǒu", "yù", "fáng", "xiào", "guǒ", "kāi", "fā", "xuè", "nǎo", "píng", "zhàng", "chuān", "tòu", "de", "xīn", "xíng", "liáo", "fǎ", "hé", "zhēn", "duì", "de", "zhì", "liáo", "réng", "shì", "zhòng", "diǎn"]
  },

  {
    subject: "Health & Medicine",
    topic: "Reproductive Health",
    difficulty: "medium",
    title: "Reproductive Medicine Evolution | 生殖医学的发展",
    content: "生殖医学已从困境性不孕症的简单手术治疗发展为复杂的辅助生殖技术。体外受精（IVF）于1978年首次成功实施，现已帮助数百万对不孕夫妇获得生育。现代IVF包括刺激卵巢分泌多个卵子、经阴道超声引导穿刺取卵、体外受精和胚胎培养、胚胎移植和黄体支持。单核苷酸多态性筛查（PGS）可识别遗传异常的胚胎，提高植入率。冷冻保存技术延长了卵子、精子和胚胎的可用时间。代孕和卵子捐献扩展了生育选择。男性不育症的治疗从简单的药物到显微镜辅助精子提取。然而，伦理问题仍然存在，包括多胎妊娠风险、卵巢过度刺激综合征、以及对「设计婴儿」的担忧。获取性和生殖健康权的全球不平等——许多国家的不孕症治疗费用极为昂贵——仍是挑战。",
    pinyin: ["shēng", "zhí", "yī", "xué", "yǐ", "cóng", "kùn", "jìng", "xìng", "bù", "yùn", "zhèng", "de", "jiǎn", "dān", "shǒu", "shù", "zhì", "liáo", "fā", "zhǎn", "wèi", "fù", "zá", "de", "fǔ", "zhù", "shēng", "zhí", "jì", "shù", "tǐ", "wài", "shòu", "jīng", "yú", "nián", "shǒu", "cì", "chéng", "gōng", "shí", "shī", "xiàn", "yǐ", "bāng", "zhù", "shù", "bǎi", "wàn", "duì", "bù", "yùn", "fū", "fù", "huò", "dé", "shēng", "yù", "xiàn", "dài", "bāo", "kuò", "cì", "jī", "luǎn", "cháo", "fēn", "mì", "duō", "gè", "luǎn", "zi", "jīng", "yīn", "dào", "chāo", "shēng", "yǐn", "dǎo", "chuān", "cì", "qǔ", "luǎn", "tǐ", "wài", "shòu", "jīng", "hé", "pēi", "tāi", "péi", "yǎng", "pēi", "tāi", "yí", "zhí", "hé", "huáng", "tǐ", "zhī", "chí", "dān", "hé", "gān", "suān", "duō", "tài", "xìng", "shāi", "chá", "kě", "shí", "bié", "yí", "chuán", "yì", "cháng", "de", "pēi", "tāi", "tí", "gāo", "zhí", "rù", "lǜ", "lěng", "dòng", "bǎo", "cún", "jì", "shù", "yán", "cháng", "le", "luǎn", "zi", "jīng", "zi", "hé", "pēi", "tāi", "de", "kě", "yòng", "shí", "jiān", "dài", "yùn", "hé", "luǎn", "zi", "juān", "xiàn", "kuò", "zhǎn", "le", "shēng", "yù", "xuǎn", "zé", "nán", "xìng", "bù", "yù", "zhèng", "de", "zhì", "liáo", "cóng", "jiǎn", "dān", "de", "yào", "wù", "dào", "xiǎn", "wēi", "jìng", "fǔ", "zhù", "jīng", "zi", "tí", "qǔ", "rán", "ér", "lún", "lǐ", "wèn", "tí", "réng", "rán", "cún", "zài", "bāo", "kuò", "duō", "tāi", "rèn", "shēn", "fēng", "xiǎn", "luǎn", "cháo", "guò", "dù", "cì", "jī", "zōng", "hé", "zhēng", "yǐ", "jí", "duì", "shè", "jì", "yīng", "ér", "de", "dān", "yōu", "huò", "qǔ", "xìng", "hé", "shēng", "zhí", "jiàn", "kāng", "quán", "de", "quán", "qiú", "bù", "píng", "děng", "xǔ", "duō", "guó", "jiā", "de", "bù", "yùn", "zhèng", "zhì", "liáo", "fèi", "yòng", "jí", "wéi", "áng", "guì", "réng", "shì", "tiǎo", "zhàn"]
  },

  {
    subject: "Health & Medicine",
    topic: "Pharmacogenomics",
    difficulty: "medium",
    title: "Personalized Medicine: Pharmacogenomics | 个性化医学：药物基因组学",
    content: "为什么同一种药物对不同患者有不同的效果？答案在于基因。药物基因组学研究基因变异如何影响药物代谢、效效和副作用。细胞色素P450（CYP）酶家族代谢大多数药物，这些酶的遗传变异导致代谢速率大幅差异。快速代谢者可能需要更高剂量才能有效，而慢速代谢者可能积累毒性水平。心脏病患者的基因型决定了他们对warfarin（血液稀释剂）的敏感性。含高剂量的warfarin基于遗传因子进行个性化调整大幅减少了脑卒中风险。HLA-B*5701基因型与abacavir（HIV药物）诱发的严重反应相关，现在常规筛查。TPMT缺陷患者对硫唑嘌呤有毒性，遗传检测可预防。大规模药物基因组数据库正在被建立，使临床医生能针对患者的遗传特征选择最佳药物和剂量。未来医学中，处方之前进行遗传检测将成为标准。",
    pinyin: ["wèi", "shén", "me", "tóng", "yī", "zhǒng", "yào", "wù", "duì", "bù", "tóng", "huàn", "zhě", "yǒu", "bù", "tóng", "de", "xiào", "guǒ", "dá", "àn", "zài", "yú", "jī", "yīn", "yào", "wù", "jī", "yīn", "zǔ", "xué", "yán", "jiū", "jī", "yīn", "biàn", "yì", "rú", "hé", "yǐng", "xiǎng", "yào", "wù", "dài", "xiè", "xiào", "xiào", "hé", "fù", "zuò", "yòng", "xì", "bāo", "sè", "sù", "méi", "jiā", "zú", "dài", "xiè", "dà", "duō", "shù", "yào", "wù", "zhè", "xiē", "méi", "de", "yí", "chuán", "biàn", "yì", "dǎo", "zhì", "dài", "xiè", "sù", "lǜ", "dà", "fú", "chā", "yì", "kuài", "sù", "dài", "xiè", "zhě", "kě", "néng", "xū", "yào", "gèng", "gāo", "jì", "liàng", "cái", "néng", "yǒu", "xiào", "ér", "màn", "sù", "dài", "xiè", "zhě", "kě", "néng", "jī", "lěi", "dú", "xìng", "shuǐ", "píng", "xīn", "zàng", "bìng", "huàn", "zhě", "de", "jī", "yīn", "xíng", "jué", "dìng", "le", "tā", "men", "duì", "xuè", "yè", "xī", "shì", "jì", "de", "mǐn", "gǎn", "xìng", "hán", "gāo", "jì", "liàng", "de", "jī", "yú", "yí", "chuán", "yīn", "zi", "jìn", "xíng", "gè", "xìng", "huà", "tiáo", "zhěng", "dà", "fú", "jiǎn", "shǎo", "le", "nǎo", "zú", "zhòng", "fēng", "xiǎn", "jī", "yīn", "xíng", "yǔ", "yào", "wù", "yòu", "fā", "de", "yán", "zhòng", "fǎn", "yìng", "xiāng", "guān", "xiàn", "zài", "cháng", "guī", "shāi", "chá", "quē", "xiàn", "huàn", "zhě", "duì", "liú", "zuò", "piào", "líng", "yǒu", "dú", "xìng", "yí", "chuán", "jiǎn", "cè", "kě", "yù", "fáng", "dà", "guī", "mó", "yào", "wù", "jī", "yīn", "zǔ", "shù", "jù", "kù", "zhèng", "zài", "bèi", "jiàn", "lì", "shǐ", "lín", "chuáng", "yī", "shēng", "néng", "zhēn", "duì", "huàn", "zhě", "de", "yí", "chuán", "tè", "zhēng", "xuǎn", "zé", "zuì", "jiā", "yào", "wù", "hé", "jì", "liàng", "wèi", "lái", "yī", "xué", "zhōng", "chǔ", "fāng", "zhī", "qián", "jìn", "xíng", "yí", "chuán", "jiǎn", "cè", "jiāng", "chéng", "wéi", "biāo", "zhǔn"]
  },

  {
    subject: "Health & Medicine",
    topic: "Epidemiology",
    difficulty: "medium",
    title: "Epidemiology: Disease Patterns & Prevention | 流行病学：疾病模式与预防",
    content: "流行病学是研究疾病和健康状况在人群中分布及其决定因素的学科。通过追踪疾病的发病率（新病例数）和患病率（现存病例数），流行病学家识别风险因素和保护因素。cohort研究跟随健康人群随时间变化以识别导致疾病的暴露。案例对照研究比较患病者与未患病者的过去暴露。横断面研究在特定时间点测量疾病和暴露。烟草使用导致肺癌的证据来自decades of 流行病学研究。感染病流行病学通过接触者追踪和隔离来遏制疾病传播。COVID-19流行期间，流行病学模型预测了疾病传播，基本再生数（R0）指示了一个病例会感染多少人。分子流行病学使用基因测序追踪病原体进化和传播链。公共卫生决策依赖流行病学证据。",
    pinyin: ["liú", "xíng", "bìng", "xué", "shì", "yán", "jiū", "jí", "bìng", "hé", "jiàn", "kāng", "zhuàng", "kuàng", "zài", "rén", "qún", "zhōng", "fēn", "bù", "jí", "qí", "jué", "dìng", "yīn", "sù", "de", "xué", "kē", "tōng", "guò", "zhuī", "zōng", "jí", "bìng", "de", "fā", "bìng", "lǜ", "xīn", "bìng", "lì", "shù", "hé", "huàn", "bìng", "lǜ", "xiàn", "cún", "bìng", "lì", "shù", "liú", "xíng", "bìng", "xué", "jiā", "shí", "bié", "fēng", "xiǎn", "yīn", "sù", "hé", "bǎo", "hù", "yīn", "sù", "yán", "jiū", "gēn", "suí", "jiàn", "kāng", "rén", "qún", "suí", "shí", "jiān", "biàn", "huà", "yǐ", "shí", "bié", "dǎo", "zhì", "jí", "bìng", "de", "bào", "lù", "àn", "lì", "duì", "zhào", "yán", "jiū", "bǐ", "jiào", "huàn", "bìng", "zhě", "yǔ", "wèi", "huàn", "bìng", "zhě", "de", "guò", "qù", "bào", "lù", "héng", "duàn", "miàn", "yán", "jiū", "zài", "tè", "dìng", "shí", "jiān", "diǎn", "cè", "liáng", "jí", "bìng", "hé", "bào", "lù", "yān", "cǎo", "shǐ", "yòng", "dǎo", "zhì", "fèi", "ái", "de", "zhèng", "jù", "lái", "zì", "liú", "xíng", "bìng", "xué", "yán", "jiū", "gǎn", "rǎn", "bìng", "liú", "xíng", "bìng", "xué", "tōng", "guò", "jiē", "chù", "zhě", "zhuī", "zōng", "hé", "gé", "lí", "lái", "è", "zhì", "jí", "bìng", "chuán", "bō", "liú", "xíng", "qī", "jiān", "liú", "xíng", "bìng", "xué", "mó", "xíng", "yù", "cè", "le", "jí", "bìng", "chuán", "bō", "jī", "běn", "zài", "shēng", "shù", "zhǐ", "shì", "le", "yí", "gè", "bìng", "lì", "huì", "gǎn", "rǎn", "duō", "shǎo", "rén", "fèn", "zǐ", "liú", "xíng", "bìng", "xué", "shǐ", "yòng", "jī", "yīn", "cè", "xù", "zhuī", "zōng", "bìng", "yuán", "tǐ", "jìn", "huà", "hé", "chuán", "bō", "liàn", "gōng", "gòng", "wèi", "shēng", "jué", "cè", "yī", "lài", "liú", "xíng", "bìng", "xué", "zhèng", "jù"]
  },

  {
    subject: "Health & Medicine",
    topic: "Stem Cell",
    difficulty: "medium",
    title: "Stem Cell Therapy | 干细胞治疗",
    content: "干细胞具有自我更新和分化为专化细胞的能力。胚胎干细胞是多能的——能分化为任何细胞类型——但伦理问题限制了其应用。成体干细胞虽然多能性较低，但更易获得。诱导多能干细胞（iPSCs）通过重编程成体细胞获得胚胎干细胞的特性，避免了伦理问题。干细胞的应用包括替换损伤组织（脊髓损伤、心肌梗死）、分化产生胰岛素产生细胞以治疗糖尿病，以及神经细胞以治疗帕金森病。CAR-T细胞疗法将患者的T细胞遗传改造以识别癌细胞，已在血液恶性肿瘤中显示显著疗效。器官工程旨在通过支架和干细胞生长整个器官，解决器官短缺问题。科学挑战包括在体内精确控制分化、防止肿瘤形成和确保移植物与主体兼容。",
    pinyin: ["gàn", "xì", "bāo", "jù", "yǒu", "zì", "wǒ", "gēng", "xīn", "hé", "fēn", "huà", "wèi", "zhuān", "huà", "xì", "bāo", "de", "néng", "lì", "pēi", "tāi", "gàn", "xì", "bāo", "shì", "duō", "néng", "de", "néng", "fēn", "huà", "wèi", "rèn", "hé", "xì", "bāo", "lèi", "xíng", "dàn", "lún", "lǐ", "wèn", "tí", "xiàn", "zhì", "le", "qí", "yìng", "yòng", "chéng", "tǐ", "gàn", "xì", "bāo", "suī", "rán", "duō", "néng", "xìng", "jiào", "dī", "dàn", "gēng", "yì", "huò", "dé", "yòu", "dǎo", "duō", "néng", "gàn", "xì", "bāo", "tōng", "guò", "zhòng", "biān", "chéng", "chéng", "tǐ", "xì", "bāo", "huò", "dé", "pēi", "tāi", "gàn", "xì", "bāo", "de", "tè", "xìng", "bì", "miǎn", "le", "lún", "lǐ", "wèn", "tí", "gàn", "xì", "bāo", "de", "yìng", "yòng", "bāo", "kuò", "tì", "huàn", "sǔn", "shāng", "zǔ", "zhī", "jí", "suǐ", "sǔn", "shāng", "xīn", "jī", "gěng", "sǐ", "fēn", "huà", "chǎn", "shēng", "yí", "dǎo", "sù", "chǎn", "shēng", "xì", "bāo", "yǐ", "zhì", "liáo", "táng", "niào", "bìng", "yǐ", "jí", "shén", "jīng", "xì", "bāo", "yǐ", "zhì", "liáo", "pà", "jīn", "sēn", "bìng", "xì", "bāo", "liáo", "fǎ", "jiāng", "huàn", "zhě", "de", "xì", "bāo", "yí", "chuán", "gǎi", "zào", "yǐ", "shí", "bié", "ái", "xì", "bāo", "yǐ", "zài", "xuè", "yè", "è", "xìng", "zhǒng", "liú", "zhōng", "xiǎn", "shì", "xiǎn", "zhù", "liáo", "xiào", "qì", "guān", "gōng", "chéng", "zhǐ", "zài", "tōng", "guò", "zhī", "jià", "hé", "gàn", "xì", "bāo", "shēng", "zhǎng", "zhěng", "gè", "qì", "guān", "jiě", "jué", "qì", "guān", "duǎn", "quē", "wèn", "tí", "kē", "xué", "tiǎo", "zhàn", "bāo", "kuò", "zài", "tǐ", "nèi", "jīng", "què", "kòng", "zhì", "fēn", "huà", "fáng", "zhǐ", "zhǒng", "liú", "xíng", "chéng", "hé", "què", "bǎo", "yí", "zhí", "wù", "yǔ", "zhǔ", "tǐ", "jiān", "róng"]
  },

  {
    subject: "Health & Medicine",
    topic: "Radiation Therapy",
    difficulty: "medium",
    title: "Radiation Therapy in Cancer Treatment | 放射线疗法在癌症治疗中的应用",
    content: "放射线疗法使用高能粒子或波杀死癌细胞。X射线和γ射线是最常见的，但质子和碳离子等粒子也被使用。目的是最大化肿瘤中的剂量同时最小化正常组织的暴露。传统的3D共形放疗塑造射束以匹配肿瘤形状。调强放疗（IMRT）使用多个强度变化的光束。质子疗法由于其Bragg峰（在组织中深度处释放最大能量）而特别适用于儿童肿瘤，减少了健康组织的暴露。重离子疗法（如碳）提供更好的肿瘤控制。图像引导放疗使用实时成像以精确定位，允许更小的边距。立体定向放射外科传递高剂量给小靶子。副作用取决于剂量和照射部位，范围从皮肤反应到长期的第二恶性肿瘤风险。组合疗法——放疗加化疗或免疫疗法——通常优于单独放疗。",
    pinyin: ["fàng", "shè", "xiàn", "liáo", "fǎ", "shǐ", "yòng", "gāo", "néng", "lì", "zi", "huò", "bō", "shā", "sǐ", "ái", "xì", "bāo", "shè", "xiàn", "hé", "shè", "xiàn", "shì", "zuì", "cháng", "jiàn", "de", "dàn", "zhì", "zi", "hé", "tàn", "lí", "zi", "děng", "lì", "zi", "yě", "bèi", "shǐ", "yòng", "mù", "dì", "shì", "zuì", "dà", "huà", "zhǒng", "liú", "zhōng", "de", "jì", "liàng", "tóng", "shí", "zuì", "xiǎo", "huà", "zhèng", "cháng", "zǔ", "zhī", "de", "bào", "lù", "chuán", "tǒng", "de", "gòng", "xíng", "fàng", "liáo", "sù", "zào", "shè", "shù", "yǐ", "pǐ", "pèi", "zhǒng", "liú", "xíng", "zhuàng", "diào", "qiáng", "fàng", "liáo", "shǐ", "yòng", "duō", "gè", "qiáng", "dù", "biàn", "huà", "de", "guāng", "shù", "zhì", "zi", "liáo", "fǎ", "yóu", "yú", "qí", "fēng", "zài", "zǔ", "zhī", "zhōng", "shēn", "dù", "chù", "shì", "fàng", "zuì", "dà", "néng", "liàng", "ér", "tè", "bié", "shì", "yòng", "yú", "ér", "tóng", "zhǒng", "liú", "jiǎn", "shǎo", "le", "jiàn", "kāng", "zǔ", "zhī", "de", "bào", "lù", "zhòng", "lí", "zi", "liáo", "fǎ", "rú", "tàn", "tí", "gōng", "gèng", "hǎo", "de", "zhǒng", "liú", "kòng", "zhì", "tú", "xiàng", "yǐn", "dǎo", "fàng", "liáo", "shǐ", "yòng", "shí", "shí", "chéng", "xiàng", "yǐ", "jīng", "què", "dìng", "wèi", "yǔn", "xǔ", "gèng", "xiǎo", "de", "biān", "jù", "lì", "tǐ", "dìng", "xiàng", "fàng", "shè", "wài", "kē", "chuán", "dì", "gāo", "jì", "liàng", "gěi", "xiǎo", "bǎ", "zi", "fù", "zuò", "yòng", "qǔ", "jué", "yú", "jì", "liàng", "hé", "zhào", "shè", "bù", "wèi", "fàn", "wéi", "cóng", "pí", "fū", "fǎn", "yìng", "dào", "cháng", "qī", "de", "dì", "èr", "è", "xìng", "zhǒng", "liú", "fēng", "xiǎn", "zǔ", "hé", "liáo", "fǎ", "fàng", "liáo", "jiā", "huà", "liáo", "huò", "miǎn", "yì", "liáo", "fǎ", "tōng", "cháng", "yōu", "yú", "dān", "dú", "fàng", "liáo"]
  },

  {
    subject: "Health & Medicine",
    topic: "Pain Management",
    difficulty: "medium",
    title: "Chronic Pain Management | 慢性疼痛管理",
    content: "慢性疼痛影响全球10-15%的人口，对生活质量的影响比许多严重疾病还要大。疼痛可以是由于继续的伤害信号（如癌症或关节炎）或由于神经系统本身被改变（神经性疼痛）。传统的阿片类药物有效但成瘾风险高，导致了全球阿片类危机。多模态方法结合药物（非阿片镇痛药、抗抑郁药、抗癫痫药）、物理治疗、心理疗法和生活方式改变。认知行为疗法帮助患者改变对疼痛的思维并发展应对策略。正念和冥想减少了感受的疼痛强度。新颖疗法包括脊髓刺激（发送电脉冲阻断疼痛信号）、局部麻醉剂输注和虚拟现实治疗。医源性疼痛——由医疗程序引起的——可通过更好的技术和患者支持来减少。个性化疼痛管理计划根据患者的具体情况制定。",
    pinyin: ["màn", "xìng", "téng", "tòng", "yǐng", "xiǎng", "quán", "qiú", "de", "rén", "kǒu", "duì", "shēng", "huó", "zhì", "liàng", "de", "yǐng", "xiǎng", "bǐ", "xǔ", "duō", "yán", "zhòng", "jí", "bìng", "hái", "yào", "dà", "téng", "tòng", "kě", "yǐ", "shì", "yóu", "yú", "jì", "xù", "de", "shāng", "hài", "xìn", "hào", "rú", "ái", "zhèng", "huò", "guān", "jié", "yán", "huò", "yóu", "yú", "shén", "jīng", "xì", "tǒng", "běn", "shēn", "bèi", "gǎi", "biàn", "shén", "jīng", "xìng", "téng", "tòng", "chuán", "tǒng", "de", "ā", "piàn", "lèi", "yào", "wù", "yǒu", "xiào", "dàn", "chéng", "yǐn", "fēng", "xiǎn", "gāo", "dǎo", "zhì", "le", "quán", "qiú", "ā", "piàn", "lèi", "wēi", "jī", "duō", "mó", "tài", "fāng", "fǎ", "jié", "hé", "yào", "wù", "fēi", "ā", "piàn", "zhèn", "tòng", "yào", "kàng", "yì", "yù", "yào", "kàng", "diān", "xián", "yào", "wù", "lǐ", "zhì", "liáo", "xīn", "lǐ", "liáo", "fǎ", "hé", "shēng", "huó", "fāng", "shì", "gǎi", "biàn", "rèn", "zhī", "xíng", "wéi", "liáo", "fǎ", "bāng", "zhù", "huàn", "zhě", "gǎi", "biàn", "duì", "téng", "tòng", "de", "sī", "wéi", "bìng", "fā", "zhǎn", "yìng", "duì", "cè", "lüè", "zhèng", "niàn", "hé", "míng", "xiǎng", "jiǎn", "shǎo", "le", "gǎn", "shòu", "de", "téng", "tòng", "qiáng", "dù", "xīn", "yǐng", "liáo", "fǎ", "bāo", "kuò", "jí", "suǐ", "cì", "jī", "fā", "sòng", "diàn", "mài", "chōng", "zǔ", "duàn", "téng", "tòng", "xìn", "hào", "jú", "bù", "má", "zuì", "jì", "shū", "zhù", "hé", "xū", "nǐ", "xiàn", "shí", "zhì", "liáo", "yī", "yuán", "xìng", "téng", "tòng", "yóu", "yī", "liáo", "chéng", "xù", "yǐn", "qǐ", "de", "kě", "tōng", "guò", "gèng", "hǎo", "de", "jì", "shù", "hé", "huàn", "zhě", "zhī", "chí", "lái", "jiǎn", "shǎo", "gè", "xìng", "huà", "téng", "tòng", "guǎn", "lǐ", "jì", "huà", "gēn", "jù", "huàn", "zhě", "de", "jù", "tǐ", "qíng", "kuàng", "zhì", "dìng"]
  },

  {
    subject: "Health & Medicine",
    topic: "Organ Transplant",
    difficulty: "medium",
    title: "Organ Transplantation & Immunosuppression | 器官移植与免疫抑制",
    content: "器官移植拯救了数百万患有末期器官功能衰竭的患者的生命。然而，供体器官的短缺限制了移植的可用性，导致移植等待列表的不断增长。主要的挑战是器官排异反应——接收者的免疫系统攻击外来器官。HLA匹配降低了排异风险，但完美匹配很少。免疫抑制剂药物抑制免疫反应但增加了感染和癌症风险。现代免疫抑制方案使用多药物组合以减少单个药物的需要剂量。器官保存技术正在改进，允许器官在移植前生存更长时间。机器灌注技术（不停跳的心脏或肾脏保存）改进了器官生存率。异种移植（动物器官移植给人类）正在探索中，但伦理和技术问题仍然存在。生物工程器官最终可能解决供体短缺问题。",
    pinyin: ["qì", "guān", "yí", "zhí", "zhěng", "jiù", "le", "shù", "bǎi", "wàn", "huàn", "yǒu", "mò", "qī", "qì", "guān", "gōng", "néng", "shuāi", "jié", "de", "huàn", "zhě", "de", "shēng", "mìng", "rán", "ér", "gōng", "tǐ", "qì", "guān", "de", "duǎn", "quē", "xiàn", "zhì", "le", "yí", "zhí", "de", "kě", "yòng", "xìng", "dǎo", "zhì", "yí", "zhí", "děng", "dài", "liè", "biǎo", "de", "bù", "duàn", "zēng", "zhǎng", "zhǔ", "yào", "de", "tiǎo", "zhàn", "shì", "qì", "guān", "pái", "yì", "fǎn", "yìng", "jiē", "shōu", "zhě", "de", "miǎn", "yì", "xì", "tǒng", "gōng", "jī", "wài", "lái", "qì", "guān", "pǐ", "pèi", "jiàng", "dī", "le", "pái", "yì", "fēng", "xiǎn", "dàn", "wán", "měi", "pǐ", "pèi", "hěn", "shǎo", "miǎn", "yì", "yì", "zhì", "jì", "yào", "wù", "yì", "zhì", "miǎn", "yì", "fǎn", "yìng", "dàn", "zēng", "jiā", "le", "gǎn", "rǎn", "hé", "ái", "zhèng", "fēng", "xiǎn", "xiàn", "dài", "miǎn", "yì", "yì", "zhì", "fāng", "àn", "shǐ", "yòng", "duō", "yào", "wù", "zǔ", "hé", "yǐ", "jiǎn", "shǎo", "dān", "gè", "yào", "wù", "de", "xū", "yào", "jì", "liàng", "qì", "guān", "bǎo", "cún", "jì", "shù", "zhèng", "zài", "gǎi", "jìn", "yǔn", "xǔ", "qì", "guān", "zài", "yí", "zhí", "qián", "shēng", "cún", "gèng", "zhǎng", "shí", "jiān", "jī", "qì", "guàn", "zhù", "jì", "shù", "bù", "tíng", "tiào", "de", "xīn", "zàng", "huò", "shèn", "zàng", "bǎo", "cún", "gǎi", "jìn", "le", "qì", "guān", "shēng", "cún", "lǜ", "yì", "zhǒng", "yí", "zhí", "dòng", "wù", "qì", "guān", "yí", "zhí", "gěi", "rén", "lèi", "zhèng", "zài", "tàn", "suǒ", "zhōng", "dàn", "lún", "lǐ", "hé", "jì", "shù", "wèn", "tí", "réng", "rán", "cún", "zài", "shēng", "wù", "gōng", "chéng", "qì", "guān", "zuì", "zhōng", "kě", "néng", "jiě", "jué", "gōng", "tǐ", "duǎn", "quē", "wèn", "tí"]
  },

  {
    subject: "Health & Medicine",
    topic: "Women's Health",
    difficulty: "medium",
    title: "Reproductive Health in Midlife | 中年女性的生殖健康",
    content: "女性在中年经历卵巢功能的系统变化。围绝经期（绝经周围的年份）特点是激素波动导致潮热、夜间出汗、阴道干燥和睡眠困难。长期激素缺乏导致骨质流失（骨质疏松症）和心血管风险上升。激素替代疗法（HRT）缓解症状但增加了乳腺癌和血栓的风险，所以评估风险效益很重要。非激素治疗包括血管舒张神经活跃物质、阻遏剂和血清素调节剂。生活方式（运动、钙和维生素D摄入）预防骨质疏松。性功能可能受到影响，需要医学和心理支持。中年是检查乳房和宫颈癌症的重要时期。心理变化，包括潮湿性潮热和心情波动，可能与激素变化和生活压力相关。社会支持和医学护理对一个平稳过渡很重要。",
    pinyin: ["nǚ", "xìng", "zài", "zhōng", "nián", "jīng", "lì", "luǎn", "cháo", "gōng", "néng", "de", "xì", "tǒng", "biàn", "huà", "wéi", "jué", "jīng", "qī", "jué", "jīng", "zhōu", "wéi", "de", "nián", "fèn", "tè", "diǎn", "shì", "jī", "sù", "bō", "dòng", "dǎo", "zhì", "cháo", "rè", "yè", "jiān", "chū", "hàn", "yīn", "dào", "gān", "zào", "hé", "shuì", "mián", "kùn", "nán", "cháng", "qī", "jī", "sù", "quē", "fá", "dǎo", "zhì", "gǔ", "zhì", "liú", "shī", "gǔ", "zhì", "shū", "sōng", "zhèng", "hé", "xīn", "xuè", "guǎn", "fēng", "xiǎn", "shàng", "shēng", "jī", "sù", "tì", "dài", "liáo", "fǎ", "huǎn", "jiě", "zhèng", "zhuàng", "dàn", "zēng", "jiā", "le", "rǔ", "xiàn", "ái", "hé", "xuè", "shuān", "de", "fēng", "xiǎn", "suǒ", "yǐ", "píng", "gū", "fēng", "xiǎn", "xiào", "yì", "hěn", "zhòng", "yào", "fēi", "jī", "sù", "zhì", "liáo", "bāo", "kuò", "xuè", "guǎn", "shū", "zhāng", "shén", "jīng", "huó", "yuè", "wù", "zhì", "zǔ", "è", "jì", "hé", "xuè", "qīng", "sù", "tiáo", "jié", "jì", "shēng", "huó", "fāng", "shì", "yùn", "dòng", "gài", "hé", "wéi", "shēng", "sù", "shè", "rù", "yù", "fáng", "gǔ", "zhì", "shū", "sōng", "xìng", "gōng", "néng", "kě", "néng", "shòu", "dào", "yǐng", "xiǎng", "xū", "yào", "yī", "xué", "hé", "xīn", "lǐ", "zhī", "chí", "zhōng", "nián", "shì", "jiǎn", "chá", "rǔ", "fáng", "hé", "gōng", "jǐng", "ái", "zhèng", "de", "zhòng", "yào", "shí", "qī", "xīn", "lǐ", "biàn", "huà", "bāo", "kuò", "cháo", "shī", "xìng", "cháo", "rè", "huo", "xīn", "qíng", "bō", "dòng", "kě", "néng", "yǔ", "jī", "sù", "biàn", "huà", "hé", "shēng", "huó", "yā", "lì", "xiāng", "guān", "shè", "huì", "zhī", "chí", "hé", "yī", "xué", "hù", "lǐ", "duì", "yí", "gè", "píng", "wěn", "guò", "dù", "hěn", "zhòng", "yào"]
  },

  {
    subject: "Health & Medicine",
    topic: "Public Health",
    difficulty: "medium",
    title: "Global Public Health Challenges | 全球公共卫生挑战",
    content: "公共卫生面临多重威胁。传染病仍在造成大量死亡，特别是在资源稀缺的国家。结核病、疟疾和艾滋病仍然是主要杀手。非传染性疾病如心脏病、癌症和糖尿病的流行与西方生活方式的全球传播有关。肥胖成为全球流行病，影响了10亿多人。心理健康的污名化阻碍了治疗寻求。环境污染引起呼吸道和心脏疾病。气候变化扩大了寄生虫传播范围。医疗专业人员的不足，特别是在欠发达国家，限制了医疗获取。高医疗成本使许多人破产。疫苗犹豫导致可预防疾病的复活。全球健康不平等——富人长寿且患病率低，而贫人早逝且多病——是道德问题。应对需要全球合作、健康投资和社会转变。",
    pinyin: ["gōng", "gòng", "wèi", "shēng", "miàn", "lín", "duō", "zhòng", "wēi", "xié", "chuán", "rǎn", "bìng", "réng", "zài", "zào", "chéng", "dà", "liàng", "sǐ", "wáng", "tè", "bié", "shì", "zài", "zī", "yuán", "xī", "quē", "de", "guó", "jiā", "jié", "hé", "bìng", "nüè", "jí", "hé", "ài", "zī", "bìng", "réng", "rán", "shì", "zhǔ", "yào", "shā", "shǒu", "fēi", "chuán", "rǎn", "xìng", "jí", "bìng", "rú", "xīn", "zàng", "bìng", "ái", "zhèng", "hé", "táng", "niào", "bìng", "de", "liú", "xíng", "yǔ", "xī", "fāng", "shēng", "huó", "fāng", "shì", "de", "quán", "qiú", "chuán", "bō", "yǒu", "guān", "féi", "pàng", "chéng", "wéi", "quán", "qiú", "liú", "xíng", "bìng", "yǐng", "xiǎng", "le", "yì", "duō", "rén", "xīn", "lǐ", "jiàn", "kāng", "de", "wū", "míng", "huà", "zǔ", "ài", "le", "zhì", "liáo", "xún", "qiú", "huán", "jìng", "wū", "rǎn", "yǐn", "qǐ", "hū", "xī", "dào", "hé", "xīn", "zàng", "jí", "bìng", "qì", "hòu", "biàn", "huà", "kuò", "dà", "le", "jì", "shēng", "chóng", "chuán", "bō", "fàn", "wéi", "yī", "liáo", "zhuān", "yè", "rén", "yuán", "de", "bù", "zú", "tè", "bié", "shì", "zài", "qiàn", "fā", "dá", "guó", "jiā", "xiàn", "zhì", "le", "yī", "liáo", "huò", "qǔ", "gāo", "yī", "liáo", "chéng", "běn", "shǐ", "xǔ", "duō", "rén", "pò", "chǎn", "yì", "miáo", "yóu", "yù", "dǎo", "zhì", "kě", "yù", "fáng", "jí", "bìng", "de", "fù", "huó", "quán", "qiú", "jiàn", "kāng", "bù", "píng", "děng", "fù", "rén", "cháng", "shòu", "qiě", "huàn", "bìng", "lǜ", "dī", "ér", "pín", "rén", "zǎo", "shì", "qiě", "duō", "bìng", "shì", "dào", "dé", "wèn", "tí", "yìng", "duì", "xū", "yào", "quán", "qiú", "hé", "zuò", "jiàn", "kāng", "tóu", "zī", "hé", "shè", "huì", "zhuǎn", "biàn"]
  }
];
