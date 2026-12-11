// All Curriculum Data, 28 Arabic Letters, 12 Lessons, Juz 'Amma Quranic Examples, and Quizzes

export interface AlphabetItem {
  char: string;
  nameAr: string;
  nameEn: string;
  sound: string;
  heavy: boolean;
  tipEn: string;
}

export interface QuizOption {
  textAr: string;
  textEn: string;
}

export interface QuizQuestion {
  questionAr: string;
  questionEn: string;
  options: QuizOption[];
  correctIdx: number;
  explanationAr: string;
  explanationEn: string;
}

export interface QuranExample {
  wordAr: string;
  surah: string;
  transliteration?: string;
  meaningEn?: string;
  noteAr: string;
  noteEn?: string;
  ayah?: string;
  focus?: string;
}

export interface Lesson {
  id: string;
  num: number;
  cat: string;
  badgeAr: string;
  badgeEn: string;
  titleAr: string;
  titleEn: string;
  subtitleAr?: string;
  subtitleEn?: string;
  descAr: string;
  descEn: string;
  svgIcon: string;
  labType: string;
  examples: QuranExample[];
  quiz: QuizQuestion;
}

export const ARABIC_ALPHABET: AlphabetItem[] = [
  { char: `أ`, nameAr: `ألف`, nameEn: `Alif`, sound: `aa / '`, heavy: false, tipEn: `Tall straight stick; carries Hamza or lengthens Fatha.` },
  { char: `ب`, nameAr: `باء`, nameEn: `Baa`, sound: `b`, heavy: false, tipEn: `Boat shape with ONE dot underneath (like "b" in book).` },
  { char: `ت`, nameAr: `تاء`, nameEn: `Taa`, sound: `t`, heavy: false, tipEn: `Boat shape with TWO dots on top.` },
  { char: `ث`, nameAr: `ثاء`, nameEn: `Thaa`, sound: `th`, heavy: false, tipEn: `THREE dots on top; soft "th" as in "think".` },
  { char: `ج`, nameAr: `جيم`, nameEn: `Jeem`, sound: `j`, heavy: false, tipEn: `Dot inside the belly; "j" as in "jam".` },
  { char: `ح`, nameAr: `حاء`, nameEn: `Haa`, sound: `ḥ`, heavy: false, tipEn: `No dots! Breathy middle-throat "h".` },
  { char: `خ`, nameAr: `خاء`, nameEn: `Khaa`, sound: `kh`, heavy: true, tipEn: `Dot on top! Heavy throat sound.` },
  { char: `د`, nameAr: `دال`, nameEn: `Daal`, sound: `d`, heavy: false, tipEn: `Light "d"; never connects to the left.` },
  { char: `ذ`, nameAr: `ذال`, nameEn: `Dhaal`, sound: `dh`, heavy: false, tipEn: `Dot on top; soft "th" as in "this".` },
  { char: `ر`, nameAr: `راء`, nameEn: `Raa`, sound: `r`, heavy: false, tipEn: `Curved slide; never connects to the left.` },
  { char: `ز`, nameAr: `زاي`, nameEn: `Zaay`, sound: `z`, heavy: false, tipEn: `Raa with a dot on top; buzzing "z".` },
  { char: `س`, nameAr: `سين`, nameEn: `Seen`, sound: `s`, heavy: false, tipEn: `Three teeth, no dots; light "s" as in "sun".` },
  { char: `ش`, nameAr: `شين`, nameEn: `Sheen`, sound: `sh`, heavy: false, tipEn: `Three teeth with THREE dots; "sh" as in "ship".` },
  { char: `ص`, nameAr: `صاد`, nameEn: `Saad`, sound: `ṣ`, heavy: true, tipEn: `Heavy whistle "S" with raised tongue.` },
  { char: `ض`, nameAr: `ضاد`, nameEn: `Daad`, sound: `ḍ`, heavy: true, tipEn: `Heavy "D" from side of the tongue.` },
  { char: `ط`, nameAr: `طاء`, nameEn: `Taa (Heavy)`, sound: `ṭ`, heavy: true, tipEn: `Heavy deep "T" with rounded tongue.` },
  { char: `ظ`, nameAr: `ظاء`, nameEn: `Dhaa (Heavy)`, sound: `ẓ`, heavy: true, tipEn: `Heavy "TH" (as in "those" but deep).` },
  { char: `ع`, nameAr: `عين`, nameEn: `Ayn`, sound: `ʿ`, heavy: false, tipEn: `Deep middle-throat sound; no English twin!` },
  { char: `غ`, nameAr: `غين`, nameEn: `Ghayn`, sound: `gh`, heavy: true, tipEn: `Heavy gargling sound at the top of throat.` },
  { char: `ف`, nameAr: `فاء`, nameEn: `Faa`, sound: `f`, heavy: false, tipEn: `One dot on top; "f" as in "fish".` },
  { char: `ق`, nameAr: `قاف`, nameEn: `Qaaf`, sound: `q`, heavy: true, tipEn: `Two dots on top; deep heavy "Q" from back of tongue.` },
  { char: `ك`, nameAr: `كاف`, nameEn: `Kaaf`, sound: `k`, heavy: false, tipEn: `Light "k" as in "kite".` },
  { char: `ل`, nameAr: `لام`, nameEn: `Laam`, sound: `l`, heavy: false, tipEn: `Tall hook; light "l" as in "lamp".` },
  { char: `م`, nameAr: `ميم`, nameEn: `Meem`, sound: `m`, heavy: false, tipEn: `Round head with tail; "m" as in "moon".` },
  { char: `ن`, nameAr: `نون`, nameEn: `Noon`, sound: `n`, heavy: false, tipEn: `Deep bowl with one dot inside; "n" as in "noon".` },
  { char: `ه`, nameAr: `هاء`, nameEn: `Haa (Soft)`, sound: `h`, heavy: false, tipEn: `Soft chest "h" as in "hat".` },
  { char: `و`, nameAr: `واو`, nameEn: `Waaw`, sound: `w / oo`, heavy: false, tipEn: `Loop with tail; "w" as in "water", never connects left.` },
  { char: `ي`, nameAr: `ياء`, nameEn: `Yaa`, sound: `y / ee`, heavy: false, tipEn: `Two dots underneath; "y" as in "yes".` }
];

