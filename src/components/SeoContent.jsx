import { routeUrl } from '../services/paths.js';

const gameContent = {
  'pubg-mobile': {
    title: 'شحن شدات ببجي موبايل PUBG Mobile UC في اليمن',
    intro:
      'هذه الصفحة مخصصة لكتالوج شدات ببجي موبايل (PUBG Mobile UC) في GameStoreKawasaki. ستجد 14 خياراً مختلفاً، ويمكنك مراجعة كمية الشدات وسعر كل باقة بالريال اليمني أو الدولار قبل تجهيز الطلب.',
    sections: [
      {
        title: 'اختيار باقة شدات PUBG Mobile UC',
        text: 'تظهر باقات UC في قسم المنتجات مع الكمية والسعر المعروضين لكل خيار. افتح تفاصيل المنتج لمراجعة بياناته، ثم أضفه إلى السلة. يمكنك تغيير عملة العرض بين YER وUSD من أعلى الصفحة؛ الأسعار المعروضة محفوظة في الكتالوج ولا يعيد الموقع تحويلها تلقائياً.',
      },
      {
        title: 'كيف تطلب شدات ببجي من المتجر؟',
        text: 'اختر باقة UC، وأضفها إلى السلة، ثم افتح السلة وأدخل الاسم الكامل ورقم التواصل وPlayer ID. راجع اسم الباقة والكمية والإجمالي والعملة، وبعدها اضغط «مراجعة الطلب» ثم «فتح WhatsApp» لإرسال تفاصيل الطلب. إضافة المنتج إلى السلة لا ترسل طلباً ولا تنفذ عملية دفع.',
      },
      {
        title: 'أين تجد Player ID أو Character ID في ببجي؟',
        text: 'افتح PUBG Mobile واضغط صورة ملفك الشخصي في الردهة، ثم افتح Info وبعدها Basic Info وانسخ Character ID (UID). استخدم رقم المعرّف الظاهر في اللعبة، وليس اسم اللاعب. قد تتغير أسماء القوائم أو مواضعها قليلاً مع تحديثات اللعبة.',
        sourceUrl: 'https://pubgmobile.helpshift.com/hc/en/3-pubg-mobile/faq/614-where-can-i-find-my-character-id-uid/?l=en&s=pubg-mobile-support',
        sourceLabel: 'تعليمات PUBG MOBILE الرسمية لمعرفة Character ID',
      },
      {
        title: 'ما البيانات المطلوبة لحماية حسابك؟',
        text: 'نموذج الطلب يطلب الاسم ورقم التواصل وPlayer ID فقط. لا تدخل كلمة مرور اللعبة أو كلمة مرور الحساب المرتبط أو رمز التحقق. لا تشارك بيانات تسجيل الدخول مع أي شخص؛ رقم Player ID هو المعرّف المطلوب في النموذج.',
      },
      {
        title: 'مراجعة السعر والعملة قبل إرسال الطلب',
        text: 'يمكنك عرض الأسعار بالريال اليمني (YER) أو الدولار الأمريكي (USD). راجع السعر الظاهر في بطاقة المنتج وإجمالي السلة بالعملة المختارة قبل إرسال الرسالة. لا يفترض الموقع وجود دفع إلكتروني داخله؛ يتم تجهيز بيانات الطلب ثم فتح WhatsApp للتواصل.',
      },
    ],
    faq: [
      ['كم عدد باقات شدات PUBG Mobile المتاحة؟', 'يضم الكتالوج الحالي 14 خياراً من شدات PUBG Mobile UC. تظهر الكمية والسعر في بطاقات المنتجات داخل الصفحة.'],
      ['كيف أعرف Player ID الصحيح في ببجي؟', 'افتح ملفك الشخصي داخل PUBG Mobile، ثم Info وبعدها Basic Info، وانسخ Character ID (UID). لا تستخدم اسم اللاعب بدلاً من الرقم.'],
      ['هل أستطيع عرض أسعار شدات ببجي بالدولار؟', 'نعم. استخدم مفتاح العملة أعلى الموقع للتبديل بين YER وUSD. يعرض المتجر القيم المسجلة لكل عملة دون إعادة تحويل تلقائية.'],
      ['هل يتم شحن الشدات بمجرد إضافتها إلى السلة؟', 'لا. السلة تجهز تفاصيل الطلب فقط. بعد إدخال بياناتك ومراجعتها، افتح WhatsApp لإرسال الطلب ومتابعة التواصل.'],
      ['هل يحتاج المتجر إلى كلمة مرور PUBG أو رمز التحقق؟', 'لا. المطلوب هو Player ID وبيانات التواصل. لا ترسل كلمة المرور أو رمز التحقق لأي شخص.'],
    ],
  },
  'free-fire': {
    title: 'شحن جواهر فري فاير Free Fire Diamonds في اليمن',
    intro:
      'تعرض هذه الصفحة كتالوج جواهر فري فاير (Free Fire Diamonds) في GameStoreKawasaki. يتوفر 10 خيارات موزعة على فئتين، ويمكنك مقارنة الكمية والسعر بالريال اليمني أو الدولار قبل تجهيز طلبك.',
    sections: [
      {
        title: 'فئات جواهر Free Fire المتاحة',
        text: 'ينقسم الكتالوج إلى الفئة الأولى والفئة الثانية، وتضم كل فئة خمسة خيارات. راجع اسم الفئة والكمية والسعر في بطاقة المنتج قبل إضافته إلى السلة، حتى تختار الخيار المطابق لما تريد طلبه.',
      },
      {
        title: 'كيف تطلب جواهر فري فاير؟',
        text: 'اختر الفئة والكمية، ثم أضف المنتج إلى السلة. افتح السلة وأدخل الاسم الكامل ورقم التواصل وPlayer ID الخاص باللعبة. راجع المنتجات والإجمالي والعملة، ثم اضغط «مراجعة الطلب» وبعدها «فتح WhatsApp» لإرسال تفاصيل الطلب. السلة لا تنفذ عملية دفع أو شحن تلقائياً.',
      },
      {
        title: 'أين تجد UID في Free Fire؟',
        text: 'افتح Free Fire وانتقل إلى الملف الشخصي بالضغط على صورة الحساب أو اسمه. يظهر UID في صفحة الملف الشخصي أسفل الاسم، ويمكنك استخدام رمز النسخ المجاور له إذا كان ظاهراً. أدخل الأرقام كما تظهر في حسابك، ولا تستبدلها باسم اللاعب.',
        sourceUrl: 'https://ffsuporte.garena.com/support/solutions/articles/154000130475-como-acho-o-id-da-conta-',
        sourceLabel: 'مرجع Garena لمعرفة UID',
      },
      {
        title: 'حماية حساب Free Fire أثناء الطلب',
        text: 'نموذج الطلب يحتاج إلى الاسم ورقم التواصل وPlayer ID فقط. لا تشارك كلمة مرور Free Fire أو بيانات الحساب المرتبط أو رمز التحقق. تأكد من UID قبل إرسال الطلب لتقليل أخطاء إدخال المعرّف.',
      },
      {
        title: 'عرض أسعار الجواهر بالريال أو الدولار',
        text: 'يمكنك التبديل بين YER وUSD من مفتاح العملة في أعلى الموقع. الأسعار مسجلة في الكتالوج لكل عملة، لذلك اعتمد على السعر الظاهر في بطاقة المنتج وإجمالي السلة ولا تفترض أن الموقع سيحوّل السعر تلقائياً بسعر صرف متغير.',
      },
    ],
    faq: [
      ['كم خياراً لجواهر Free Fire في المتجر؟', 'يتوفر 10 خيارات في الكتالوج، خمسة ضمن الفئة الأولى وخمسة ضمن الفئة الثانية.'],
      ['ما الفرق بين فئتي جواهر Free Fire؟', 'يعرض المتجر مجموعتين منفصلتين من المنتجات. راجع اسم الفئة والكمية في البطاقة واختر المنتج الذي تريده قبل إضافته إلى السلة.'],
      ['كيف أجد UID الخاص بحساب فري فاير؟', 'افتح صفحة ملفك الشخصي داخل اللعبة. يظهر UID أسفل الاسم، ويمكنك نسخه من رمز النسخ المجاور له إذا كان متاحاً.'],
      ['هل أحتاج إلى كلمة مرور Free Fire لإرسال الطلب؟', 'لا. المطلوب هو Player ID وبيانات التواصل فقط. لا تشارك كلمة المرور أو رمز التحقق.'],
      ['هل يوجد دفع مباشر داخل الموقع؟', 'لا توجد بوابة دفع إلكتروني داخل الموقع. جهّز الطلب وراجعه ثم افتح WhatsApp لإرسال التفاصيل والتواصل.'],
    ],
  },
};

