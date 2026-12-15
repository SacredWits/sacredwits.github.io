import type { Locale } from '../i18n/locales';

/**
 * THE MAP OF THE SITE. Everything a visitor can navigate to is defined here.
 * To add or rename a subject, edit this file only; menus and pages follow.
 *
 * Shape of the library
 *   Track   (Islamic | Academic)
 *    ├─ Stage   (For Parents, Foundation, Primary, Middle) <- learn by age, in order
 *    │          For Parents has its own subjects (guidance for mothers and fathers,
 *    │          pregnancy to age 3); its lessons are not listed under Explore by topic.
 *    │    └─ Subject  -> numbered lessons
 *    └─ Topics  (every subject, all stages together) <- explore by topic
 *         `open` lessons (teens & adults) appear only here.
 */

export type Text = Record<Locale, string>;

export interface Track {
  slug: 'islamic' | 'academic';
  icon: string;
  label: Text;
  blurb: Text;
}

export interface Stage {
  slug: 'parents' | 'foundation' | 'primary' | 'middle' | 'open';
  icon: string;
  label: Text;
  ages: Text;
  intro: Text;
  /** true: shown as an age path. false: reachable only through "Explore by topic". */
  path: boolean;
  /** Subjects of this stage when they differ from the track's own (For Parents). */
  subjects?: Record<Track['slug'], Subject[]>;
}

export interface Subject {
  slug: string;
  icon: string;
  label: Text;
}

export const tracks: Track[] = [
  {
    slug: 'islamic',
    icon: '🌙',
    label: {
      en: 'Islamic Learning',
      ar: 'التعليم الإسلامي',
      ur: 'اسلامی تعلیم',
      'ur-latn': 'Islami Taleem',
      hi: 'इस्लामी तालीम', bn: 'ইসলামী শিক্ষা',
    },
    blurb: {
      en: 'Quran, beliefs, worship, character and history, step by step.',
      ar: 'القرآن والعقيدة والعبادات والأخلاق والتاريخ، خطوة بخطوة.',
      ur: 'قرآن، عقائد، عبادات، اخلاق اور تاریخ، قدم بہ قدم۔',
      'ur-latn': 'Quran, aqaaid, ibaadaat, akhlaaq aur tareekh, qadam ba qadam.',
      hi: 'क़ुरआन, अक़ीदे, इबादत, अख़लाक़ और इतिहास, क़दम-ब-क़दम।', bn: 'কুরআন, আকিদা, ইবাদত, চরিত্র ও ইতিহাস, ধাপে ধাপে।',
    },
  },
  {
    slug: 'academic',
    icon: '🎓',
    label: {
      en: 'School Subjects',
      ar: 'المواد الدراسية',
      ur: 'اسکولی علوم',
      'ur-latn': 'School ke uloom',
      hi: 'स्कूली पढ़ाई', bn: 'স্কুলের বিষয়',
    },
    blurb: {
      en: 'Language, math, science and more, in a clear order like school.',
      ar: 'اللغة والرياضيات والعلوم وغيرها، بترتيب واضح كالمدرسة.',
      ur: 'زبان، ریاضی، سائنس اور بہت کچھ، اسکول کی طرح واضح ترتیب سے۔',
      'ur-latn': 'Zabaan, riyazi, science aur bahut kuch, school ki tarah waazeh tarteeb se.',
      hi: 'भाषा, गणित, विज्ञान और बहुत कुछ, स्कूल की तरह साफ़ क्रम में।', bn: 'ভাষা, গণিত, বিজ্ঞান ও আরও অনেক কিছু, স্কুলের মতো স্পষ্ট ক্রমে।',
    },
  },
];

