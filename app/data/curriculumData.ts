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
  transliteration: string;
  meaningEn: string;
  noteAr: string;
  noteEn: string;
}

export interface Lesson {
  id: string;
  num: number;
  badgeAr: string;
  badgeEn: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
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

    const LESSONS = [
      {
        id: `l1`,
        num: 1,
        cat: `letters`,
        badgeAr: `الأساسيات`,
        badgeEn: `Foundations`,
        titleAr: `أسماء الحروف العربية باللغتين`,
        titleEn: `Arabic Alphabet Names (AR & EN)`,
        explainAr: `تتكون اللغة العربية من ٢٨ حرفاً تُقرأ وتُكتب من اليمين إلى اليسار. لكل حرف اسم محدد وصوت واضح، ومعرفة الاسم الصحيح تفتح للطفل باب القراءة القرآنية بثقة.`,
        explainEn: `Arabic has 28 letters read from right to left. Each letter has a name and a distinct sound. Tap any letter tile below to explore its Arabic name, English name, and pronunciation tip!`,
        svgType: `alphabet`,
        juzExamples: [
          { ayah: `قُلْ هُوَ اللَّهُ أَحَدٌ`, focus: `أَحَدٌ`, surah: `سورة الإخلاص (١١٢:١)`, note: `نرى هنا الألف (أ) والحاء (ح) والدال (د) بوضوح.` },
          { ayah: `بِسْمِ اللَّهِ الرَّحْمَٰنِ`, focus: `بِسْمِ`, surah: `سورة الفاتحة / البسملة`, note: `الباء (ب) في أول كلمة يقرؤها المسلم كل يوم.` }
        ],
        quiz: {
          qAr: `أي حرف يشبه القارب وله نقطة واحدة من الأسفل (صوت B)؟`,
          qEn: `Which letter looks like a boat with ONE dot underneath (sound "b")?`,
          options: [`ت (Taa)`, `ب (Baa)`, `ث (Thaa)`, `ن (Noon)`],
          correctIdx: 1,
          fbOk: `أحسنت! حرف الباء (ب) تحته نقطة واحدة فقط. Great job!`,
          fbNo: `حاول مجدداً: حرف الباء (ب) هو الذي يحمل نقطة واحدة تحت القارب.`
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
        explainAr: `في القرآن الكريم سبعة حروف قوية وثقيلة دائماً، نجمعها في جملة «خُصَّ ضَغْطٍ قِظْ» (خ، ص، ض، غ، ط، ق، ظ). عند نطقها يرتفع مؤخّر اللسان فيمتلئ الفم بصوت فخم جميل.`,
        explainEn: `Seven Arabic letters are ALWAYS heavy (Tafkhim): خ ص ض غ ط ق ظ. When saying them, raise the back of your tongue to make a rich, deep, full-mouth sound—never thin!`,
        svgType: `heavy`,
        juzExamples: [
          { ayah: `قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ`, focus: `قُلْ / الْفَلَقِ`, surah: `سورة الفلق (١١٣:١)`, note: `حرف القاف (ق) من حروف خص ضغط قظ الثقيلة.` },
          { ayah: `وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ`, focus: `غَاسِقٍ`, surah: `سورة الفلق (١١٣:٣)`, note: `الغين (غ) والقاف (ق) حرفان مفخمان بقوة.` },
          { ayah: `إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ`, focus: `أَعْطَيْنَاكَ`, surah: `سورة الكوثر (١٠٨:١)`, note: `حرف الطاء (ط) ثقيل ومفخم بقوة.` }
        ],
        quiz: {
          qAr: `أي مجموعة تحتوي على حروف ثقيلة من «خُصَّ ضَغْطٍ قِظْ» فقط؟`,
          qEn: `Which group contains ONLY Heavy (Tafkhim) letters?`,
          options: [`ب ، ت ، س`, `خ ، ص ، ق`, `م ، ن ، ل`, `ف ، ك ، هـ`],
          correctIdx: 1,
          fbOk: `ممتاز! (خ، ص، ق) كلها من الحروف السبعة الثقيلة. Awesome!`,
          fbNo: `تذكّر جملة السر: «خُصَّ ضَغْطٍ قِظْ» — الخاء والصاد والقاف ثقيلة.`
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
        explainAr: `قد تلتبس على غير الناطقين بالعربية حروف متشابهة في الشكل (مثل ب، ت، ث أو ح، خ، ج) أو متقاربة في الصوت (مثل س/ص، ت/ط، ذ/ظ، ح/هـ، ق/ك). التمييز الدقيق يمنع تغيّر المعنى في القرآن.`,
        explainEn: `Some Arabic letters share the same body and differ only by dots (ب ت ث), while others sound close to English learners (Light س vs Heavy ص, Light ك vs Heavy ق, Throat ح vs Soft هـ).`,
        svgType: `pairs`,
        juzExamples: [
          { ayah: `قُلْ يَا أَيُّهَا الْكَافِرُونَ`, focus: `قُلْ / الْكَافِرُونَ`, surah: `سورة الكافرون (١٠٩:١)`, note: `قارن بين القاف الثقيلة في (قُلْ) والكاف الخفيفة في (الْكَافِرُونَ).` },
          { ayah: `اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ`, focus: `الصِّرَاطَ / الْمُسْتَقِيمَ`, surah: `سورة الفاتحة (١:٦)`, note: `الطاء الثقيلة في (الصِّرَاطَ) مقابل التاء الخفيفة في (الْمُسْتَقِيمَ).` }
        ],
        quiz: {
          qAr: `ما الفرق الرئيسي بين حرفَي (ح) و(خ) في الرسم والصوت؟`,
          qEn: `What is the main difference between ح (Haa) and خ (Khaa)?`,
          options: [
            `لا يوجد فرق بينهما`,
            `ح بدون نقاط وصوته خفيف، و خ فوقه نقطة وصوته ثقيل`,
            `ح تحته نقطتان و خ تحته نقطة`,
            `كلاهما من الحروف الثقيلة`
          ],
          correctIdx: 1,
          fbOk: `رائع! الحاء بلا نقاط وخفيفة، أما الخاء ففوقها نقطة وهي ثقيلة. Spot on!`,
          fbNo: `انظر جيداً: ح ليس عليها أي نقطة، بينما خ تحمل نقطة فوق رأسها.`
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
        explainAr: `تتغيّر أشكال معظم الحروف عندما تمسك بيد أختها في بداية الكلمة أو وسطها أو نهايتها. لكن انتبه! هناك ٦ حروف «لا تمد يدها اليسرى» للاتصال بما بعدها: (أ، د، ذ، ر، ز، و).`,
        explainEn: `Most letters change shape when holding hands at the Start, Middle, or End of a word. Watch out for the 6 "Unfriendly/Non-connecting" letters (أ د ذ ر ز و): they NEVER connect to the letter after them!`,
        svgType: `positions`,
        juzExamples: [
          { ayah: `تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ`, focus: `لَهَبٍ`, surah: `سورة المسد (١١١:١)`, note: `الهاء في الوسط (ـهـ) والباء في النهاية (ـب) تتصلان بجمال.` },
          { ayah: `إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ`, focus: `نَصْرُ`, surah: `سورة النصر (١١٠:١)`, note: `النون في البداية (نـ)، والصاد في الوسط (ـصـ)، والراء في النهاية (ـر).` }
        ],
        quiz: {
          qAr: `أي حرف من الحروف التالية لا يتصل أبداً بالحرف الذي يأتي بعده (جهة اليسار)؟`,
          qEn: `Which of these is one of the 6 letters that NEVER connect to the left?`,
          options: [`ب (Baa)`, `م (Meem)`, `د (Daal)`, `س (Seen)`],
          correctIdx: 2,
          fbOk: `ذكي جداً! الدال (د) من الحروف الستة (أ د ذ ر ز و) التي لا تتصل بما بعدها.`,
          fbNo: `تذكّر الحروف الستة التي ترفض الإمساك باليد اليسرى: أ، د، ذ، ر، ز، و.`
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
        explainAr: `الحركات الثلاث تعطي الحرف صوته القصير السريع: الفتحة (ـَ) تفتح الفم قليلاً (صوت a)، والكسرة (ـِ) تبتسم بالشفاه لأسفل (صوت i)، والضمة (ـُ) تضم الشفتين كالدائرة (صوت u).`,
        explainEn: `Short vowels last just 1 quick beat: Fatha (ـَ) opens the mouth ("a" like "up"), Kasra (ـِ) smiles downward ("i" like "sit"), and Damma (ـُ) rounds the lips ("u" like "put").`,
        svgType: `vowels`,
        juzExamples: [
          { ayah: `خَلَقَ الْإِنسَانَ مِن عَلَقٍ`, focus: `خَلَقَ`, surah: `سورة العلق (٩٦:٢)`, note: `ثلاث فتحات متتابعة: خَ - لَ - قَ.` },
          { ayah: `مَلِكِ النَّاسِ`, focus: `مَلِكِ`, surah: `سورة الناس (١١٤:٢)`, note: `فتحة على الميم (مَ) ثم كسرتان على اللام والكاف (لِـكِ).` },
          { ayah: `كُفُوًا أَحَدٌ`, focus: `كُفُوًا`, surah: `سورة الإخلاص (١١٢:٤)`, note: `ضمتان متتاليتان على الكاف والفاء (كُـفُـ).` }
        ],
        quiz: {
          qAr: `أي حركة نرسمها على شكل واو صغيرة فوق الحرف ونضم فيها الشفتين؟`,
          qEn: `Which short vowel sits above the letter like a tiny Waw and rounds your lips?`,
          options: [`الفتحة (Fatha ـَ)`, `الكسرة (Kasra ـِ)`, `الضمة (Damma ـُ)`, `السكون (Sukoon ـْ)`],
          correctIdx: 2,
          fbOk: `إجابة صحيحة! الضمة (ـُ) تضم الشفتين وتنطق (u). Correct!`,
          fbNo: `تأمّل الشكل: الواو الصغيرة فوق الحرف هي الضمة (ـُ).`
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
        explainAr: `السكون علامة تشبه رأس حاء صغيرة (أو دائرة) توضع فوق الحرف فتوقف حركته تماماً! لا نستطيع نطق الحرف الساكن وحده، بل يرتبط بالحرف المتحرك قبله في مقطع صوتي واحد.`,
        explainEn: `Sukoon means "quiet/resting". It has NO vowel sound, so you stop cleanly on the consonant. A Sukoon letter always teams up with the vowel letter right before it (like بَ + تْ = بَتْ "bat").`,
        svgType: `sukoon`,
        juzExamples: [
          { ayah: `لَمْ يَلِدْ وَلَمْ يُولَدْ`, focus: `لَمْ / يَلِدْ`, surah: `سورة الإخلاص (١١٢:٣)`, note: `الميم في (لَمْ) والدال في (يَلِدْ) عليهما سكون واضح.` },
          { ayah: `فَصَلِّ لِرَبِّكَ وَانْحَرْ`, focus: `وَانْحَرْ`, surah: `سورة الكوثر (١٠٨:٢)`, note: `سكون النون ثم سكون الراء في (وَانْحَرْ).` }
        ],
        quiz: {
          qAr: `ماذا نفعل عند قراءة الحرف الذي فوقه علامة السكون (ـْ) مثل الميم في «لَمْ»؟`,
          qEn: `How do you read a letter with Sukoon (ـْ) like Meem in لَمْ?`,
          options: [
            `نمدّه أربع حركات`,
            `نقف على صوته الساكن مرتبطاً بالحرف المتحرك قبله دون حركة`,
            `ننطقه بفتحة طويلة`,
            `نكرّر الحرف مرتين`
          ],
          correctIdx: 1,
          fbOk: `أحسنت! السكون يُوقف الحركة ويربط الحرف الساكن بما قبله. Well done!`,
          fbNo: `تذكّر: السكون يعني الهدوء بلا فتحة ولا كسرة ولا ضمة.`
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
        explainAr: `التنوين هو مضاعفة الحركة في آخر الاسم فقط: فتحتين (ـً = أنْ)، كسرتين (ـٍ = إنْ)، ضمتين (ـٌ = أُنْ). نسمع صوت نون ساكنة في آخر الكلمة لكننا لا نكتب حرف النون!`,
        explainEn: `Tanween doubles a short vowel at the END of a noun, adding an invisible "N" sound: Fathatan (ـً = -an), Kasratan (ـٍ = -in), Dammatan (ـٌ = -un). You hear the "n", but never write ن!`,
        svgType: `tanween`,
        juzExamples: [
          { ayah: `قُلْ هُوَ اللَّهُ أَحَدٌ`, focus: `أَحَدٌ`, surah: `سورة الإخلاص (١١٢:١)`, note: `تنوين بالضم على الدال يُنطق (أَحَدُنْ).` },
          { ayah: `تَبَّتْ يَدَا أَبِي لَهَبٍ`, focus: `لَهَبٍ`, surah: `سورة المسد (١١١:١)`, note: `تنوين بالكسر تحت الباء يُنطق (لَهَبِنْ).` },
          { ayah: `سَيَصْلَىٰ نَارًا ذَاتَ لَهَبٍ`, focus: `نَارًا`, surah: `سورة المسد (١١١:٣)`, note: `تنوين بالفتح على الراء يُنطق (نَارَنْ).` }
        ],
        quiz: {
          qAr: `كيف ننطق كلمة «أَحَدٌ» عند الوصل بسبب تنوين الضم (ـٌ)؟`,
          qEn: `How does Dammatan (ـٌ) make أَحَدٌ sound when continuing?`,
          options: [`أَحَدُو`, `أَحَدُنْ (Ahadun)`, `أَحَدَا`, `أَحَدِي`],
          correctIdx: 1,
          fbOk: `ممتاز! تنوين الضم يضيف صوت نون ساكنة (-un) في النطق. Perfect!`,
          fbNo: `تذكّر سر التنوين: نسمع نوناً خفية (-un) ولا نكتبها.`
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
        explainAr: `الشَّدَّة (ـّ) تشبه تاجاً صغيراً فوق الحرف، ومعناها أن هذا الحرف مكون من حرفين متطابقين اندمجا معاً: الأول ساكن (ـْ) والثاني متحرك! نضغط عليه قليلاً عند النطق.`,
        explainEn: `Shaddah (ـّ) looks like a little "w" crown. It merges TWO identical letters into one: the first has Sukoon (ـْ) and the second has a vowel! Hold/press it firmly for a moment.`,
        svgType: `shaddah`,
        juzExamples: [
          { ayah: `قُلْ أَعُوذُ بِرَبِّ النَّاسِ`, focus: `بِرَبِّ / النَّاسِ`, surah: `سورة الناس (١١٤:١)`, note: `في (رَبِّ): باء ساكنة + باء مكسورة. وفي (النَّاسِ): غنة على النون المشددة!` },
          { ayah: `إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ`, focus: `إِنَّا`, surah: `سورة الكوثر (١٠٨:١)`, note: `النون المشددة تُقرأ بغنة واضحة بمقدار حركتين.` }
        ],
        quiz: {
          qAr: `عندما نرى الشدة مع الفتحة على الباء (بَّ) في «تَبَّتْ»، فما أصلها الحقيقي؟`,
          qEn: `What does بَّ (Baa with Shaddah + Fatha) actually equal?`,
          options: [`بَ واحدة فقط`, `بْ + بَ (ساكنة ثم مفتوحة)`, `بُ + بِ`, `بْ + بْ`],
          correctIdx: 1,
          fbOk: `بطل! كل حرف مشدد أصله حرفان: الأول ساكن والثاني متحرك.`,
          fbNo: `تذكّر قاعدة الدمج: الشدة = حرف ساكن (ـْ) + حرف متحرك!`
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
        explainAr: `حروف المد هي (ا، و، ي) وتُطيل الصوت بمقدار حركتين في المد الطبيعي. لكن بشرط ذهبي: أن تكون ساكنة (خالية من الحركة)، وأن يسبق الألفَ فتحةٌ، والواوَ ضمةٌ، والياءَ كسرةٌ!`,
        explainEn: `Madd stretches a vowel for 2 full beats! The Golden Rule: Alif (ا) needs Fatha before it (ـَا), Waw (و) needs Damma before it (ـُو), and Ya (ي) needs Kasra before it (ـِي) — with NO vowel on the Madd letter itself.`,
        svgType: `madd`,
        juzExamples: [
          { ayah: `يُوسْوِسُ فِي صُدُورِ النَّاسِ`, focus: `فِي / صُدُورِ / النَّاسِ`, surah: `سورة الناس (١١٤:٥)`, note: `آية تجمع المدود الثلاثة: الياء (فِي)، الواو (صُدُورِ)، الألف (النَّاسِ)!` },
          { ayah: `لَا أَعْبُدُ مَا تَعْبُدُونَ`, focus: `لَا / مَا / تَعْبُدُونَ`, surah: `سورة الكافرون (١٠٩:٢)`, note: `مد بالألف في (لَا / مَا) ومد بالواو في (تَعْبُدُونَ).` }
        ],
        quiz: {
          qAr: `متى تكون الواو (و) حرف مدٍّ طبيعي في القرآن؟`,
          qEn: `When is Waw (و) a true Madd (long vowel) letter?`,
          options: [
            `إذا كان عليها فتحة وقبلها كسرة`,
            `إذا كانت ساكنة (خالية) وقبلها حرف مضموم (ـُو)`,
            `في بداية الكلمة دائماً`,
            `إذا كان فوقها شدة`
          ],
          correctIdx: 1,
          fbOk: `ممتاز! الواو الساكنة وقبلها ضمة (ـُو) مثل «صُدُورِ» مدّ صحيح حركتين.`,
          fbNo: `تذكّر الشروط الذهبية: الألف تحب الفتحة، والواو تحب الضمة، والياء تحب الكسرة!`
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
        explainAr: `حروف القلقلة خمسة نجمعها في «قُطْبُ جَدٍّ» (ق، ط، ب، ج، د). القلقلة هي اهتزاز وصدى خفيف عند نطق الحرف، وشرطها الأساسي أن يكون الحرف ساكناً! فإذا تحرّك الحرف بالفتحة أو الكسرة أو الضمة تذهب القلقلة فوراً.`,
        explainEn: `The 5 Qalqalah letters are ق ط ب ج د ("Qutbu Jad"). Qalqalah makes a crisp bouncing echo ONLY when the letter has Sukoon (either written or when stopping). When it has Fatha, Kasra, or Damma, there is NO bounce!`,
        svgType: `qalqalah`,
        juzExamples: [
          { ayah: `قُلْ هُوَ اللَّهُ أَحَدٌ`, focus: `أَحَدٌ → أَحَدْ`, surah: `سورة الإخلاص (١١٢:١)`, note: `عند الوقف على الدال تصبح ساكنة فتظهر قلقلة واضحة!` },
          { ayah: `لَمْ يَلِدْ وَلَمْ يُولَدْ`, focus: `يَلِدْ / يُولَدْ`, surah: `سورة الإخلاص (١١٢:٣)`, note: `الدال هنا ساكنة أصلاً، ففيها قلقلة صغرى في الوسط وكبرى عند الوقف.` },
          { ayah: `وَخَلَقْنَاكُمْ أَزْوَاجًا`, focus: `خَلَقْنَاكُمْ`, surah: `سورة النبأ (٧٨:٨)`, note: `القاف ساكنة في وسط الكلمة فتُقلقل برفق.` }
        ],
        quiz: {
          qAr: `في كلمة «كَتَبَ»، هل نُقلقل حرف الباء في الوسط/الآخر؟ ولماذا؟`,
          qEn: `In the word كَتَبَ (ka-ta-ba), do we bounce the Baa (بَ)? Why?`,
          options: [
            `نعم، لأن الباء دائماً مقلقلة حتى لو تحركت`,
            `لا، لأن الباء عليها فتحة وليست ساكنة`,
            `نعم، نُقلقل التاء والباء معاً`,
            `نقف عليها بالتنوين`
          ],
          correctIdx: 1,
          fbOk: `رائع! القلقلة مرتبطة بالسكون فقط؛ أما الحرف المتحرك فلا قلقلة فيه.`,
          fbNo: `تذكّر الشرط الذهبي: لا قلقلة مع الفتحة أو الكسرة أو الضمة؛ القلقلة مع السكون فقط!`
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
        explainAr: `العرب لا تقف على متحرك! عندما نتوقف عند نهاية الآية لأخذ النفس: نحذف الحركة الأخيرة (الضمة أو الكسرة أو الفتحة أو تنوين الضم/الكسر) ونبدلها بسكون. أما تنوين الفتح (ـًا) فنقف عليه بألف مد حركتين، والتاء المربوطة (ة) تتحول إلى هاء ساكنة (هْ).`,
        explainEn: `In Quran recitation, you never stop on a short vowel! At a verse end: drop Fatha/Kasra/Damma or -in/-un Tanween and freeze on Sukoon. Exceptions: Fathatan (ـًا) becomes a 2-beat Alif (-aa), and Taa Marbutah (ة) turns into a soft Haa (هْ).`,
        svgType: `waqf`,
        juzExamples: [
          { ayah: `مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ`, focus: `الْخَنَّاسِ → الْخَنَّاسْ`, surah: `سورة الناس (١١٤:٤)`, note: `تُسقط الكسرة الأخيرة عند الوقف وتُقرأ (الْخَنَّاسْ).` },
          { ayah: `إِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا`, focus: `زِلْزَالَهَا`, surah: `سورة الزلزلة (٩٩:١)`, note: `حرف المد في النهاية يبقى مداً طبيعياً عند الوقف.` },
          { ayah: `نَارٌ حَامِيَةٌ`, focus: `حَامِيَةٌ → حَامِيَهْ`, surah: `سورة القارعة (١٠١:١١)`, note: `التاء المربوطة تتحول إلى هاء ساكنة (حَامِيَهْ) عند الوقف!` }
        ],
        quiz: {
          qAr: `كيف نقف على كلمة «حَامِيَةٌ» في نهاية الآية؟`,
          qEn: `How do you stop on the word حَامِيَةٌ at the end of a verse?`,
          options: [`حَامِيَتُنْ`, `حَامِيَهْ (نحول التاء المربوطة إلى هاء ساكنة)`, `حَامِيَتَا`, `حَامِيَتِي`],
          correctIdx: 1,
          fbOk: `ممتاز! التاء المربوطة (ة) تصبح هاءً ساكنة (هْ) عند الوقف. Brilliant!`,
          fbNo: `تذكّر: التاء المربوطة (ة) تخلع نقطتيها عند الوقف وتنطق هاء ساكنة.`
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
        explainAr: `همزة القطع (أ، إ، أُ) قوية وتظهر دائماً في النطق سواء في بداية الكلام أو وسطه! أما همزة الوصل (ٱ، فوقها صاد صغيرة بالمصحف) فهي كالجسر السحري: ننطقها إذا بدأنا بها الكلمة، وتختفي تماماً إذا وصلناها بما قبلها.`,
        explainEn: `Hamzat al-Qat' (أ / إ) is ALWAYS pronounced, at the start or middle of speech. Hamzat al-Wasl (ٱ, with a tiny ص in the Mushaf) is a "Magic Bridge": say it ONLY when starting the word; skip right over it when connecting from the word before!`,
        svgType: `hamza`,
        juzExamples: [
          { ayah: `اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ`, focus: `اقْرَأْ / بِاسْمِ`, surah: `سورة العلق (٩٦:١)`, note: `في (اقْرَأْ) نبدأ بهمزة الوصل مكسورة، وفي (بِاسْمِ) تسقط في الوصل فننطق (بِسْمِ)!` },
          { ayah: `إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ`, focus: `إِنَّا / أَعْطَيْنَاكَ`, surah: `سورة الكوثر (١٠٨:١)`, note: `الهمزة في (إِنَّا) و(أَعْطَيْنَاكَ) همزة قطع تُنطق دائماً بوضوح.` }
        ],
        quiz: {
          qAr: `ماذا يحدث لهمزة الوصل في كلمة «وَالْفَتْحُ» عندما نصلها بالواو قبلها؟`,
          qEn: `What happens to Hamzat al-Wasl in وَالْفَتْحُ when connected after وَ?`,
          options: [
            `ننطقها همزة قطع واضحة (وَأَلْفَتْحُ)`,
            `تسقط في النطق ونصل الواو باللام مباشرة (وَلْفَتْحُ)`,
            `ننطقها ياءً مكسورة`,
            `نقف عليها بالقلقلة`
          ],
          correctIdx: 1,
          fbOk: `تهانينا يا بطل! تسقط همزة الوصل في الدرج فتصل الواو باللام (وَلْفَتْحُ).`,
          fbNo: `تذكّر تشبيه الجسر: همزة الوصل تختفي عند الوصل وتصل ما قبلها بما بعدها.`
        }
      }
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
        explainAr: `تتكون اللغة العربية من ٢٨ حرفاً تُقرأ وتُكتب من اليمين إلى اليسار. لكل حرف اسم محدد وصوت واضح، ومعرفة الاسم الصحيح تفتح للطفل باب القراءة القرآنية بثقة.`,
        explainEn: `Arabic has 28 letters read from right to left. Each letter has a name and a distinct sound. Tap any letter tile below to explore its Arabic name, English name, and pronunciation tip!`,
        svgType: `alphabet`,
        juzExamples: [
          { ayah: `قُلْ هُوَ اللَّهُ أَحَدٌ`, focus: `أَحَدٌ`, surah: `سورة الإخلاص (١١٢:١)`, note: `نرى هنا الألف (أ) والحاء (ح) والدال (د) بوضوح.` },
          { ayah: `بِسْمِ اللَّهِ الرَّحْمَٰنِ`, focus: `بِسْمِ`, surah: `سورة الفاتحة / البسملة`, note: `الباء (ب) في أول كلمة يقرؤها المسلم كل يوم.` }
        ],
        quiz: {
          qAr: `أي حرف يشبه القارب وله نقطة واحدة من الأسفل (صوت B)؟`,
          qEn: `Which letter looks like a boat with ONE dot underneath (sound "b")?`,
          options: [`ت (Taa)`, `ب (Baa)`, `ث (Thaa)`, `ن (Noon)`],
          correctIdx: 1,
          fbOk: `أحسنت! حرف الباء (ب) تحته نقطة واحدة فقط. Great job!`,
          fbNo: `حاول مجدداً: حرف الباء (ب) هو الذي يحمل نقطة واحدة تحت القارب.`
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
        explainAr: `في القرآن الكريم سبعة حروف قوية وثقيلة دائماً، نجمعها في جملة «خُصَّ ضَغْطٍ قِظْ» (خ، ص، ض، غ، ط، ق، ظ). عند نطقها يرتفع مؤخّر اللسان فيمتلئ الفم بصوت فخم جميل.`,
        explainEn: `Seven Arabic letters are ALWAYS heavy (Tafkhim): خ ص ض غ ط ق ظ. When saying them, raise the back of your tongue to make a rich, deep, full-mouth sound—never thin!`,
        svgType: `heavy`,
        juzExamples: [
          { ayah: `قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ`, focus: `قُلْ / الْفَلَقِ`, surah: `سورة الفلق (١١٣:١)`, note: `حرف القاف (ق) من حروف خص ضغط قظ الثقيلة.` },
          { ayah: `وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ`, focus: `غَاسِقٍ`, surah: `سورة الفلق (١١٣:٣)`, note: `الغين (غ) والقاف (ق) حرفان مفخمان بقوة.` },
          { ayah: `إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ`, focus: `أَعْطَيْنَاكَ`, surah: `سورة الكوثر (١٠٨:١)`, note: `حرف الطاء (ط) ثقيل ومفخم بقوة.` }
        ],
        quiz: {
          qAr: `أي مجموعة تحتوي على حروف ثقيلة من «خُصَّ ضَغْطٍ قِظْ» فقط؟`,
          qEn: `Which group contains ONLY Heavy (Tafkhim) letters?`,
          options: [`ب ، ت ، س`, `خ ، ص ، ق`, `م ، ن ، ل`, `ف ، ك ، هـ`],
          correctIdx: 1,
          fbOk: `ممتاز! (خ، ص، ق) كلها من الحروف السبعة الثقيلة. Awesome!`,
          fbNo: `تذكّر جملة السر: «خُصَّ ضَغْطٍ قِظْ» — الخاء والصاد والقاف ثقيلة.`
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
        explainAr: `قد تلتبس على غير الناطقين بالعربية حروف متشابهة في الشكل (مثل ب، ت، ث أو ح، خ، ج) أو متقاربة في الصوت (مثل س/ص، ت/ط، ذ/ظ، ح/هـ، ق/ك). التمييز الدقيق يمنع تغيّر المعنى في القرآن.`,
        explainEn: `Some Arabic letters share the same body and differ only by dots (ب ت ث), while others sound close to English learners (Light س vs Heavy ص, Light ك vs Heavy ق, Throat ح vs Soft هـ).`,
        svgType: `pairs`,
        juzExamples: [
          { ayah: `قُلْ يَا أَيُّهَا الْكَافِرُونَ`, focus: `قُلْ / الْكَافِرُونَ`, surah: `سورة الكافرون (١٠٩:١)`, note: `قارن بين القاف الثقيلة في (قُلْ) والكاف الخفيفة في (الْكَافِرُونَ).` },
          { ayah: `اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ`, focus: `الصِّرَاطَ / الْمُسْتَقِيمَ`, surah: `سورة الفاتحة (١:٦)`, note: `الطاء الثقيلة في (الصِّرَاطَ) مقابل التاء الخفيفة في (الْمُسْتَقِيمَ).` }
        ],
        quiz: {
          qAr: `ما الفرق الرئيسي بين حرفَي (ح) و(خ) في الرسم والصوت؟`,
          qEn: `What is the main difference between ح (Haa) and خ (Khaa)?`,
          options: [
            `لا يوجد فرق بينهما`,
            `ح بدون نقاط وصوته خفيف، و خ فوقه نقطة وصوته ثقيل`,
            `ح تحته نقطتان و خ تحته نقطة`,
            `كلاهما من الحروف الثقيلة`
          ],
          correctIdx: 1,
          fbOk: `رائع! الحاء بلا نقاط وخفيفة، أما الخاء ففوقها نقطة وهي ثقيلة. Spot on!`,
          fbNo: `انظر جيداً: ح ليس عليها أي نقطة، بينما خ تحمل نقطة فوق رأسها.`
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
        explainAr: `تتغيّر أشكال معظم الحروف عندما تمسك بيد أختها في بداية الكلمة أو وسطها أو نهايتها. لكن انتبه! هناك ٦ حروف «لا تمد يدها اليسرى» للاتصال بما بعدها: (أ، د، ذ، ر، ز، و).`,
        explainEn: `Most letters change shape when holding hands at the Start, Middle, or End of a word. Watch out for the 6 "Unfriendly/Non-connecting" letters (أ د ذ ر ز و): they NEVER connect to the letter after them!`,
        svgType: `positions`,
        juzExamples: [
          { ayah: `تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ`, focus: `لَهَبٍ`, surah: `سورة المسد (١١١:١)`, note: `الهاء في الوسط (ـهـ) والباء في النهاية (ـب) تتصلان بجمال.` },
          { ayah: `إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ`, focus: `نَصْرُ`, surah: `سورة النصر (١١٠:١)`, note: `النون في البداية (نـ)، والصاد في الوسط (ـصـ)، والراء في النهاية (ـر).` }
        ],
        quiz: {
          qAr: `أي حرف من الحروف التالية لا يتصل أبداً بالحرف الذي يأتي بعده (جهة اليسار)؟`,
          qEn: `Which of these is one of the 6 letters that NEVER connect to the left?`,
          options: [`ب (Baa)`, `م (Meem)`, `د (Daal)`, `س (Seen)`],
          correctIdx: 2,
          fbOk: `ذكي جداً! الدال (د) من الحروف الستة (أ د ذ ر ز و) التي لا تتصل بما بعدها.`,
          fbNo: `تذكّر الحروف الستة التي ترفض الإمساك باليد اليسرى: أ، د، ذ، ر، ز، و.`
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
        explainAr: `الحركات الثلاث تعطي الحرف صوته القصير السريع: الفتحة (ـَ) تفتح الفم قليلاً (صوت a)، والكسرة (ـِ) تبتسم بالشفاه لأسفل (صوت i)، والضمة (ـُ) تضم الشفتين كالدائرة (صوت u).`,
        explainEn: `Short vowels last just 1 quick beat: Fatha (ـَ) opens the mouth ("a" like "up"), Kasra (ـِ) smiles downward ("i" like "sit"), and Damma (ـُ) rounds the lips ("u" like "put").`,
        svgType: `vowels`,
        juzExamples: [
          { ayah: `خَلَقَ الْإِنسَانَ مِن عَلَقٍ`, focus: `خَلَقَ`, surah: `سورة العلق (٩٦:٢)`, note: `ثلاث فتحات متتابعة: خَ - لَ - قَ.` },
          { ayah: `مَلِكِ النَّاسِ`, focus: `مَلِكِ`, surah: `سورة الناس (١١٤:٢)`, note: `فتحة على الميم (مَ) ثم كسرتان على اللام والكاف (لِـكِ).` },
          { ayah: `كُفُوًا أَحَدٌ`, focus: `كُفُوًا`, surah: `سورة الإخلاص (١١٢:٤)`, note: `ضمتان متتاليتان على الكاف والفاء (كُـفُـ).` }
        ],
        quiz: {
          qAr: `أي حركة نرسمها على شكل واو صغيرة فوق الحرف ونضم فيها الشفتين؟`,
          qEn: `Which short vowel sits above the letter like a tiny Waw and rounds your lips?`,
          options: [`الفتحة (Fatha ـَ)`, `الكسرة (Kasra ـِ)`, `الضمة (Damma ـُ)`, `السكون (Sukoon ـْ)`],
          correctIdx: 2,
          fbOk: `إجابة صحيحة! الضمة (ـُ) تضم الشفتين وتنطق (u). Correct!`,
          fbNo: `تأمّل الشكل: الواو الصغيرة فوق الحرف هي الضمة (ـُ).`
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
        explainAr: `السكون علامة تشبه رأس حاء صغيرة (أو دائرة) توضع فوق الحرف فتوقف حركته تماماً! لا نستطيع نطق الحرف الساكن وحده، بل يرتبط بالحرف المتحرك قبله في مقطع صوتي واحد.`,
        explainEn: `Sukoon means "quiet/resting". It has NO vowel sound, so you stop cleanly on the consonant. A Sukoon letter always teams up with the vowel letter right before it (like بَ + تْ = بَتْ "bat").`,
        svgType: `sukoon`,
        juzExamples: [
          { ayah: `لَمْ يَلِدْ وَلَمْ يُولَدْ`, focus: `لَمْ / يَلِدْ`, surah: `سورة الإخلاص (١١٢:٣)`, note: `الميم في (لَمْ) والدال في (يَلِدْ) عليهما سكون واضح.` },
          { ayah: `فَصَلِّ لِرَبِّكَ وَانْحَرْ`, focus: `وَانْحَرْ`, surah: `سورة الكوثر (١٠٨:٢)`, note: `سكون النون ثم سكون الراء في (وَانْحَرْ).` }
        ],
        quiz: {
          qAr: `ماذا نفعل عند قراءة الحرف الذي فوقه علامة السكون (ـْ) مثل الميم في «لَمْ»؟`,
          qEn: `How do you read a letter with Sukoon (ـْ) like Meem in لَمْ?`,
          options: [
            `نمدّه أربع حركات`,
            `نقف على صوته الساكن مرتبطاً بالحرف المتحرك قبله دون حركة`,
            `ننطقه بفتحة طويلة`,
            `نكرّر الحرف مرتين`
          ],
          correctIdx: 1,
          fbOk: `أحسنت! السكون يُوقف الحركة ويربط الحرف الساكن بما قبله. Well done!`,
          fbNo: `تذكّر: السكون يعني الهدوء بلا فتحة ولا كسرة ولا ضمة.`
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
        explainAr: `التنوين هو مضاعفة الحركة في آخر الاسم فقط: فتحتين (ـً = أنْ)، كسرتين (ـٍ = إنْ)، ضمتين (ـٌ = أُنْ). نسمع صوت نون ساكنة في آخر الكلمة لكننا لا نكتب حرف النون!`,
        explainEn: `Tanween doubles a short vowel at the END of a noun, adding an invisible "N" sound: Fathatan (ـً = -an), Kasratan (ـٍ = -in), Dammatan (ـٌ = -un). You hear the "n", but never write ن!`,
        svgType: `tanween`,
        juzExamples: [
          { ayah: `قُلْ هُوَ اللَّهُ أَحَدٌ`, focus: `أَحَدٌ`, surah: `سورة الإخلاص (١١٢:١)`, note: `تنوين بالضم على الدال يُنطق (أَحَدُنْ).` },
          { ayah: `تَبَّتْ يَدَا أَبِي لَهَبٍ`, focus: `لَهَبٍ`, surah: `سورة المسد (١١١:١)`, note: `تنوين بالكسر تحت الباء يُنطق (لَهَبِنْ).` },
          { ayah: `سَيَصْلَىٰ نَارًا ذَاتَ لَهَبٍ`, focus: `نَارًا`, surah: `سورة المسد (١١١:٣)`, note: `تنوين بالفتح على الراء يُنطق (نَارَنْ).` }
        ],
        quiz: {
          qAr: `كيف ننطق كلمة «أَحَدٌ» عند الوصل بسبب تنوين الضم (ـٌ)؟`,
          qEn: `How does Dammatan (ـٌ) make أَحَدٌ sound when continuing?`,
          options: [`أَحَدُو`, `أَحَدُنْ (Ahadun)`, `أَحَدَا`, `أَحَدِي`],
          correctIdx: 1,
          fbOk: `ممتاز! تنوين الضم يضيف صوت نون ساكنة (-un) في النطق. Perfect!`,
          fbNo: `تذكّر سر التنوين: نسمع نوناً خفية (-un) ولا نكتبها.`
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
        explainAr: `الشَّدَّة (ـّ) تشبه تاجاً صغيراً فوق الحرف، ومعناها أن هذا الحرف مكون من حرفين متطابقين اندمجا معاً: الأول ساكن (ـْ) والثاني متحرك! نضغط عليه قليلاً عند النطق.`,
        explainEn: `Shaddah (ـّ) looks like a little "w" crown. It merges TWO identical letters into one: the first has Sukoon (ـْ) and the second has a vowel! Hold/press it firmly for a moment.`,
        svgType: `shaddah`,
        juzExamples: [
          { ayah: `قُلْ أَعُوذُ بِرَبِّ النَّاسِ`, focus: `بِرَبِّ / النَّاسِ`, surah: `سورة الناس (١١٤:١)`, note: `في (رَبِّ): باء ساكنة + باء مكسورة. وفي (النَّاسِ): غنة على النون المشددة!` },
          { ayah: `إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ`, focus: `إِنَّا`, surah: `سورة الكوثر (١٠٨:١)`, note: `النون المشددة تُقرأ بغنة واضحة بمقدار حركتين.` }
        ],
        quiz: {
          qAr: `عندما نرى الشدة مع الفتحة على الباء (بَّ) في «تَبَّتْ»، فما أصلها الحقيقي؟`,
          qEn: `What does بَّ (Baa with Shaddah + Fatha) actually equal?`,
          options: [`بَ واحدة فقط`, `بْ + بَ (ساكنة ثم مفتوحة)`, `بُ + بِ`, `بْ + بْ`],
          correctIdx: 1,
          fbOk: `بطل! كل حرف مشدد أصله حرفان: الأول ساكن والثاني متحرك.`,
          fbNo: `تذكّر قاعدة الدمج: الشدة = حرف ساكن (ـْ) + حرف متحرك!`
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
        explainAr: `حروف المد هي (ا، و، ي) وتُطيل الصوت بمقدار حركتين في المد الطبيعي. لكن بشرط ذهبي: أن تكون ساكنة (خالية من الحركة)، وأن يسبق الألفَ فتحةٌ، والواوَ ضمةٌ، والياءَ كسرةٌ!`,
        explainEn: `Madd stretches a vowel for 2 full beats! The Golden Rule: Alif (ا) needs Fatha before it (ـَا), Waw (و) needs Damma before it (ـُو), and Ya (ي) needs Kasra before it (ـِي) — with NO vowel on the Madd letter itself.`,
        svgType: `madd`,
        juzExamples: [
          { ayah: `يُوسْوِسُ فِي صُدُورِ النَّاسِ`, focus: `فِي / صُدُورِ / النَّاسِ`, surah: `سورة الناس (١١٤:٥)`, note: `آية تجمع المدود الثلاثة: الياء (فِي)، الواو (صُدُورِ)، الألف (النَّاسِ)!` },
          { ayah: `لَا أَعْبُدُ مَا تَعْبُدُونَ`, focus: `لَا / مَا / تَعْبُدُونَ`, surah: `سورة الكافرون (١٠٩:٢)`, note: `مد بالألف في (لَا / مَا) ومد بالواو في (تَعْبُدُونَ).` }
        ],
        quiz: {
          qAr: `متى تكون الواو (و) حرف مدٍّ طبيعي في القرآن؟`,
          qEn: `When is Waw (و) a true Madd (long vowel) letter?`,
          options: [
            `إذا كان عليها فتحة وقبلها كسرة`,
            `إذا كانت ساكنة (خالية) وقبلها حرف مضموم (ـُو)`,
            `في بداية الكلمة دائماً`,
            `إذا كان فوقها شدة`
          ],
          correctIdx: 1,
          fbOk: `ممتاز! الواو الساكنة وقبلها ضمة (ـُو) مثل «صُدُورِ» مدّ صحيح حركتين.`,
          fbNo: `تذكّر الشروط الذهبية: الألف تحب الفتحة، والواو تحب الضمة، والياء تحب الكسرة!`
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
        explainAr: `حروف القلقلة خمسة نجمعها في «قُطْبُ جَدٍّ» (ق، ط، ب، ج، د). القلقلة هي اهتزاز وصدى خفيف عند نطق الحرف، وشرطها الأساسي أن يكون الحرف ساكناً! فإذا تحرّك الحرف بالفتحة أو الكسرة أو الضمة تذهب القلقلة فوراً.`,
        explainEn: `The 5 Qalqalah letters are ق ط ب ج د ("Qutbu Jad"). Qalqalah makes a crisp bouncing echo ONLY when the letter has Sukoon (either written or when stopping). When it has Fatha, Kasra, or Damma, there is NO bounce!`,
        svgType: `qalqalah`,
        juzExamples: [
          { ayah: `قُلْ هُوَ اللَّهُ أَحَدٌ`, focus: `أَحَدٌ → أَحَدْ`, surah: `سورة الإخلاص (١١٢:١)`, note: `عند الوقف على الدال تصبح ساكنة فتظهر قلقلة واضحة!` },
          { ayah: `لَمْ يَلِدْ وَلَمْ يُولَدْ`, focus: `يَلِدْ / يُولَدْ`, surah: `سورة الإخلاص (١١٢:٣)`, note: `الدال هنا ساكنة أصلاً، ففيها قلقلة صغرى في الوسط وكبرى عند الوقف.` },
          { ayah: `وَخَلَقْنَاكُمْ أَزْوَاجًا`, focus: `خَلَقْنَاكُمْ`, surah: `سورة النبأ (٧٨:٨)`, note: `القاف ساكنة في وسط الكلمة فتُقلقل برفق.` }
        ],
        quiz: {
          qAr: `في كلمة «كَتَبَ»، هل نُقلقل حرف الباء في الوسط/الآخر؟ ولماذا؟`,
          qEn: `In the word كَتَبَ (ka-ta-ba), do we bounce the Baa (بَ)? Why?`,
          options: [
            `نعم، لأن الباء دائماً مقلقلة حتى لو تحركت`,
            `لا، لأن الباء عليها فتحة وليست ساكنة`,
            `نعم، نُقلقل التاء والباء معاً`,
            `نقف عليها بالتنوين`
          ],
          correctIdx: 1,
          fbOk: `رائع! القلقلة مرتبطة بالسكون فقط؛ أما الحرف المتحرك فلا قلقلة فيه.`,
          fbNo: `تذكّر الشرط الذهبي: لا قلقلة مع الفتحة أو الكسرة أو الضمة؛ القلقلة مع السكون فقط!`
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
        explainAr: `العرب لا تقف على متحرك! عندما نتوقف عند نهاية الآية لأخذ النفس: نحذف الحركة الأخيرة (الضمة أو الكسرة أو الفتحة أو تنوين الضم/الكسر) ونبدلها بسكون. أما تنوين الفتح (ـًا) فنقف عليه بألف مد حركتين، والتاء المربوطة (ة) تتحول إلى هاء ساكنة (هْ).`,
        explainEn: `In Quran recitation, you never stop on a short vowel! At a verse end: drop Fatha/Kasra/Damma or -in/-un Tanween and freeze on Sukoon. Exceptions: Fathatan (ـًا) becomes a 2-beat Alif (-aa), and Taa Marbutah (ة) turns into a soft Haa (هْ).`,
        svgType: `waqf`,
        juzExamples: [
          { ayah: `مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ`, focus: `الْخَنَّاسِ → الْخَنَّاسْ`, surah: `سورة الناس (١١٤:٤)`, note: `تُسقط الكسرة الأخيرة عند الوقف وتُقرأ (الْخَنَّاسْ).` },
          { ayah: `إِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا`, focus: `زِلْزَالَهَا`, surah: `سورة الزلزلة (٩٩:١)`, note: `حرف المد في النهاية يبقى مداً طبيعياً عند الوقف.` },
          { ayah: `نَارٌ حَامِيَةٌ`, focus: `حَامِيَةٌ → حَامِيَهْ`, surah: `سورة القارعة (١٠١:١١)`, note: `التاء المربوطة تتحول إلى هاء ساكنة (حَامِيَهْ) عند الوقف!` }
        ],
        quiz: {
          qAr: `كيف نقف على كلمة «حَامِيَةٌ» في نهاية الآية؟`,
          qEn: `How do you stop on the word حَامِيَةٌ at the end of a verse?`,
          options: [`حَامِيَتُنْ`, `حَامِيَهْ (نحول التاء المربوطة إلى هاء ساكنة)`, `حَامِيَتَا`, `حَامِيَتِي`],
          correctIdx: 1,
          fbOk: `ممتاز! التاء المربوطة (ة) تصبح هاءً ساكنة (هْ) عند الوقف. Brilliant!`,
          fbNo: `تذكّر: التاء المربوطة (ة) تخلع نقطتيها عند الوقف وتنطق هاء ساكنة.`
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
        explainAr: `همزة القطع (أ، إ، أُ) قوية وتظهر دائماً في النطق سواء في بداية الكلام أو وسطه! أما همزة الوصل (ٱ، فوقها صاد صغيرة بالمصحف) فهي كالجسر السحري: ننطقها إذا بدأنا بها الكلمة، وتختفي تماماً إذا وصلناها بما قبلها.`,
        explainEn: `Hamzat al-Qat' (أ / إ) is ALWAYS pronounced, at the start or middle of speech. Hamzat al-Wasl (ٱ, with a tiny ص in the Mushaf) is a "Magic Bridge": say it ONLY when starting the word; skip right over it when connecting from the word before!`,
        svgType: `hamza`,
        juzExamples: [
          { ayah: `اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ`, focus: `اقْرَأْ / بِاسْمِ`, surah: `سورة العلق (٩٦:١)`, note: `في (اقْرَأْ) نبدأ بهمزة الوصل مكسورة، وفي (بِاسْمِ) تسقط في الوصل فننطق (بِسْمِ)!` },
          { ayah: `إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ`, focus: `إِنَّا / أَعْطَيْنَاكَ`, surah: `سورة الكوثر (١٠٨:١)`, note: `الهمزة في (إِنَّا) و(أَعْطَيْنَاكَ) همزة قطع تُنطق دائماً بوضوح.` }
        ],
        quiz: {
          qAr: `ماذا يحدث لهمزة الوصل في كلمة «وَالْفَتْحُ» عندما نصلها بالواو قبلها؟`,
          qEn: `What happens to Hamzat al-Wasl in وَالْفَتْحُ when connected after وَ?`,
          options: [
            `ننطقها همزة قطع واضحة (وَأَلْفَتْحُ)`,
            `تسقط في النطق ونصل الواو باللام مباشرة (وَلْفَتْحُ)`,
            `ننطقها ياءً مكسورة`,
            `نقف عليها بالقلقلة`
          ],
          correctIdx: 1,
          fbOk: `تهانينا يا بطل! تسقط همزة الوصل في الدرج فتصل الواو باللام (وَلْفَتْحُ).`,
          fbNo: `تذكّر تشبيه الجسر: همزة الوصل تختفي عند الوصل وتصل ما قبلها بما بعدها.`
        }
      }
    ];