function InternalLink({ to, children }) {
  return <a href={routeUrl(to)}>{children} <span aria-hidden="true">↗</span></a>;
}

export function HomeSeoContent() {
  return (
    <section className="seo-content shell" aria-labelledby="store-seo-title">
      <div className="seo-content__intro">
        <span className="eyebrow"><span className="eyebrow__line" /> معلومات المتجر</span>
        <h2 id="store-seo-title">GameStoreKawasaki — متجر شحن شدات ببجي وجواهر فري فاير في اليمن</h2>
        <p>
          GameStoreKawasaki كتالوج إلكتروني لعرض خيارات شحن PUBG Mobile UC وجواهر Free Fire.
          يمكنك مراجعة المنتجات والكميات والأسعار بالريال اليمني أو الدولار، وتجهيز تفاصيل طلبك
          ثم إرسالها عبر WhatsApp. يوضح الموقع السعر والمنتج قبل الانتقال إلى التواصل.
        </p>
        <div className="seo-content__links">
          <InternalLink to="/games/pubg-mobile">أسعار وباقات شدات PUBG Mobile UC</InternalLink>
          <InternalLink to="/games/free-fire">أسعار وباقات جواهر Free Fire</InternalLink>
          <InternalLink to="/bundles">مقارنة جميع باقات الشحن</InternalLink>
        </div>
      </div>

      <div className="seo-content__facts">
        <article><strong>14</strong><h3>خياراً من PUBG Mobile UC</h3><p>راجع كميات الشدات وأسعار كل خيار في صفحة ببجي.</p></article>
        <article><strong>10</strong><h3>خيارات من Free Fire</h3><p>خمس باقات في الفئة الأولى وخمس في الفئة الثانية.</p></article>
        <article><strong>YER / USD</strong><h3>عملتا عرض الأسعار</h3><p>بدّل العملة لمراجعة السعر المسجل في الكتالوج.</p></article>
      </div>

      <div className="seo-content__details">
        <article>
          <h3>كيف تختار لعبة الشحن؟</h3>
          <p>إذا كنت تريد شدات UC فانتقل إلى صفحة PUBG Mobile. وإذا كنت تريد جواهر Free Fire فافتح صفحة فري فاير واختر الفئة والكمية المناسبة.</p>
          <p><InternalLink to="/games">استعراض ألعاب الشحن المتاحة</InternalLink></p>
        </article>
        <article>
          <h3>خطوات تجهيز الطلب</h3>
          <p>اختر المنتج، أضفه إلى السلة، ثم أدخل الاسم ورقم التواصل ومعرّف اللاعب. راجع تفاصيل الطلب والإجمالي قبل فتح WhatsApp وإرسال الرسالة.</p>
        </article>
        <article>
          <h3>ما الذي لا يطلبه المتجر؟</h3>
          <p>لا يطلب نموذج الطلب كلمة مرور اللعبة أو رمز التحقق. لا توجد بوابة دفع إلكتروني داخل الموقع؛ وظيفته تجهيز تفاصيل الطلب وفتح WhatsApp للتواصل.</p>
        </article>
      </div>

      <div className="seo-faq" aria-labelledby="store-faq-title">
        <h3 id="store-faq-title">أسئلة شائعة عن GameStoreKawasaki</h3>
        <details><summary>ما الألعاب الموجودة في المتجر؟</summary><p>الكتالوج الحالي مخصص لشدات PUBG Mobile UC وجواهر Free Fire. افتح صفحة كل لعبة لمراجعة المنتجات المتاحة.</p></details>
        <details><summary>هل يمكنني معرفة أسعار شدات ببجي وجواهر فري فاير؟</summary><p>نعم. تظهر الأسعار في بطاقات المنتجات، ويمكن التبديل بين الريال اليمني YER والدولار USD من مفتاح العملة.</p></details>
        <details><summary>كيف أرسل طلباً من المتجر؟</summary><p>اختر اللعبة والمنتج، وأضفه إلى السلة، ثم أدخل الاسم ورقم التواصل وPlayer ID. راجع الطلب وافتح WhatsApp لإرسال التفاصيل.</p></details>
        <details><summary>هل يتم الدفع داخل الموقع؟</summary><p>لا توجد بوابة دفع إلكتروني داخل الموقع. يتم تجهيز الطلب ومراجعته ثم التواصل عبر WhatsApp.</p></details>
        <details><summary>هل أحتاج إلى مشاركة كلمة مرور اللعبة؟</summary><p>لا. لا تدخل كلمة المرور أو رمز التحقق. استخدم Player ID الخاص باللعبة وبيانات التواصل المطلوبة فقط.</p></details>
      </div>
    </section>
  );
}