export const stages: Stage[] = [
  {
    slug: 'parents',
    icon: '👪',
    path: true,
    subjects: {
      islamic: [
      { slug: 'before-birth', icon: '🤰', label: { en: 'Before Birth & the Newborn', ar: 'قبل الولادة ومع المولود', ur: 'پیدائش سے پہلے اور نومولود', 'ur-latn': 'Paidaish se pehle aur naumolood', hi: 'पैदाइश से पहले और नवजात', bn: 'জন্মের আগে ও নবজাতক' } },
      { slug: 'first-words', icon: '🗣️', label: { en: 'First Words of Faith', ar: 'أولى كلمات الإيمان', ur: 'ایمان کے پہلے الفاظ', 'ur-latn': 'Imaan ke pehle alfaaz', hi: 'ईमान के पहले अल्फ़ाज़', bn: 'ঈমানের প্রথম কথা' } },
      { slug: 'good-habits', icon: '🌼', label: { en: 'Good Habits & Manners', ar: 'العادات الحسنة والآداب', ur: 'اچھی عادتیں اور آداب', 'ur-latn': 'Achhi aadatein aur aadaab', hi: 'अच्छी आदतें और आदाब', bn: 'ভালো অভ্যাস ও আদব' } },
      { slug: 'home-of-faith', icon: '🏡', label: { en: 'A Home of Faith', ar: 'بيت يعمره الإيمان', ur: 'ایمان والا گھر', 'ur-latn': 'Imaan wala ghar', hi: 'ईमान वाला घर', bn: 'ঈমানের ঘর' } },
      { slug: 'stories', icon: '📚', label: { en: 'Stories to Tell', ar: 'قصص نحكيها', ur: 'سنانے کی کہانیاں', 'ur-latn': 'Sunaane ki kahaaniyan', hi: 'सुनाने की कहानियाँ', bn: 'শোনানোর গল্প' } },
      { slug: 'parent-heart', icon: '💚', label: { en: "The Parent's Heart", ar: 'قلب الوالدين', ur: 'والدین کا دل', 'ur-latn': 'Waalidain ka dil', hi: 'माँ-बाप का दिल', bn: 'মা-বাবার হৃদয়' } },
      ],
      academic: [
      { slug: 'talk-read', icon: '💬', label: { en: 'Talking & Reading Together', ar: 'الحديث والقراءة معًا', ur: 'مل کر بات کرنا اور پڑھنا', 'ur-latn': 'Mil kar baat karna aur parhna', hi: 'मिलकर बात करना और पढ़ना', bn: 'একসাথে কথা বলা ও পড়া' } },
      { slug: 'play-learn', icon: '🧸', label: { en: 'Learning Through Play', ar: 'التعلّم باللعب', ur: 'کھیل کے ذریعے سیکھنا', 'ur-latn': 'Khel ke zariye seekhna', hi: 'खेल के ज़रिए सीखना', bn: 'খেলার মাধ্যমে শেখা' } },
      { slug: 'numbers-shapes', icon: '🔺', label: { en: 'Numbers, Shapes & Patterns', ar: 'الأعداد والأشكال والأنماط', ur: 'گنتی، شکلیں اور نمونے', 'ur-latn': 'Ginti, shaklein aur namoone', hi: 'गिनती, शक्लें और पैटर्न', bn: 'সংখ্যা, আকার ও নকশা' } },
      { slug: 'senses-nature', icon: '🌳', label: { en: 'Senses & Nature', ar: 'الحواس والطبيعة', ur: 'حواس اور قدرت', 'ur-latn': 'Hawaas aur qudrat', hi: 'इंद्रियाँ और क़ुदरत', bn: 'ইন্দ্রিয় ও প্রকৃতি' } },
      { slug: 'screens', icon: '📵', label: { en: 'Screens & Little Ones', ar: 'الشاشات والصغار', ur: 'اسکرین اور چھوٹے بچے', 'ur-latn': 'Screen aur chhote bachche', hi: 'स्क्रीन और छोटे बच्चे', bn: 'স্ক্রিন ও ছোট শিশু' } },
      { slug: 'healthy', icon: '🍎', label: { en: 'Growing Up Healthy', ar: 'نموّ صحي', ur: 'صحت مند پرورش', 'ur-latn': 'Sehatmand parwarish', hi: 'सेहतमंद परवरिश', bn: 'সুস্থভাবে বেড়ে ওঠা' } },
      ],
    },
    label: { en: 'For Parents', ar: 'للوالدين', ur: 'والدین کے لیے', 'ur-latn': 'Waalidain ke liye', hi: 'माँ-बाप के लिए', bn: 'বাবা-মায়ের জন্য' },
    ages: {
      en: 'Pregnancy to age 3',
      ar: 'من الحمل إلى 3 سنوات',
      ur: 'حمل سے 3 سال تک',
      'ur-latn': 'Hamal se 3 saal tak',
      hi: 'हमल से 3 साल तक', bn: 'গর্ভাবস্থা থেকে 3 বছর',
    },
    intro: {
      en: 'For mothers and fathers: raising children who love goodness and learning, from before birth.',
      ar: 'للأمهات والآباء: تربية أطفال يحبّون الخير والعلم، من قبل الولادة.',
      ur: 'ماؤں اور باپوں کے لیے: ایسے بچوں کی پرورش جو نیکی اور علم سے محبت کریں، پیدائش سے پہلے ہی سے۔',
      'ur-latn': 'Maaon aur baapon ke liye: aise bachchon ki parwarish jo neki aur ilm se mohabbat karein, paidaish se pehle hi se.',
      hi: 'माँओं और बापों के लिए: ऐसे बच्चों की परवरिश जो नेकी और इल्म से मोहब्बत करें, पैदाइश से पहले ही से।', bn: 'মা-বাবার জন্য: এমন সন্তান গড়ে তোলা যারা ভালো কাজ ও জ্ঞানকে ভালোবাসে, জন্মের আগে থেকেই।',
    },
  },
  {
    slug: 'foundation',
    icon: '🌱',
    path: true,
    label: { en: 'Foundation', ar: 'التأسيس', ur: 'بنیاد', 'ur-latn': 'Buniyaad', hi: 'बुनियाद', bn: 'ভিত্তি' },
    ages: {
      en: 'Ages 4–7',
      ar: 'من 4 إلى 7 سنوات',
      ur: 'عمر 4 سے 7 سال',
      'ur-latn': 'Umar 4 se 7 saal',
      hi: 'उम्र 4 से 7 साल', bn: '4 থেকে 7 বছর',
    },
    intro: {
      en: 'Gentle first steps: stories, sounds, numbers and simple habits.',
      ar: 'خطوات أولى لطيفة: قصص وأصوات وأرقام وعادات بسيطة.',
      ur: 'نرم پہلے قدم: کہانیاں، آوازیں، گنتی اور سادہ عادتیں۔',
      'ur-latn': 'Narm pehle qadam: kahaaniyan, aawaazein, ginti aur saada aadatein.',
      hi: 'नरम पहले क़दम: कहानियाँ, आवाज़ें, गिनती और सादी आदतें।', bn: 'কোমল প্রথম পদক্ষেপ: গল্প, শব্দ, গণনা ও সহজ অভ্যাস।',
    },
  },
  {
    slug: 'primary',
    icon: '🌿',
    path: true,
    label: { en: 'Primary', ar: 'المرحلة الابتدائية', ur: 'ابتدائی', 'ur-latn': 'Ibtidai', hi: 'प्राथमिक', bn: 'প্রাথমিক' },
    ages: {
      en: 'Ages 8–11',
      ar: 'من 8 إلى 11 سنة',
      ur: 'عمر 8 سے 11 سال',
      'ur-latn': 'Umar 8 se 11 saal',
      hi: 'उम्र 8 से 11 साल', bn: '8 থেকে 11 বছর',
    },
    intro: {
      en: 'Building real skills: reading, understanding and learning on their own.',
      ar: 'بناء مهارات حقيقية: القراءة والفهم والتعلّم الذاتي.',
      ur: 'حقیقی صلاحیتیں بنانا: پڑھنا، سمجھنا اور خود سیکھنا۔',
      'ur-latn': 'Haqeeqi salaahiyatein banana: parhna, samajhna aur khud seekhna.',
      hi: 'असली हुनर बनाना: पढ़ना, समझना और ख़ुद सीखना।', bn: 'প্রকৃত দক্ষতা গড়া: পড়া, বোঝা এবং নিজে শেখা।',
    },
  },
  {
    slug: 'middle',
    icon: '🌳',
    path: true,
    label: { en: 'Middle', ar: 'المرحلة المتوسطة', ur: 'درمیانی', 'ur-latn': 'Darmiyani', hi: 'माध्यमिक', bn: 'মাধ্যমিক' },
    ages: {
      en: 'Ages 12–14',
      ar: 'من 12 إلى 14 سنة',
      ur: 'عمر 12 سے 14 سال',
      'ur-latn': 'Umar 12 se 14 saal',
      hi: 'उम्र 12 से 14 साल', bn: '12 থেকে 14 বছর',
    },
    intro: {
      en: 'Deeper understanding: asking why, connecting ideas and thinking clearly.',
      ar: 'فهم أعمق: السؤال عن السبب وربط الأفكار والتفكير بوضوح.',
      ur: 'گہری سمجھ: وجہ پوچھنا، باتوں کو جوڑنا اور صاف سوچنا۔',
      'ur-latn': 'Gehri samajh: wajah poochna, baaton ko jodna aur saaf sochna.',
      hi: 'गहरी समझ: वजह पूछना, बातों को जोड़ना और साफ़ सोचना।', bn: 'গভীর বোঝাপড়া: কারণ জিজ্ঞাসা করা, ধারণা জোড়া লাগানো এবং স্পষ্ট ভাবনা।',
    },
  },
  {
    slug: 'open',
    icon: '🧭',
    path: false,
    label: {
      en: 'Teens & adults',
      ar: 'للشباب والكبار',
      ur: 'نوجوان اور بڑے',
      'ur-latn': 'Nojawan aur bade',
      hi: 'किशोर और बड़े', bn: 'কিশোর ও বড়রা',
    },
    ages: {
      en: 'Ages 15 and up',
      ar: 'من 15 سنة فأكثر',
      ur: '15 سال اور اس سے اوپر',
      'ur-latn': '15 saal aur us se oopar',
      hi: '15 साल और उससे ऊपर', bn: '15 বছর ও তার বেশি',
    },
    intro: {
      en: 'For older learners: no fixed levels, just pick a topic.',
      ar: 'للمتعلّمين الأكبر سنًّا: بلا مستويات ثابتة، اختر موضوعًا فقط.',
      ur: 'بڑے طلبہ کے لیے: کوئی مقررہ درجہ نہیں، بس موضوع چنیں۔',
      'ur-latn': 'Bade talba ke liye: koi muqarrara darja nahin, bas mauzoo chunein.',
      hi: 'बड़े सीखने वालों के लिए: कोई तय दर्जा नहीं, बस विषय चुनें।', bn: 'বড় শিক্ষার্থীদের জন্য: নির্দিষ্ট স্তর নেই, শুধু একটি বিষয় বেছে নিন।',
    },
  },
];

