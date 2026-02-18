/**
 * Music piece data for the Little Music Connoisseur game.
 * 100 verified classical pieces with audio files available.
 *
 * Composers: Burgmüller, Schumann, Chopin, Clementi, Mozart, Beethoven,
 * Kuhlau, Bach, Debussy, Tchaikovsky, Kabalevsky, Satie
 */

export interface MusicPiece {
  id: string;
  composer: {
    en: string;
    zh: string;
  };
  title: {
    en: string;
    zh: string;
  };
  audioSrc: string;
  coverSrc: string;
  moodTags: string[];
  tempo: "slow" | "medium" | "fast";
  reasonForKids: string;
  verificationStatus: "verified" | "likely" | "uncertain";
  aboutComposer: {
    en: string;
    zh: string;
  };
  aboutPiece: {
    en: string;
    zh: string;
  };
}

/**
 * 100 verified classical pieces from 12 composers:
 * - 25 Burgmüller Op.100 (Charlotte Martin)
 * - 25 Schumann Album for the Young Op.68 (Marco Tezza)
 * - 17 Chopin - Waltzes, Mazurkas, Nocturnes (Alfred Cortot, Roberto Poli)
 * - 6 Clementi Sonatinas Op.36 (Sidney Foster)
 * - 2 Mozart Viennese Sonatinas (Maria Varró)
 * - 2 Beethoven Sonatinas (Maria Varró)
 * - 1 Kuhlau Sonatina (Maria Varró)
 * - 4 Bach French Suite No.4 (Felipe Sarro)
 * - 6 Debussy Children's Corner
 * - 2 Tchaikovsky Children's Album
 * - 9 Kabalevsky Children's Pieces (Lenore Engdahl)
 * - 1 Satie Gymnopédie (Rafi Simcha)
 * All audio files verified to match title and composer.
 */