export function GamesSeoContent() {
  return (
    <section className="seo-content shell" aria-labelledby="games-seo-title">
      <div className="seo-content__intro">
        <span className="eyebrow"><span className="eyebrow__line" /> دليل اختيار اللعبة</span>
        <h2 id="games-seo-title">ألعاب الشحن المتاحة في GameStoreKawasaki</h2>
        <p>
          تضم صفحة ألعاب الشحن خيارين: PUBG Mobile لطلب شدات UC، وFree Fire لطلب الجواهر.
          افتح صفحة اللعبة المطلوبة لمراجعة الكتالوج والأسعار المسجلة بالريال اليمني والدولار
          قبل إضافة أي منتج إلى السلة.
        </p>
        <div className="seo-content__links">
          <InternalLink to="/games/pubg-mobile">شحن شدات ببجي موبايل</InternalLink>
          <InternalLink to="/games/free-fire">شحن جواهر فري فاير</InternalLink>
          <InternalLink to="/bundles">كل الباقات في صفحة واحدة</InternalLink>
        </div>
      </div>
      <div className="seo-content__details">
        <article><h3>شدات PUBG Mobile UC</h3><p>تحتوي صفحة ببجي على 14 خياراً. راجع كمية UC والسعر الظاهر لكل باقة، ثم أدخل Character ID (UID) عند تجهيز الطلب.</p><p><InternalLink to="/games/pubg-mobile">عرض باقات PUBG Mobile</InternalLink></p></article>
        <article><h3>جواهر Free Fire Diamonds</h3><p>تحتوي صفحة فري فاير على 10 خيارات موزعة على فئتين. راجع الفئة والكمية والسعر، ثم أدخل UID الخاص بحسابك عند تجهيز الطلب.</p><p><InternalLink to="/games/free-fire">عرض باقات Free Fire</InternalLink></p></article>
        <article><h3>قبل إرسال الطلب</h3><p>أدخل Player ID الصحيح، ورقم التواصل، وراجع العملة والإجمالي. لا تشارك كلمة المرور أو رمز التحقق؛ يفتح الموقع WhatsApp لإرسال تفاصيل الطلب بعد المراجعة.</p></article>
      </div>
      <div className="seo-faq" aria-labelledby="games-faq-title">
        <h3 id="games-faq-title">أسئلة عن ألعاب الشحن</h3>
        <details><summary>أين أجد شدات PUBG Mobile؟</summary><p>افتح صفحة PUBG Mobile من روابط هذه الصفحة لمراجعة خيارات UC والأسعار.</p></details>
        <details><summary>أين أجد جواهر Free Fire؟</summary><p>افتح صفحة Free Fire لمراجعة الفئتين والخيارات العشرة المتاحة.</p></details>
        <details><summary>هل يمكن مقارنة الألعاب في مكان واحد؟</summary><p>نعم. تعرض صفحة الباقات منتجات PUBG Mobile وFree Fire معاً، ويمكنك استخدام البحث والتصنيفات للوصول إلى المنتج.</p></details>
      </div>
    </section>
  );
}

