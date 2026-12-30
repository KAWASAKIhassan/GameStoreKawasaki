import { routeUrl } from '../services/paths.js';

const gameContent = {
  'pubg-mobile': {
    title: 'تفاصيل شحن شدات ببجي موبايل UC',
    intro:
      'تضم صفحة PUBG Mobile أربعة عشر خياراً من باقات UC بكميات وأسعار مختلفة. راجع الكمية والسعر المعروض قبل إضافة الباقة إلى سلة الطلب.',
    sections: [
      {
        title: 'اختيار باقة UC المناسبة',
        text: 'تصفح كتالوج شدات PUBG Mobile، وقارن الكميات المتاحة والأسعار المعروضة. يمكنك التبديل بين الريال اليمني والدولار من مفتاح العملة في أعلى الموقع.',
      },
      {
        title: 'أين تجد Player ID في PUBG Mobile؟',
        text: 'افتح PUBG Mobile واضغط صورة ملفك الشخصي في أعلى يسار الردهة، ثم افتح Info → Basic Info وانسخ Character ID (UID). هذا الرقم يختلف عن اسم اللاعب، وقد تتغير أسماء القوائم قليلاً بعد تحديثات اللعبة.',
        sourceUrl: 'https://pubgmobile.helpshift.com/hc/en/3-pubg-mobile/faq/614-where-can-i-find-my-character-id-uid/?l=en&s=pubg-mobile-support',
        sourceLabel: 'مركز مساعدة PUBG MOBILE الرسمي',
      },
      {
        title: 'بيانات الطلب وحماية الحساب',
        text: 'يتطلب الطلب Player ID والاسم ورقم التواصل فقط. لا تدخل كلمة مرور اللعبة أو رمز التحقق؛ المتجر لا يحتاجهما لتجهيز الطلب. راجع رقم المعرف قبل الإرسال.',
      },
      {
        title: 'طريقة إرسال الطلب',
        text: 'أضف باقة UC إلى السلة، ثم افتح السلة وأدخل بيانات الطلب. بعد مراجعة الكمية والإجمالي، اضغط فتح WhatsApp لإرسال تفاصيل طلبك.',
      },
    ],
    faq: [
      ['هل أحتاج إلى Player ID لشحن PUBG Mobile؟', 'نعم. يطلب نموذج الطلب Player ID الخاص بحساب PUBG Mobile حتى تتمكن من إرسال بيانات الشحن ضمن الطلب.'],
      ['هل يمكن عرض سعر شدات PUBG بالدولار؟', 'نعم. يمكنك التبديل بين YER وUSD من مفتاح العملة، وتظهر أسعار الكتالوج بالعملة المختارة.'],
      ['هل تتم عملية الشحن بمجرد إضافة الباقة إلى السلة؟', 'لا. إضافة الباقة إلى السلة خطوة لتجهيز الطلب فقط. يجب إدخال البيانات ومراجعتها ثم إرسال الطلب عبر WhatsApp.'],
      ['هل يحتاج المتجر إلى كلمة مرور اللعبة؟', 'لا. نموذج الطلب يطلب Player ID وبيانات التواصل فقط. لا تشارك كلمة المرور أو رمز التحقق مع أي جهة.'],
    ],
  },
  'free-fire': {
    title: 'تفاصيل شحن جواهر فري فاير Free Fire',
    intro:
      'يحتوي كتالوج Free Fire على عشرة خيارات من الجواهر، موزعة بالتساوي على مجموعتين: الفئة الأولى والفئة الثانية. اختر المجموعة المناسبة قبل تحديد الكمية.',
    sections: [
      {
        title: 'فئات جواهر Free Fire',
        text: 'يعرض المتجر مجموعتين منفصلتين لجواهر Free Fire، في كل مجموعة خمسة خيارات. راجع اسم الفئة والكمية والسعر قبل إضافة المنتج إلى السلة.',
      },
      {
        title: 'أين تجد UID في Free Fire؟',
        text: 'من الشاشة الرئيسية، افتح ملفك الشخصي بالضغط على اسمك أو صورتك، ثم ابحث عن UID أسفل الاسم في صفحة الملف الشخصي واستخدم زر النسخ بجانبه. قد يختلف موضعه قليلاً حسب لغة اللعبة وتحديثها.',
        sourceUrl: 'https://ffsuporte.garena.com/support/solutions/articles/154000130475-como-acho-o-id-da-conta-',
        sourceLabel: 'مرجع Garena الرسمي لمعرفة UID',
      },
      {
        title: 'بيانات الطلب وحماية الحساب',
        text: 'يتطلب الطلب Player ID والاسم ورقم التواصل فقط. لا تدخل كلمة مرور اللعبة أو رمز التحقق؛ المتجر لا يحتاجهما لتجهيز الطلب. راجع UID والفئة المختارة قبل الإرسال.',
      },
      {
        title: 'طريقة إرسال الطلب',
        text: 'اختر باقة الجواهر، وأضفها إلى السلة، ثم أدخل بياناتك وPlayer ID. بعد مراجعة تفاصيل الطلب، افتح WhatsApp لإرسال الرسالة.',
      },
    ],
    faq: [
      ['كم خياراً متاحاً لجواهر Free Fire؟', 'يتوفر عشرة خيارات في الكتالوج: خمسة ضمن الفئة الأولى وخمسة ضمن الفئة الثانية.'],
      ['لماذا توجد فئتان لجواهر Free Fire؟', 'الكتالوج يفصل الخيارات إلى مجموعتين مستقلتين. اختر الفئة المطابقة لما تريد طلبه، ثم حدد الكمية المناسبة.'],
      ['هل أحتاج إلى Player ID؟', 'نعم. أدخل Player ID الخاص بحساب Free Fire في نموذج الطلب قبل إرسال التفاصيل عبر WhatsApp.'],
      ['هل يحتاج المتجر إلى كلمة مرور اللعبة؟', 'لا. نموذج الطلب يطلب Player ID وبيانات التواصل فقط. لا تشارك كلمة المرور أو رمز التحقق مع أي جهة.'],
    ],
  },
};