export const pieces: MusicPiece[] = [
  // ============ BURGMÜLLER OP.100 - 25 ÉTUDES (Charlotte Martin) ============
  {
    id: "burgmuller_frankness",
    composer: { en: "Friedrich Burgmüller", zh: "布格缪勒" },
    title: { en: "Frankness (La candeur)", zh: "坦诚" },
    audioSrc: "/audio/burgmuller_frankness.mp3",
    coverSrc: "/covers/burgmuller_frankness.svg",
    moodTags: ["bright", "honest", "cheerful"],
    tempo: "medium",
    reasonForKids: "A bright and cheerful piece that's easy to follow.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Friedrich Burgmüller was a German composer who lived a long time ago. He loved writing music that children could learn to play on the piano. He moved to Paris, France and became a famous music teacher. He wrote 25 special pieces called etudes to help young pianists practice. Many children around the world still play his music today.",
      zh: "弗里德里希·布格缪勒是一位生活在很久以前的德国作曲家。他喜欢为孩子们写钢琴曲。他搬到了法国巴黎，成为了一位著名的音乐老师。他写了25首特别的练习曲来帮助年轻的钢琴家练习。今天，世界各地的孩子们仍在弹奏他的音乐。"
    },
    aboutPiece: {
      en: "This piece is called Frankness, which means being honest and true. The music sounds open and cheerful, like a sunny morning. The notes move smoothly up and down the piano. It feels like skipping happily through a garden. This is a wonderful piece for beginning your musical journey.",
      zh: "这首曲子叫做《坦诚》，意思是诚实和真诚。音乐听起来开朗愉快，像一个阳光明媚的早晨。音符在钢琴上平稳地上下移动。感觉就像在花园里快乐地蹦跳。这是开始你音乐之旅的美妙作品。"
    }
  },
  {
    id: "burgmuller_arabesque",
    composer: { en: "Friedrich Burgmüller", zh: "布格缪勒" },
    title: { en: "Arabesque", zh: "阿拉贝斯克" },
    audioSrc: "/audio/burgmuller_arabesque.mp3",
    coverSrc: "/covers/burgmuller_arabesque.svg",
    moodTags: ["flowing", "elegant", "gentle"],
    tempo: "medium",
    reasonForKids: "A flowing, elegant piece that dances gracefully.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Friedrich Burgmüller was a German composer who lived a long time ago. He loved writing music that children could learn to play on the piano. He moved to Paris, France and became a famous music teacher. He wrote 25 special pieces called etudes to help young pianists practice. Many children around the world still play his music today.",
      zh: "弗里德里希·布格缪勒是一位生活在很久以前的德国作曲家。他喜欢为孩子们写钢琴曲。他搬到了法国巴黎，成为了一位著名的音乐老师。他写了25首特别的练习曲来帮助年轻的钢琴家练习。今天，世界各地的孩子们仍在弹奏他的音乐。"
    },
    aboutPiece: {
      en: "Arabesque is a flowing piece that moves like a graceful dancer. The melody curves and swirls like beautiful decorations on a wall. Your fingers dance across the piano keys quickly but smoothly. It sounds elegant and fancy, like being at a royal ball. This piece helps you practice playing fast notes evenly.",
      zh: "《阿拉贝斯克》是一首流畅的曲子，像优雅的舞者一样移动。旋律弯曲和旋转，像墙上美丽的装饰。你的手指在钢琴键上快速但平滑地舞动。它听起来优雅高贵，就像在皇家舞会上。这首曲子帮助你练习均匀地弹奏快速音符。"
    }
  },
  {
    id: "burgmuller_pastoral",
    composer: { en: "Friedrich Burgmüller", zh: "布格缪勒" },
    title: { en: "Pastoral", zh: "田园曲" },
    audioSrc: "/audio/burgmuller_pastoral.mp3",
    coverSrc: "/covers/burgmuller_pastoral.svg",
    moodTags: ["peaceful", "countryside", "gentle"],
    tempo: "slow",
    reasonForKids: "A peaceful countryside melody, like a sunny meadow.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Friedrich Burgmüller was a German composer who lived a long time ago. He loved writing music that children could learn to play on the piano. He moved to Paris, France and became a famous music teacher. He wrote 25 special pieces called etudes to help young pianists practice. Many children around the world still play his music today.",
      zh: "弗里德里希·布格缪勒是一位生活在很久以前的德国作曲家。他喜欢为孩子们写钢琴曲。他搬到了法国巴黎，成为了一位著名的音乐老师。他写了25首特别的练习曲来帮助年轻的钢琴家练习。今天，世界各地的孩子们仍在弹奏他的音乐。"
    },
    aboutPiece: {
      en: "Pastoral means music about the peaceful countryside. This piece sounds like a calm day on a farm with green hills and blue sky. The melody is gentle and easy to follow, like a shepherd's song. You can imagine sheep grazing in a sunny meadow. It is a peaceful piece that makes you feel relaxed and happy.",
      zh: "《田园曲》是关于宁静乡村的音乐。这首曲子听起来像农场上平静的一天，有绿色的山丘和蓝天。旋律温柔易懂，像牧羊人的歌。你可以想象羊在阳光明媚的草地上吃草。这是一首让你感到放松和快乐的平静作品。"
    }
  },
  {
    id: "burgmuller_childrens_party",
    composer: { en: "Friedrich Burgmüller", zh: "布格缪勒" },
    title: { en: "Children's Party (Petite réunion)", zh: "儿童聚会" },
    audioSrc: "/audio/burgmuller_childrens_party.mp3",
    coverSrc: "/covers/burgmuller_childrens_party.svg",
    moodTags: ["playful", "fun", "festive"],
    tempo: "fast",
    reasonForKids: "A lively piece that sounds like a fun party!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Friedrich Burgmüller was a German composer who lived a long time ago. He loved writing music that children could learn to play on the piano. He moved to Paris, France and became a famous music teacher. He wrote 25 special pieces called etudes to help young pianists practice. Many children around the world still play his music today.",
      zh: "弗里德里希·布格缪勒是一位生活在很久以前的德国作曲家。他喜欢为孩子们写钢琴曲。他搬到了法国巴黎，成为了一位著名的音乐老师。他写了25首特别的练习曲来帮助年轻的钢琴家练习。今天，世界各地的孩子们仍在弹奏他的音乐。"
    },
    aboutPiece: {
      en: "This happy piece sounds like a fun party with friends. The music bounces along with excitement and joy. You can imagine children playing games and laughing together. The fast notes sound like little feet running around. It is a festive piece that will make you want to celebrate.",
      zh: "这首快乐的曲子听起来像和朋友们一起的有趣聚会。音乐充满兴奋和欢乐地跳跃着。你可以想象孩子们一起玩游戏和欢笑。快速的音符听起来像小脚丫跑来跑去。这是一首会让你想要庆祝的欢乐作品。"
    }
  },
  {
    id: "burgmuller_innocence",
    composer: { en: "Friedrich Burgmüller", zh: "布格缪勒" },
    title: { en: "Innocence", zh: "天真" },
    audioSrc: "/audio/burgmuller_innocence.mp3",
    coverSrc: "/covers/burgmuller_innocence.svg",
    moodTags: ["sweet", "simple", "pure"],
    tempo: "medium",
    reasonForKids: "A sweet, simple tune full of childlike wonder.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Friedrich Burgmüller was a German composer who lived a long time ago. He loved writing music that children could learn to play on the piano. He moved to Paris, France and became a famous music teacher. He wrote 25 special pieces called etudes to help young pianists practice. Many children around the world still play his music today.",
      zh: "弗里德里希·布格缪勒是一位生活在很久以前的德国作曲家。他喜欢为孩子们写钢琴曲。他搬到了法国巴黎，成为了一位著名的音乐老师。他写了25首特别的练习曲来帮助年轻的钢琴家练习。今天，世界各地的孩子们仍在弹奏他的音乐。"
    },
    aboutPiece: {
      en: "Innocence is a sweet and simple piece about being young and carefree. The melody is pure and gentle, like a child's lullaby. The notes flow softly like a quiet stream. It sounds like the happiness of playing with no worries. This piece reminds us of the simple joys of being a child.",
      zh: "《天真》是一首关于年轻和无忧无虑的甜美简单的曲子。旋律纯净温柔，像孩子的摇篮曲。音符像安静的小溪一样轻柔地流淌。它听起来像没有烦恼地玩耍的快乐。这首曲子让我们想起作为孩子的简单快乐。"
    }
  },
  {
    id: "burgmuller_progress",
    composer: { en: "Friedrich Burgmüller", zh: "布格缪勒" },
    title: { en: "Progress", zh: "进步" },
    audioSrc: "/audio/burgmuller_progress.mp3",
    coverSrc: "/covers/burgmuller_progress.svg",
    moodTags: ["determined", "marching", "bright"],
    tempo: "medium",
    reasonForKids: "A determined little march, always moving forward!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Friedrich Burgmüller was a German composer who lived a long time ago. He loved writing music that children could learn to play on the piano. He moved to Paris, France and became a famous music teacher. He wrote 25 special pieces called etudes to help young pianists practice. Many children around the world still play his music today.",
      zh: "弗里德里希·布格缪勒是一位生活在很久以前的德国作曲家。他喜欢为孩子们写钢琴曲。他搬到了法国巴黎，成为了一位著名的音乐老师。他写了25首特别的练习曲来帮助年轻的钢琴家练习。今天，世界各地的孩子们仍在弹奏他的音乐。"
    },
    aboutPiece: {
      en: "This piece is about moving forward and getting better at something. The music marches along with determination and energy. It sounds like climbing up a hill step by step. The melody feels strong and confident. This piece reminds us that practice helps us improve every day.",
      zh: "这首曲子是关于前进和在某事上变得更好。音乐带着决心和活力前进。它听起来像一步一步爬上山坡。旋律感觉坚强而自信。这首曲子提醒我们练习帮助我们每天进步。"
    }
  },
  {
    id: "burgmuller_clear_stream",
    composer: { en: "Friedrich Burgmüller", zh: "布格缪勒" },
    title: { en: "The Clear Stream (Le courant limpide)", zh: "清澈的小溪" },
    audioSrc: "/audio/burgmuller_clear_stream.mp3",
    coverSrc: "/covers/burgmuller_clear_stream.svg",
    moodTags: ["flowing", "sparkling", "nature"],
    tempo: "medium",
    reasonForKids: "Like water flowing in a sparkling brook.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Friedrich Burgmüller was a German composer who lived a long time ago. He loved writing music that children could learn to play on the piano. He moved to Paris, France and became a famous music teacher. He wrote 25 special pieces called etudes to help young pianists practice. Many children around the world still play his music today.",
      zh: "弗里德里希·布格缪勒是一位生活在很久以前的德国作曲家。他喜欢为孩子们写钢琴曲。他搬到了法国巴黎，成为了一位著名的音乐老师。他写了25首特别的练习曲来帮助年轻的钢琴家练习。今天，世界各地的孩子们仍在弹奏他的音乐。"
    },
    aboutPiece: {
      en: "This piece sounds like water flowing in a clear, sparkling brook. The notes ripple up and down like little waves. You can almost see the sunlight dancing on the water. The music flows smoothly without stopping, just like a stream. It is a refreshing piece that sounds like nature.",
      zh: "这首曲子听起来像水在清澈闪亮的小溪中流淌。音符像小波浪一样上下起伏。你几乎可以看到阳光在水面上跳舞。音乐流畅地不停流动，就像一条小溪。这是一首听起来像大自然的清新作品。"
    }
  },
  {
    id: "burgmuller_gracefulness",
    composer: { en: "Friedrich Burgmüller", zh: "布格缪勒" },
    title: { en: "Gracefulness (La gracieuse)", zh: "优雅" },
    audioSrc: "/audio/burgmuller_gracefulness.mp3",
    coverSrc: "/covers/burgmuller_gracefulness.svg",
    moodTags: ["graceful", "elegant", "flowing"],
    tempo: "medium",
    reasonForKids: "A graceful piece that flows like a gentle dance.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Friedrich Burgmüller was a German composer who lived a long time ago. He loved writing music that children could learn to play on the piano. He moved to Paris, France and became a famous music teacher. He wrote 25 special pieces called etudes to help young pianists practice. Many children around the world still play his music today.",
      zh: "弗里德里希·布格缪勒是一位生活在很久以前的德国作曲家。他喜欢为孩子们写钢琴曲。他搬到了法国巴黎，成为了一位著名的音乐老师。他写了25首特别的练习曲来帮助年轻的钢琴家练习。今天，世界各地的孩子们仍在弹奏他的音乐。"
    },
    aboutPiece: {
      en: "Gracefulness is an elegant piece that moves like a beautiful dancer. The melody floats gently through the air. The music sounds refined and delicate, like a princess at a ball. Your fingers glide smoothly across the keys. This piece teaches you to play with beauty and poise.",
      zh: "《优雅》是一首像美丽舞者一样移动的优雅曲子。旋律轻柔地飘浮在空中。音乐听起来精致细腻，像舞会上的公主。你的手指在琴键上平滑地滑动。这首曲子教你优美而从容地演奏。"
    }
  },
  {
    id: "burgmuller_chase",
    composer: { en: "Friedrich Burgmüller", zh: "布格缪勒" },
    title: { en: "The Chase (La chasse)", zh: "追逐" },
    audioSrc: "/audio/burgmuller_chase.mp3",
    coverSrc: "/covers/burgmuller_chase.svg",
    moodTags: ["exciting", "fast", "energetic"],
    tempo: "fast",
    reasonForKids: "An exciting chase - run fast and catch up!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Friedrich Burgmüller was a German composer who lived a long time ago. He loved writing music that children could learn to play on the piano. He moved to Paris, France and became a famous music teacher. He wrote 25 special pieces called etudes to help young pianists practice. Many children around the world still play his music today.",
      zh: "弗里德里希·布格缪勒是一位生活在很久以前的德国作曲家。他喜欢为孩子们写钢琴曲。他搬到了法国巴黎，成为了一位著名的音乐老师。他写了25首特别的练习曲来帮助年轻的钢琴家练习。今天，世界各地的孩子们仍在弹奏他的音乐。"
    },
    aboutPiece: {
      en: "The Chase is an exciting piece about running fast and catching up. The music races along with quick, energetic notes. You can imagine playing tag with your friends. The melody jumps and leaps with excitement. This thrilling piece will get your heart pumping.",
      zh: "《追逐》是一首关于快跑和追赶的激动人心的曲子。音乐伴随着快速、充满活力的音符奔跑。你可以想象和朋友们玩追逐游戏。旋律兴奋地跳跃和飞奔。这首刺激的曲子会让你心跳加速。"
    }
  },
  {
    id: "burgmuller_tender_flower",
    composer: { en: "Friedrich Burgmüller", zh: "布格缪勒" },
    title: { en: "Tender Flower (Tendre fleur)", zh: "娇嫩的花朵" },
    audioSrc: "/audio/burgmuller_tender_flower.mp3",
    coverSrc: "/covers/burgmuller_tender_flower.svg",
    moodTags: ["gentle", "delicate", "beautiful"],
    tempo: "slow",
    reasonForKids: "Gentle and delicate, like a flower opening.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Friedrich Burgmüller was a German composer who lived a long time ago. He loved writing music that children could learn to play on the piano. He moved to Paris, France and became a famous music teacher. He wrote 25 special pieces called etudes to help young pianists practice. Many children around the world still play his music today.",
      zh: "弗里德里希·布格缪勒是一位生活在很久以前的德国作曲家。他喜欢为孩子们写钢琴曲。他搬到了法国巴黎，成为了一位著名的音乐老师。他写了25首特别的练习曲来帮助年轻的钢琴家练习。今天，世界各地的孩子们仍在弹奏他的音乐。"
    },
    aboutPiece: {
      en: "This gentle piece is about a delicate flower just starting to bloom. The music is soft and sweet, like petals opening in the sun. The melody moves slowly and carefully, like a flower swaying in a breeze. It sounds fragile and beautiful at the same time. This piece teaches you to play with a soft, gentle touch.",
      zh: "这首温柔的曲子是关于一朵刚刚开始绽放的娇嫩花朵。音乐柔软甜美，像花瓣在阳光下绽开。旋律缓慢而小心地移动，像一朵花在微风中摇曳。它听起来既脆弱又美丽。这首曲子教你用柔软温柔的触感演奏。"
    }
  },
  {
    id: "burgmuller_shepherdess",
    composer: { en: "Friedrich Burgmüller", zh: "布格缪勒" },
    title: { en: "The Young Shepherdess (La bergeronnette)", zh: "小牧羊女" },
    audioSrc: "/audio/burgmuller_shepherdess.mp3",
    coverSrc: "/covers/burgmuller_shepherdess.svg",
    moodTags: ["pastoral", "gentle", "countryside"],
    tempo: "medium",
    reasonForKids: "A gentle song about a girl watching her sheep.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Friedrich Burgmüller was a German composer who lived a long time ago. He loved writing music that children could learn to play on the piano. He moved to Paris, France and became a famous music teacher. He wrote 25 special pieces called etudes to help young pianists practice. Many children around the world still play his music today.",
      zh: "弗里德里希·布格缪勒是一位生活在很久以前的德国作曲家。他喜欢为孩子们写钢琴曲。他搬到了法国巴黎，成为了一位著名的音乐老师。他写了25首特别的练习曲来帮助年轻的钢琴家练习。今天，世界各地的孩子们仍在弹奏他的音乐。"
    },
    aboutPiece: {
      en: "This piece tells the story of a young girl watching over her sheep. The melody is simple and sweet, like a folk song from the countryside. You can imagine her sitting in a green meadow under the blue sky. The music has a gentle, rocking feeling like walking slowly. It is a peaceful piece about country life.",
      zh: "这首曲子讲述了一个年轻女孩照看羊群的故事。旋律简单甜美，像来自乡村的民歌。你可以想象她坐在蓝天下的绿色草地上。音乐有一种轻柔的摇摆感，像慢慢走路。这是一首关于乡村生活的宁静作品。"
    }
  },
  {
    id: "burgmuller_farewell",
    composer: { en: "Friedrich Burgmüller", zh: "布格缪勒" },
    title: { en: "Farewell (L'adieu)", zh: "告别" },
    audioSrc: "/audio/burgmuller_farewell.mp3",
    coverSrc: "/covers/burgmuller_farewell.svg",
    moodTags: ["gentle", "touching", "emotional"],
    tempo: "medium",
    reasonForKids: "A touching farewell song, gentle and sweet.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Friedrich Burgmüller was a German composer who lived a long time ago. He loved writing music that children could learn to play on the piano. He moved to Paris, France and became a famous music teacher. He wrote 25 special pieces called etudes to help young pianists practice. Many children around the world still play his music today.",
      zh: "弗里德里希·布格缪勒是一位生活在很久以前的德国作曲家。他喜欢为孩子们写钢琴曲。他搬到了法国巴黎，成为了一位著名的音乐老师。他写了25首特别的练习曲来帮助年轻的钢琴家练习。今天，世界各地的孩子们仍在弹奏他的音乐。"
    },
    aboutPiece: {
      en: "Farewell is a touching piece about saying goodbye to someone you love. The melody is gentle but a little bit sad. It sounds like waving goodbye to a friend who is going away. The music has tender feelings that touch your heart. This piece helps you express emotions through music.",
      zh: "《告别》是一首关于向你爱的人说再见的感人曲子。旋律温柔但有一点悲伤。听起来像向即将离开的朋友挥手告别。音乐有触动你心灵的温柔情感。这首曲子帮助你通过音乐表达情感。"
    }
  },
  {
    id: "burgmuller_consolation",
    composer: { en: "Friedrich Burgmüller", zh: "布格缪勒" },
    title: { en: "Consolation", zh: "安慰" },
    audioSrc: "/audio/burgmuller_consolation.mp3",
    coverSrc: "/covers/burgmuller_consolation.svg",
    moodTags: ["comforting", "warm", "gentle"],
    tempo: "slow",
    reasonForKids: "A warm, comforting melody like a hug.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Friedrich Burgmüller was a German composer who lived a long time ago. He loved writing music that children could learn to play on the piano. He moved to Paris, France and became a famous music teacher. He wrote 25 special pieces called etudes to help young pianists practice. Many children around the world still play his music today.",
      zh: "弗里德里希·布格缪勒是一位生活在很久以前的德国作曲家。他喜欢为孩子们写钢琴曲。他搬到了法国巴黎，成为了一位著名的音乐老师。他写了25首特别的练习曲来帮助年轻的钢琴家练习。今天，世界各地的孩子们仍在弹奏他的音乐。"
    },
    aboutPiece: {
      en: "Consolation is a comforting piece that sounds like a warm hug. The melody is gentle and soothing, perfect for when you feel sad. It sounds like someone saying everything will be okay. The music wraps around you like a cozy blanket. This piece shows how music can make us feel better.",
      zh: "《安慰》是一首听起来像温暖拥抱的安慰曲子。旋律温柔舒缓，非常适合当你感到悲伤的时候。听起来像有人在说一切都会好起来的。音乐像舒适的毯子一样包裹着你。这首曲子展示了音乐如何让我们感觉更好。"
    }
  },
  {
    id: "burgmuller_styrienne",
    composer: { en: "Friedrich Burgmüller", zh: "布格缪勒" },
    title: { en: "Styrienne", zh: "斯提里安舞曲" },
    audioSrc: "/audio/burgmuller_styrienne.mp3",
    coverSrc: "/covers/burgmuller_styrienne.svg",
    moodTags: ["dancing", "elegant", "waltz"],
    tempo: "medium",
    reasonForKids: "An elegant dance from the Austrian mountains!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Friedrich Burgmüller was a German composer who lived a long time ago. He loved writing music that children could learn to play on the piano. He moved to Paris, France and became a famous music teacher. He wrote 25 special pieces called etudes to help young pianists practice. Many children around the world still play his music today.",
      zh: "弗里德里希·布格缪勒是一位生活在很久以前的德国作曲家。他喜欢为孩子们写钢琴曲。他搬到了法国巴黎，成为了一位著名的音乐老师。他写了25首特别的练习曲来帮助年轻的钢琴家练习。今天，世界各地的孩子们仍在弹奏他的音乐。"
    },
    aboutPiece: {
      en: "Styrienne is a graceful dance from the Austrian mountains. The music has a gentle swaying rhythm like a waltz. You can imagine dancers spinning in a mountain village. The melody is elegant and flows beautifully. This piece helps you learn to play dance music with style.",
      zh: "《斯提里安舞曲》是一首来自奥地利山区的优雅舞曲。音乐有像华尔兹一样轻柔摇摆的节奏。你可以想象舞者在山村里旋转。旋律优雅，流畅美丽。这首曲子帮助你学习有风格地演奏舞曲。"
    }
  },
  {
    id: "burgmuller_ballade",
    composer: { en: "Friedrich Burgmüller", zh: "布格缪勒" },
    title: { en: "Ballade", zh: "叙事曲" },
    audioSrc: "/audio/burgmuller_ballade.mp3",
    coverSrc: "/covers/burgmuller_ballade.svg",
    moodTags: ["storytelling", "dramatic", "expressive"],
    tempo: "medium",
    reasonForKids: "Like a story being told through music.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Friedrich Burgmüller was a German composer who lived a long time ago. He loved writing music that children could learn to play on the piano. He moved to Paris, France and became a famous music teacher. He wrote 25 special pieces called etudes to help young pianists practice. Many children around the world still play his music today.",
      zh: "弗里德里希·布格缪勒是一位生活在很久以前的德国作曲家。他喜欢为孩子们写钢琴曲。他搬到了法国巴黎，成为了一位著名的音乐老师。他写了25首特别的练习曲来帮助年轻的钢琴家练习。今天，世界各地的孩子们仍在弹奏他的音乐。"
    },
    aboutPiece: {
      en: "A Ballade is a piece that tells a story through music. This one sounds like an adventure with exciting and dramatic moments. The melody changes as the story moves along. Sometimes it is quiet, and sometimes it is loud and bold. It is like reading a storybook with your ears instead of your eyes.",
      zh: "《叙事曲》是一首通过音乐讲述故事的作品。这首听起来像一场有激动人心和戏剧性时刻的冒险。旋律随着故事的发展而变化。有时安静，有时响亮而大胆。就像用耳朵而不是眼睛读故事书。"
    }
  },
  {
    id: "burgmuller_grieving",
    composer: { en: "Friedrich Burgmüller", zh: "布格缪勒" },
    title: { en: "Tender Grieving (Douce plainte)", zh: "温柔的悲伤" },
    audioSrc: "/audio/burgmuller_grieving.mp3",
    coverSrc: "/covers/burgmuller_grieving.svg",
    moodTags: ["gentle", "sad", "thoughtful"],
    tempo: "slow",
    reasonForKids: "A gentle, thoughtful piece about feelings.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Friedrich Burgmüller was a German composer who lived a long time ago. He loved writing music that children could learn to play on the piano. He moved to Paris, France and became a famous music teacher. He wrote 25 special pieces called etudes to help young pianists practice. Many children around the world still play his music today.",
      zh: "弗里德里希·布格缪勒是一位生活在很久以前的德国作曲家。他喜欢为孩子们写钢琴曲。他搬到了法国巴黎，成为了一位著名的音乐老师。他写了25首特别的练习曲来帮助年轻的钢琴家练习。今天，世界各地的孩子们仍在弹奏他的音乐。"
    },
    aboutPiece: {
      en: "This gentle piece is about feeling sad and thoughtful. The melody moves slowly with tender, soft notes. It sounds like thinking quietly about someone you miss. The music helps you understand that it is okay to feel sad sometimes. This piece teaches you to express gentle emotions through music.",
      zh: "这首温柔的曲子是关于感到悲伤和沉思。旋律用温柔、轻柔的音符缓慢移动。听起来像在安静地想念某个人。音乐帮助你理解有时感到悲伤是可以的。这首曲子教你通过音乐表达温柔的情感。"
    }
  },
  {
    id: "burgmuller_chatterbox",
    composer: { en: "Friedrich Burgmüller", zh: "布格缪勒" },
    title: { en: "Chatterbox (La babillarde)", zh: "唠叨者" },
    audioSrc: "/audio/burgmuller_chatterbox.mp3",
    coverSrc: "/covers/burgmuller_chatterbox.svg",
    moodTags: ["playful", "chatty", "fun"],
    tempo: "fast",
    reasonForKids: "Fast and chatty, like someone talking excitedly!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Friedrich Burgmüller was a German composer who lived a long time ago. He loved writing music that children could learn to play on the piano. He moved to Paris, France and became a famous music teacher. He wrote 25 special pieces called etudes to help young pianists practice. Many children around the world still play his music today.",
      zh: "弗里德里希·布格缪勒是一位生活在很久以前的德国作曲家。他喜欢为孩子们写钢琴曲。他搬到了法国巴黎，成为了一位著名的音乐老师。他写了25首特别的练习曲来帮助年轻的钢琴家练习。今天，世界各地的孩子们仍在弹奏他的音乐。"
    },
    aboutPiece: {
      en: "Chatterbox is a fun, fast piece about someone who talks a lot. The notes come quickly, one after another, like excited chattering. You can imagine someone telling a story with great enthusiasm. The music bounces along with playful energy. This piece helps you practice playing fast, even notes.",
      zh: "《唠叨者》是一首关于说话很多的人的有趣快速曲子。音符一个接一个快速出现，像兴奋的喋喋不休。你可以想象有人非常热情地讲故事。音乐带着顽皮的能量跳跃着。这首曲子帮助你练习弹奏快速、均匀的音符。"
    }
  },
  {
    id: "burgmuller_discomfort",
    composer: { en: "Friedrich Burgmüller", zh: "布格缪勒" },
    title: { en: "Discomfort (Inquiétude)", zh: "不安" },
    audioSrc: "/audio/burgmuller_discomfort.mp3",
    coverSrc: "/covers/burgmuller_discomfort.svg",
    moodTags: ["restless", "anxious", "emotional"],
    tempo: "medium",
    reasonForKids: "A piece that captures that restless feeling.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Friedrich Burgmüller was a German composer who lived a long time ago. He loved writing music that children could learn to play on the piano. He moved to Paris, France and became a famous music teacher. He wrote 25 special pieces called etudes to help young pianists practice. Many children around the world still play his music today.",
      zh: "弗里德里希·布格缪勒是一位生活在很久以前的德国作曲家。他喜欢为孩子们写钢琴曲。他搬到了法国巴黎，成为了一位著名的音乐老师。他写了25首特别的练习曲来帮助年轻的钢琴家练习。今天，世界各地的孩子们仍在弹奏他的音乐。"
    },
    aboutPiece: {
      en: "This piece captures a restless, worried feeling inside. The music sounds a bit nervous and unsettled. The melody moves around as if something is bothering it. It shows how music can express uncomfortable emotions. By the end, the feelings become calmer and more peaceful.",
      zh: "这首曲子捕捉了内心不安、担忧的感觉。音乐听起来有点紧张和不安。旋律四处移动，好像有什么在困扰它。它展示了音乐如何表达不舒服的情感。到最后，感觉变得更平静、更安详。"
    }
  },
  {
    id: "burgmuller_ave_maria",
    composer: { en: "Friedrich Burgmüller", zh: "布格缪勒" },
    title: { en: "Ave Maria", zh: "圣母颂" },
    audioSrc: "/audio/burgmuller_ave_maria.mp3",
    coverSrc: "/covers/burgmuller_ave_maria.svg",
    moodTags: ["peaceful", "reverent", "beautiful"],
    tempo: "slow",
    reasonForKids: "A peaceful, beautiful prayer in music.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Friedrich Burgmüller was a German composer who lived a long time ago. He loved writing music that children could learn to play on the piano. He moved to Paris, France and became a famous music teacher. He wrote 25 special pieces called etudes to help young pianists practice. Many children around the world still play his music today.",
      zh: "弗里德里希·布格缪勒是一位生活在很久以前的德国作曲家。他喜欢为孩子们写钢琴曲。他搬到了法国巴黎，成为了一位著名的音乐老师。他写了25首特别的练习曲来帮助年轻的钢琴家练习。今天，世界各地的孩子们仍在弹奏他的音乐。"
    },
    aboutPiece: {
      en: "Ave Maria is a beautiful, peaceful prayer set to music. The melody is calm and reverent, like being in a quiet church. The notes flow gently like soft candlelight. It sounds pure and heavenly, bringing feelings of peace. This piece shows how music can be used for reflection and prayer.",
      zh: "《圣母颂》是一首美丽、宁静的祈祷音乐。旋律平静虔诚，像在安静的教堂里。音符像柔和的烛光一样轻柔流淌。它听起来纯洁而神圣，带来平静的感觉。这首曲子展示了音乐如何用于反思和祈祷。"
    }
  },
  {
    id: "burgmuller_tarantella",
    composer: { en: "Friedrich Burgmüller", zh: "布格缪勒" },
    title: { en: "Tarantella", zh: "塔兰泰拉舞曲" },
    audioSrc: "/audio/burgmuller_tarantella.mp3",
    coverSrc: "/covers/burgmuller_tarantella.svg",
    moodTags: ["exciting", "dancing", "fast"],
    tempo: "fast",
    reasonForKids: "A fast, exciting Italian dance!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Friedrich Burgmüller was a German composer who lived a long time ago. He loved writing music that children could learn to play on the piano. He moved to Paris, France and became a famous music teacher. He wrote 25 special pieces called etudes to help young pianists practice. Many children around the world still play his music today.",
      zh: "弗里德里希·布格缪勒是一位生活在很久以前的德国作曲家。他喜欢为孩子们写钢琴曲。他搬到了法国巴黎，成为了一位著名的音乐老师。他写了25首特别的练习曲来帮助年轻的钢琴家练习。今天，世界各地的孩子们仍在弹奏他的音乐。"
    },
    aboutPiece: {
      en: "Tarantella is an exciting Italian dance that goes very fast. The music spins and whirls with incredible energy. You can imagine dancers jumping and turning in circles. The rhythm is exciting and makes you want to move your feet. This piece is thrilling to play and listen to.",
      zh: "《塔兰泰拉舞曲》是一首节奏非常快的意大利舞曲。音乐带着难以置信的能量旋转。你可以想象舞者跳跃和转圈。节奏令人兴奋，让你想动动脚。这首曲子演奏和聆听都很刺激。"
    }
  },
  {
    id: "burgmuller_angel_voices",
    composer: { en: "Friedrich Burgmüller", zh: "布格缪勒" },
    title: { en: "Angel Voices (Harmonie des anges)", zh: "天使之声" },
    audioSrc: "/audio/burgmuller_angel_voices.mp3",
    coverSrc: "/covers/burgmuller_angel_voices.svg",
    moodTags: ["heavenly", "peaceful", "beautiful"],
    tempo: "slow",
    reasonForKids: "Beautiful and peaceful, like angels singing.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Friedrich Burgmüller was a German composer who lived a long time ago. He loved writing music that children could learn to play on the piano. He moved to Paris, France and became a famous music teacher. He wrote 25 special pieces called etudes to help young pianists practice. Many children around the world still play his music today.",
      zh: "弗里德里希·布格缪勒是一位生活在很久以前的德国作曲家。他喜欢为孩子们写钢琴曲。他搬到了法国巴黎，成为了一位著名的音乐老师。他写了25首特别的练习曲来帮助年轻的钢琴家练习。今天，世界各地的孩子们仍在弹奏他的音乐。"
    },
    aboutPiece: {
      en: "This heavenly piece sounds like angels singing high above. The melody floats gently through the air like soft clouds. The music sparkles with pure, beautiful notes. It sounds peaceful and magical, like a dream. This piece helps you play with a light, delicate touch.",
      zh: "这首天籁般的曲子听起来像天使在高处歌唱。旋律像柔软的云彩一样轻柔地飘浮在空中。音乐闪烁着纯净美丽的音符。它听起来平静而神奇，像一个梦。这首曲子帮助你用轻盈、细腻的触感演奏。"
    }
  },
  {
    id: "burgmuller_barcarolle",
    composer: { en: "Friedrich Burgmüller", zh: "布格缪勒" },
    title: { en: "Barcarolle (Gondoliers' Song)", zh: "船歌" },
    audioSrc: "/audio/burgmuller_barcarolle.mp3",
    coverSrc: "/covers/burgmuller_barcarolle.svg",
    moodTags: ["flowing", "peaceful", "water"],
    tempo: "slow",
    reasonForKids: "A peaceful boat song, like floating on gentle waves.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Friedrich Burgmüller was a German composer who lived a long time ago. He loved writing music that children could learn to play on the piano. He moved to Paris, France and became a famous music teacher. He wrote 25 special pieces called etudes to help young pianists practice. Many children around the world still play his music today.",
      zh: "弗里德里希·布格缪勒是一位生活在很久以前的德国作曲家。他喜欢为孩子们写钢琴曲。他搬到了法国巴黎，成为了一位著名的音乐老师。他写了25首特别的练习曲来帮助年轻的钢琴家练习。今天，世界各地的孩子们仍在弹奏他的音乐。"
    },
    aboutPiece: {
      en: "A Barcarolle is a song sung by boat rowers in Venice, Italy. This piece rocks gently like a boat floating on calm water. The melody sways back and forth in a peaceful rhythm. You can imagine gliding through canals under the moonlight. It is a dreamy, romantic piece about floating on water.",
      zh: "《船歌》是意大利威尼斯划船人唱的歌。这首曲子像漂浮在平静水面上的船一样轻轻摇摆。旋律以宁静的节奏来回摇摆。你可以想象在月光下滑过运河。这是一首关于漂浮在水上的梦幻浪漫作品。"
    }
  },
  {
    id: "burgmuller_return",
    composer: { en: "Friedrich Burgmüller", zh: "布格缪勒" },
    title: { en: "The Return (Le retour)", zh: "归来" },
    audioSrc: "/audio/burgmuller_return.mp3",
    coverSrc: "/covers/burgmuller_return.svg",
    moodTags: ["joyful", "excited", "happy"],
    tempo: "fast",
    reasonForKids: "A happy song about coming back home!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Friedrich Burgmüller was a German composer who lived a long time ago. He loved writing music that children could learn to play on the piano. He moved to Paris, France and became a famous music teacher. He wrote 25 special pieces called etudes to help young pianists practice. Many children around the world still play his music today.",
      zh: "弗里德里希·布格缪勒是一位生活在很久以前的德国作曲家。他喜欢为孩子们写钢琴曲。他搬到了法国巴黎，成为了一位著名的音乐老师。他写了25首特别的练习曲来帮助年轻的钢琴家练习。今天，世界各地的孩子们仍在弹奏他的音乐。"
    },
    aboutPiece: {
      en: "The Return is a joyful piece about coming back home. The music sounds happy and excited, like seeing your family after a trip. The melody bounces along with enthusiasm and energy. It feels like running home with open arms. This piece expresses the joy of being reunited with loved ones.",
      zh: "《归来》是一首关于回家的欢乐曲子。音乐听起来快乐而兴奋，像旅行后见到家人一样。旋律充满热情和活力地跳跃着。感觉像张开双臂跑回家。这首曲子表达了与亲人团聚的喜悦。"
    }
  },
  {
    id: "burgmuller_swallow",
    composer: { en: "Friedrich Burgmüller", zh: "布格缪勒" },
    title: { en: "The Swallow (L'hirondelle)", zh: "燕子" },
    audioSrc: "/audio/burgmuller_swallow.mp3",
    coverSrc: "/covers/burgmuller_swallow.svg",
    moodTags: ["light", "flying", "graceful"],
    tempo: "fast",
    reasonForKids: "Quick and light, like a swallow flying through the air!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Friedrich Burgmüller was a German composer who lived a long time ago. He loved writing music that children could learn to play on the piano. He moved to Paris, France and became a famous music teacher. He wrote 25 special pieces called etudes to help young pianists practice. Many children around the world still play his music today.",
      zh: "弗里德里希·布格缪勒是一位生活在很久以前的德国作曲家。他喜欢为孩子们写钢琴曲。他搬到了法国巴黎，成为了一位著名的音乐老师。他写了25首特别的练习曲来帮助年轻的钢琴家练习。今天，世界各地的孩子们仍在弹奏他的音乐。"
    },
    aboutPiece: {
      en: "This piece is about a swallow bird flying swiftly through the sky. The music is quick and light, like wings fluttering in the wind. The melody darts up and down like a bird swooping and soaring. You can imagine the freedom of flying through the air. It is an exciting piece that captures the joy of flight.",
      zh: "这首曲子是关于一只燕子在天空中快速飞翔。音乐快速而轻盈，像翅膀在风中拍打。旋律像鸟俯冲和翱翔一样上下飞舞。你可以想象在空中飞翔的自由。这是一首捕捉飞行乐趣的激动人心的作品。"
    }
  },
  {
    id: "burgmuller_knight",
    composer: { en: "Friedrich Burgmüller", zh: "布格缪勒" },
    title: { en: "The Knight Errant (Le chevalier errant)", zh: "游侠骑士" },
    audioSrc: "/audio/burgmuller_knight.mp3",
    coverSrc: "/covers/burgmuller_knight.svg",
    moodTags: ["bold", "adventurous", "heroic"],
    tempo: "fast",
    reasonForKids: "A bold adventure of a brave knight!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Friedrich Burgmüller was a German composer who lived a long time ago. He loved writing music that children could learn to play on the piano. He moved to Paris, France and became a famous music teacher. He wrote 25 special pieces called etudes to help young pianists practice. Many children around the world still play his music today.",
      zh: "弗里德里希·布格缪勒是一位生活在很久以前的德国作曲家。他喜欢为孩子们写钢琴曲。他搬到了法国巴黎，成为了一位著名的音乐老师。他写了25首特别的练习曲来帮助年轻的钢琴家练习。今天，世界各地的孩子们仍在弹奏他的音乐。"
    },
    aboutPiece: {
      en: "This bold piece tells the story of a brave knight on an adventure. The music sounds heroic and courageous, like riding on a noble horse. The melody is strong and determined, facing any challenge ahead. You can imagine a knight in shining armor on a quest. It is an exciting piece about bravery and adventure.",
      zh: "这首大胆的曲子讲述了一个勇敢骑士冒险的故事。音乐听起来英勇无畏，像骑着高贵的马。旋律坚强而坚定，面对前方的任何挑战。你可以想象一个穿着闪亮盔甲的骑士在执行任务。这是一首关于勇敢和冒险的激动人心的作品。"
    }
  },

  // ============ SCHUMANN ALBUM FOR THE YOUNG OP.68 - 25 PIECES (Marco Tezza) ============
  {
    id: "schumann_melodie",
    composer: { en: "Robert Schumann", zh: "舒曼" },
    title: { en: "Melody (Melodie)", zh: "旋律" },
    audioSrc: "/audio/schumann_melodie.mp3",
    coverSrc: "/covers/schumann_melodie.svg",
    moodTags: ["sweet", "simple", "singing"],
    tempo: "medium",
    reasonForKids: "A sweet, simple melody that's easy to hum along to.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Robert Schumann was a German composer who loved music from when he was very young. He married a famous piano player named Clara, and they had many children. He wrote a special book of piano pieces just for young people called Album for the Young. He wanted children to have beautiful music to play and enjoy. His music tells little stories that you can imagine while you listen.",
      zh: "罗伯特·舒曼是一位从小就热爱音乐的德国作曲家。他娶了一位著名的钢琴家克拉拉，他们有很多孩子。他专门为年轻人写了一本钢琴曲集，叫做《青年曲集》。他希望孩子们有美丽的音乐可以演奏和欣赏。他的音乐讲述着你可以边听边想象的小故事。"
    },
    aboutPiece: {
      en: "Melody is a sweet, singing piece that opens the Album for the Young. The tune is simple and beautiful, easy to hum along with. It flows gently like a song without words. Schumann wrote it to be the first piece young pianists learn from this book. It teaches you that even simple music can be very beautiful.",
      zh: "《旋律》是一首甜美、歌唱般的曲子，打开了《青年曲集》。曲调简单而美丽，容易跟着哼唱。它像无词歌一样轻柔流淌。舒曼把它写成年轻钢琴家从这本书学习的第一首曲子。它教你即使简单的音乐也可以非常美丽。"
    }
  },
  {
    id: "schumann_soldiers_march",
    composer: { en: "Robert Schumann", zh: "舒曼" },
    title: { en: "Soldier's March (Soldatenmarsch)", zh: "士兵进行曲" },
    audioSrc: "/audio/schumann_soldiers_march.mp3",
    coverSrc: "/covers/schumann_soldiers_march.svg",
    moodTags: ["marching", "playful", "bold"],
    tempo: "medium",
    reasonForKids: "March along like a toy soldier on parade!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Robert Schumann was a German composer who loved music from when he was very young. He married a famous piano player named Clara, and they had many children. He wrote a special book of piano pieces just for young people called Album for the Young. He wanted children to have beautiful music to play and enjoy. His music tells little stories that you can imagine while you listen.",
      zh: "罗伯特·舒曼是一位从小就热爱音乐的德国作曲家。他娶了一位著名的钢琴家克拉拉，他们有很多孩子。他专门为年轻人写了一本钢琴曲集，叫做《青年曲集》。他希望孩子们有美丽的音乐可以演奏和欣赏。他的音乐讲述着你可以边听边想象的小故事。"
    },
    aboutPiece: {
      en: "This playful march sounds like toy soldiers parading. The music is bold and proud, with a steady marching beat. You can imagine little wooden soldiers marching in a row. The piece is short but full of energy and fun. It is a favorite piece for children learning piano.",
      zh: "这首顽皮的进行曲听起来像玩具士兵在游行。音乐大胆而自豪，有稳定的行进节拍。你可以想象小木偶士兵排成一排行进。这首曲子虽短但充满活力和乐趣。这是孩子们学习钢琴时最喜欢的曲子之一。"
    }
  },
  {
    id: "schumann_humming_song",
    composer: { en: "Robert Schumann", zh: "舒曼" },
    title: { en: "Humming Song (Trällerliedchen)", zh: "哼唱曲" },
    audioSrc: "/audio/schumann_humming_song.mp3",
    coverSrc: "/covers/schumann_humming_song.svg",
    moodTags: ["gentle", "sweet", "calm"],
    tempo: "slow",
    reasonForKids: "Like humming a little tune while playing.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Robert Schumann was a German composer who loved music from when he was very young. He married a famous piano player named Clara, and they had many children. He wrote a special book of piano pieces just for young people called Album for the Young. He wanted children to have beautiful music to play and enjoy. His music tells little stories that you can imagine while you listen.",
      zh: "罗伯特·舒曼是一位从小就热爱音乐的德国作曲家。他娶了一位著名的钢琴家克拉拉，他们有很多孩子。他专门为年轻人写了一本钢琴曲集，叫做《青年曲集》。他希望孩子们有美丽的音乐可以演奏和欣赏。他的音乐讲述着你可以边听边想象的小故事。"
    },
    aboutPiece: {
      en: "This gentle piece sounds like humming a quiet tune to yourself. The melody is soft and peaceful, perfect for a lazy afternoon. It feels like daydreaming while looking out a window. The music is simple but full of warm feelings. Schumann wrote it thinking of children at play.",
      zh: "这首温柔的曲子听起来像在自己哼唱一首安静的曲调。旋律柔和平静，非常适合慵懒的下午。感觉像望着窗外做白日梦。音乐简单但充满温暖的感觉。舒曼写这首曲子时想着正在玩耍的孩子们。"
    }
  },
  {
    id: "schumann_chorale",
    composer: { en: "Robert Schumann", zh: "舒曼" },
    title: { en: "A Chorale (Ein Choral)", zh: "圣歌" },
    audioSrc: "/audio/schumann_chorale.mp3",
    coverSrc: "/covers/schumann_chorale.svg",
    moodTags: ["peaceful", "reverent", "calm"],
    tempo: "slow",
    reasonForKids: "A peaceful, reverent piece like a gentle hymn.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Robert Schumann was a German composer who loved music from when he was very young. He married a famous piano player named Clara, and they had many children. He wrote a special book of piano pieces just for young people called Album for the Young. He wanted children to have beautiful music to play and enjoy. His music tells little stories that you can imagine while you listen.",
      zh: "罗伯特·舒曼是一位从小就热爱音乐的德国作曲家。他娶了一位著名的钢琴家克拉拉，他们有很多孩子。他专门为年轻人写了一本钢琴曲集，叫做《青年曲集》。他希望孩子们有美丽的音乐可以演奏和欣赏。他的音乐讲述着你可以边听边想象的小故事。"
    },
    aboutPiece: {
      en: "A Chorale is a hymn sung in church with many voices. This piece sounds calm and reverent, like a peaceful prayer. The notes move together in harmony, like people singing as one. It teaches you to play slowly and listen to how notes blend. It brings feelings of peace and reflection.",
      zh: "《圣歌》是在教堂里多声部合唱的赞美诗。这首曲子听起来平静虔诚，像一个宁静的祈祷。音符和谐地一起移动，像人们齐声歌唱。它教你慢慢演奏并聆听音符如何融合。它带来平静和沉思的感觉。"
    }
  },
  {
    id: "schumann_little_piece",
    composer: { en: "Robert Schumann", zh: "舒曼" },
    title: { en: "Little Piece (Stückchen)", zh: "小曲" },
    audioSrc: "/audio/schumann_little_piece.mp3",
    coverSrc: "/covers/schumann_little_piece.svg",
    moodTags: ["sweet", "simple", "gentle"],
    tempo: "medium",
    reasonForKids: "A sweet little piece perfect for little ears.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Robert Schumann was a German composer who loved music from when he was very young. He married a famous piano player named Clara, and they had many children. He wrote a special book of piano pieces just for young people called Album for the Young. He wanted children to have beautiful music to play and enjoy. His music tells little stories that you can imagine while you listen.",
      zh: "罗伯特·舒曼是一位从小就热爱音乐的德国作曲家。他娶了一位著名的钢琴家克拉拉，他们有很多孩子。他专门为年轻人写了一本钢琴曲集，叫做《青年曲集》。他希望孩子们有美丽的音乐可以演奏和欣赏。他的音乐讲述着你可以边听边想象的小故事。"
    },
    aboutPiece: {
      en: "Little Piece is short and sweet, perfect for small hands. The melody is gentle and easy to follow along. It sounds like a tiny musical story being told. Schumann made this piece simple so young children could enjoy playing it. Even though it is small, it is full of charm.",
      zh: "《小曲》短小甜美，非常适合小手演奏。旋律温柔，容易跟随。听起来像在讲述一个小小的音乐故事。舒曼把这首曲子写得简单，这样小孩子们可以享受演奏。虽然它很小，但充满魅力。"
    }
  },
  {
    id: "schumann_poor_orphan",
    composer: { en: "Robert Schumann", zh: "舒曼" },
    title: { en: "Poor Orphan Child (Armes Waisenkind)", zh: "可怜的孤儿" },
    audioSrc: "/audio/schumann_poor_orphan.mp3",
    coverSrc: "/covers/schumann_poor_orphan.svg",
    moodTags: ["gentle", "sad", "tender"],
    tempo: "slow",
    reasonForKids: "A gentle, tender piece about compassion.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Robert Schumann was a German composer who loved music from when he was very young. He married a famous piano player named Clara, and they had many children. He wrote a special book of piano pieces just for young people called Album for the Young. He wanted children to have beautiful music to play and enjoy. His music tells little stories that you can imagine while you listen.",
      zh: "罗伯特·舒曼是一位从小就热爱音乐的德国作曲家。他娶了一位著名的钢琴家克拉拉，他们有很多孩子。他专门为年轻人写了一本钢琴曲集，叫做《青年曲集》。他希望孩子们有美丽的音乐可以演奏和欣赏。他的音乐讲述着你可以边听边想象的小故事。"
    },
    aboutPiece: {
      en: "This tender piece tells the story of a child who feels lonely and sad. The melody is gentle but carries a feeling of sadness. It teaches us to think about others who might be feeling alone. The music is soft and moves slowly with care. It shows how music can express deep feelings.",
      zh: "这首温柔的曲子讲述了一个感到孤独和悲伤的孩子的故事。旋律温柔但带着一种悲伤的感觉。它教我们想想那些可能感到孤独的人。音乐柔和，小心翼翼地缓慢移动。它展示了音乐如何表达深刻的情感。"
    }
  },
  {
    id: "schumann_hunting_song",
    composer: { en: "Robert Schumann", zh: "舒曼" },
    title: { en: "Hunting Song (Jägerliedchen)", zh: "猎人之歌" },
    audioSrc: "/audio/schumann_hunting_song.mp3",
    coverSrc: "/covers/schumann_hunting_song.svg",
    moodTags: ["energetic", "outdoors", "exciting"],
    tempo: "fast",
    reasonForKids: "An energetic song about outdoor adventures!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Robert Schumann was a German composer who loved music from when he was very young. He married a famous piano player named Clara, and they had many children. He wrote a special book of piano pieces just for young people called Album for the Young. He wanted children to have beautiful music to play and enjoy. His music tells little stories that you can imagine while you listen.",
      zh: "罗伯特·舒曼是一位从小就热爱音乐的德国作曲家。他娶了一位著名的钢琴家克拉拉，他们有很多孩子。他专门为年轻人写了一本钢琴曲集，叫做《青年曲集》。他希望孩子们有美丽的音乐可以演奏和欣赏。他的音乐讲述着你可以边听边想象的小故事。"
    },
    aboutPiece: {
      en: "This exciting piece sounds like going on a hunt in the forest. The music has a bold, outdoor feeling with strong rhythms. You can imagine horses galloping and horns blowing in the woods. The melody is energetic and full of adventure. It is a thrilling piece that makes you feel brave.",
      zh: "这首激动人心的曲子听起来像在森林里打猎。音乐有一种大胆的户外感觉，节奏强劲。你可以想象马在奔驰，号角在森林里吹响。旋律充满活力和冒险精神。这是一首让你感到勇敢的刺激作品。"
    }
  },
  {
    id: "schumann_wild_rider",
    composer: { en: "Robert Schumann", zh: "舒曼" },
    title: { en: "The Wild Rider (Wilder Reiter)", zh: "骑士" },
    audioSrc: "/audio/schumann_wild_rider.mp3",
    coverSrc: "/covers/schumann_wild_rider.svg",
    moodTags: ["energetic", "playful", "exciting"],
    tempo: "fast",
    reasonForKids: "Galloping along like riding a little horse!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Robert Schumann was a German composer who loved music from when he was very young. He married a famous piano player named Clara, and they had many children. He wrote a special book of piano pieces just for young people called Album for the Young. He wanted children to have beautiful music to play and enjoy. His music tells little stories that you can imagine while you listen.",
      zh: "罗伯特·舒曼是一位从小就热爱音乐的德国作曲家。他娶了一位著名的钢琴家克拉拉，他们有很多孩子。他专门为年轻人写了一本钢琴曲集，叫做《青年曲集》。他希望孩子们有美丽的音乐可以演奏和欣赏。他的音乐讲述着你可以边听边想象的小故事。"
    },
    aboutPiece: {
      en: "The Wild Rider is one of the most famous pieces in the Album for the Young. It sounds like a horse galloping fast across the fields. The music is exciting with its bouncing, rhythmic pattern. You can feel the wind in your hair as you play it. This piece is a favorite for young pianists everywhere.",
      zh: "《骑士》是《青年曲集》中最著名的曲子之一。听起来像一匹马在田野上快速奔驰。音乐因其跳跃的节奏模式而令人兴奋。当你演奏它时，你可以感觉到风吹过头发。这首曲子是世界各地年轻钢琴家的最爱。"
    }
  },
  {
    id: "schumann_for_little_ones",
    composer: { en: "Robert Schumann", zh: "舒曼" },
    title: { en: "For Very Little Ones (Für ganz Kleine)", zh: "给小小孩" },
    audioSrc: "/audio/schumann_for_little_ones.mp3",
    coverSrc: "/covers/schumann_for_little_ones.svg",
    moodTags: ["gentle", "sweet", "simple"],
    tempo: "slow",
    reasonForKids: "Schumann wrote this especially for very young children!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Robert Schumann was a German composer who loved music from when he was very young. He married a famous piano player named Clara, and they had many children. He wrote a special book of piano pieces just for young people called Album for the Young. He wanted children to have beautiful music to play and enjoy. His music tells little stories that you can imagine while you listen.",
      zh: "罗伯特·舒曼是一位从小就热爱音乐的德国作曲家。他娶了一位著名的钢琴家克拉拉，他们有很多孩子。他专门为年轻人写了一本钢琴曲集，叫做《青年曲集》。他希望孩子们有美丽的音乐可以演奏和欣赏。他的音乐讲述着你可以边听边想象的小故事。"
    },
    aboutPiece: {
      en: "Schumann wrote this piece especially for very young children. The melody is simple and sweet, easy for small fingers to play. It sounds like a gentle lullaby or a soft hug. The notes move slowly so little ones can follow along. It is a perfect first piece for tiny pianists.",
      zh: "舒曼特别为非常年幼的孩子写了这首曲子。旋律简单甜美，小手指容易弹奏。听起来像温柔的摇篮曲或柔软的拥抱。音符移动缓慢，让小朋友们可以跟上。这是小钢琴家们完美的入门曲目。"
    }
  },
  {
    id: "schumann_dolls_lullaby",
    composer: { en: "Robert Schumann", zh: "舒曼" },
    title: { en: "Doll's Lullaby (Puppenschlafliedchen)", zh: "洋娃娃的摇篮曲" },
    audioSrc: "/audio/schumann_dolls_lullaby.mp3",
    coverSrc: "/covers/schumann_dolls_lullaby.svg",
    moodTags: ["gentle", "soothing", "sleepy"],
    tempo: "slow",
    reasonForKids: "A sweet lullaby for putting dolls to sleep.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Robert Schumann was a German composer who loved music from when he was very young. He married a famous piano player named Clara, and they had many children. He wrote a special book of piano pieces just for young people called Album for the Young. He wanted children to have beautiful music to play and enjoy. His music tells little stories that you can imagine while you listen.",
      zh: "罗伯特·舒曼是一位从小就热爱音乐的德国作曲家。他娶了一位著名的钢琴家克拉拉，他们有很多孩子。他专门为年轻人写了一本钢琴曲集，叫做《青年曲集》。他希望孩子们有美丽的音乐可以演奏和欣赏。他的音乐讲述着你可以边听边想象的小故事。"
    },
    aboutPiece: {
      en: "This sweet piece is a lullaby for putting a doll to sleep. The melody is soft and gentle, rocking back and forth. You can imagine holding a doll and singing it to sleep. The music is quiet and peaceful, perfect for bedtime. Schumann wrote this thinking of his own children playing.",
      zh: "这首甜美的曲子是为哄洋娃娃入睡的摇篮曲。旋律柔和温柔，来回摇摆。你可以想象抱着一个洋娃娃唱它入睡。音乐安静平和，非常适合睡前。舒曼写这首曲子时想着自己的孩子们在玩耍。"
    }
  },
  {
    id: "schumann_canon",
    composer: { en: "Robert Schumann", zh: "舒曼" },
    title: { en: "Canon", zh: "卡农" },
    audioSrc: "/audio/schumann_canon.mp3",
    coverSrc: "/covers/schumann_canon.svg",
    moodTags: ["playful", "clever", "musical"],
    tempo: "medium",
    reasonForKids: "Two melodies chasing each other in a musical game!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Robert Schumann was a German composer who loved music from when he was very young. He married a famous piano player named Clara, and they had many children. He wrote a special book of piano pieces just for young people called Album for the Young. He wanted children to have beautiful music to play and enjoy. His music tells little stories that you can imagine while you listen.",
      zh: "罗伯特·舒曼是一位从小就热爱音乐的德国作曲家。他娶了一位著名的钢琴家克拉拉，他们有很多孩子。他专门为年轻人写了一本钢琴曲集，叫做《青年曲集》。他希望孩子们有美丽的音乐可以演奏和欣赏。他的音乐讲述着你可以边听边想象的小故事。"
    },
    aboutPiece: {
      en: "A Canon is a special type of music where one melody chases another. It is like playing a musical game of follow the leader. One hand plays a tune, and the other hand copies it a moment later. Listening carefully, you can hear the melodies dance together. This piece teaches you to think about two things at once.",
      zh: "《卡农》是一种特殊类型的音乐，一个旋律追逐另一个。就像玩音乐版的跟随领队游戏。一只手弹奏曲调，另一只手稍后复制它。仔细听，你可以听到旋律一起跳舞。这首曲子教你同时思考两件事。"
    }
  },
  {
    id: "schumann_gondola",
    composer: { en: "Robert Schumann", zh: "舒曼" },
    title: { en: "On the Gondola (Auf der Gondel)", zh: "在贡多拉上" },
    audioSrc: "/audio/schumann_gondola.mp3",
    coverSrc: "/covers/schumann_gondola.svg",
    moodTags: ["flowing", "peaceful", "dreamy"],
    tempo: "slow",
    reasonForKids: "Floating gently on a boat in Venice!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Robert Schumann was a German composer who loved music from when he was very young. He married a famous piano player named Clara, and they had many children. He wrote a special book of piano pieces just for young people called Album for the Young. He wanted children to have beautiful music to play and enjoy. His music tells little stories that you can imagine while you listen.",
      zh: "罗伯特·舒曼是一位从小就热爱音乐的德国作曲家。他娶了一位著名的钢琴家克拉拉，他们有很多孩子。他专门为年轻人写了一本钢琴曲集，叫做《青年曲集》。他希望孩子们有美丽的音乐可以演奏和欣赏。他的音乐讲述着你可以边听边想象的小故事。"
    },
    aboutPiece: {
      en: "This piece takes you on a boat ride through the canals of Venice. The music rocks gently like floating on calm water. You can imagine colorful buildings and bridges passing by. The melody is dreamy and peaceful, like a quiet adventure. It feels like you are gliding through a magical city.",
      zh: "这首曲子带你在威尼斯的运河上乘船旅行。音乐像漂浮在平静的水面上一样轻轻摇晃。你可以想象五颜六色的建筑和桥梁从身边经过。旋律梦幻而宁静，像一次安静的冒险。感觉像你在一个神奇的城市里滑行。"
    }
  },
  {
    id: "schumann_folk_song",
    composer: { en: "Robert Schumann", zh: "舒曼" },
    title: { en: "Folk Song (Volksliedchen)", zh: "民歌" },
    audioSrc: "/audio/schumann_folk_song.mp3",
    coverSrc: "/covers/schumann_folk_song.svg",
    moodTags: ["simple", "cheerful", "folk"],
    tempo: "medium",
    reasonForKids: "A simple, cheerful folk tune to sing along with.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Robert Schumann was a German composer who loved music from when he was very young. He married a famous piano player named Clara, and they had many children. He wrote a special book of piano pieces just for young people called Album for the Young. He wanted children to have beautiful music to play and enjoy. His music tells little stories that you can imagine while you listen.",
      zh: "罗伯特·舒曼是一位从小就热爱音乐的德国作曲家。他娶了一位著名的钢琴家克拉拉，他们有很多孩子。他专门为年轻人写了一本钢琴曲集，叫做《青年曲集》。他希望孩子们有美丽的音乐可以演奏和欣赏。他的音乐讲述着你可以边听边想象的小故事。"
    },
    aboutPiece: {
      en: "Folk Song is a simple tune like songs people sing in villages. The melody is cheerful and easy to remember. It sounds like something your grandparents might have sung long ago. The piece has a warm, friendly feeling like being with family. It teaches you that simple melodies can bring people together.",
      zh: "《民歌》是像人们在村庄里唱的歌一样的简单曲调。旋律欢快，容易记住。听起来像你的祖父母很久以前可能唱过的歌。这首曲子有一种温暖、友好的感觉，像和家人在一起。它教你简单的旋律可以把人们聚在一起。"
    }
  },
  {
    id: "schumann_happy_farmer",
    composer: { en: "Robert Schumann", zh: "舒曼" },
    title: { en: "The Happy Farmer (Fröhlicher Landmann)", zh: "快乐的农夫" },
    audioSrc: "/audio/schumann_happy_farmer.mp3",
    coverSrc: "/covers/schumann_happy_farmer.svg",
    moodTags: ["cheerful", "happy", "bouncy"],
    tempo: "medium",
    reasonForKids: "A cheerful tune about a farmer who loves his work.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Robert Schumann was a German composer who loved music from when he was very young. He married a famous piano player named Clara, and they had many children. He wrote a special book of piano pieces just for young people called Album for the Young. He wanted children to have beautiful music to play and enjoy. His music tells little stories that you can imagine while you listen.",
      zh: "罗伯特·舒曼是一位从小就热爱音乐的德国作曲家。他娶了一位著名的钢琴家克拉拉，他们有很多孩子。他专门为年轻人写了一本钢琴曲集，叫做《青年曲集》。他希望孩子们有美丽的音乐可以演奏和欣赏。他的音乐讲述着你可以边听边想象的小故事。"
    },
    aboutPiece: {
      en: "The Happy Farmer is a cheerful piece about a farmer who loves his work. The music bounces along with a jolly, satisfied feeling. You can imagine a farmer whistling while walking through his fields. The melody is bright and full of contentment. It is one of the most beloved pieces for young pianists.",
      zh: "《快乐的农夫》是一首关于热爱工作的农夫的欢快曲子。音乐带着愉快、满足的感觉跳跃着。你可以想象一个农夫在田野里走着吹口哨。旋律明亮，充满满足感。这是年轻钢琴家最喜爱的曲子之一。"
    }
  },
  {
    id: "schumann_cuckoo_hiding",
    composer: { en: "Robert Schumann", zh: "舒曼" },
    title: { en: "Cuckoo in Hiding (Gukkuk im Versteck)", zh: "躲藏的布谷鸟" },
    audioSrc: "/audio/schumann_cuckoo_hiding.mp3",
    coverSrc: "/covers/schumann_cuckoo_hiding.svg",
    moodTags: ["playful", "fun", "nature"],
    tempo: "medium",
    reasonForKids: "A playful game of hide-and-seek with a cuckoo bird!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Robert Schumann was a German composer who loved music from when he was very young. He married a famous piano player named Clara, and they had many children. He wrote a special book of piano pieces just for young people called Album for the Young. He wanted children to have beautiful music to play and enjoy. His music tells little stories that you can imagine while you listen.",
      zh: "罗伯特·舒曼是一位从小就热爱音乐的德国作曲家。他娶了一位著名的钢琴家克拉拉，他们有很多孩子。他专门为年轻人写了一本钢琴曲集，叫做《青年曲集》。他希望孩子们有美丽的音乐可以演奏和欣赏。他的音乐讲述着你可以边听边想象的小故事。"
    },
    aboutPiece: {
      en: "This playful piece is about a cuckoo bird playing hide and seek. The melody sounds like a bird call appearing and disappearing. You can imagine looking around trying to find where the bird is hiding. The music is fun and a bit mysterious. It teaches you to listen for different sounds in music.",
      zh: "这首顽皮的曲子是关于一只布谷鸟玩捉迷藏。旋律听起来像鸟叫声出现和消失。你可以想象四处张望，试图找到鸟藏在哪里。音乐有趣且有点神秘。它教你在音乐中聆听不同的声音。"
    }
  },
  {
    id: "schumann_sicilienne",
    composer: { en: "Robert Schumann", zh: "舒曼" },
    title: { en: "Sicilienne (Sicilianisch)", zh: "西西里舞曲" },
    audioSrc: "/audio/schumann_sicilienne.mp3",
    coverSrc: "/covers/schumann_sicilienne.svg",
    moodTags: ["gentle", "flowing", "graceful"],
    tempo: "medium",
    reasonForKids: "A gentle dance that sways like waves on the sea.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Robert Schumann was a German composer who loved music from when he was very young. He married a famous piano player named Clara, and they had many children. He wrote a special book of piano pieces just for young people called Album for the Young. He wanted children to have beautiful music to play and enjoy. His music tells little stories that you can imagine while you listen.",
      zh: "罗伯特·舒曼是一位从小就热爱音乐的德国作曲家。他娶了一位著名的钢琴家克拉拉，他们有很多孩子。他专门为年轻人写了一本钢琴曲集，叫做《青年曲集》。他希望孩子们有美丽的音乐可以演奏和欣赏。他的音乐讲述着你可以边听边想象的小故事。"
    },
    aboutPiece: {
      en: "Sicilienne is a gentle dance that comes from the island of Sicily in Italy. The music sways with a rocking rhythm like waves on the sea. The melody is peaceful and flows smoothly. You can imagine a calm evening by the Mediterranean Sea. This piece teaches you to play with a lilting, swaying feeling.",
      zh: "《西西里舞曲》是一首来自意大利西西里岛的温柔舞曲。音乐像海浪一样摇摆着。旋律平和，流畅地流动。你可以想象在地中海边平静的夜晚。这首曲子教你用轻快、摇摆的感觉演奏。"
    }
  },
  {
    id: "schumann_knecht_ruprecht",
    composer: { en: "Robert Schumann", zh: "舒曼" },
    title: { en: "Knecht Ruprecht", zh: "克内希特·鲁普雷希特" },
    audioSrc: "/audio/schumann_knecht_ruprecht.mp3",
    coverSrc: "/covers/schumann_knecht_ruprecht.svg",
    moodTags: ["bold", "dramatic", "exciting"],
    tempo: "fast",
    reasonForKids: "A bold piece about a legendary German character!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Robert Schumann was a German composer who loved music from when he was very young. He married a famous piano player named Clara, and they had many children. He wrote a special book of piano pieces just for young people called Album for the Young. He wanted children to have beautiful music to play and enjoy. His music tells little stories that you can imagine while you listen.",
      zh: "罗伯特·舒曼是一位从小就热爱音乐的德国作曲家。他娶了一位著名的钢琴家克拉拉，他们有很多孩子。他专门为年轻人写了一本钢琴曲集，叫做《青年曲集》。他希望孩子们有美丽的音乐可以演奏和欣赏。他的音乐讲述着你可以边听边想象的小故事。"
    },
    aboutPiece: {
      en: "Knecht Ruprecht is a legendary character from German Christmas stories. He is a stern figure who visits children during the holidays. The music is bold and a bit dramatic, like stomping boots. It sounds strong and powerful, maybe a little bit scary. This piece brings German holiday traditions to life through music.",
      zh: "《克内希特·鲁普雷希特》是德国圣诞故事中的传奇人物。他是一个在节日期间拜访孩子们的严肃人物。音乐大胆且有点戏剧性，像踩着靴子走路。听起来强大有力，也许有点可怕。这首曲子通过音乐让德国节日传统栩栩如生。"
    }
  },
  {
    id: "schumann_dear_may",
    composer: { en: "Robert Schumann", zh: "舒曼" },
    title: { en: "May, Dear May (Mai, lieber Mai)", zh: "亲爱的五月" },
    audioSrc: "/audio/schumann_dear_may.mp3",
    coverSrc: "/covers/schumann_dear_may.svg",
    moodTags: ["joyful", "spring", "cheerful"],
    tempo: "medium",
    reasonForKids: "A joyful celebration of springtime!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Robert Schumann was a German composer who loved music from when he was very young. He married a famous piano player named Clara, and they had many children. He wrote a special book of piano pieces just for young people called Album for the Young. He wanted children to have beautiful music to play and enjoy. His music tells little stories that you can imagine while you listen.",
      zh: "罗伯特·舒曼是一位从小就热爱音乐的德国作曲家。他娶了一位著名的钢琴家克拉拉，他们有很多孩子。他专门为年轻人写了一本钢琴曲集，叫做《青年曲集》。他希望孩子们有美丽的音乐可以演奏和欣赏。他的音乐讲述着你可以边听边想象的小故事。"
    },
    aboutPiece: {
      en: "This joyful piece celebrates the beautiful month of May. The music sounds like spring flowers blooming and birds singing. The melody is bright and happy, full of sunshine and warmth. You can imagine dancing in a garden full of flowers. It captures the joy of springtime coming after a long winter.",
      zh: "这首欢乐的曲子庆祝美丽的五月。音乐听起来像春天的花朵绽放和鸟儿歌唱。旋律明亮快乐，充满阳光和温暖。你可以想象在满是鲜花的花园里跳舞。它捕捉了漫长冬天后春天到来的喜悦。"
    }
  },
  {
    id: "schumann_catch_me",
    composer: { en: "Robert Schumann", zh: "舒曼" },
    title: { en: "Catch Me (Haschemann)", zh: "捉迷藏" },
    audioSrc: "/audio/schumann_catch_me.mp3",
    coverSrc: "/covers/schumann_catch_me.svg",
    moodTags: ["playful", "fast", "fun"],
    tempo: "fast",
    reasonForKids: "A playful game of tag in music form!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Robert Schumann was a German composer who loved music from when he was very young. He married a famous piano player named Clara, and they had many children. He wrote a special book of piano pieces just for young people called Album for the Young. He wanted children to have beautiful music to play and enjoy. His music tells little stories that you can imagine while you listen.",
      zh: "罗伯特·舒曼是一位从小就热爱音乐的德国作曲家。他娶了一位著名的钢琴家克拉拉，他们有很多孩子。他专门为年轻人写了一本钢琴曲集，叫做《青年曲集》。他希望孩子们有美丽的音乐可以演奏和欣赏。他的音乐讲述着你可以边听边想象的小故事。"
    },
    aboutPiece: {
      en: "Catch Me is a fast, playful piece about a game of tag. The music runs quickly, as if someone is trying to get away. You can imagine children chasing each other, laughing and running. The melody darts around with lots of energy. This exciting piece will make your fingers dance on the keys.",
      zh: "《捉迷藏》是一首关于捉人游戏的快速、顽皮的曲子。音乐快速奔跑，好像有人在试图逃跑。你可以想象孩子们互相追逐，欢笑着奔跑。旋律充满活力地到处飞舞。这首激动人心的曲子会让你的手指在琴键上跳舞。"
    }
  },
  {
    id: "schumann_little_study",
    composer: { en: "Robert Schumann", zh: "舒曼" },
    title: { en: "Little Study (Kleine Studie)", zh: "小练习曲" },
    audioSrc: "/audio/schumann_little_study.mp3",
    coverSrc: "/covers/schumann_little_study.svg",
    moodTags: ["focused", "determined", "musical"],
    tempo: "medium",
    reasonForKids: "A fun musical exercise for little fingers!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Robert Schumann was a German composer who loved music from when he was very young. He married a famous piano player named Clara, and they had many children. He wrote a special book of piano pieces just for young people called Album for the Young. He wanted children to have beautiful music to play and enjoy. His music tells little stories that you can imagine while you listen.",
      zh: "罗伯特·舒曼是一位从小就热爱音乐的德国作曲家。他娶了一位著名的钢琴家克拉拉，他们有很多孩子。他专门为年轻人写了一本钢琴曲集，叫做《青年曲集》。他希望孩子们有美丽的音乐可以演奏和欣赏。他的音乐讲述着你可以边听边想象的小故事。"
    },
    aboutPiece: {
      en: "Little Study is a fun piece for practicing piano skills. The melody helps you work on moving your fingers smoothly. It sounds musical even though it is meant for practice. Schumann made studying the piano enjoyable with pieces like this. It shows that practicing can be fun, not just work.",
      zh: "《小练习曲》是一首练习钢琴技巧的有趣曲子。旋律帮助你练习平滑地移动手指。尽管它是为练习而作，但听起来仍然很有音乐性。舒曼用这样的曲子使学习钢琴变得愉快。它表明练习可以是有趣的，而不仅仅是工作。"
    }
  },
  {
    id: "schumann_drinking_song",
    composer: { en: "Robert Schumann", zh: "舒曼" },
    title: { en: "A Little Song (Ein Trinklied)", zh: "小调" },
    audioSrc: "/audio/schumann_drinking_song.mp3",
    coverSrc: "/covers/schumann_drinking_song.svg",
    moodTags: ["cheerful", "festive", "jolly"],
    tempo: "medium",
    reasonForKids: "A cheerful, festive little song!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Robert Schumann was a German composer who loved music from when he was very young. He married a famous piano player named Clara, and they had many children. He wrote a special book of piano pieces just for young people called Album for the Young. He wanted children to have beautiful music to play and enjoy. His music tells little stories that you can imagine while you listen.",
      zh: "罗伯特·舒曼是一位从小就热爱音乐的德国作曲家。他娶了一位著名的钢琴家克拉拉，他们有很多孩子。他专门为年轻人写了一本钢琴曲集，叫做《青年曲集》。他希望孩子们有美丽的音乐可以演奏和欣赏。他的音乐讲述着你可以边听边想象的小故事。"
    },
    aboutPiece: {
      en: "This cheerful piece has the feeling of a festive celebration. The melody is jolly and makes you want to sing along. It sounds like a group of happy friends enjoying time together. The music is bright and full of good cheer. Even though it is simple, it brings a smile to your face.",
      zh: "这首欢快的曲子有节日庆祝的感觉。旋律欢乐，让你想跟着唱。听起来像一群快乐的朋友在一起享受时光。音乐明亮，充满欢乐。虽然它很简单，但会让你面带微笑。"
    }
  },
  {
    id: "schumann_lagoon_venice",
    composer: { en: "Robert Schumann", zh: "舒曼" },
    title: { en: "Lagoon in Venice (Lagune in Venedig)", zh: "威尼斯泻湖" },
    audioSrc: "/audio/schumann_lagoon_venice.mp3",
    coverSrc: "/covers/schumann_lagoon_venice.svg",
    moodTags: ["dreamy", "peaceful", "flowing"],
    tempo: "slow",
    reasonForKids: "Dreamy music about the beautiful waters of Venice.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Robert Schumann was a German composer who loved music from when he was very young. He married a famous piano player named Clara, and they had many children. He wrote a special book of piano pieces just for young people called Album for the Young. He wanted children to have beautiful music to play and enjoy. His music tells little stories that you can imagine while you listen.",
      zh: "罗伯特·舒曼是一位从小就热爱音乐的德国作曲家。他娶了一位著名的钢琴家克拉拉，他们有很多孩子。他专门为年轻人写了一本钢琴曲集，叫做《青年曲集》。他希望孩子们有美丽的音乐可以演奏和欣赏。他的音乐讲述着你可以边听边想象的小故事。"
    },
    aboutPiece: {
      en: "This dreamy piece takes you to the lagoon in Venice, Italy. The music is peaceful and floats gently like water. You can imagine boats and reflections on the calm lagoon. The melody is beautiful and makes you feel relaxed. It is like taking a peaceful trip to a magical place.",
      zh: "这首梦幻的曲子带你去意大利威尼斯的泻湖。音乐平和，像水一样轻轻漂浮。你可以想象船和平静泻湖上的倒影。旋律美丽，让你感到放松。就像去一个神奇的地方进行一次宁静的旅行。"
    }
  },
  {
    id: "schumann_spring_song",
    composer: { en: "Robert Schumann", zh: "舒曼" },
    title: { en: "Spring Song (Frühlingsgesang)", zh: "春之歌" },
    audioSrc: "/audio/schumann_spring_song.mp3",
    coverSrc: "/covers/schumann_spring_song.svg",
    moodTags: ["joyful", "bright", "nature"],
    tempo: "medium",
    reasonForKids: "A happy song celebrating spring flowers and sunshine!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Robert Schumann was a German composer who loved music from when he was very young. He married a famous piano player named Clara, and they had many children. He wrote a special book of piano pieces just for young people called Album for the Young. He wanted children to have beautiful music to play and enjoy. His music tells little stories that you can imagine while you listen.",
      zh: "罗伯特·舒曼是一位从小就热爱音乐的德国作曲家。他娶了一位著名的钢琴家克拉拉，他们有很多孩子。他专门为年轻人写了一本钢琴曲集，叫做《青年曲集》。他希望孩子们有美丽的音乐可以演奏和欣赏。他的音乐讲述着你可以边听边想象的小故事。"
    },
    aboutPiece: {
      en: "Spring Song celebrates the arrival of warm weather and new life. The music sounds happy and bright like flowers blooming everywhere. You can hear the joy of birds returning and sunshine warming the earth. The melody dances with excitement about spring coming. It makes you feel hopeful and full of energy.",
      zh: "《春之歌》庆祝温暖天气和新生命的到来。音乐听起来快乐明亮，像到处绽放的花朵。你可以听到鸟儿归来和阳光温暖大地的喜悦。旋律因春天的到来而兴奋地跳舞。它让你感到充满希望和活力。"
    }
  },
  {
    id: "schumann_first_loss",
    composer: { en: "Robert Schumann", zh: "舒曼" },
    title: { en: "First Loss (Erster Verlust)", zh: "初次的悲伤" },
    audioSrc: "/audio/schumann_first_loss.mp3",
    coverSrc: "/covers/schumann_first_loss.svg",
    moodTags: ["gentle", "thoughtful", "tender"],
    tempo: "slow",
    reasonForKids: "A gentle, thoughtful melody about small sad feelings.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Robert Schumann was a German composer who loved music from when he was very young. He married a famous piano player named Clara, and they had many children. He wrote a special book of piano pieces just for young people called Album for the Young. He wanted children to have beautiful music to play and enjoy. His music tells little stories that you can imagine while you listen.",
      zh: "罗伯特·舒曼是一位从小就热爱音乐的德国作曲家。他娶了一位著名的钢琴家克拉拉，他们有很多孩子。他专门为年轻人写了一本钢琴曲集，叫做《青年曲集》。他希望孩子们有美丽的音乐可以演奏和欣赏。他的音乐讲述着你可以边听边想象的小故事。"
    },
    aboutPiece: {
      en: "This gentle piece is about feeling sad for the first time. The melody is tender and moves slowly with care. It sounds like someone feeling a new, difficult emotion. Schumann wanted children to understand that sad feelings are part of life. The music is touching but also comforting.",
      zh: "这首温柔的曲子是关于第一次感到悲伤。旋律温柔，小心翼翼地缓慢移动。听起来像有人正在经历一种新的、困难的情感。舒曼希望孩子们明白悲伤的感觉是生活的一部分。音乐触动人心但也令人安慰。"
    }
  },
  {
    id: "schumann_harvest_song",
    composer: { en: "Robert Schumann", zh: "舒曼" },
    title: { en: "Harvest Song (Schnitterliedchen)", zh: "收割者之歌" },
    audioSrc: "/audio/schumann_harvest_song.mp3",
    coverSrc: "/covers/schumann_harvest_song.svg",
    moodTags: ["cheerful", "outdoors", "folk"],
    tempo: "medium",
    reasonForKids: "A cheerful song about farmers harvesting crops!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Robert Schumann was a German composer who loved music from when he was very young. He married a famous piano player named Clara, and they had many children. He wrote a special book of piano pieces just for young people called Album for the Young. He wanted children to have beautiful music to play and enjoy. His music tells little stories that you can imagine while you listen.",
      zh: "罗伯特·舒曼是一位从小就热爱音乐的德国作曲家。他娶了一位著名的钢琴家克拉拉，他们有很多孩子。他专门为年轻人写了一本钢琴曲集，叫做《青年曲集》。他希望孩子们有美丽的音乐可以演奏和欣赏。他的音乐讲述着你可以边听边想象的小故事。"
    },
    aboutPiece: {
      en: "Harvest Song celebrates gathering crops from the fields in autumn. The music sounds cheerful and grateful for nature's gifts. You can imagine farmers singing while bringing in the harvest. The melody is bright and has a country feeling. It reminds us to be thankful for the food we eat.",
      zh: "《收割者之歌》庆祝秋天从田野里收获庄稼。音乐听起来欢快，感谢大自然的馈赠。你可以想象农民们一边收割一边唱歌。旋律明亮，有一种乡村的感觉。它提醒我们要感谢我们吃的食物。"
    }
  },

  // ============ CHOPIN WALTZES - 10 PIECES (Alfred Cortot, 1934) ============
  {
    id: "chopin_waltz_eflat",
    composer: { en: "Frédéric Chopin", zh: "肖邦" },
    title: { en: "Grande Valse Brillante, Op. 18", zh: "华丽大圆舞曲" },
    audioSrc: "/audio/chopin_waltz_eflat.mp3",
    coverSrc: "/covers/chopin_waltz_eflat.svg",
    moodTags: ["elegant", "brilliant", "dancing"],
    tempo: "fast",
    reasonForKids: "A sparkling, elegant dance for a grand ballroom!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Frederic Chopin was born in Poland and started playing piano when he was very little. He was so good at piano that people called him a genius. He moved to Paris and wrote beautiful music that sounds like poetry. He loved his home country Poland very much and put that love into his music. His waltzes and other pieces are played by pianists all over the world.",
      zh: "弗雷德里克·肖邦出生在波兰，很小的时候就开始弹钢琴。他钢琴弹得非常好，人们称他为天才。他搬到巴黎，写出了像诗歌一样美丽的音乐。他非常热爱他的祖国波兰，并把这份爱融入他的音乐中。他的圆舞曲和其他作品在世界各地都有钢琴家演奏。"
    },
    aboutPiece: {
      en: "This Grand Waltz is one of the most brilliant waltzes ever written. The music sparkles like jewels at a fancy ball. You can imagine elegant dancers spinning in beautiful gowns. The melody sweeps around the room with grace and energy. It is a dazzling piece that shows Chopin's amazing talent.",
      zh: "这首《华丽大圆舞曲》是有史以来最辉煌的圆舞曲之一。音乐像豪华舞会上的珠宝一样闪闪发光。你可以想象穿着美丽礼服的优雅舞者在旋转。旋律优雅而充满活力地在房间里飞舞。这是一首展示肖邦惊人才华的耀眼作品。"
    }
  },
  {
    id: "chopin_waltz_aminor",
    composer: { en: "Frédéric Chopin", zh: "肖邦" },
    title: { en: "Waltz in A minor, Op. 34 No. 2", zh: "A小调圆舞曲" },
    audioSrc: "/audio/chopin_waltz_aminor.mp3",
    coverSrc: "/covers/chopin_waltz_aminor.svg",
    moodTags: ["gentle", "swirling", "graceful"],
    tempo: "medium",
    reasonForKids: "A gentle, swirling dance that feels like floating.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Frederic Chopin was born in Poland and started playing piano when he was very little. He was so good at piano that people called him a genius. He moved to Paris and wrote beautiful music that sounds like poetry. He loved his home country Poland very much and put that love into his music. His waltzes and other pieces are played by pianists all over the world.",
      zh: "弗雷德里克·肖邦出生在波兰，很小的时候就开始弹钢琴。他钢琴弹得非常好，人们称他为天才。他搬到巴黎，写出了像诗歌一样美丽的音乐。他非常热爱他的祖国波兰，并把这份爱融入他的音乐中。他的圆舞曲和其他作品在世界各地都有钢琴家演奏。"
    },
    aboutPiece: {
      en: "This waltz is gentle and a bit sad, but very beautiful. The melody swirls around like leaves dancing in the wind. It sounds like remembering a sweet memory from long ago. The music flows smoothly in graceful circles. Chopin wrote it with deep feeling in his heart.",
      zh: "这首圆舞曲温柔而有点悲伤，但非常美丽。旋律像风中飞舞的树叶一样旋转。听起来像在回忆很久以前的甜蜜记忆。音乐在优雅的圆圈中流畅地流动。肖邦用心中深深的感情写了这首曲子。"
    }
  },
  {
    id: "chopin_waltz_f",
    composer: { en: "Frédéric Chopin", zh: "肖邦" },
    title: { en: "Waltz in F major, Op. 34 No. 3", zh: "F大调圆舞曲" },
    audioSrc: "/audio/chopin_waltz_f.mp3",
    coverSrc: "/covers/chopin_waltz_f.svg",
    moodTags: ["cheerful", "bright", "playful"],
    tempo: "fast",
    reasonForKids: "A cheerful, bouncy waltz full of joy!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Frederic Chopin was born in Poland and started playing piano when he was very little. He was so good at piano that people called him a genius. He moved to Paris and wrote beautiful music that sounds like poetry. He loved his home country Poland very much and put that love into his music. His waltzes and other pieces are played by pianists all over the world.",
      zh: "弗雷德里克·肖邦出生在波兰，很小的时候就开始弹钢琴。他钢琴弹得非常好，人们称他为天才。他搬到巴黎，写出了像诗歌一样美丽的音乐。他非常热爱他的祖国波兰，并把这份爱融入他的音乐中。他的圆舞曲和其他作品在世界各地都有钢琴家演奏。"
    },
    aboutPiece: {
      en: "This cheerful waltz bounces along with joy and energy. The melody is bright and makes you want to dance and twirl. It sounds like a happy celebration with friends. The music skips and spins with playful spirit. It is one of Chopin's most joyful waltzes.",
      zh: "这首欢快的圆舞曲充满喜悦和活力地跳跃着。旋律明亮，让你想跳舞和旋转。听起来像和朋友们一起快乐地庆祝。音乐带着顽皮的精神跳跃和旋转。这是肖邦最欢乐的圆舞曲之一。"
    }
  },
  {
    id: "chopin_minute_waltz",
    composer: { en: "Frédéric Chopin", zh: "肖邦" },
    title: { en: "Minute Waltz, Op. 64 No. 1", zh: "小狗圆舞曲" },
    audioSrc: "/audio/chopin_minute_waltz.mp3",
    coverSrc: "/covers/chopin_minute_waltz.svg",
    moodTags: ["playful", "fast", "spinning"],
    tempo: "fast",
    reasonForKids: "A quick, spinning waltz like a puppy chasing its tail!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Frederic Chopin was born in Poland and started playing piano when he was very little. He was so good at piano that people called him a genius. He moved to Paris and wrote beautiful music that sounds like poetry. He loved his home country Poland very much and put that love into his music. His waltzes and other pieces are played by pianists all over the world.",
      zh: "弗雷德里克·肖邦出生在波兰，很小的时候就开始弹钢琴。他钢琴弹得非常好，人们称他为天才。他搬到巴黎，写出了像诗歌一样美丽的音乐。他非常热爱他的祖国波兰，并把这份爱融入他的音乐中。他的圆舞曲和其他作品在世界各地都有钢琴家演奏。"
    },
    aboutPiece: {
      en: "The Minute Waltz spins so fast it feels like a whirlwind. Some people say Chopin wrote it watching a little dog chase its tail. The music twirls around and around without stopping. It is called Minute Waltz because it is so short and quick. This famous piece is exciting and fun to listen to.",
      zh: "《小狗圆舞曲》旋转得如此之快，感觉像旋风一样。有人说肖邦是看着一只小狗追自己的尾巴时写的。音乐不停地转来转去。它被称为小狗圆舞曲因为它如此短促和快速。这首著名的曲子听起来既刺激又有趣。"
    }
  },
  {
    id: "chopin_waltz_csharp",
    composer: { en: "Frédéric Chopin", zh: "肖邦" },
    title: { en: "Waltz in C-sharp minor, Op. 64 No. 2", zh: "升C小调圆舞曲" },
    audioSrc: "/audio/chopin_waltz_csharp.mp3",
    coverSrc: "/covers/chopin_waltz_csharp.svg",
    moodTags: ["romantic", "flowing", "beautiful"],
    tempo: "medium",
    reasonForKids: "One of the most beautiful waltzes ever written.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Frederic Chopin was born in Poland and started playing piano when he was very little. He was so good at piano that people called him a genius. He moved to Paris and wrote beautiful music that sounds like poetry. He loved his home country Poland very much and put that love into his music. His waltzes and other pieces are played by pianists all over the world.",
      zh: "弗雷德里克·肖邦出生在波兰，很小的时候就开始弹钢琴。他钢琴弹得非常好，人们称他为天才。他搬到巴黎，写出了像诗歌一样美丽的音乐。他非常热爱他的祖国波兰，并把这份爱融入他的音乐中。他的圆舞曲和其他作品在世界各地都有钢琴家演奏。"
    },
    aboutPiece: {
      en: "This waltz is one of the most beautiful pieces Chopin ever wrote. The melody floats and flows like a gentle river. It sounds romantic and dreamy, like a lovely memory. The music rises and falls with deep, tender feelings. Many people say it is the most perfect waltz ever composed.",
      zh: "这首圆舞曲是肖邦写过的最美丽的作品之一。旋律像温柔的河流一样漂浮和流动。听起来浪漫而梦幻，像一个美丽的记忆。音乐带着深沉、温柔的感情起伏。许多人说这是有史以来最完美的圆舞曲。"
    }
  },
  {
    id: "chopin_waltz_ladieu",
    composer: { en: "Frédéric Chopin", zh: "肖邦" },
    title: { en: "Waltz 'L'adieu', Op. 69 No. 1", zh: "告别圆舞曲" },
    audioSrc: "/audio/chopin_waltz_ladieu.mp3",
    coverSrc: "/covers/chopin_waltz_ladieu.svg",
    moodTags: ["touching", "gentle", "farewell"],
    tempo: "medium",
    reasonForKids: "A touching farewell waltz, gentle and sweet.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Frederic Chopin was born in Poland and started playing piano when he was very little. He was so good at piano that people called him a genius. He moved to Paris and wrote beautiful music that sounds like poetry. He loved his home country Poland very much and put that love into his music. His waltzes and other pieces are played by pianists all over the world.",
      zh: "弗雷德里克·肖邦出生在波兰，很小的时候就开始弹钢琴。他钢琴弹得非常好，人们称他为天才。他搬到巴黎，写出了像诗歌一样美丽的音乐。他非常热爱他的祖国波兰，并把这份爱融入他的音乐中。他的圆舞曲和其他作品在世界各地都有钢琴家演奏。"
    },
    aboutPiece: {
      en: "L'adieu means farewell in French. This touching waltz is about saying goodbye to someone special. The melody is gentle but carries a feeling of sadness. You can hear the longing for someone who is going away. It is a beautiful piece that speaks from the heart.",
      zh: "L'adieu在法语中意味着告别。这首感人的圆舞曲是关于向特别的人说再见。旋律温柔但带着一种悲伤的感觉。你可以听到对即将离开的人的思念。这是一首发自内心的美丽作品。"
    }
  },
  {
    id: "chopin_waltz_bminor",
    composer: { en: "Frédéric Chopin", zh: "肖邦" },
    title: { en: "Waltz in B minor, Op. 69 No. 2", zh: "B小调圆舞曲" },
    audioSrc: "/audio/chopin_waltz_bminor.mp3",
    coverSrc: "/covers/chopin_waltz_bminor.svg",
    moodTags: ["thoughtful", "gentle", "swaying"],
    tempo: "medium",
    reasonForKids: "A thoughtful waltz that gently sways.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Frederic Chopin was born in Poland and started playing piano when he was very little. He was so good at piano that people called him a genius. He moved to Paris and wrote beautiful music that sounds like poetry. He loved his home country Poland very much and put that love into his music. His waltzes and other pieces are played by pianists all over the world.",
      zh: "弗雷德里克·肖邦出生在波兰，很小的时候就开始弹钢琴。他钢琴弹得非常好，人们称他为天才。他搬到巴黎，写出了像诗歌一样美丽的音乐。他非常热爱他的祖国波兰，并把这份爱融入他的音乐中。他的圆舞曲和其他作品在世界各地都有钢琴家演奏。"
    },
    aboutPiece: {
      en: "This thoughtful waltz sways gently with a tender feeling. The melody is sweet but has a touch of sadness. It sounds like thinking quietly about someone you love. The music moves gracefully like a slow, beautiful dance. Chopin filled this waltz with his deepest emotions.",
      zh: "这首深思的圆舞曲带着温柔的感觉轻轻摇摆。旋律甜美但带有一丝悲伤。听起来像在安静地想着你爱的人。音乐像一支缓慢而美丽的舞蹈一样优雅地移动。肖邦把他最深的情感注入了这首圆舞曲。"
    }
  },
  {
    id: "chopin_waltz_gflat",
    composer: { en: "Frédéric Chopin", zh: "肖邦" },
    title: { en: "Waltz in G-flat major, Op. 70 No. 1", zh: "降G大调圆舞曲" },
    audioSrc: "/audio/chopin_waltz_gflat.mp3",
    coverSrc: "/covers/chopin_waltz_gflat.svg",
    moodTags: ["bright", "elegant", "dancing"],
    tempo: "fast",
    reasonForKids: "A bright, elegant waltz for fancy parties!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Frederic Chopin was born in Poland and started playing piano when he was very little. He was so good at piano that people called him a genius. He moved to Paris and wrote beautiful music that sounds like poetry. He loved his home country Poland very much and put that love into his music. His waltzes and other pieces are played by pianists all over the world.",
      zh: "弗雷德里克·肖邦出生在波兰，很小的时候就开始弹钢琴。他钢琴弹得非常好，人们称他为天才。他搬到巴黎，写出了像诗歌一样美丽的音乐。他非常热爱他的祖国波兰，并把这份爱融入他的音乐中。他的圆舞曲和其他作品在世界各地都有钢琴家演奏。"
    },
    aboutPiece: {
      en: "This bright waltz sparkles with elegance and charm. The music dances with a light, fancy feeling. You can imagine wearing your best clothes at a grand party. The melody flows smoothly with graceful turns. It is a delightful piece that makes you feel special.",
      zh: "这首明亮的圆舞曲闪烁着优雅和魅力。音乐带着轻盈、华丽的感觉跳舞。你可以想象穿着最好的衣服参加盛大的派对。旋律优雅地转动，流畅地流动。这是一首让你感觉特别的愉快作品。"
    }
  },
  {
    id: "chopin_waltz_fminor",
    composer: { en: "Frédéric Chopin", zh: "肖邦" },
    title: { en: "Waltz in F minor, Op. 70 No. 2", zh: "F小调圆舞曲" },
    audioSrc: "/audio/chopin_waltz_fminor.mp3",
    coverSrc: "/covers/chopin_waltz_fminor.svg",
    moodTags: ["gentle", "flowing", "tender"],
    tempo: "medium",
    reasonForKids: "A gentle, tender waltz with flowing melodies.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Frederic Chopin was born in Poland and started playing piano when he was very little. He was so good at piano that people called him a genius. He moved to Paris and wrote beautiful music that sounds like poetry. He loved his home country Poland very much and put that love into his music. His waltzes and other pieces are played by pianists all over the world.",
      zh: "弗雷德里克·肖邦出生在波兰，很小的时候就开始弹钢琴。他钢琴弹得非常好，人们称他为天才。他搬到巴黎，写出了像诗歌一样美丽的音乐。他非常热爱他的祖国波兰，并把这份爱融入他的音乐中。他的圆舞曲和其他作品在世界各地都有钢琴家演奏。"
    },
    aboutPiece: {
      en: "This gentle waltz has a tender, flowing melody. The music sounds like a soft conversation between friends. It moves gracefully with a quiet, thoughtful feeling. The notes seem to tell a sweet, gentle story. It is a beautiful waltz that touches the heart.",
      zh: "这首温柔的圆舞曲有一段温柔、流畅的旋律。音乐听起来像朋友之间的轻声交谈。它带着安静、沉思的感觉优雅地移动。音符似乎在讲述一个甜蜜、温柔的故事。这是一首触动心灵的美丽圆舞曲。"
    }
  },
  {
    id: "chopin_waltz_eminor",
    composer: { en: "Frédéric Chopin", zh: "肖邦" },
    title: { en: "Waltz in E minor (Posthumous)", zh: "E小调圆舞曲" },
    audioSrc: "/audio/chopin_waltz_eminor.mp3",
    coverSrc: "/covers/chopin_waltz_eminor.svg",
    moodTags: ["touching", "beautiful", "gentle"],
    tempo: "medium",
    reasonForKids: "A touching, beautiful waltz discovered after Chopin's time.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Frederic Chopin was born in Poland and started playing piano when he was very little. He was so good at piano that people called him a genius. He moved to Paris and wrote beautiful music that sounds like poetry. He loved his home country Poland very much and put that love into his music. His waltzes and other pieces are played by pianists all over the world.",
      zh: "弗雷德里克·肖邦出生在波兰，很小的时候就开始弹钢琴。他钢琴弹得非常好，人们称他为天才。他搬到巴黎，写出了像诗歌一样美丽的音乐。他非常热爱他的祖国波兰，并把这份爱融入他的音乐中。他的圆舞曲和其他作品在世界各地都有钢琴家演奏。"
    },
    aboutPiece: {
      en: "This waltz was found after Chopin had passed away. The melody is touching and full of feeling. It sounds like a secret message from long ago. The music is simple but deeply emotional. It is a treasured piece that shows Chopin's beautiful musical heart.",
      zh: "这首圆舞曲是在肖邦去世后被发现的。旋律感人，充满情感。听起来像很久以前的秘密信息。音乐简单但深情。这是一首珍贵的作品，展示了肖邦美丽的音乐心灵。"
    }
  },

  // ============ CLEMENTI SONATINAS OP.36 - 6 PIECES (Sidney Foster) ============
  {
    id: "clementi_sonatina_1",
    composer: { en: "Muzio Clementi", zh: "克莱门蒂" },
    title: { en: "Sonatina in C major, Op. 36 No. 1", zh: "C大调小奏鸣曲" },
    audioSrc: "/audio/clementi_sonatina_1.mp3",
    coverSrc: "/covers/clementi_sonatina_1.svg",
    moodTags: ["bright", "cheerful", "classic"],
    tempo: "medium",
    reasonForKids: "A bright, cheerful piece perfect for learning piano!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Muzio Clementi was born in Italy and learned to play music in a church. He became one of the best piano players in the whole world. He wrote music to help children learn to play the piano step by step. His sonatinas are like little musical adventures with different parts. He is called the Father of the Piano because he helped make piano music so popular.",
      zh: "穆齐奥·克莱门蒂出生在意大利，在教堂里学习演奏音乐。他成为了全世界最好的钢琴家之一。他写音乐来帮助孩子们一步一步地学习弹钢琴。他的小奏鸣曲就像有不同部分的小音乐冒险。他被称为钢琴之父，因为他帮助使钢琴音乐变得如此流行。"
    },
    aboutPiece: {
      en: "This is the first Sonatina in Clementi's famous collection for beginners. The music is bright and cheerful, perfect for new piano students. It has three parts that tell a little musical story. The melody is simple but sounds very classical and elegant. Many children start their piano journey with this wonderful piece.",
      zh: "这是克莱门蒂著名初学者作品集中的第一首小奏鸣曲。音乐明亮欢快，非常适合新的钢琴学生。它有三个部分，讲述一个小小的音乐故事。旋律简单但听起来非常古典优雅。许多孩子用这首美妙的曲子开始他们的钢琴之旅。"
    }
  },
  {
    id: "clementi_sonatina_2",
    composer: { en: "Muzio Clementi", zh: "克莱门蒂" },
    title: { en: "Sonatina in G major, Op. 36 No. 2", zh: "G大调小奏鸣曲" },
    audioSrc: "/audio/clementi_sonatina_2.mp3",
    coverSrc: "/covers/clementi_sonatina_2.svg",
    moodTags: ["elegant", "flowing", "graceful"],
    tempo: "medium",
    reasonForKids: "An elegant piece that flows like a gentle stream.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Muzio Clementi was born in Italy and learned to play music in a church. He became one of the best piano players in the whole world. He wrote music to help children learn to play the piano step by step. His sonatinas are like little musical adventures with different parts. He is called the Father of the Piano because he helped make piano music so popular.",
      zh: "穆齐奥·克莱门蒂出生在意大利，在教堂里学习演奏音乐。他成为了全世界最好的钢琴家之一。他写音乐来帮助孩子们一步一步地学习弹钢琴。他的小奏鸣曲就像有不同部分的小音乐冒险。他被称为钢琴之父，因为他帮助使钢琴音乐变得如此流行。"
    },
    aboutPiece: {
      en: "This Sonatina in G major has an elegant, flowing feeling. The melody moves gracefully like a gentle stream. It teaches you to play smoothly and with expression. The different parts of this piece fit together beautifully. It is a lovely step up for young pianists.",
      zh: "这首G大调小奏鸣曲有一种优雅、流畅的感觉。旋律像温柔的溪流一样优雅地移动。它教你流畅地、有表情地演奏。这首曲子的不同部分完美地配合在一起。这是年轻钢琴家进步的美好一步。"
    }
  },
  {
    id: "clementi_sonatina_3",
    composer: { en: "Muzio Clementi", zh: "克莱门蒂" },
    title: { en: "Sonatina in C major, Op. 36 No. 3", zh: "C大调小奏鸣曲 (三)" },
    audioSrc: "/audio/clementi_sonatina_3.mp3",
    coverSrc: "/covers/clementi_sonatina_3.svg",
    moodTags: ["spirited", "joyful", "dancing"],
    tempo: "fast",
    reasonForKids: "A spirited piece that makes you want to dance!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Muzio Clementi was born in Italy and learned to play music in a church. He became one of the best piano players in the whole world. He wrote music to help children learn to play the piano step by step. His sonatinas are like little musical adventures with different parts. He is called the Father of the Piano because he helped make piano music so popular.",
      zh: "穆齐奥·克莱门蒂出生在意大利，在教堂里学习演奏音乐。他成为了全世界最好的钢琴家之一。他写音乐来帮助孩子们一步一步地学习弹钢琴。他的小奏鸣曲就像有不同部分的小音乐冒险。他被称为钢琴之父，因为他帮助使钢琴音乐变得如此流行。"
    },
    aboutPiece: {
      en: "This spirited Sonatina makes you want to dance and move. The music is joyful with exciting, lively rhythms. It has fast parts that help you build your finger speed. The melody jumps and plays like a happy child. This piece is fun to practice and perform.",
      zh: "这首充满活力的小奏鸣曲让你想跳舞和移动。音乐欢快，有令人兴奋的活泼节奏。它有快速的部分帮助你提高手指速度。旋律像快乐的孩子一样跳跃和玩耍。这首曲子练习和表演都很有趣。"
    }
  },
  {
    id: "clementi_sonatina_4",
    composer: { en: "Muzio Clementi", zh: "克莱门蒂" },
    title: { en: "Sonatina in F major, Op. 36 No. 4", zh: "F大调小奏鸣曲" },
    audioSrc: "/audio/clementi_sonatina_4.mp3",
    coverSrc: "/covers/clementi_sonatina_4.svg",
    moodTags: ["warm", "singing", "melodic"],
    tempo: "medium",
    reasonForKids: "A warm, singing melody that tells a story.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Muzio Clementi was born in Italy and learned to play music in a church. He became one of the best piano players in the whole world. He wrote music to help children learn to play the piano step by step. His sonatinas are like little musical adventures with different parts. He is called the Father of the Piano because he helped make piano music so popular.",
      zh: "穆齐奥·克莱门蒂出生在意大利，在教堂里学习演奏音乐。他成为了全世界最好的钢琴家之一。他写音乐来帮助孩子们一步一步地学习弹钢琴。他的小奏鸣曲就像有不同部分的小音乐冒险。他被称为钢琴之父，因为他帮助使钢琴音乐变得如此流行。"
    },
    aboutPiece: {
      en: "This Sonatina in F major has a warm, singing quality. The melody sounds like someone telling a beautiful story. It teaches you to make the piano sing with expression. The music has lovely flowing passages. Clementi shows how the piano can sound like a human voice.",
      zh: "这首F大调小奏鸣曲有一种温暖、歌唱般的品质。旋律听起来像有人在讲述一个美丽的故事。它教你让钢琴用表情歌唱。音乐有优美流畅的段落。克莱门蒂展示了钢琴如何听起来像人声。"
    }
  },
  {
    id: "clementi_sonatina_5",
    composer: { en: "Muzio Clementi", zh: "克莱门蒂" },
    title: { en: "Sonatina in G major, Op. 36 No. 5", zh: "G大调小奏鸣曲 (五)" },
    audioSrc: "/audio/clementi_sonatina_5.mp3",
    coverSrc: "/covers/clementi_sonatina_5.svg",
    moodTags: ["lively", "playful", "brilliant"],
    tempo: "fast",
    reasonForKids: "A lively, playful piece full of energy!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Muzio Clementi was born in Italy and learned to play music in a church. He became one of the best piano players in the whole world. He wrote music to help children learn to play the piano step by step. His sonatinas are like little musical adventures with different parts. He is called the Father of the Piano because he helped make piano music so popular.",
      zh: "穆齐奥·克莱门蒂出生在意大利，在教堂里学习演奏音乐。他成为了全世界最好的钢琴家之一。他写音乐来帮助孩子们一步一步地学习弹钢琴。他的小奏鸣曲就像有不同部分的小音乐冒险。他被称为钢琴之父，因为他帮助使钢琴音乐变得如此流行。"
    },
    aboutPiece: {
      en: "This lively Sonatina is full of playful energy and brilliance. The music sparkles with fast, exciting passages. It helps you develop quick and nimble fingers. The melody bounces along with joy and enthusiasm. This is a favorite piece for students ready for a challenge.",
      zh: "这首活泼的小奏鸣曲充满顽皮的能量和光彩。音乐闪烁着快速、令人兴奋的段落。它帮助你发展敏捷灵活的手指。旋律带着喜悦和热情跳跃着。这是准备好接受挑战的学生最喜欢的曲子。"
    }
  },
  {
    id: "clementi_sonatina_6",
    composer: { en: "Muzio Clementi", zh: "克莱门蒂" },
    title: { en: "Sonatina in D major, Op. 36 No. 6", zh: "D大调小奏鸣曲" },
    audioSrc: "/audio/clementi_sonatina_6.mp3",
    coverSrc: "/covers/clementi_sonatina_6.svg",
    moodTags: ["grand", "triumphant", "majestic"],
    tempo: "fast",
    reasonForKids: "A grand, triumphant finale to the sonatinas!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Muzio Clementi was born in Italy and learned to play music in a church. He became one of the best piano players in the whole world. He wrote music to help children learn to play the piano step by step. His sonatinas are like little musical adventures with different parts. He is called the Father of the Piano because he helped make piano music so popular.",
      zh: "穆齐奥·克莱门蒂出生在意大利，在教堂里学习演奏音乐。他成为了全世界最好的钢琴家之一。他写音乐来帮助孩子们一步一步地学习弹钢琴。他的小奏鸣曲就像有不同部分的小音乐冒险。他被称为钢琴之父，因为他帮助使钢琴音乐变得如此流行。"
    },
    aboutPiece: {
      en: "This is the grandest of the six Sonatinas in this collection. The music sounds triumphant and majestic like a celebration. It brings together all the skills you have learned. The finale is exciting and makes you feel accomplished. It is a wonderful piece to complete your Clementi journey.",
      zh: "这是这个系列六首小奏鸣曲中最宏大的一首。音乐听起来胜利而庄严，像一场庆祝。它汇集了你学到的所有技能。结尾令人兴奋，让你感到成就感。这是完成你克莱门蒂之旅的美妙作品。"
    }
  },

  // ============ MOZART VIENNESE SONATINAS - 2 PIECES (Maria Varró) ============
  {
    id: "mozart_viennese_sonatina_3",
    composer: { en: "Wolfgang Amadeus Mozart", zh: "莫扎特" },
    title: { en: "Viennese Sonatina No. 3 in D major", zh: "D大调维也纳小奏鸣曲" },
    audioSrc: "/audio/mozart_viennese_sonatina_3.mp3",
    coverSrc: "/covers/mozart_viennese_sonatina_3.svg",
    moodTags: ["elegant", "classical", "charming"],
    tempo: "medium",
    reasonForKids: "An elegant piece by the child prodigy Mozart!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Wolfgang Amadeus Mozart was a musical genius from Austria who started playing piano at age three. By age five, he was already writing his own music. He traveled all over Europe playing for kings and queens when he was just a little boy. He wrote hundreds of beautiful pieces including music for piano, orchestra, and opera. His music is happy, graceful, and loved by people of all ages.",
      zh: "沃尔夫冈·阿玛迪乌斯·莫扎特是来自奥地利的音乐天才，三岁开始弹钢琴。五岁时，他已经在创作自己的音乐了。他还是个小男孩的时候就周游欧洲，为国王和王后演奏。他写了数百首美丽的作品，包括钢琴曲、管弦乐和歌剧。他的音乐欢快、优雅，深受各个年龄段的人喜爱。"
    },
    aboutPiece: {
      en: "Mozart wrote this elegant Sonatina when he was living in Vienna. The music sounds refined and graceful, like the fine city itself. It has that special Mozart sparkle that makes you smile. The melody is charming and beautifully balanced. It shows why Mozart is called a genius of music.",
      zh: "莫扎特住在维也纳时写了这首优雅的小奏鸣曲。音乐听起来精致优雅，就像这座美丽的城市本身。它有那种让你微笑的特别的莫扎特光彩。旋律迷人且平衡优美。它展示了为什么莫扎特被称为音乐天才。"
    }
  },
  {
    id: "mozart_viennese_sonatina_5",
    composer: { en: "Wolfgang Amadeus Mozart", zh: "莫扎特" },
    title: { en: "Viennese Sonatina No. 5 in F major", zh: "F大调维也纳小奏鸣曲" },
    audioSrc: "/audio/mozart_viennese_sonatina_5.mp3",
    coverSrc: "/covers/mozart_viennese_sonatina_5.svg",
    moodTags: ["graceful", "sunny", "joyful"],
    tempo: "medium",
    reasonForKids: "A graceful, sunny piece full of joy!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Wolfgang Amadeus Mozart was a musical genius from Austria who started playing piano at age three. By age five, he was already writing his own music. He traveled all over Europe playing for kings and queens when he was just a little boy. He wrote hundreds of beautiful pieces including music for piano, orchestra, and opera. His music is happy, graceful, and loved by people of all ages.",
      zh: "沃尔夫冈·阿玛迪乌斯·莫扎特是来自奥地利的音乐天才，三岁开始弹钢琴。五岁时，他已经在创作自己的音乐了。他还是个小男孩的时候就周游欧洲，为国王和王后演奏。他写了数百首美丽的作品，包括钢琴曲、管弦乐和歌剧。他的音乐欢快、优雅，深受各个年龄段的人喜爱。"
    },
    aboutPiece: {
      en: "This graceful Sonatina is full of sunshine and joy. The melody dances lightly with Mozart's wonderful sense of fun. You can hear the elegance of Vienna in every note. The music is bright and makes your heart feel happy. It is a perfect example of Mozart's gift for beautiful melodies.",
      zh: "这首优雅的小奏鸣曲充满阳光和欢乐。旋律轻盈地跳舞，带着莫扎特美妙的趣味感。你可以在每个音符中听到维也纳的优雅。音乐明亮，让你的心感到快乐。这是莫扎特创作美丽旋律天赋的完美例子。"
    }
  },

  // ============ BEETHOVEN SONATINAS - 2 PIECES (Maria Varró) ============
  {
    id: "beethoven_sonatina_1",
    composer: { en: "Ludwig van Beethoven", zh: "贝多芬" },
    title: { en: "Sonatina in G major", zh: "G大调小奏鸣曲" },
    audioSrc: "/audio/beethoven_sonatina_1.mp3",
    coverSrc: "/covers/beethoven_sonatina_1.svg",
    moodTags: ["gentle", "sweet", "tender"],
    tempo: "medium",
    reasonForKids: "A gentle piece by the great Beethoven!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Ludwig van Beethoven was a German composer who changed music forever. He started learning piano when he was very young from his father. Even when he became deaf and could not hear, he kept writing beautiful music. He wrote many famous pieces that make people feel strong emotions. He showed everyone that you can do amazing things even when life is hard.",
      zh: "路德维希·凡·贝多芬是一位永远改变了音乐的德国作曲家。他很小的时候就开始跟父亲学习钢琴。即使后来他耳聋听不到声音，他仍然继续创作美丽的音乐。他写了许多让人产生强烈情感的著名作品。他向每个人展示了即使生活艰难，你也可以做出惊人的事情。"
    },
    aboutPiece: {
      en: "This gentle Sonatina shows Beethoven's tender, sweet side. The melody is calm and lovely, easy to follow along. It sounds different from his big, powerful pieces. The music has a simple beauty that touches the heart. Even the great Beethoven wrote gentle music for young players.",
      zh: "这首温柔的小奏鸣曲展示了贝多芬温柔、甜美的一面。旋律平静可爱，容易跟随。它听起来与他宏大、有力的作品不同。音乐有一种触动心灵的简单之美。即使是伟大的贝多芬也为年轻演奏者写温柔的音乐。"
    }
  },
  {
    id: "beethoven_sonatina_2",
    composer: { en: "Ludwig van Beethoven", zh: "贝多芬" },
    title: { en: "Sonatina in F major", zh: "F大调小奏鸣曲" },
    audioSrc: "/audio/beethoven_sonatina_2.mp3",
    coverSrc: "/covers/beethoven_sonatina_2.svg",
    moodTags: ["warm", "lyrical", "expressive"],
    tempo: "medium",
    reasonForKids: "A warm, lyrical melody that sings.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Ludwig van Beethoven was a German composer who changed music forever. He started learning piano when he was very young from his father. Even when he became deaf and could not hear, he kept writing beautiful music. He wrote many famous pieces that make people feel strong emotions. He showed everyone that you can do amazing things even when life is hard.",
      zh: "路德维希·凡·贝多芬是一位永远改变了音乐的德国作曲家。他很小的时候就开始跟父亲学习钢琴。即使后来他耳聋听不到声音，他仍然继续创作美丽的音乐。他写了许多让人产生强烈情感的著名作品。他向每个人展示了即使生活艰难，你也可以做出惊人的事情。"
    },
    aboutPiece: {
      en: "This warm Sonatina has a lyrical, singing melody. The music flows expressively like someone telling a heartfelt story. It shows that Beethoven could write gently as well as powerfully. The piece has beautiful moments that make you feel peaceful. It is perfect for learning to play with emotion.",
      zh: "这首温暖的小奏鸣曲有一段抒情、歌唱般的旋律。音乐富有表情地流动，像有人在讲述一个真诚的故事。它表明贝多芬既能写有力的作品，也能写温柔的作品。这首曲子有美丽的时刻让你感到平静。它非常适合学习用情感演奏。"
    }
  },

  // ============ KUHLAU SONATINA - 1 PIECE (Maria Varró) ============
  {
    id: "kuhlau_sonatina_op60_2",
    composer: { en: "Friedrich Kuhlau", zh: "库劳" },
    title: { en: "Sonatina in A major, Op. 60 No. 2", zh: "A大调小奏鸣曲" },
    audioSrc: "/audio/kuhlau_sonatina_op60_2.mp3",
    coverSrc: "/covers/kuhlau_sonatina_op60_2.svg",
    moodTags: ["bright", "virtuosic", "sparkling"],
    tempo: "fast",
    reasonForKids: "A bright, sparkling piece full of energy!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Friedrich Kuhlau was a German composer who later lived in Denmark. He loved writing music for the flute and the piano. He wrote many sonatinas that are perfect for young piano students to learn. His music is cheerful and fun to play. He is sometimes called the Beethoven of the Flute because he wrote so much beautiful flute music.",
      zh: "弗里德里希·库劳是一位德国作曲家，后来住在丹麦。他喜欢为长笛和钢琴写音乐。他写了许多非常适合年轻钢琴学生学习的小奏鸣曲。他的音乐欢快有趣。他有时被称为长笛界的贝多芬，因为他写了很多美丽的长笛音乐。"
    },
    aboutPiece: {
      en: "This bright Sonatina sparkles with energy and brilliance. The music is exciting and fun to play with its fast passages. Kuhlau was a master at writing music that sounds impressive but is perfect for learning. The melody dances with virtuosic flair. It is a wonderful piece for students who want a challenge.",
      zh: "这首明亮的小奏鸣曲闪烁着能量和光彩。音乐令人兴奋，快速段落弹起来很有趣。库劳是写出听起来令人印象深刻但非常适合学习的音乐的大师。旋律带着技巧性的风采跳舞。这是想要挑战的学生的美妙作品。"
    }
  },

  // ============ CHOPIN MAZURKAS & SHORT PIECES - 7 PIECES (Roberto Poli) ============
  {
    id: "chopin_mazurka_63_1",
    composer: { en: "Frédéric Chopin", zh: "肖邦" },
    title: { en: "Mazurka in B major, Op. 63 No. 1", zh: "B大调玛祖卡" },
    audioSrc: "/audio/chopin_mazurka_63_1.mp3",
    coverSrc: "/covers/chopin_mazurka_63_1.svg",
    moodTags: ["dancing", "elegant", "Polish"],
    tempo: "medium",
    reasonForKids: "A graceful Polish dance with a swaying rhythm!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Frederic Chopin was born in Poland and started playing piano when he was very little. He was so good at piano that people called him a genius. He moved to Paris and wrote beautiful music that sounds like poetry. He loved his home country Poland very much and put that love into his music. His waltzes and other pieces are played by pianists all over the world.",
      zh: "弗雷德里克·肖邦出生在波兰，很小的时候就开始弹钢琴。他钢琴弹得非常好，人们称他为天才。他搬到巴黎，写出了像诗歌一样美丽的音乐。他非常热爱他的祖国波兰，并把这份爱融入他的音乐中。他的圆舞曲和其他作品在世界各地都有钢琴家演奏。"
    },
    aboutPiece: {
      en: "A Mazurka is a lively Polish folk dance with a special rhythm. This one has a graceful, swaying feeling. You can imagine dancers in colorful costumes at a Polish celebration. The melody has that special Mazurka rhythm that makes you want to move. Chopin loved his home country and put that love in this dance.",
      zh: "玛祖卡是一种有特殊节奏的活泼的波兰民间舞蹈。这首有一种优雅、摇摆的感觉。你可以想象穿着五颜六色服装的舞者在波兰庆典上跳舞。旋律有那种特别的玛祖卡节奏，让你想动起来。肖邦热爱他的祖国，并把这份爱放在这支舞曲中。"
    }
  },
  {
    id: "chopin_mazurka_63_2",
    composer: { en: "Frédéric Chopin", zh: "肖邦" },
    title: { en: "Mazurka in F minor, Op. 63 No. 2", zh: "F小调玛祖卡" },
    audioSrc: "/audio/chopin_mazurka_63_2.mp3",
    coverSrc: "/covers/chopin_mazurka_63_2.svg",
    moodTags: ["gentle", "thoughtful", "expressive"],
    tempo: "medium",
    reasonForKids: "A gentle, thoughtful dance from Poland.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Frederic Chopin was born in Poland and started playing piano when he was very little. He was so good at piano that people called him a genius. He moved to Paris and wrote beautiful music that sounds like poetry. He loved his home country Poland very much and put that love into his music. His waltzes and other pieces are played by pianists all over the world.",
      zh: "弗雷德里克·肖邦出生在波兰，很小的时候就开始弹钢琴。他钢琴弹得非常好，人们称他为天才。他搬到巴黎，写出了像诗歌一样美丽的音乐。他非常热爱他的祖国波兰，并把这份爱融入他的音乐中。他的圆舞曲和其他作品在世界各地都有钢琴家演奏。"
    },
    aboutPiece: {
      en: "This Mazurka is gentle and thoughtful, like a quiet memory. The melody moves with a calm, swaying rhythm. It sounds like thinking about home when you are far away. The music has deep feelings hidden inside its simple notes. Chopin missed Poland very much when he wrote this.",
      zh: "这首玛祖卡温柔而深思，像一段安静的回忆。旋律带着平静、摇摆的节奏移动。听起来像在远方想念家乡。音乐在简单的音符中隐藏着深深的情感。肖邦写这首曲子时非常想念波兰。"
    }
  },
  {
    id: "chopin_mazurka_63_3",
    composer: { en: "Frédéric Chopin", zh: "肖邦" },
    title: { en: "Mazurka in C-sharp minor, Op. 63 No. 3", zh: "升C小调玛祖卡" },
    audioSrc: "/audio/chopin_mazurka_63_3.mp3",
    coverSrc: "/covers/chopin_mazurka_63_3.svg",
    moodTags: ["nostalgic", "flowing", "beautiful"],
    tempo: "medium",
    reasonForKids: "A beautiful, flowing Polish dance.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Frederic Chopin was born in Poland and started playing piano when he was very little. He was so good at piano that people called him a genius. He moved to Paris and wrote beautiful music that sounds like poetry. He loved his home country Poland very much and put that love into his music. His waltzes and other pieces are played by pianists all over the world.",
      zh: "弗雷德里克·肖邦出生在波兰，很小的时候就开始弹钢琴。他钢琴弹得非常好，人们称他为天才。他搬到巴黎，写出了像诗歌一样美丽的音乐。他非常热爱他的祖国波兰，并把这份爱融入他的音乐中。他的圆舞曲和其他作品在世界各地都有钢琴家演奏。"
    },
    aboutPiece: {
      en: "This beautiful Mazurka flows with a nostalgic feeling. The melody sounds like remembering happy times from the past. It has the special Polish dance rhythm that Chopin loved so much. The music is emotional and touching. It tells a story without using any words.",
      zh: "这首美丽的玛祖卡带着怀旧的感觉流动。旋律听起来像在回忆过去的快乐时光。它有肖邦非常喜爱的特殊波兰舞蹈节奏。音乐充满情感和感动。它用不用任何文字讲述了一个故事。"
    }
  },
  {
    id: "chopin_nocturne_62_1",
    composer: { en: "Frédéric Chopin", zh: "肖邦" },
    title: { en: "Nocturne in B major, Op. 62 No. 1", zh: "B大调夜曲" },
    audioSrc: "/audio/chopin_nocturne_62_1.mp3",
    coverSrc: "/covers/chopin_nocturne_62_1.svg",
    moodTags: ["dreamy", "peaceful", "night"],
    tempo: "slow",
    reasonForKids: "Peaceful night music, like stars twinkling.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Frederic Chopin was born in Poland and started playing piano when he was very little. He was so good at piano that people called him a genius. He moved to Paris and wrote beautiful music that sounds like poetry. He loved his home country Poland very much and put that love into his music. His waltzes and other pieces are played by pianists all over the world.",
      zh: "弗雷德里克·肖邦出生在波兰，很小的时候就开始弹钢琴。他钢琴弹得非常好，人们称他为天才。他搬到巴黎，写出了像诗歌一样美丽的音乐。他非常热爱他的祖国波兰，并把这份爱融入他的音乐中。他的圆舞曲和其他作品在世界各地都有钢琴家演奏。"
    },
    aboutPiece: {
      en: "A Nocturne is night music, peaceful and dreamy. This one has a beautiful singing melody that floats in the darkness. You can imagine looking at stars on a quiet night. The music is calm and makes you feel peaceful inside. Chopin was famous for writing the most beautiful Nocturnes.",
      zh: "夜曲是夜晚的音乐，宁静而梦幻。这首有一段美丽的歌唱旋律在黑暗中漂浮。你可以想象在安静的夜晚看着星星。音乐平静，让你内心感到安宁。肖邦因写出最美丽的夜曲而闻名。"
    }
  },
  {
    id: "chopin_nocturne_62_2",
    composer: { en: "Frédéric Chopin", zh: "肖邦" },
    title: { en: "Nocturne in E major, Op. 62 No. 2", zh: "E大调夜曲" },
    audioSrc: "/audio/chopin_nocturne_62_2.mp3",
    coverSrc: "/covers/chopin_nocturne_62_2.svg",
    moodTags: ["serene", "beautiful", "calm"],
    tempo: "slow",
    reasonForKids: "Serene and beautiful, like moonlight on water.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Frederic Chopin was born in Poland and started playing piano when he was very little. He was so good at piano that people called him a genius. He moved to Paris and wrote beautiful music that sounds like poetry. He loved his home country Poland very much and put that love into his music. His waltzes and other pieces are played by pianists all over the world.",
      zh: "弗雷德里克·肖邦出生在波兰，很小的时候就开始弹钢琴。他钢琴弹得非常好，人们称他为天才。他搬到巴黎，写出了像诗歌一样美丽的音乐。他非常热爱他的祖国波兰，并把这份爱融入他的音乐中。他的圆舞曲和其他作品在世界各地都有钢琴家演奏。"
    },
    aboutPiece: {
      en: "This serene Nocturne is like moonlight shining on water. The melody is soft and beautiful, floating gently through the night. It sounds peaceful and calm, perfect for quiet moments. The music has a silvery, magical quality. Chopin created a perfect piece of night music.",
      zh: "这首宁静的夜曲像月光照在水面上。旋律柔美，在夜晚轻轻飘浮。听起来平和宁静，非常适合安静的时刻。音乐有一种银色的、神奇的品质。肖邦创作了一首完美的夜间音乐。"
    }
  },
  {
    id: "chopin_cantabile",
    composer: { en: "Frédéric Chopin", zh: "肖邦" },
    title: { en: "Cantabile in B-flat major", zh: "降B大调如歌曲" },
    audioSrc: "/audio/chopin_cantabile.mp3",
    coverSrc: "/covers/chopin_cantabile.svg",
    moodTags: ["singing", "sweet", "gentle"],
    tempo: "slow",
    reasonForKids: "A sweet, singing melody like a lullaby.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Frederic Chopin was born in Poland and started playing piano when he was very little. He was so good at piano that people called him a genius. He moved to Paris and wrote beautiful music that sounds like poetry. He loved his home country Poland very much and put that love into his music. His waltzes and other pieces are played by pianists all over the world.",
      zh: "弗雷德里克·肖邦出生在波兰，很小的时候就开始弹钢琴。他钢琴弹得非常好，人们称他为天才。他搬到巴黎，写出了像诗歌一样美丽的音乐。他非常热爱他的祖国波兰，并把这份爱融入他的音乐中。他的圆舞曲和其他作品在世界各地都有钢琴家演奏。"
    },
    aboutPiece: {
      en: "Cantabile means singing in Italian. This short piece has a melody that sounds like a voice singing sweetly. The music flows gently like a lullaby. It is simple but very beautiful. Chopin shows how even a small piece can touch your heart.",
      zh: "Cantabile在意大利语中意味着歌唱。这首短曲有一段听起来像甜美歌声的旋律。音乐像摇篮曲一样轻柔流动。它简单但非常美丽。肖邦展示了即使是一首小曲也可以触动你的心。"
    }
  },
  {
    id: "chopin_largo",
    composer: { en: "Frédéric Chopin", zh: "肖邦" },
    title: { en: "Largo in E-flat major", zh: "降E大调广板" },
    audioSrc: "/audio/chopin_largo.mp3",
    coverSrc: "/covers/chopin_largo.svg",
    moodTags: ["peaceful", "stately", "calm"],
    tempo: "slow",
    reasonForKids: "A peaceful, stately piece for quiet moments.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Frederic Chopin was born in Poland and started playing piano when he was very little. He was so good at piano that people called him a genius. He moved to Paris and wrote beautiful music that sounds like poetry. He loved his home country Poland very much and put that love into his music. His waltzes and other pieces are played by pianists all over the world.",
      zh: "弗雷德里克·肖邦出生在波兰，很小的时候就开始弹钢琴。他钢琴弹得非常好，人们称他为天才。他搬到巴黎，写出了像诗歌一样美丽的音乐。他非常热爱他的祖国波兰，并把这份爱融入他的音乐中。他的圆舞曲和其他作品在世界各地都有钢琴家演奏。"
    },
    aboutPiece: {
      en: "Largo means slow and broad in music. This peaceful piece moves calmly without rushing. The melody is stately and dignified. It sounds like a quiet moment of reflection. Chopin wrote this to show that slow music can be powerful too.",
      zh: "Largo在音乐中意味着缓慢而宽广。这首宁静的曲子平静地移动，不急不躁。旋律庄严而有尊严。听起来像一个安静的反思时刻。肖邦写这首曲子是为了表明慢速音乐也可以很有力量。"
    }
  },

  // ============ BACH FRENCH SUITE NO.4 - 4 PIECES (Felipe Sarro) ============
  {
    id: "bach_french_suite_menuet",
    composer: { en: "Johann Sebastian Bach", zh: "巴赫" },
    title: { en: "French Suite No.4: Menuet", zh: "法国组曲第4号：小步舞曲" },
    audioSrc: "/audio/bach_french_suite_menuet.mp3",
    coverSrc: "/covers/bach_french_suite_menuet.svg",
    moodTags: ["elegant", "dancing", "graceful"],
    tempo: "medium",
    reasonForKids: "An elegant dance from Bach's French Suite!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Johann Sebastian Bach was a German composer who lived over 300 years ago. He came from a big family where everyone played music. He wrote music for the church, for kings, and for teaching his own children. His music has many notes that weave together like a beautiful pattern. He is one of the greatest composers who ever lived.",
      zh: "约翰·塞巴斯蒂安·巴赫是一位生活在300多年前的德国作曲家。他来自一个每个人都演奏音乐的大家庭。他为教堂、为国王以及为教导自己的孩子们写音乐。他的音乐有很多音符交织在一起，像一个美丽的图案。他是有史以来最伟大的作曲家之一。"
    },
    aboutPiece: {
      en: "A Menuet is an elegant dance that was popular in Bach's time. This one has a graceful, stepping rhythm like a royal dance. The melody is refined and moves in a stately way. You can imagine lords and ladies dancing at a palace. Bach wrote beautiful dance music that is still loved today.",
      zh: "小步舞曲是巴赫时代流行的优雅舞蹈。这首有一种优雅的、踏步的节奏，像皇室舞蹈。旋律精致，以庄严的方式移动。你可以想象贵族们在宫殿里跳舞。巴赫写的美丽舞曲至今仍被人们喜爱。"
    }
  },
  {
    id: "bach_french_suite_air",
    composer: { en: "Johann Sebastian Bach", zh: "巴赫" },
    title: { en: "French Suite No.4: Air", zh: "法国组曲第4号：咏叹调" },
    audioSrc: "/audio/bach_french_suite_air.mp3",
    coverSrc: "/covers/bach_french_suite_air.svg",
    moodTags: ["peaceful", "singing", "gentle"],
    tempo: "slow",
    reasonForKids: "A peaceful, singing melody by Bach.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Johann Sebastian Bach was a German composer who lived over 300 years ago. He came from a big family where everyone played music. He wrote music for the church, for kings, and for teaching his own children. His music has many notes that weave together like a beautiful pattern. He is one of the greatest composers who ever lived.",
      zh: "约翰·塞巴斯蒂安·巴赫是一位生活在300多年前的德国作曲家。他来自一个每个人都演奏音乐的大家庭。他为教堂、为国王以及为教导自己的孩子们写音乐。他的音乐有很多音符交织在一起，像一个美丽的图案。他是有史以来最伟大的作曲家之一。"
    },
    aboutPiece: {
      en: "An Air is a singing melody that floats gently through the music. This piece is peaceful and calm like a quiet song without words. The notes flow smoothly one after another. It is perfect for moments when you want to feel peaceful. Bach shows that simple melodies can be deeply beautiful.",
      zh: "咏叹调是一段在音乐中轻柔飘浮的歌唱旋律。这首曲子平和宁静，像一首没有歌词的安静歌曲。音符一个接一个流畅地流动。非常适合你想感到平静的时刻。巴赫展示了简单的旋律可以是深刻美丽的。"
    }
  },
  {
    id: "bach_french_suite_gavotte",
    composer: { en: "Johann Sebastian Bach", zh: "巴赫" },
    title: { en: "French Suite No.4: Gavotte", zh: "法国组曲第4号：加沃特舞曲" },
    audioSrc: "/audio/bach_french_suite_gavotte.mp3",
    coverSrc: "/covers/bach_french_suite_gavotte.svg",
    moodTags: ["lively", "dancing", "cheerful"],
    tempo: "medium",
    reasonForKids: "A lively French dance from long ago!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Johann Sebastian Bach was a German composer who lived over 300 years ago. He came from a big family where everyone played music. He wrote music for the church, for kings, and for teaching his own children. His music has many notes that weave together like a beautiful pattern. He is one of the greatest composers who ever lived.",
      zh: "约翰·塞巴斯蒂安·巴赫是一位生活在300多年前的德国作曲家。他来自一个每个人都演奏音乐的大家庭。他为教堂、为国王以及为教导自己的孩子们写音乐。他的音乐有很多音符交织在一起，像一个美丽的图案。他是有史以来最伟大的作曲家之一。"
    },
    aboutPiece: {
      en: "A Gavotte is a lively French dance with a bouncing rhythm. This piece has a cheerful, happy feeling that makes you want to move. The melody skips along with joy and energy. It was a popular dance at French courts long ago. Bach made this old dance come alive with his wonderful music.",
      zh: "加沃特舞曲是一种有跳跃节奏的活泼法国舞蹈。这首曲子有一种欢快、快乐的感觉，让你想动起来。旋律带着喜悦和活力跳跃着。这是很久以前法国宫廷流行的舞蹈。巴赫用他美妙的音乐让这种古老的舞蹈栩栩如生。"
    }
  },
  {
    id: "bach_french_suite_sarabande",
    composer: { en: "Johann Sebastian Bach", zh: "巴赫" },
    title: { en: "French Suite No.4: Sarabande", zh: "法国组曲第4号：萨拉班德舞曲" },
    audioSrc: "/audio/bach_french_suite_sarabande.mp3",
    coverSrc: "/covers/bach_french_suite_sarabande.svg",
    moodTags: ["stately", "noble", "beautiful"],
    tempo: "slow",
    reasonForKids: "A stately, noble dance from Bach.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Johann Sebastian Bach was a German composer who lived over 300 years ago. He came from a big family where everyone played music. He wrote music for the church, for kings, and for teaching his own children. His music has many notes that weave together like a beautiful pattern. He is one of the greatest composers who ever lived.",
      zh: "约翰·塞巴斯蒂安·巴赫是一位生活在300多年前的德国作曲家。他来自一个每个人都演奏音乐的大家庭。他为教堂、为国王以及为教导自己的孩子们写音乐。他的音乐有很多音符交织在一起，像一个美丽的图案。他是有史以来最伟大的作曲家之一。"
    },
    aboutPiece: {
      en: "A Sarabande is a slow, stately dance with a noble feeling. This piece moves gracefully with dignity and beauty. The melody is calm but has deep emotion inside. It sounds like a procession of important people walking slowly. Bach creates a feeling of elegance and grandeur in this dance.",
      zh: "萨拉班德舞曲是一种缓慢、庄严的舞蹈，有一种高贵的感觉。这首曲子优雅地移动，带着尊严和美丽。旋律平静但内心有深深的情感。听起来像重要人物缓慢行走的队列。巴赫在这支舞曲中创造了一种优雅和宏伟的感觉。"
    }
  },

  // ============ DEBUSSY CHILDREN'S CORNER - 6 PIECES ============
  {
    id: "debussy_doctor_gradus",
    composer: { en: "Claude Debussy", zh: "德彪西" },
    title: { en: "Doctor Gradus ad Parnassum", zh: "格拉杜斯博士" },
    audioSrc: "/audio/debussy_doctor_gradus.mp3",
    coverSrc: "/covers/debussy_doctor_gradus.svg",
    moodTags: ["playful", "running", "practicing"],
    tempo: "fast",
    reasonForKids: "A playful piece about piano practice!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Claude Debussy was a French composer who made music that sounds like painting with sounds. He loved the ocean, clouds, and nature, and put those feelings into his music. He wrote a special set of pieces called Children's Corner for his little daughter. His music sounds dreamy and magical, like being in a fairy tale. He changed how people thought about music forever.",
      zh: "克劳德·德彪西是一位法国作曲家，他创作的音乐听起来像用声音作画。他热爱海洋、云彩和大自然，并把这些感受融入他的音乐中。他为他的小女儿写了一套特别的作品，叫做《儿童乐园》。他的音乐听起来梦幻而神奇，就像身处童话故事中。他永远改变了人们对音乐的看法。"
    },
    aboutPiece: {
      en: "Debussy wrote this funny piece about a child practicing piano scales. The music sounds like fingers running up and down the keys over and over. It captures how practice can sometimes feel like hard work. But there are fun, playful moments hidden in the music too. Even practicing can become music when Debussy writes it.",
      zh: "德彪西写了这首关于孩子练习钢琴音阶的有趣曲子。音乐听起来像手指在琴键上反复上下跑动。它捕捉了练习有时感觉像艰苦工作的感觉。但音乐中也隐藏着有趣、顽皮的时刻。当德彪西写的时候，即使是练习也可以变成音乐。"
    }
  },
  {
    id: "debussy_jimbos_lullaby",
    composer: { en: "Claude Debussy", zh: "德彪西" },
    title: { en: "Jimbo's Lullaby", zh: "象宝宝的摇篮曲" },
    audioSrc: "/audio/debussy_jimbos_lullaby.mp3",
    coverSrc: "/covers/debussy_jimbos_lullaby.svg",
    moodTags: ["gentle", "sleepy", "sweet"],
    tempo: "slow",
    reasonForKids: "A sweet lullaby for a toy elephant!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Claude Debussy was a French composer who made music that sounds like painting with sounds. He loved the ocean, clouds, and nature, and put those feelings into his music. He wrote a special set of pieces called Children's Corner for his little daughter. His music sounds dreamy and magical, like being in a fairy tale. He changed how people thought about music forever.",
      zh: "克劳德·德彪西是一位法国作曲家，他创作的音乐听起来像用声音作画。他热爱海洋、云彩和大自然，并把这些感受融入他的音乐中。他为他的小女儿写了一套特别的作品，叫做《儿童乐园》。他的音乐听起来梦幻而神奇，就像身处童话故事中。他永远改变了人们对音乐的看法。"
    },
    aboutPiece: {
      en: "Jimbo was the name of a toy elephant that Debussy's daughter loved. This piece is a gentle lullaby to put the toy elephant to sleep. The music is slow and heavy like an elephant's big, soft steps. You can almost hear the elephant yawning and getting sleepy. It is a sweet, tender piece about a child's bedtime.",
      zh: "Jimbo是德彪西女儿喜爱的玩具大象的名字。这首曲子是一首温柔的摇篮曲，让玩具大象入睡。音乐缓慢而沉重，像大象又大又软的脚步。你几乎可以听到大象打呵欠和变得困倦。这是一首关于孩子睡前的甜美、温柔的作品。"
    }
  },
  {
    id: "debussy_serenade_doll",
    composer: { en: "Claude Debussy", zh: "德彪西" },
    title: { en: "Serenade for the Doll", zh: "给洋娃娃的小夜曲" },
    audioSrc: "/audio/debussy_serenade_doll.mp3",
    coverSrc: "/covers/debussy_serenade_doll.svg",
    moodTags: ["delicate", "charming", "playful"],
    tempo: "medium",
    reasonForKids: "A delicate serenade for a favorite doll!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Claude Debussy was a French composer who made music that sounds like painting with sounds. He loved the ocean, clouds, and nature, and put those feelings into his music. He wrote a special set of pieces called Children's Corner for his little daughter. His music sounds dreamy and magical, like being in a fairy tale. He changed how people thought about music forever.",
      zh: "克劳德·德彪西是一位法国作曲家，他创作的音乐听起来像用声音作画。他热爱海洋、云彩和大自然，并把这些感受融入他的音乐中。他为他的小女儿写了一套特别的作品，叫做《儿童乐园》。他的音乐听起来梦幻而神奇，就像身处童话故事中。他永远改变了人们对音乐的看法。"
    },
    aboutPiece: {
      en: "This delicate piece is a little song for a favorite doll. The music is charming and playful, like a tea party for toys. You can imagine a child singing sweetly to their doll. The melody dances lightly with grace and tenderness. Debussy captures the magic of childhood imagination in this piece.",
      zh: "这首精致的曲子是为最喜欢的洋娃娃唱的小歌。音乐迷人而顽皮，像玩具的茶会。你可以想象一个孩子对他们的洋娃娃甜蜜地唱歌。旋律轻盈地跳舞，优雅而温柔。德彪西在这首曲子中捕捉了童年想象力的魔力。"
    }
  },
  {
    id: "debussy_snow_dancing",
    composer: { en: "Claude Debussy", zh: "德彪西" },
    title: { en: "The Snow is Dancing", zh: "雪花飞舞" },
    audioSrc: "/audio/debussy_snow_dancing.mp3",
    coverSrc: "/covers/debussy_snow_dancing.svg",
    moodTags: ["sparkling", "light", "winter"],
    tempo: "medium",
    reasonForKids: "Watch snowflakes dance and twirl in the air!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Claude Debussy was a French composer who made music that sounds like painting with sounds. He loved the ocean, clouds, and nature, and put those feelings into his music. He wrote a special set of pieces called Children's Corner for his little daughter. His music sounds dreamy and magical, like being in a fairy tale. He changed how people thought about music forever.",
      zh: "克劳德·德彪西是一位法国作曲家，他创作的音乐听起来像用声音作画。他热爱海洋、云彩和大自然，并把这些感受融入他的音乐中。他为他的小女儿写了一套特别的作品，叫做《儿童乐园》。他的音乐听起来梦幻而神奇，就像身处童话故事中。他永远改变了人们对音乐的看法。"
    },
    aboutPiece: {
      en: "This magical piece captures snowflakes dancing in the winter air. The notes sparkle and flutter like snow falling from the sky. The music sounds cold and silvery, like a winter wonderland. You can almost feel the chill of a snowy day. Debussy painted a picture of winter using only sounds.",
      zh: "这首神奇的曲子捕捉了雪花在冬日空气中飞舞的景象。音符像从天空飘落的雪花一样闪烁和飘动。音乐听起来寒冷而银色，像冬天的仙境。你几乎可以感受到下雪天的寒意。德彪西只用声音画了一幅冬天的图画。"
    }
  },
  {
    id: "debussy_little_shepherd",
    composer: { en: "Claude Debussy", zh: "德彪西" },
    title: { en: "The Little Shepherd", zh: "小牧童" },
    audioSrc: "/audio/debussy_little_shepherd.mp3",
    coverSrc: "/covers/debussy_little_shepherd.svg",
    moodTags: ["pastoral", "dreamy", "peaceful"],
    tempo: "slow",
    reasonForKids: "A little shepherd playing his flute in the meadow.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Claude Debussy was a French composer who made music that sounds like painting with sounds. He loved the ocean, clouds, and nature, and put those feelings into his music. He wrote a special set of pieces called Children's Corner for his little daughter. His music sounds dreamy and magical, like being in a fairy tale. He changed how people thought about music forever.",
      zh: "克劳德·德彪西是一位法国作曲家，他创作的音乐听起来像用声音作画。他热爱海洋、云彩和大自然，并把这些感受融入他的音乐中。他为他的小女儿写了一套特别的作品，叫做《儿童乐园》。他的音乐听起来梦幻而神奇，就像身处童话故事中。他永远改变了人们对音乐的看法。"
    },
    aboutPiece: {
      en: "This dreamy piece is about a young shepherd playing his flute. The melody floats through the air like a song in a quiet meadow. It sounds peaceful and far away, like being alone in nature. The music has a lonely but beautiful feeling. Debussy creates a magical moment of countryside peace.",
      zh: "这首梦幻的曲子是关于一个年轻的牧童吹笛子。旋律像安静草地上的歌声一样飘浮在空中。听起来平和而遥远，像独自在大自然中。音乐有一种孤独但美丽的感觉。德彪西创造了一个乡村宁静的神奇时刻。"
    }
  },
  {
    id: "debussy_golliwogs_cakewalk",
    composer: { en: "Claude Debussy", zh: "德彪西" },
    title: { en: "Golliwog's Cake-Walk", zh: "木偶的步态舞" },
    audioSrc: "/audio/debussy_golliwogs_cakewalk.mp3",
    coverSrc: "/covers/debussy_golliwogs_cakewalk.svg",
    moodTags: ["fun", "bouncy", "playful"],
    tempo: "medium",
    reasonForKids: "A fun, bouncy dance for a toy doll!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Claude Debussy was a French composer who made music that sounds like painting with sounds. He loved the ocean, clouds, and nature, and put those feelings into his music. He wrote a special set of pieces called Children's Corner for his little daughter. His music sounds dreamy and magical, like being in a fairy tale. He changed how people thought about music forever.",
      zh: "克劳德·德彪西是一位法国作曲家，他创作的音乐听起来像用声音作画。他热爱海洋、云彩和大自然，并把这些感受融入他的音乐中。他为他的小女儿写了一套特别的作品，叫做《儿童乐园》。他的音乐听起来梦幻而神奇，就像身处童话故事中。他永远改变了人们对音乐的看法。"
    },
    aboutPiece: {
      en: "This fun piece is a bouncy dance for a toy doll. The music has a jazzy, playful rhythm that makes you smile. It sounds like a toy coming to life and dancing around the room. The melody is funny and full of surprises. It is a joyful ending to Debussy's Children's Corner.",
      zh: "这首有趣的曲子是玩具娃娃的弹跳舞蹈。音乐有一种爵士风格、顽皮的节奏，让你微笑。听起来像一个玩具活过来在房间里跳舞。旋律有趣，充满惊喜。这是德彪西《儿童乐园》欢乐的结尾。"
    }
  },

  // ============ TCHAIKOVSKY CHILDREN'S ALBUM - 2 PIECES ============
  {
    id: "tchaikovsky_sweet_dreams_new",
    composer: { en: "Pyotr Ilyich Tchaikovsky", zh: "柴可夫斯基" },
    title: { en: "Sweet Dreams, Op. 39 No. 21", zh: "甜蜜的梦" },
    audioSrc: "/audio/tchaikovsky_sweet_dreams.mp3",
    coverSrc: "/covers/tchaikovsky_sweet_dreams.svg",
    moodTags: ["dreamy", "peaceful", "gentle"],
    tempo: "slow",
    reasonForKids: "A dreamy piece about sweet, peaceful dreams.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Pyotr Ilyich Tchaikovsky was a Russian composer who wrote some of the most famous music ever. He wrote the music for ballets like Swan Lake and The Nutcracker. He also wrote a special album of piano pieces just for children. His music can make you feel happy, sad, excited, or peaceful. Children all over the world love his Nutcracker music at Christmas time.",
      zh: "彼得·伊里奇·柴可夫斯基是一位俄罗斯作曲家，他写了一些有史以来最著名的音乐。他为《天鹅湖》和《胡桃夹子》等芭蕾舞剧写了音乐。他还专门为孩子们写了一本特别的钢琴曲集。他的音乐可以让你感到快乐、悲伤、兴奋或平静。世界各地的孩子们在圣诞节都喜欢他的《胡桃夹子》音乐。"
    },
    aboutPiece: {
      en: "Sweet Dreams is a gentle piece about peaceful, happy dreams. The melody floats softly like clouds in a night sky. It sounds like drifting off to sleep with happy thoughts. The music is calm and soothing, perfect for bedtime. Tchaikovsky wanted children to have beautiful music to dream to.",
      zh: "《甜蜜的梦》是一首关于平静、快乐梦境的温柔曲子。旋律像夜空中的云彩一样轻柔飘浮。听起来像带着快乐的想法进入梦乡。音乐平静舒缓，非常适合睡前。柴可夫斯基希望孩子们有美丽的音乐伴随他们做梦。"
    }
  },
  {
    id: "tchaikovsky_morning_prayer_new",
    composer: { en: "Pyotr Ilyich Tchaikovsky", zh: "柴可夫斯基" },
    title: { en: "Morning Prayer, Op. 39 No. 1", zh: "晨祷" },
    audioSrc: "/audio/tchaikovsky_morning_prayer_new.mp3",
    coverSrc: "/covers/tchaikovsky_morning_prayer.svg",
    moodTags: ["peaceful", "calm", "reverent"],
    tempo: "slow",
    reasonForKids: "A peaceful way to start the day.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Pyotr Ilyich Tchaikovsky was a Russian composer who wrote some of the most famous music ever. He wrote the music for ballets like Swan Lake and The Nutcracker. He also wrote a special album of piano pieces just for children. His music can make you feel happy, sad, excited, or peaceful. Children all over the world love his Nutcracker music at Christmas time.",
      zh: "彼得·伊里奇·柴可夫斯基是一位俄罗斯作曲家，他写了一些有史以来最著名的音乐。他为《天鹅湖》和《胡桃夹子》等芭蕾舞剧写了音乐。他还专门为孩子们写了一本特别的钢琴曲集。他的音乐可以让你感到快乐、悲伤、兴奋或平静。世界各地的孩子们在圣诞节都喜欢他的《胡桃夹子》音乐。"
    },
    aboutPiece: {
      en: "Morning Prayer is the very first piece in Tchaikovsky's Children's Album. The music is calm and reverent, like the quiet of early morning. It sounds peaceful and thoughtful, a gentle way to start the day. The melody moves slowly with a feeling of gratitude. Tchaikovsky wanted children to begin each day with peace.",
      zh: "《晨祷》是柴可夫斯基《儿童曲集》的第一首曲子。音乐平静虔诚，像清晨的宁静。听起来平和而沉思，是开始一天的温柔方式。旋律带着感恩的感觉缓慢移动。柴可夫斯基希望孩子们每天都以平静开始。"
    }
  },

  // ============ KABALEVSKY CHILDREN'S PIECES - 7 PIECES (Lenore Engdahl) ============
  {
    id: "kabalevsky_little_song",
    composer: { en: "Dmitri Kabalevsky", zh: "卡巴列夫斯基" },
    title: { en: "A Little Song, Op. 27", zh: "小歌曲" },
    audioSrc: "/audio/kabalevsky_little_song.mp3",
    coverSrc: "/covers/kabalevsky_little_song.svg",
    moodTags: ["sweet", "simple", "singing"],
    tempo: "slow",
    reasonForKids: "A sweet, simple song easy to hum along.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Dmitri Kabalevsky was a Russian composer who believed music should be for everyone, especially children. He wrote many piano pieces that are fun and easy for young students to learn. He visited schools to teach children about music and how to listen. His pieces have exciting rhythms and catchy melodies. He wanted every child to love and understand classical music.",
      zh: "德米特里·卡巴列夫斯基是一位俄罗斯作曲家，他相信音乐应该属于每个人，尤其是孩子。他写了许多有趣且易于年轻学生学习的钢琴曲。他访问学校教孩子们音乐和如何聆听。他的作品有令人兴奋的节奏和朗朗上口的旋律。他希望每个孩子都能热爱和理解古典音乐。"
    },
    aboutPiece: {
      en: "Little Song is a sweet, simple melody that is easy to love. The music sounds like humming a tune to yourself. It is gentle and warm, like a song your mother might sing. The notes move calmly without hurrying anywhere. Kabalevsky shows that the simplest songs can be the most beautiful.",
      zh: "《小歌曲》是一首容易喜爱的甜美简单旋律。音乐听起来像在自己哼唱一首曲调。它温柔而温暖，像你妈妈可能唱的歌。音符平静地移动，不急于去任何地方。卡巴列夫斯基展示了最简单的歌曲可以是最美丽的。"
    }
  },
  {
    id: "kabalevsky_old_dance",
    composer: { en: "Dmitri Kabalevsky", zh: "卡巴列夫斯基" },
    title: { en: "An Old Dance, Op. 27", zh: "古老的舞曲" },
    audioSrc: "/audio/kabalevsky_old_dance.mp3",
    coverSrc: "/covers/kabalevsky_old_dance.svg",
    moodTags: ["elegant", "graceful", "nostalgic"],
    tempo: "medium",
    reasonForKids: "An elegant dance from long ago.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Dmitri Kabalevsky was a Russian composer who believed music should be for everyone, especially children. He wrote many piano pieces that are fun and easy for young students to learn. He visited schools to teach children about music and how to listen. His pieces have exciting rhythms and catchy melodies. He wanted every child to love and understand classical music.",
      zh: "德米特里·卡巴列夫斯基是一位俄罗斯作曲家，他相信音乐应该属于每个人，尤其是孩子。他写了许多有趣且易于年轻学生学习的钢琴曲。他访问学校教孩子们音乐和如何聆听。他的作品有令人兴奋的节奏和朗朗上口的旋律。他希望每个孩子都能热爱和理解古典音乐。"
    },
    aboutPiece: {
      en: "This elegant piece sounds like a dance from long, long ago. The melody moves gracefully like people in old-fashioned clothes. It has a nostalgic feeling, like looking at old photographs. The music is refined and beautiful in a simple way. Kabalevsky imagined what dances were like in the old days.",
      zh: "这首优雅的曲子听起来像很久很久以前的舞蹈。旋律优雅地移动，像穿着老式衣服的人们。它有一种怀旧的感觉，像看着老照片。音乐以简单的方式精致而美丽。卡巴列夫斯基想象了过去的舞蹈是什么样的。"
    }
  },
  {
    id: "kabalevsky_toccatina",
    composer: { en: "Dmitri Kabalevsky", zh: "卡巴列夫斯基" },
    title: { en: "Toccatina, Op. 27", zh: "小托卡塔" },
    audioSrc: "/audio/kabalevsky_toccatina.mp3",
    coverSrc: "/covers/kabalevsky_toccatina.svg",
    moodTags: ["energetic", "playful", "fast"],
    tempo: "fast",
    reasonForKids: "A quick, energetic piece full of fun!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Dmitri Kabalevsky was a Russian composer who believed music should be for everyone, especially children. He wrote many piano pieces that are fun and easy for young students to learn. He visited schools to teach children about music and how to listen. His pieces have exciting rhythms and catchy melodies. He wanted every child to love and understand classical music.",
      zh: "德米特里·卡巴列夫斯基是一位俄罗斯作曲家，他相信音乐应该属于每个人，尤其是孩子。他写了许多有趣且易于年轻学生学习的钢琴曲。他访问学校教孩子们音乐和如何聆听。他的作品有令人兴奋的节奏和朗朗上口的旋律。他希望每个孩子都能热爱和理解古典音乐。"
    },
    aboutPiece: {
      en: "Toccatina is a fast, exciting piece that gets your fingers moving. The music runs along with energy and excitement. It sounds like racing or chasing something fun. The notes come quickly one after another. This piece helps you build speed and have fun at the same time.",
      zh: "《小托卡塔》是一首快速、令人兴奋的曲子，让你的手指动起来。音乐带着能量和兴奋奔跑着。听起来像在赛跑或追逐有趣的东西。音符一个接一个快速出现。这首曲子帮助你提高速度，同时也很有趣。"
    }
  },
  {
    id: "kabalevsky_scherzo",
    composer: { en: "Dmitri Kabalevsky", zh: "卡巴列夫斯基" },
    title: { en: "Scherzo, Op. 27", zh: "谐谑曲" },
    audioSrc: "/audio/kabalevsky_scherzo.mp3",
    coverSrc: "/covers/kabalevsky_scherzo.svg",
    moodTags: ["playful", "bouncy", "cheerful"],
    tempo: "fast",
    reasonForKids: "A bouncy, cheerful piece that makes you smile!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Dmitri Kabalevsky was a Russian composer who believed music should be for everyone, especially children. He wrote many piano pieces that are fun and easy for young students to learn. He visited schools to teach children about music and how to listen. His pieces have exciting rhythms and catchy melodies. He wanted every child to love and understand classical music.",
      zh: "德米特里·卡巴列夫斯基是一位俄罗斯作曲家，他相信音乐应该属于每个人，尤其是孩子。他写了许多有趣且易于年轻学生学习的钢琴曲。他访问学校教孩子们音乐和如何聆听。他的作品有令人兴奋的节奏和朗朗上口的旋律。他希望每个孩子都能热爱和理解古典音乐。"
    },
    aboutPiece: {
      en: "Scherzo means joke in Italian, and this piece is full of playful fun. The music bounces along with a cheerful, teasing feeling. It sounds like someone playing tricks and laughing. The melody hops and skips with joy. Kabalevsky loved making music that made children smile.",
      zh: "Scherzo在意大利语中意味着玩笑，这首曲子充满顽皮的乐趣。音乐带着欢快、戏弄的感觉跳跃着。听起来像有人在开玩笑和欢笑。旋律带着喜悦蹦蹦跳跳。卡巴列夫斯基喜欢创作让孩子们微笑的音乐。"
    }
  },
  {
    id: "kabalevsky_little_waltz",
    composer: { en: "Dmitri Kabalevsky", zh: "卡巴列夫斯基" },
    title: { en: "A Little Waltz, Op. 27", zh: "小圆舞曲" },
    audioSrc: "/audio/kabalevsky_little_waltz.mp3",
    coverSrc: "/covers/kabalevsky_little_waltz.svg",
    moodTags: ["dancing", "graceful", "gentle"],
    tempo: "medium",
    reasonForKids: "A gentle waltz perfect for spinning!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Dmitri Kabalevsky was a Russian composer who believed music should be for everyone, especially children. He wrote many piano pieces that are fun and easy for young students to learn. He visited schools to teach children about music and how to listen. His pieces have exciting rhythms and catchy melodies. He wanted every child to love and understand classical music.",
      zh: "德米特里·卡巴列夫斯基是一位俄罗斯作曲家，他相信音乐应该属于每个人，尤其是孩子。他写了许多有趣且易于年轻学生学习的钢琴曲。他访问学校教孩子们音乐和如何聆听。他的作品有令人兴奋的节奏和朗朗上口的旋律。他希望每个孩子都能热爱和理解古典音乐。"
    },
    aboutPiece: {
      en: "This gentle waltz sways softly like dancing with a friend. The melody spins in graceful circles around the room. It is not too fast, perfect for learning to feel waltz rhythm. The music is sweet and makes you want to twirl around. It is a wonderful piece for your first dance.",
      zh: "这首温柔的圆舞曲像和朋友跳舞一样轻轻摇摆。旋律在房间里优雅地转圈。它不太快，非常适合学习感受华尔兹节奏。音乐甜美，让你想转圈。这是你第一支舞的美妙作品。"
    }
  },
  {
    id: "kabalevsky_fairy_tale",
    composer: { en: "Dmitri Kabalevsky", zh: "卡巴列夫斯基" },
    title: { en: "Fairy Tale, Op. 27", zh: "童话" },
    audioSrc: "/audio/kabalevsky_fairy_tale.mp3",
    coverSrc: "/covers/kabalevsky_fairy_tale.svg",
    moodTags: ["magical", "dreamy", "storytelling"],
    tempo: "medium",
    reasonForKids: "A magical story told through music!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Dmitri Kabalevsky was a Russian composer who believed music should be for everyone, especially children. He wrote many piano pieces that are fun and easy for young students to learn. He visited schools to teach children about music and how to listen. His pieces have exciting rhythms and catchy melodies. He wanted every child to love and understand classical music.",
      zh: "德米特里·卡巴列夫斯基是一位俄罗斯作曲家，他相信音乐应该属于每个人，尤其是孩子。他写了许多有趣且易于年轻学生学习的钢琴曲。他访问学校教孩子们音乐和如何聆听。他的作品有令人兴奋的节奏和朗朗上口的旋律。他希望每个孩子都能热爱和理解古典音乐。"
    },
    aboutPiece: {
      en: "Fairy Tale is a magical piece that tells a story without words. The music sounds mysterious and wonderful, like entering an enchanted world. You can imagine princes, princesses, and magical creatures. The melody weaves a spell of imagination and wonder. Kabalevsky captures the magic of story time in music.",
      zh: "《童话》是一首不用言语讲述故事的神奇曲子。音乐听起来神秘而美妙，像进入了一个魔法世界。你可以想象王子、公主和神奇的生物。旋律编织出想象力和奇迹的魔法。卡巴列夫斯基在音乐中捕捉了讲故事时间的魔力。"
    }
  },
  {
    id: "kabalevsky_horseman",
    composer: { en: "Dmitri Kabalevsky", zh: "卡巴列夫斯基" },
    title: { en: "The Horseman, Op. 27", zh: "骑士" },
    audioSrc: "/audio/kabalevsky_horseman.mp3",
    coverSrc: "/covers/kabalevsky_horseman.svg",
    moodTags: ["galloping", "exciting", "adventurous"],
    tempo: "fast",
    reasonForKids: "Galloping like a horse on an adventure!",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Dmitri Kabalevsky was a Russian composer who believed music should be for everyone, especially children. He wrote many piano pieces that are fun and easy for young students to learn. He visited schools to teach children about music and how to listen. His pieces have exciting rhythms and catchy melodies. He wanted every child to love and understand classical music.",
      zh: "德米特里·卡巴列夫斯基是一位俄罗斯作曲家，他相信音乐应该属于每个人，尤其是孩子。他写了许多有趣且易于年轻学生学习的钢琴曲。他访问学校教孩子们音乐和如何聆听。他的作品有令人兴奋的节奏和朗朗上口的旋律。他希望每个孩子都能热爱和理解古典音乐。"
    },
    aboutPiece: {
      en: "The Horseman gallops along with exciting, rhythmic energy. The music sounds like a horse running fast across the fields. You can feel the pounding of hooves in the strong rhythm. The melody is bold and adventurous. This thrilling piece makes you feel like you are riding a mighty horse.",
      zh: "《骑士》带着令人兴奋的节奏能量奔驰着。音乐听起来像一匹马在田野上快速奔跑。你可以在强劲的节奏中感受到马蹄的敲击。旋律大胆而富有冒险精神。这首刺激的曲子让你感觉像在骑着一匹强壮的马。"
    }
  },
  {
    id: "kabalevsky_cradle_song",
    composer: { en: "Dmitri Kabalevsky", zh: "卡巴列夫斯基" },
    title: { en: "Cradle Song, Op. 27", zh: "摇篮曲" },
    audioSrc: "/audio/kabalevsky_cradle_song.mp3",
    coverSrc: "/covers/kabalevsky_cradle_song.svg",
    moodTags: ["gentle", "soothing", "sleepy"],
    tempo: "slow",
    reasonForKids: "A soothing lullaby for bedtime.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Dmitri Kabalevsky was a Russian composer who believed music should be for everyone, especially children. He wrote many piano pieces that are fun and easy for young students to learn. He visited schools to teach children about music and how to listen. His pieces have exciting rhythms and catchy melodies. He wanted every child to love and understand classical music.",
      zh: "德米特里·卡巴列夫斯基是一位俄罗斯作曲家，他相信音乐应该属于每个人，尤其是孩子。他写了许多有趣且易于年轻学生学习的钢琴曲。他访问学校教孩子们音乐和如何聆听。他的作品有令人兴奋的节奏和朗朗上口的旋律。他希望每个孩子都能热爱和理解古典音乐。"
    },
    aboutPiece: {
      en: "Cradle Song is a soothing lullaby to rock a baby to sleep. The melody sways gently like a cradle moving back and forth. The music is soft and calming, perfect for bedtime. You can imagine a mother singing sweetly to her child. Kabalevsky wrote this with love and tenderness.",
      zh: "《摇篮曲》是一首舒缓的催眠曲，让宝宝入睡。旋律像摇篮来回摇动一样轻轻摇摆。音乐柔和宁静，非常适合睡前。你可以想象一位母亲对她的孩子甜蜜地唱歌。卡巴列夫斯基用爱和温柔写了这首曲子。"
    }
  },
  {
    id: "kabalevsky_novelette",
    composer: { en: "Dmitri Kabalevsky", zh: "卡巴列夫斯基" },
    title: { en: "Novelette, Op. 27", zh: "小故事" },
    audioSrc: "/audio/kabalevsky_novelette.mp3",
    coverSrc: "/covers/kabalevsky_novelette.svg",
    moodTags: ["storytelling", "expressive", "charming"],
    tempo: "medium",
    reasonForKids: "A charming little story in music.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Dmitri Kabalevsky was a Russian composer who believed music should be for everyone, especially children. He wrote many piano pieces that are fun and easy for young students to learn. He visited schools to teach children about music and how to listen. His pieces have exciting rhythms and catchy melodies. He wanted every child to love and understand classical music.",
      zh: "德米特里·卡巴列夫斯基是一位俄罗斯作曲家，他相信音乐应该属于每个人，尤其是孩子。他写了许多有趣且易于年轻学生学习的钢琴曲。他访问学校教孩子们音乐和如何聆听。他的作品有令人兴奋的节奏和朗朗上口的旋律。他希望每个孩子都能热爱和理解古典音乐。"
    },
    aboutPiece: {
      en: "A Novelette is like a short story told through music. This piece has an expressive melody that seems to be telling you something. The music changes as the story moves along, with happy and thoughtful parts. It sounds charming and keeps you interested until the end. Kabalevsky was great at telling stories with his piano music.",
      zh: "《小故事》就像通过音乐讲述的短篇故事。这首曲子有一段富有表情的旋律，似乎在告诉你什么。音乐随着故事的发展而变化，有快乐和沉思的部分。它听起来迷人，让你一直感兴趣到最后。卡巴列夫斯基擅长用他的钢琴音乐讲故事。"
    }
  },

  // ============ SATIE - 1 PIECE (Rafi Simcha) ============
  {
    id: "satie_gymnopedie_1",
    composer: { en: "Erik Satie", zh: "萨蒂" },
    title: { en: "Gymnopédie No. 1", zh: "第一号吉诺佩迪" },
    audioSrc: "/audio/satie_gymnopedie_1_new.mp3",
    coverSrc: "/covers/satie_gymnopedie_1.svg",
    moodTags: ["calm", "dreamy", "peaceful"],
    tempo: "slow",
    reasonForKids: "Very calm and dreamy, like floating on a cloud.",
    verificationStatus: "verified",
    aboutComposer: {
      en: "Erik Satie was a French composer who liked to do things differently from other musicians. He wrote music that is calm, simple, and very peaceful. He had a funny sense of humor and gave his pieces unusual names. His Gymnopedie pieces are perfect for relaxing and daydreaming. He showed that music does not have to be complicated to be beautiful.",
      zh: "埃里克·萨蒂是一位法国作曲家，他喜欢做与其他音乐家不同的事情。他写的音乐平静、简单、非常安详。他有一种有趣的幽默感，给他的作品起了不寻常的名字。他的《吉诺佩迪》作品非常适合放松和做白日梦。他证明了音乐不必复杂也可以很美丽。"
    },
    aboutPiece: {
      en: "Gymnopedie is a calm, dreamy piece that floats gently through the air. The music is simple with soft, peaceful chords. It sounds like clouds drifting slowly across a blue sky. Satie wanted this music to help people feel relaxed and peaceful. It is one of the most calming pieces of music ever written.",
      zh: "《吉诺佩迪》是一首平静、梦幻的曲子，在空中轻柔飘浮。音乐简单，带有柔和、平静的和弦。听起来像云彩在蓝天上缓缓飘过。萨蒂希望这音乐帮助人们感到放松和平静。这是有史以来最令人平静的音乐作品之一。"
    }
  }
];