export function GameSeoContent({ gameId }) {
  const content = gameContent[gameId];
  if (!content) return null;

  return (
    <section className="seo-content shell" aria-labelledby="game-seo-title">
      <div className="seo-content__intro">
        <span className="eyebrow"><span className="eyebrow__line" /> دليل الشحن</span>
        <h2 id="game-seo-title">{content.title}</h2>
        <p>{content.intro}</p>
      </div>
      <div className="seo-content__details">
        {content.sections.map((section) => (
          <article key={section.title}>
            <h3>{section.title}</h3>
            <p>{section.text}</p>
            {section.sourceUrl && <a href={section.sourceUrl} target="_blank" rel="noreferrer">{section.sourceLabel} ↗</a>}
          </article>
        ))}
      </div>
      <div className="seo-faq" aria-labelledby="game-faq-title">
        <h3 id="game-faq-title">أسئلة شائعة</h3>
        {content.faq.map(([question, answer]) => (
          <details key={question}><summary>{question}</summary><p>{answer}</p></details>
        ))}
      </div>
    </section>
  );
}

export function BundleSeoContent() {
  return (
    <section className="seo-content shell" aria-labelledby="bundle-seo-title">
      <div className="seo-content__intro">
        <span className="eyebrow"><span className="eyebrow__line" /> كتالوج الشحن</span>
        <h2 id="bundle-seo-title">مقارنة باقات شدات PUBG Mobile وجواهر Free Fire</h2>
        <p>
          تجمع صفحة الباقات خيارات اللعبتين في كتالوج واحد: 14 خياراً من شدات PUBG Mobile UC
          و10 خيارات من جواهر Free Fire، بإجمالي 24 منتجاً. استخدم البحث والتصنيفات لتصفية
          المنتجات، ثم راجع الكمية والسعر قبل الإضافة إلى السلة.
        </p>
        <p>
          يمكنك عرض الأسعار بالريال اليمني أو الدولار. القيم مسجلة لكل عملة في الكتالوج ولا
          يعيد الموقع احتسابها تلقائياً. راجع العملة المختارة وإجمالي السلة قبل تجهيز الطلب.
        </p>
        <div className="seo-content__links">
          <InternalLink to="/games/pubg-mobile">باقات شدات PUBG Mobile</InternalLink>
          <InternalLink to="/games/free-fire">باقات جواهر Free Fire</InternalLink>
        </div>
      </div>
      <div className="seo-content__details">
        <article><h3>البحث عن منتج</h3><p>اكتب اسم اللعبة أو كمية UC أو Diamonds في حقل البحث داخل الكتالوج، أو استخدم أزرار التصنيف لعرض منتجات لعبة أو فئة محددة.</p></article>
        <article><h3>مراجعة الأسعار</h3><p>تظهر الأسعار في بطاقات المنتجات. بدّل بين YER وUSD ثم راجع السعر والإجمالي قبل تجهيز الطلب؛ لا تعتمد على تحويل يدوي غير ظاهر في الكتالوج.</p></article>
        <article><h3>إرسال الطلب</h3><p>أضف المنتجات إلى السلة، وأدخل بيانات التواصل وPlayer ID المطلوب، ثم راجع الطلب وافتح WhatsApp لإرسال التفاصيل. لا تتم عملية الدفع داخل الموقع.</p></article>
      </div>
      <div className="seo-faq" aria-labelledby="bundle-faq-title">
        <h3 id="bundle-faq-title">أسئلة شائعة عن الباقات</h3>
        <details><summary>كم منتجاً في صفحة الباقات؟</summary><p>تضم الصفحة 24 خياراً: 14 من PUBG Mobile UC و10 من Free Fire Diamonds.</p></details>
        <details><summary>هل يمكن تصفية المنتجات حسب اللعبة؟</summary><p>نعم. استخدم أزرار التصنيف للانتقال بين PUBG Mobile وفئتي Free Fire، أو استخدم حقل البحث باسم اللعبة أو المنتج.</p></details>
        <details><summary>هل الأسعار بالدولار محسوبة آلياً من الريال؟</summary><p>لا. يحتوي الكتالوج على قيمة مسجلة مستقلة لكل عملة، ويعرض الموقع السعر المخزن للعملة التي تختارها.</p></details>
        <details><summary>هل إرسال الطلب يتم تلقائياً عند الإضافة للسلة؟</summary><p>لا. أضف المنتجات إلى السلة، راجع البيانات والإجمالي، ثم افتح WhatsApp لإرسال الطلب.</p></details>
      </div>
    </section>
  );
}
