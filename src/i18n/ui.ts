import type { Locale } from './locales';

const strings = {
  siteName: { en: 'Sacred Wits', ar: 'Sacred Wits', ur: 'Sacred Wits', 'ur-latn': 'Sacred Wits', hi: 'Sacred Wits', bn: 'Sacred Wits' },
  tagline: {
    en: 'A step-by-step Islamic and school education for the whole family',
    ar: 'تعليم إسلامي ودراسي متدرّج للأسرة كلها',
    ur: 'پورے گھرانے کے لیے مرحلہ وار اسلامی اور اسکولی تعلیم',
    'ur-latn': 'Poore gharane ke liye marhala-war Islami aur school ki taleem',
    hi: 'पूरे परिवार के लिए क़दम-ब-क़दम इस्लामी और स्कूली तालीम', bn: 'পুরো পরিবারের জন্য ধাপে ধাপে ইসলামী ও স্কুলের শিক্ষা',
  },
  home: { en: 'Home', ar: 'الرئيسية', ur: 'ہوم', 'ur-latn': 'Home', hi: 'होम', bn: 'হোম' },
  language: { en: 'Language', ar: 'اللغة', ur: 'زبان', 'ur-latn': 'Zabaan', hi: 'ज़बान', bn: 'ভাষা' },
  notTranslated: {
    en: 'Not available in this language yet',
    ar: 'غير متوفر بهذه اللغة بعد',
    ur: 'یہ ابھی اس زبان میں دستیاب نہیں',
    'ur-latn': 'Yeh abhi is zabaan mein dastiyaab nahin',
    hi: 'यह अभी इस ज़बान में उपलब्ध नहीं', bn: 'এটি এখনো এই ভাষায় পাওয়া যায় না',
  },
  breadcrumb: { en: 'You are here', ar: 'أنت هنا', ur: 'آپ یہاں ہیں', 'ur-latn': 'Aap yahan hain', hi: 'आप यहाँ हैं', bn: 'আপনি এখানে আছেন' },

  chooseSection: {
    en: 'What would you like to learn?',
    ar: 'ماذا تريد أن تتعلّم؟',
    ur: 'آپ کیا سیکھنا چاہتے ہیں؟',
    'ur-latn': 'Aap kya seekhna chahte hain?',
    hi: 'आप क्या सीखना चाहते हैं?', bn: 'আপনি কী শিখতে চান?',
  },
  choosePath: {
    en: 'Choose a way to learn',
    ar: 'اختر طريقة التعلّم',
    ur: 'سیکھنے کا راستہ چنیں',
    'ur-latn': 'Seekhne ka raasta chunein',
    hi: 'सीखने का रास्ता चुनें', bn: 'শেখার পথ বেছে নিন',
  },
  chooseSubject: { en: 'Choose a subject', ar: 'اختر مادة', ur: 'مضمون چنیں', 'ur-latn': 'Mazmoon chunein', hi: 'विषय चुनें', bn: 'বিষয় বেছে নিন' },
  exploreTopics: {
    en: 'Explore by topic',
    ar: 'تصفّح حسب الموضوع',
    ur: 'موضوع کے لحاظ سے دیکھیں',
    'ur-latn': 'Mauzoo ke lihaaz se dekhein',
    hi: 'विषय के अनुसार देखें', bn: 'বিষয় অনুযায়ী দেখুন',
  },
  exploreBlurb: {
    en: 'For any age: pick a subject and see everything in it, from first steps to advanced.',
    ar: 'لأي عمر: اختر مادة لترى كل ما فيها، من البداية إلى المتقدّم.',
    ur: 'کسی بھی عمر کے لیے: ایک مضمون چنیں اور ابتدا سے اعلیٰ سطح تک سب کچھ دیکھیں۔',
    'ur-latn': 'Kisi bhi umar ke liye: ek mazmoon chunein aur ibtida se aala satah tak sab kuch dekhein.',
    hi: 'किसी भी उम्र के लिए: एक विषय चुनें और शुरू से आगे तक सब कुछ देखें।', bn: 'যেকোনো বয়সের জন্য: একটি বিষয় বেছে নিন এবং শুরু থেকে উচ্চ স্তর পর্যন্ত সবকিছু দেখুন।',
  },
  startHere: {
    en: 'Start with lesson 1',
    ar: 'ابدأ بالدرس 1',
    ur: 'سبق 1 سے شروع کریں',
    'ur-latn': 'Sabaq 1 se shuru karein',
    hi: 'पाठ 1 से शुरू करें', bn: 'পাঠ 1 থেকে শুরু করুন',
  },
  startOrder: {
    en: 'Follow the lessons in order, from 1.',
    ar: 'اتبع الدروس بالترتيب، من الدرس 1.',
    ur: 'اسباق کو ترتیب سے پڑھیں، سبق 1 سے۔',
    'ur-latn': 'Asbaaq ko tarteeb se parhein, sabaq 1 se.',
    hi: 'पाठों को क्रम से पढ़ें, पाठ 1 से।', bn: 'পাঠগুলো ক্রম অনুযায়ী পড়ুন, 1 নম্বর থেকে।',
  },

  lessonOne: { en: '1 lesson', ar: 'درس واحد', ur: '1 سبق', 'ur-latn': '1 sabaq', hi: '1 पाठ', bn: '1টি পাঠ' },
  lessonMany: { en: '{n} lessons', ar: '{n} دروس', ur: '{n} اسباق', 'ur-latn': '{n} asbaaq', hi: '{n} पाठ', bn: '{n}টি পাঠ' },
  lessonN: { en: 'Lesson {n}', ar: 'الدرس {n}', ur: 'سبق {n}', 'ur-latn': 'Sabaq {n}', hi: 'पाठ {n}', bn: 'পাঠ {n}' },
  comingSoon: { en: 'Coming soon', ar: 'قريبًا', ur: 'جلد آ رہا ہے', 'ur-latn': 'Jald aa raha hai', hi: 'जल्द आ रहा है', bn: 'শীঘ্রই আসছে' },
  nothingYet: {
    en: 'Nothing here yet. New lessons are on the way, in sha Allah.',
    ar: 'لا شيء هنا بعد. دروس جديدة في الطريق إن شاء الله.',
    ur: 'یہاں ابھی کچھ نہیں۔ نئے اسباق ان شاء اللہ جلد آ رہے ہیں۔',
    'ur-latn': 'Yahan abhi kuch nahin. Naye asbaaq in sha Allah jald aa rahe hain.',
    hi: 'यहाँ अभी कुछ नहीं। नए पाठ इन शा अल्लाह जल्द आ रहे हैं।', bn: 'এখানে এখনো কিছু নেই। নতুন পাঠ ইনশাআল্লাহ শীঘ্রই আসছে।',
  },
  next: { en: 'Next lesson', ar: 'الدرس التالي', ur: 'اگلا سبق', 'ur-latn': 'Agla sabaq', hi: 'अगला पाठ', bn: 'পরের পাঠ' },
  prev: { en: 'Previous lesson', ar: 'الدرس السابق', ur: 'پچھلا سبق', 'ur-latn': 'Pichla sabaq', hi: 'पिछला पाठ', bn: 'আগের পাঠ' },
  backToLessons: {
    en: 'All lessons in this subject',
    ar: 'كل دروس هذه المادة',
    ur: 'اس مضمون کے تمام اسباق',
    'ur-latn': 'Is mazmoon ke tamaam asbaaq',
    hi: 'इस विषय के सभी पाठ', bn: 'এই বিষয়ের সব পাঠ',
  },
  finished: {
    en: 'You have finished this subject.',
    ar: 'أنهيت هذه المادة.',
    ur: 'آپ نے یہ مضمون مکمل کر لیا۔',
    'ur-latn': 'Aap ne yeh mazmoon mukammal kar liya.',
    hi: 'आपने यह विषय पूरा कर लिया।', bn: 'আপনি এই বিষয়টি শেষ করেছেন।',
  },
  readIn: { en: 'Also available in', ar: 'متوفر أيضًا بـ', ur: 'یہ ان زبانوں میں بھی ہے', 'ur-latn': 'Yeh in zabaanon mein bhi hai', hi: 'यह इन ज़बानों में भी है', bn: 'এটি এই ভাষাগুলোতেও আছে' },
  basedOn: { en: 'Based on', ar: 'استنادًا إلى', ur: 'ماخوذ از', 'ur-latn': 'Maakhooz az', hi: 'माख़ूज़ अज़', bn: 'সূত্র' },

  search: { en: 'Search', ar: 'بحث', ur: 'تلاش', 'ur-latn': 'Talaash', hi: 'खोजें', bn: 'অনুসন্ধান' },
  searchPlaceholder: {
    en: 'Search a topic or lesson',
    ar: 'ابحث عن موضوع أو درس',
    ur: 'کوئی موضوع یا سبق تلاش کریں',
    'ur-latn': 'Koi mauzoo ya sabaq talaash karein',
    hi: 'कोई विषय या पाठ खोजें', bn: 'কোনো বিষয় বা পাঠ খুঁজুন',
  },
  noResults: {
    en: 'Nothing found. Try another word.',
    ar: 'لا نتائج. جرّب كلمة أخرى.',
    ur: 'کچھ نہیں ملا۔ کوئی اور لفظ آزمائیں۔',
    'ur-latn': 'Kuch nahin mila. Koi aur lafz aazmaein.',
    hi: 'कुछ नहीं मिला। कोई और शब्द आज़माएँ।', bn: 'কিছু পাওয়া যায়নি। অন্য কোনো শব্দ চেষ্টা করুন।',
  },
  searchUnavailable: {
    en: 'Search works on the published site, not in the preview.',
    ar: 'البحث يعمل على الموقع المنشور، لا في المعاينة.',
    ur: 'تلاش شائع شدہ سائٹ پر کام کرتی ہے، پیش نظارے میں نہیں۔',
    'ur-latn': 'Talaash shaa\'e shuda site par kaam karti hai, preview mein nahin.',
    hi: 'खोज प्रकाशित साइट पर चलती है, प्रीव्यू में नहीं।', bn: 'অনুসন্ধান প্রকাশিত সাইটে কাজ করে, প্রিভিউতে নয়।',
  },
  notFound: { en: 'Page not found', ar: 'الصفحة غير موجودة', ur: 'صفحہ نہیں ملا', 'ur-latn': 'Safha nahin mila', hi: 'पेज नहीं मिला', bn: 'পৃষ্ঠা পাওয়া যায়নি' },
} satisfies Record<string, Record<Locale, string>>;

export type UiKey = keyof typeof strings;

export function t(lang: Locale, key: UiKey, vars: Record<string, string | number> = {}): string {
  let s: string = strings[key][lang];
  for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
  return s;
}

export const lessonCount = (lang: Locale, n: number) => (n === 1 ? t(lang, 'lessonOne') : t(lang, 'lessonMany', { n }));