/**
 * Get a random selection of pieces for a game session.
 * Returns pairs of pieces for comparison rounds.
 */
export function getRandomPiecePairs(count: number): [MusicPiece, MusicPiece][] {
  const shuffled = [...pieces].sort(() => Math.random() - 0.5);
  const pairs: [MusicPiece, MusicPiece][] = [];

  for (let i = 0; i < count && i * 2 + 1 < shuffled.length; i++) {
    pairs.push([shuffled[i * 2], shuffled[i * 2 + 1]]);
  }

  while (pairs.length < count) {
    const idx1 = Math.floor(Math.random() * pieces.length);
    let idx2 = Math.floor(Math.random() * pieces.length);
    while (idx2 === idx1 && pieces.length > 1) {
      idx2 = Math.floor(Math.random() * pieces.length);
    }
    pairs.push([pieces[idx1], pieces[idx2]]);
  }

  return pairs;
}

/**
 * Filter pieces by mood tags.
 */
export function filterByMood(tags: string[]): MusicPiece[] {
  return pieces.filter(piece =>
    piece.moodTags.some(tag => tags.includes(tag))
  );
}

/**
 * Filter pieces by tempo.
 */
export function filterByTempo(tempo: "slow" | "medium" | "fast"): MusicPiece[] {
  return pieces.filter(piece => piece.tempo === tempo);
}