export const LESSONS: Lesson[] = [
  {
    id: `l1`,
    num: 1,
    cat: `letters`,
    badgeAr: `الأساسيات`,
    badgeEn: `Foundations`,
    titleAr: `أسماء الحروف العربية باللغتين`,
    titleEn: `Arabic Alphabet Names (AR & EN)`,
    descAr: `تتكون اللغة العربية من ٢٨ حرفاً تُقرأ وتُكتب من اليمين إلى اليسار. لكل حرف اسم محدد وصوت واضح، ومعرفة الاسم الصحيح تفتح للطفل باب القراءة القرآنية بثقة.`,
    descEn: `Arabic has 28 letters read from right to left. Each letter has a name and a distinct sound. Tap any letter tile below to explore its Arabic name, English name, and pronunciation tip!`,
    svgIcon: `alphabet`,
    labType: `letters`,
    examples: [
      { wordAr: `قُلْ هُوَ اللَّهُ أَحَدٌ`, surah: `سورة الإخلاص (١١٢:١)`, noteAr: `نرى هنا الألف (أ) والحاء (ح) والدال (د) بوضوح.`, ayah: `قُلْ هُوَ اللَّهُ أَحَدٌ`, focus: `أَحَدٌ` },
      { wordAr: `بِسْمِ اللَّهِ الرَّحْمَٰنِ`, surah: `سورة الفاتحة / البسملة`, noteAr: `الباء (ب) في أول كلمة يقرؤها المسلم كل يوم.`, ayah: `بِسْمِ اللَّهِ الرَّحْمَٰنِ`, focus: `بِسْمِ` }
    ],
    quiz: {
      questionAr: `أي حرف يشبه القارب وله نقطة واحدة من الأسفل (صوت B)؟`,
      questionEn: `Which letter looks like a boat with ONE dot underneath (sound "b")?`,
      options: [
        { textAr: `تاء`, textEn: `ت (Taa)` },
        { textAr: `باء`, textEn: `ب (Baa)` },
        { textAr: `ثاء`, textEn: `ث (Thaa)` },
        { textAr: `نون`, textEn: `ن (Noon)` }
      ],
      correctIdx: 1,
      explanationAr: `أحسنت! حرف الباء (ب) تحته نقطة واحدة فقط.`,
      explanationEn: `Great job! Baa (ب) has one dot underneath.`
    }
  },
  {
    id: `l2`,
    num: 2,
    cat: `letters`,
    badgeAr: `التفخيم`,
    badgeEn: `Heavy Letters`,
    titleAr: `الحروف الثقيلة (خُصَّ ضَغْطٍ قِظْ)`,
    titleEn: `The 7 Heavy Letters (Tafkhim)`,
    descAr: `في القرآن الكريم سبعة حروف قوية وثقيلة دائماً، نجمعها في جملة «خُصَّ ضَغْطٍ قِظْ» (خ، ص، ض، غ، ط، ق، ظ). عند نطقها يرتفع مؤخّر اللسان فيمتلئ الفم بصوت فخم جميل.`,
    descEn: `Seven Arabic letters are ALWAYS heavy (Tafkhim): خ ص ض غ ط ق ظ. When saying them, raise the back of your tongue to make a rich, deep, full-mouth sound—never thin!`,
    svgIcon: `heavy`,
    labType: `letters`,
    examples: [
      { wordAr: `قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ`, surah: `سورة الفلق (١١٣:١)`, noteAr: `حرف القاف (ق) من حروف خص ضغط قظ الثقيلة.`, ayah: `قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ`, focus: `قُلْ / الْفَلَقِ` },
      { wordAr: `وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ`, surah: `سورة الفلق (١١٣:٣)`, noteAr: `الغين (غ) والقاف (ق) حرفان مفخمان بقوة.`, ayah: `وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ`, focus: `غَاسِقٍ` },
      { wordAr: `إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ`, surah: `سورة الكوثر (١٠٨:١)`, noteAr: `حرف الطاء (ط) ثقيل ومفخم بقوة.`, ayah: `إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ`, focus: `أَعْطَيْنَاكَ` }
    ],
    quiz: {
      questionAr: `أي مجموعة تحتوي على حروف ثقيلة من «خُصَّ ضَغْطٍ قِظْ» فقط؟`,
      questionEn: `Which group contains ONLY Heavy (Tafkhim) letters?`,
      options: [
        { textAr: `ب ، ت ، س`, textEn: `ب ، ت ، س` },
        { textAr: `خ ، ص ، ق`, textEn: `خ ، ص ، ق` },
        { textAr: `م ، ن ، ل`, textEn: `م ، ن ، ل` },
        { textAr: `ف ، ك ، هـ`, textEn: `ف ، ك ، هـ` }
      ],
      correctIdx: 1,
      explanationAr: `ممتاز! (خ، ص، ق) كلها من الحروف السبعة الثقيلة.`,
      explanationEn: `Awesome! خ, ص, and ق are all heavy (Tafkhim) letters.`
    }
  },
  {
    id: `l3`,
    num: 3,
    cat: `letters`,
    badgeAr: `التمييز`,
    badgeEn: `Letter Pairs`,
    titleAr: `التمييز بين الحروف المتشابهة نطقاً ورسماً`,
    titleEn: `Distinguishing Similar Letters (Look & Sound)`,
    descAr: `قد تلتبس على غير الناطقين بالعربية حروف متشابهة في الشكل (مثل ب، ت، ث أو ح، خ، ج) أو متقاربة في الصوت (مثل س/ص، ت/ط، ذ/ظ، ح/هـ، ق/ك). التمييز الدقيق يمنع تغيّر المعنى في القرآن.`,
    descEn: `Some Arabic letters share the same body and differ only by dots (ب ت ث), while others sound close to English learners (Light س vs Heavy ص, Light ك vs Heavy ق, Throat ح vs Soft هـ).`,
    svgIcon: `pairs`,
    labType: `letters`,
    examples: [
      { wordAr: `قُلْ يَا أَيُّهَا الْكَافِرُونَ`, surah: `سورة الكافرون (١٠٩:١)`, noteAr: `قارن بين القاف الثقيلة في (قُلْ) والكاف الخفيفة في (الْكَافِرُونَ).`, ayah: `قُلْ يَا أَيُّهَا الْكَافِرُونَ`, focus: `قُلْ / الْكَافِرُونَ` },
      { wordAr: `اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ`, surah: `سورة الفاتحة (١:٦)`, noteAr: `الطاء الثقيلة في (الصِّرَاطَ) مقابل التاء الخفيفة في (الْمُسْتَقِيمَ).`, ayah: `اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ`, focus: `الصِّرَاطَ / الْمُسْتَقِيمَ` }
    ],
    quiz: {
      questionAr: `ما الفرق الرئيسي بين حرفَي (ح) و(خ) في الرسم والصوت؟`,
      questionEn: `What is the main difference between ح (Haa) and خ (Khaa)?`,
      options: [
        { textAr: `لا يوجد فرق بينهما`, textEn: `No difference between them` },
        { textAr: `ح بدون نقاط وصوته خفيف، و خ فوقه نقطة وصوته ثقيل`, textEn: `ح has no dots and is light; خ has a dot on top and is heavy` },
        { textAr: `ح تحته نقطتان و خ تحته نقطة`, textEn: `ح has two dots below and خ has one below` },
        { textAr: `كلاهما من الحروف الثقيلة`, textEn: `Both are heavy letters` }
      ],
      correctIdx: 1,
      explanationAr: `رائع! الحاء بلا نقاط وخفيفة، أما الخاء ففوقها نقطة وهي ثقيلة.`,
      explanationEn: `Spot on! ح has no dots and is light, while خ has one dot on top and is heavy.`
    }
  },
  {
    id: `l4`,
    num: 4,
    cat: `letters`,
    badgeAr: `الرسم الكتابي`,
    badgeEn: `Letter Shapes`,
    titleAr: `مواضع الحروف (بداية - وسط - نهاية)`,
    titleEn: `Letter Positions (Initial, Medial, Final)`,
    descAr: `تتغيّر أشكال معظم الحروف عندما تمسك بيد أختها في بداية الكلمة أو وسطها أو نهايتها. لكن انتبه! هناك ٦ حروف «لا تمد يدها اليسرى» للاتصال بما بعدها: (أ، د، ذ، ر، ز، و).`,
    descEn: `Most letters change shape when holding hands at the Start, Middle, or End of a word. Watch out for the 6 "Unfriendly/Non-connecting" letters (أ د ذ ر ز و): they NEVER connect to the letter after them!`,
    svgIcon: `positions`,
    labType: `letters`,
    examples: [
      { wordAr: `تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ`, surah: `سورة المسد (١١١:١)`, noteAr: `الهاء في الوسط (ـهـ) والباء في النهاية (ـب) تتصلان بجمال.`, ayah: `تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ`, focus: `لَهَبٍ` },
      { wordAr: `إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ`, surah: `سورة النصر (١١٠:١)`, noteAr: `النون في البداية (نـ)، والصاد في الوسط (ـصـ)، والراء في النهاية (ـر).`, ayah: `إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ`, focus: `نَصْرُ` }
    ],
    quiz: {
      questionAr: `أي حرف من الحروف التالية لا يتصل أبداً بالحرف الذي يأتي بعده (جهة اليسار)؟`,
      questionEn: `Which of these is one of the 6 letters that NEVER connect to the left?`,
      options: [
        { textAr: `باء`, textEn: `ب (Baa)` },
        { textAr: `ميم`, textEn: `م (Meem)` },
        { textAr: `دال`, textEn: `د (Daal)` },
        { textAr: `سين`, textEn: `س (Seen)` }
      ],
      correctIdx: 2,
      explanationAr: `ذكي جداً! الدال (د) من الحروف الستة (أ د ذ ر ز و) التي لا تتصل بما بعدها.`,
      explanationEn: `Smart! Daal (د) is one of the 6 non-connecting letters (أ د ذ ر ز و).`
    }
  },
  {
    id: `l5`,
    num: 5,
    cat: `vowels`,
    badgeAr: `الحركات القصيرة`,
    badgeEn: `Short Vowels`,
    titleAr: `الحركات الثلاث (الفتحة والكسرة والضمة)`,
    titleEn: `Short Vowels: Fatha, Kasra & Damma`,
    descAr: `الحركات الثلاث تعطي الحرف صوته القصير السريع: الفتحة (ـَ) تفتح الفم قليلاً (صوت a)، والكسرة (ـِ) تبتسم بالشفاه لأسفل (صوت i)، والضمة (ـُ) تضم الشفتين كالدائرة (صوت u).`,
    descEn: `Short vowels last just 1 quick beat: Fatha (ـَ) opens the mouth ("a" like "up"), Kasra (ـِ) smiles downward ("i" like "sit"), and Damma (ـُ) rounds the lips ("u" like "put").`,
    svgIcon: `vowels`,
    labType: `vowels`,
    examples: [
      { wordAr: `خَلَقَ الْإِنسَانَ مِن عَلَقٍ`, surah: `سورة العلق (٩٦:٢)`, noteAr: `ثلاث فتحات متتابعة: خَ - لَ - قَ.`, ayah: `خَلَقَ الْإِنسَانَ مِن عَلَقٍ`, focus: `خَلَقَ` },
      { wordAr: `مَلِكِ النَّاسِ`, surah: `سورة الناس (١١٤:٢)`, noteAr: `فتحة على الميم (مَ) ثم كسرتان على اللام والكاف (لِـكِ).`, ayah: `مَلِكِ النَّاسِ`, focus: `مَلِكِ` },
      { wordAr: `كُفُوًا أَحَدٌ`, surah: `سورة الإخلاص (١١٢:٤)`, noteAr: `ضمتان متتاليتان على الكاف والفاء (كُـفُـ).`, ayah: `كُفُوًا أَحَدٌ`, focus: `كُفُوًا` }
    ],
    quiz: {
      questionAr: `أي حركة نرسمها على شكل واو صغيرة فوق الحرف ونضم فيها الشفتين؟`,
      questionEn: `Which short vowel sits above the letter like a tiny Waw and rounds your lips?`,
      options: [
        { textAr: `الفتحة`, textEn: `الفتحة (Fatha ـَ)` },
        { textAr: `الكسرة`, textEn: `الكسرة (Kasra ـِ)` },
        { textAr: `الضمة`, textEn: `الضمة (Damma ـُ)` },
        { textAr: `السكون`, textEn: `السكون (Sukoon ـْ)` }
      ],
      correctIdx: 2,
      explanationAr: `إجابة صحيحة! الضمة (ـُ) تضم الشفتين وتنطق (u).`,
      explanationEn: `Correct! Damma (ـُ) rounds the lips and sounds like "u".`
    }
  },
  {
    id: `l6`,
    num: 6,
    cat: `vowels`,
    badgeAr: `التوقف`,
    badgeEn: `Sukoon`,
    titleAr: `السكون (ـْ): صوت الحرف الساكن`,
    titleEn: `Sukoon (ـْ): The Resting Consonant`,
    descAr: `السكون علامة تشبه رأس حاء صغيرة (أو دائرة) توضع فوق الحرف فتوقف حركته تماماً! لا نستطيع نطق الحرف الساكن وحده، بل يرتبط بالحرف المتحرك قبله في مقطع صوتي واحد.`,
    descEn: `Sukoon means "quiet/resting". It has NO vowel sound, so you stop cleanly on the consonant. A Sukoon letter always teams up with the vowel letter right before it (like بَ + تْ = بَتْ "bat").`,
    svgIcon: `sukoon`,
    labType: `vowels`,
    examples: [
      { wordAr: `لَمْ يَلِدْ وَلَمْ يُولَدْ`, surah: `سورة الإخلاص (١١٢:٣)`, noteAr: `الميم في (لَمْ) والدال في (يَلِدْ) عليهما سكون واضح.`, ayah: `لَمْ يَلِدْ وَلَمْ يُولَدْ`, focus: `لَمْ / يَلِدْ` },
      { wordAr: `فَصَلِّ لِرَبِّكَ وَانْحَرْ`, surah: `سورة الكوثر (١٠٨:٢)`, noteAr: `سكون النون ثم سكون الراء في (وَانْحَرْ).`, ayah: `فَصَلِّ لِرَبِّكَ وَانْحَرْ`, focus: `وَانْحَرْ` }
    ],
    quiz: {
      questionAr: `ماذا نفعل عند قراءة الحرف الذي فوقه علامة السكون (ـْ) مثل الميم في «لَمْ»؟`,
      questionEn: `How do you read a letter with Sukoon (ـْ) like Meem in لَمْ?`,
      options: [
        { textAr: `نمدّه أربع حركات`, textEn: `Stretch it for 4 beats` },
        { textAr: `نقف على صوته الساكن مرتبطاً بالحرف المتحرك قبله دون حركة`, textEn: `Stop on its resting consonant sound paired with the previous vowel` },
        { textAr: `ننطقه بفتحة طويلة`, textEn: `Pronounce it with a long Fatha` },
        { textAr: `نكرّر الحرف مرتين`, textEn: `Repeat the letter twice` }
      ],
      correctIdx: 1,
      explanationAr: `أحسنت! السكون يُوقف الحركة ويربط الحرف الساكن بما قبله.`,
      explanationEn: `Well done! Sukoon stops vowel motion and pairs with the preceding letter.`
    }
  },
  {
    id: `l7`,
    num: 7,
    cat: `vowels`,
    badgeAr: `النون الخفية`,
    badgeEn: `Tanween`,
    titleAr: `التنوين (فتحتان - كسرتان - ضمتان)`,
    titleEn: `Tanween: Double Vowels (-an, -in, -un)`,
    descAr: `التنوين هو مضاعفة الحركة في آخر الاسم فقط: فتحتين (ـً = أنْ)، كسرتين (ـٍ = إنْ)، ضمتين (ـٌ = أُنْ). نسمع صوت نون ساكنة في آخر الكلمة لكننا لا نكتب حرف النون!`,
    descEn: `Tanween doubles a short vowel at the END of a noun, adding an invisible "N" sound: Fathatan (ـً = -an), Kasratan (ـٍ = -in), Dammatan (ـٌ = -un). You hear the "n", but never write ن!`,
    svgIcon: `tanween`,
    labType: `vowels`,
    examples: [
      { wordAr: `قُلْ هُوَ اللَّهُ أَحَدٌ`, surah: `سورة الإخلاص (١١٢:١)`, noteAr: `تنوين بالضم على الدال يُنطق (أَحَدُنْ).`, ayah: `قُلْ هُوَ اللَّهُ أَحَدٌ`, focus: `أَحَدٌ` },
      { wordAr: `تَبَّتْ يَدَا أَبِي لَهَبٍ`, surah: `سورة المسد (١١١:١)`, noteAr: `تنوين بالكسر تحت الباء يُنطق (لَهَبِنْ).`, ayah: `تَبَّتْ يَدَا أَبِي لَهَبٍ`, focus: `لَهَبٍ` },
      { wordAr: `سَيَصْلَىٰ نَارًا ذَاتَ لَهَبٍ`, surah: `سورة المسد (١١١:٣)`, noteAr: `تنوين بالفتح على الراء يُنطق (نَارَنْ).`, ayah: `سَيَصْلَىٰ نَارًا ذَاتَ لَهَبٍ`, focus: `نَارًا` }
    ],
    quiz: {
      questionAr: `كيف ننطق كلمة «أَحَدٌ» عند الوصل بسبب تنوين الضم (ـٌ)؟`,
      questionEn: `How does Dammatan (ـٌ) make أَحَدٌ sound when continuing?`,
      options: [
        { textAr: `أَحَدُو`, textEn: `Ahaduu` },
        { textAr: `أَحَدُنْ (Ahadun)`, textEn: `أَحَدُنْ (Ahadun)` },
        { textAr: `أَحَدَا`, textEn: `Ahadaa` },
        { textAr: `أَحَدِي`, textEn: `Ahadii` }
      ],
      correctIdx: 1,
      explanationAr: `ممتاز! تنوين الضم يضيف صوت نون ساكنة (-un) في النطق.`,
      explanationEn: `Perfect! Dammatan adds a silent "n" sound (-un) when continuing.`
    }
  },
  {
    id: `l8`,
    num: 8,
    cat: `vowels`,
    badgeAr: `التشديد`,
    badgeEn: `Shaddah`,
    titleAr: `الشَّدَّة (ـّ): الحرف المشدد`,
    titleEn: `Shaddah (ـّ): The Doubled Letter`,
    descAr: `الشَّدَّة (ـّ) تشبه تاجاً صغيراً فوق الحرف، ومعناها أن هذا الحرف مكون من حرفين متطابقين اندمجا معاً: الأول ساكن (ـْ) والثاني متحرك! نضغط عليه قليلاً عند النطق.`,
    descEn: `Shaddah (ـّ) looks like a little "w" crown. It merges TWO identical letters into one: the first has Sukoon (ـْ) and the second has a vowel! Hold/press it firmly for a moment.`,
    svgIcon: `shaddah`,
    labType: `vowels`,
    examples: [
      { wordAr: `قُلْ أَعُوذُ بِرَبِّ النَّاسِ`, surah: `سورة الناس (١١٤:١)`, noteAr: `في (رَبِّ): باء ساكنة + باء مكسورة. وفي (النَّاسِ): غنة على النون المشددة!`, ayah: `قُلْ أَعُوذُ بِرَبِّ النَّاسِ`, focus: `بِرَبِّ / النَّاسِ` },
      { wordAr: `إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ`, surah: `سورة الكوثر (١٠٨:١)`, noteAr: `النون المشددة تُقرأ بغنة واضحة بمقدار حركتين.`, ayah: `إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ`, focus: `إِنَّا` }
    ],
    quiz: {
      questionAr: `عندما نرى الشدة مع الفتحة على الباء (بَّ) في «تَبَّتْ»، فما أصلها الحقيقي؟`,
      questionEn: `What does بَّ (Baa with Shaddah + Fatha) actually equal?`,
      options: [
        { textAr: `بَ واحدة فقط`, textEn: `Just one بَ` },
        { textAr: `بْ + بَ (ساكنة ثم مفتوحة)`, textEn: `بْ + بَ (Sukoon then Fatha)` },
        { textAr: `بُ + بِ`, textEn: `بُ + بِ` },
        { textAr: `بْ + بْ`, textEn: `بْ + بْ` }
      ],
      correctIdx: 1,
      explanationAr: `بطل! كل حرف مشدد أصله حرفان: الأول ساكن والثاني متحرك.`,
      explanationEn: `Every Shaddah letter combines two letters: first with Sukoon, second with a vowel.`
    }
  },
  {
    id: `l9`,
    num: 9,
    cat: `vowels`,
    badgeAr: `المدود`,
    badgeEn: `Long Vowels`,
    titleAr: `حروف المد الثلاثة وشروطها`,
    titleEn: `The 3 Madd Letters & Their Conditions`,
    descAr: `حروف المد هي (ا، و، ي) وتُطيل الصوت بمقدار حركتين في المد الطبيعي. لكن بشرط ذهبي: أن تكون ساكنة (خالية من الحركة)، وأن يسبق الألفَ فتحةٌ، والواوَ ضمةٌ، والياءَ كسرةٌ!`,
    descEn: `Madd stretches a vowel for 2 full beats! The Golden Rule: Alif (ا) needs Fatha before it (ـَا), Waw (و) needs Damma before it (ـُو), and Ya (ي) needs Kasra before it (ـِي) — with NO vowel on the Madd letter itself.`,
    svgIcon: `madd`,
    labType: `vowels`,
    examples: [
      { wordAr: `يُوسْوِسُ فِي صُدُورِ النَّاسِ`, surah: `سورة الناس (١١٤:٥)`, noteAr: `آية تجمع المدود الثلاثة: الياء (فِي)، الواو (صُدُورِ)، الألف (النَّاسِ)!`, ayah: `يُوسْوِسُ فِي صُدُورِ النَّاسِ`, focus: `فِي / صُدُورِ / النَّاسِ` },
      { wordAr: `لَا أَعْبُدُ مَا تَعْبُدُونَ`, surah: `سورة الكافرون (١٠٩:٢)`, noteAr: `مد بالألف في (لَا / مَا) ومد بالواو في (تَعْبُدُونَ).`, ayah: `لَا أَعْبُدُ مَا تَعْبُدُونَ`, focus: `لَا / مَا / تَعْبُدُونَ` }
    ],
    quiz: {
      questionAr: `متى تكون الواو (و) حرف مدٍّ طبيعي في القرآن؟`,
      questionEn: `When is Waw (و) a true Madd (long vowel) letter?`,
      options: [
        { textAr: `إذا كان عليها فتحة وقبلها كسرة`, textEn: `If it has Fatha after a Kasra` },
        { textAr: `إذا كانت ساكنة (خالية) وقبلها حرف مضموم (ـُو)`, textEn: `If it has no vowel and follows Damma (ـُو)` },
        { textAr: `في بداية الكلمة دائماً`, textEn: `Always at the start of a word` },
        { textAr: `إذا كان فوقها شدة`, textEn: `If it has a Shaddah on top` }
      ],
      correctIdx: 1,
      explanationAr: `ممتاز! الواو الساكنة وقبلها ضمة (ـُو) مثل «صُدُورِ» مدّ صحيح حركتين.`,
      explanationEn: `Great! An unmarked Waw after Damma (ـُو) as in صُدُورِ is a natural 2-beat Madd.`
    }
  },
  {
    id: `l10`,
    num: 10,
    cat: `tajweed`,
    badgeAr: `التجويد`,
    badgeEn: `Qalqalah Echo`,
    titleAr: `القلقلة (قُطْبُ جَدٍّ) وربطها بالحركة والسكون`,
    titleEn: `Qalqalah (ق ط ب ج د): Sukoon vs. Harakah`,
    descAr: `حروف القلقلة خمسة نجمعها في «قُطْبُ جَدٍّ» (ق، ط، ب، ج، د). القلقلة هي اهتزاز وصدى خفيف عند نطق الحرف، وشرطها الأساسي أن يكون الحرف ساكناً! فإذا تحرّك الحرف بالفتحة أو الكسرة أو الضمة تذهب القلقلة فوراً.`,
    descEn: `The 5 Qalqalah letters are ق ط ب ج د ("Qutbu Jad"). Qalqalah makes a crisp bouncing echo ONLY when the letter has Sukoon (either written or when stopping). When it has Fatha, Kasra, or Damma, there is NO bounce!`,
    svgIcon: `qalqalah`,
    labType: `tajweed`,
    examples: [
      { wordAr: `قُلْ هُوَ اللَّهُ أَحَدٌ`, surah: `سورة الإخلاص (١١٢:١)`, noteAr: `عند الوقف على الدال تصبح ساكنة فتظهر قلقلة واضحة!`, ayah: `قُلْ هُوَ اللَّهُ أَحَدٌ`, focus: `أَحَدٌ → أَحَدْ` },
      { wordAr: `لَمْ يَلِدْ وَلَمْ يُولَدْ`, surah: `سورة الإخلاص (١١٢:٣)`, noteAr: `الدال هنا ساكنة أصلاً، ففيها قلقلة صغرى في الوسط وكبرى عند الوقف.`, ayah: `لَمْ يَلِدْ وَلَمْ يُولَدْ`, focus: `يَلِدْ / يُولَدْ` },
      { wordAr: `وَخَلَقْنَاكُمْ أَزْوَاجًا`, surah: `سورة النبأ (٧٨:٨)`, noteAr: `القاف ساكنة في وسط الكلمة فتُقلقل برفق.`, ayah: `وَخَلَقْنَاكُمْ أَزْوَاجًا`, focus: `خَلَقْنَاكُمْ` }
    ],
    quiz: {
      questionAr: `في كلمة «كَتَبَ»، هل نُقلقل حرف الباء في الوسط/الآخر؟ ولماذا؟`,
      questionEn: `In the word كَتَبَ (ka-ta-ba), do we bounce the Baa (بَ)? Why?`,
      options: [
        { textAr: `نعم، لأن الباء دائماً مقلقلة حتى لو تحركت`, textEn: `Yes, Baa always bounces even with a vowel` },
        { textAr: `لا، لأن الباء عليها فتحة وليست ساكنة`, textEn: `No, because Baa has a Fatha and is not resting (Sukoon)` },
        { textAr: `نعم، نُقلقل التاء والباء معاً`, textEn: `Yes, bounce both Taa and Baa` },
        { textAr: `نقف عليها بالتنوين`, textEn: `Stop with Tanween` }
      ],
      correctIdx: 1,
      explanationAr: `رائع! القلقلة مرتبطة بالسكون فقط؛ أما الحرف المتحرك فلا قلقلة فيه.`,
      explanationEn: `Qalqalah applies only when the letter has Sukoon, not when it has a short vowel.`
    }
  },
  {
    id: `l11`,
    num: 11,
    cat: `tajweed`,
    badgeAr: `فن التلاوة`,
    badgeEn: `Stopping Rules`,
    titleAr: `الوقف بالسكون على أواخر الآيات`,
    titleEn: `Stopping with Sukoon at Verse Ends`,
    descAr: `العرب لا تقف على متحرك! عندما نتوقف عند نهاية الآية لأخذ النفس: نحذف الحركة الأخيرة (الضمة أو الكسرة أو الفتحة أو تنوين الضم/الكسر) ونبدلها بسكون. أما تنوين الفتح (ـًا) فنقف عليه بألف مد حركتين، والتاء المربوطة (ة) تتحول إلى هاء ساكنة (هْ).`,
    descEn: `In Quran recitation, you never stop on a short vowel! At a verse end: drop Fatha/Kasra/Damma or -in/-un Tanween and freeze on Sukoon. Exceptions: Fathatan (ـًا) becomes a 2-beat Alif (-aa), and Taa Marbutah (ة) turns into a soft Haa (هْ).`,
    svgIcon: `waqf`,
    labType: `tajweed`,
    examples: [
      { wordAr: `مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ`, surah: `سورة الناس (١١٤:٤)`, noteAr: `تُسقط الكسرة الأخيرة عند الوقف وتُقرأ (الْخَنَّاسْ).`, ayah: `مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ`, focus: `الْخَنَّاسِ → الْخَنَّاسْ` },
      { wordAr: `إِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا`, surah: `سورة الزلزلة (٩٩:١)`, noteAr: `حرف المد في النهاية يبقى مداً طبيعياً عند الوقف.`, ayah: `إِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا`, focus: `زِلْزَالَهَا` },
      { wordAr: `نَارٌ حَامِيَةٌ`, surah: `سورة القارعة (١٠١:١١)`, noteAr: `التاء المربوطة تتحول إلى هاء ساكنة (حَامِيَهْ) عند الوقف!`, ayah: `نَارٌ حَامِيَةٌ`, focus: `حَامِيَةٌ → حَامِيَهْ` }
    ],
    quiz: {
      questionAr: `كيف نقف على كلمة «حَامِيَةٌ» في نهاية الآية؟`,
      questionEn: `How do you stop on the word حَامِيَةٌ at the end of a verse?`,
      options: [
        { textAr: `حَامِيَتُنْ`, textEn: `Haamiyatun` },
        { textAr: `حَامِيَهْ (نحول التاء المربوطة إلى هاء ساكنة)`, textEn: `حَامِيَهْ (Taa Marbutah becomes silent Haa)` },
        { textAr: `حَامِيَتَا`, textEn: `Haamiyataa` },
        { textAr: `حَامِيَتِي`, textEn: `Haamiyatii` }
      ],
      correctIdx: 1,
      explanationAr: `ممتاز! التاء المربوطة (ة) تصبح هاءً ساكنة (هْ) عند الوقف.`,
      explanationEn: `Brilliant! Taa Marbutah (ة) turns into a soft resting Haa (هْ) when stopping.`
    }
  },
  {
    id: `l12`,
    num: 12,
    cat: `tajweed`,
    badgeAr: `الهمزات`,
    badgeEn: `Two Hamzas`,
    titleAr: `همزة الوصل (ٱ) وهمزة القطع (أ / إ)`,
    titleEn: `Hamzat al-Wasl (Bridge) vs. Hamzat al-Qat' (Always Spoken)`,
    descAr: `همزة القطع (أ، إ، أُ) قوية وتظهر دائماً في النطق سواء في بداية الكلام أو وسطه! أما همزة الوصل (ٱ، فوقها صاد صغيرة بالمصحف) فهي كالجسر السحري: ننطقها إذا بدأنا بها الكلمة، وتختفي تماماً إذا وصلناها بما قبلها.`,
    descEn: `Hamzat al-Qat' (أ / إ) is ALWAYS pronounced, at the start or middle of speech. Hamzat al-Wasl (ٱ, with a tiny ص in the Mushaf) is a "Magic Bridge": say it ONLY when starting the word; skip right over it when connecting from the word before!`,
    svgIcon: `hamza`,
    labType: `tajweed`,
    examples: [
      { wordAr: `اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ`, surah: `سورة العلق (٩٦:١)`, noteAr: `في (اقْرَأْ) نبدأ بهمزة الوصل مكسورة، وفي (بِاسْمِ) تسقط في الوصل فننطق (بِسْمِ)!`, ayah: `اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ`, focus: `اقْرَأْ / بِاسْمِ` },
      { wordAr: `إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ`, surah: `سورة الكوثر (١٠٨:١)`, noteAr: `الهمزة في (إِنَّا) و(أَعْطَيْنَاكَ) همزة قطع تُنطق دائماً بوضوح.`, ayah: `إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ`, focus: `إِنَّا / أَعْطَيْنَاكَ` }
    ],
    quiz: {
      questionAr: `ماذا يحدث لهمزة الوصل في كلمة «وَالْفَتْحُ» عندما نصلها بالواو قبلها؟`,
      questionEn: `What happens to Hamzat al-Wasl in وَالْفَتْحُ when connected after وَ?`,
      options: [
        { textAr: `ننطقها همزة قطع واضحة (وَأَلْفَتْحُ)`, textEn: `Pronounce it as a clear Hamzat al-Qat'` },
        { textAr: `تسقط في النطق ونصل الواو باللام مباشرة (وَلْفَتْحُ)`, textEn: `Drop it when connecting and link Waw directly to Laam` },
        { textAr: `ننطقها ياءً مكسورة`, textEn: `Pronounce it as a Kasra Yaa` },
        { textAr: `نقف عليها بالقلقلة`, textEn: `Stop on it with Qalqalah` }
      ],
      correctIdx: 1,
      explanationAr: `تهانينا يا بطل! تسقط همزة الوصل في الدرج فتصل الواو باللام (وَلْفَتْحُ).`,
      explanationEn: `Hamzat al-Wasl drops in connected speech, linking Waw directly to Laam.`
    }
  }
];