export function HomeSeoContent() {
  return (
    <section className="seo-content shell" aria-labelledby="store-seo-title">
      <div className="seo-content__intro">
        <span className="eyebrow"><span className="eyebrow__line" /> معلومات المتجر</span>
        <h2 id="store-seo-title">متجر شحن شدات ببجي وجواهر فري فاير</h2>
        <p>
          يوفر GameStoreKawasaki كتالوجاً لشحن PUBG Mobile UC وFree Fire Diamonds في اليمن.
          يمكنك مقارنة الكميات والأسعار، وعرضها بالريال اليمني أو الدولار، ثم تجهيز طلبك وإرساله عبر WhatsApp.
        </p>
        <div className="seo-content__links">
          <a href={routeUrl('/games/pubg-mobile')}>شحن شدات PUBG Mobile UC <span aria-hidden="true">↗</span></a>
          <a href={routeUrl('/games/free-fire')}>شحن جواهر Free Fire <span aria-hidden="true">↗</span></a>
          <a href={routeUrl('/bundles')}>عرض جميع باقات الشحن <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="seo-content__facts">
        <article><strong>14</strong><h3>باقة PUBG Mobile</h3><p>خيارات متعددة من شدات UC.</p></article>
        <article><strong>10</strong><h3>خيارات Free Fire</h3><p>مجموعتان من باقات الجواهر.</p></article>
        <article><strong>YER / USD</strong><h3>عرض الأسعار</h3><p>اختر العملة المناسبة أثناء التصفح.</p></article>
      </div>
      <div className="seo-faq" aria-labelledby="store-faq-title">
        <h3 id="store-faq-title">أسئلة شائعة عن الطلب</h3>
        <details><summary>كيف أرسل طلب شحن؟</summary><p>اختر اللعبة والباقة، وأضفها إلى السلة، ثم أدخل الاسم ورقم التواصل وPlayer ID. راجع الطلب واضغط فتح WhatsApp لإرسال التفاصيل.</p></details>
        <details><summary>هل يوجد دفع إلكتروني داخل الموقع؟</summary><p>الموقع يجهز تفاصيل الطلب ويرسلها عبر WhatsApp؛ لا توجد بوابة دفع إلكتروني أو عملية دفع آلية داخل الموقع.</p></details>
        <details><summary>هل أستطيع تغيير العملة؟</summary><p>نعم. يمكنك التبديل بين الريال اليمني YER والدولار USD من مفتاح العملة في واجهة المتجر.</p></details>
        <details><summary>هل أحتاج إلى مشاركة كلمة مرور اللعبة؟</summary><p>لا. لا يطلب نموذج المتجر كلمة المرور أو رمز التحقق، ويكفي إدخال Player ID وبيانات التواصل.</p></details>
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
        <h2 id="bundle-seo-title">قارن باقات PUBG Mobile وFree Fire</h2>
        <p>
          تجمع صفحة الباقات خيارات شدات PUBG Mobile UC وجواهر Free Fire في مكان واحد.
          استخدم البحث والتصنيفات للوصول إلى المنتج، وبدّل العملة بين YER وUSD لمراجعة السعر قبل الطلب.
        </p>
        <p>
          يعرض الكتالوج 24 خياراً: 14 خياراً من PUBG Mobile و10 خيارات من Free Fire.
          إضافة المنتج إلى السلة لا ترسل الطلب تلقائياً؛ أرسل بيانات الطلب بعد مراجعتها عبر WhatsApp.
        </p>
      </div>
    </section>
  );
}
