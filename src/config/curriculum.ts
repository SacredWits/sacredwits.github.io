import type { Locale } from '../i18n/locales';

/**
 * THE MAP OF THE SITE. Everything a visitor can navigate to is defined here.
 * To add or rename a subject, edit this file only; menus and pages follow.
 *
 * Shape of the library
 *   Track   (Islamic | Academic)
 *    ├─ Stage   (Foundation, Primary, Middle)        <- learn by age, in order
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
  slug: 'foundation' | 'primary' | 'middle' | 'open';
  icon: string;
  label: Text;
  ages: Text;
  intro: Text;
  /** true: shown as an age path. false: reachable only through "Explore by topic". */
  path: boolean;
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
export const getSubject = (track: string, slug: string) => subjects[track as Track['slug']]?.find((s) => s.slug === slug);