export const subjects: Record<Track['slug'], Subject[]> = {
  islamic: [
    { slug: 'quran', icon: '📖', label: { en: 'Quran', ar: 'القرآن', ur: 'قرآن', 'ur-latn': 'Quran', hi: 'क़ुरआन', bn: 'কুরআন' } },
    { slug: 'beliefs', icon: '✨', label: { en: 'Beliefs', ar: 'العقيدة', ur: 'عقائد', 'ur-latn': 'Aqaaid', hi: 'अक़ीदे', bn: 'আকিদা' } },
    { slug: 'worship', icon: '🕌', label: { en: 'Worship', ar: 'العبادات', ur: 'عبادات', 'ur-latn': 'Ibaadaat', hi: 'इबादत', bn: 'ইবাদত' } },
    {
      slug: 'seerah',
      icon: '🌴',
      label: { en: 'Prophets & Seerah', ar: 'الأنبياء والسيرة', ur: 'انبیاء اور سیرت', 'ur-latn': 'Anbiya aur Seerat', hi: 'नबी और सीरत', bn: 'নবীগণ ও সীরাত' },
    },
    {
      slug: 'character',
      icon: '🤝',
      label: { en: 'Character & Manners', ar: 'الأخلاق والآداب', ur: 'اخلاق و آداب', 'ur-latn': 'Akhlaaq o Aadaab', hi: 'अख़लाक़ और आदाब', bn: 'চরিত্র ও আদব' },
    },
    {
      slug: 'history',
      icon: '🏛️',
      label: { en: 'Islamic History', ar: 'التاريخ الإسلامي', ur: 'اسلامی تاریخ', 'ur-latn': 'Islami Tareekh', hi: 'इस्लामी इतिहास', bn: 'ইসলামের ইতিহাস' },
    },
  ],
  academic: [
    {
      slug: 'language',
      icon: '✏️',
      label: { en: 'Language & Reading', ar: 'اللغة والقراءة', ur: 'زبان اور پڑھنا', 'ur-latn': 'Zabaan aur Parhna', hi: 'भाषा और पढ़ना', bn: 'ভাষা ও পড়া' },
    },
    { slug: 'math', icon: '🔢', label: { en: 'Math', ar: 'الرياضيات', ur: 'ریاضی', 'ur-latn': 'Riyazi', hi: 'गणित', bn: 'গণিত' } },
    { slug: 'science', icon: '🔬', label: { en: 'Science', ar: 'العلوم', ur: 'سائنس', 'ur-latn': 'Science', hi: 'विज्ञान', bn: 'বিজ্ঞান' } },
    {
      slug: 'humanities',
      icon: '🌍',
      label: { en: 'History & Geography', ar: 'التاريخ والجغرافيا', ur: 'تاریخ اور جغرافیہ', 'ur-latn': 'Tareekh aur Joghrafia', hi: 'इतिहास और भूगोल', bn: 'ইতিহাস ও ভূগোল' },
    },
    {
      slug: 'technology',
      icon: '💻',
      label: { en: 'Computers & Technology', ar: 'الحاسوب والتقنية', ur: 'کمپیوٹر اور ٹیکنالوجی', 'ur-latn': 'Computer aur Technology', hi: 'कंप्यूटर और तकनीक', bn: 'কম্পিউটার ও প্রযুক্তি' },
    },
    {
      slug: 'life',
      icon: '🧭',
      label: { en: 'Life Skills', ar: 'المهارات الحياتية', ur: 'زندگی کی مہارتیں', 'ur-latn': 'Zindagi ki Maharatein', hi: 'जीवन कौशल', bn: 'জীবন-দক্ষতা' },
    },
  ],
};

export const trackSlugs = tracks.map((t) => t.slug) as [Track['slug'], ...Track['slug'][]];
export const stageSlugs = stages.map((s) => s.slug) as [Stage['slug'], ...Stage['slug'][]];
export const pathStages = stages.filter((s) => s.path);

export const getTrack = (slug: string) => tracks.find((t) => t.slug === slug);
export const getStage = (slug: string) => stages.find((s) => s.slug === slug);
/** Subjects shown in a stage: its own list if it has one, otherwise the track's. */
export const stageSubjects = (track: Track['slug'], stage: Stage): Subject[] => stage.subjects?.[track] ?? subjects[track];
/** A subject of a track; with `stage`, a subject of that stage. */
export const getSubject = (track: string, slug: string, stage?: string) => {
  const st = stage ? getStage(stage) : undefined;
  const list = st ? stageSubjects(track as Track['slug'], st) : subjects[track as Track['slug']];
  return list?.find((s) => s.slug === slug);
};
