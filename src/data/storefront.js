// إعدادات ونصوص الواجهة الحالية. عدّلها هنا بدلاً من مكونات العرض.
export const storefront = {
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '+967 776 826 653',
  exchangeRateYERPerUSD: 532,
  navigation: [
    { label: 'الرئيسية', href: '/' },
    { label: 'الألعاب', href: '/games' },
    { label: 'الباقات', href: '/bundles' },
  ],
  notice: ['\u0628\u0627\u0642\u0627\u062a PUBG Mobile \u0648Free Fire \u0645\u062a\u0627\u062d\u0629 \u0627\u0644\u0622\u0646', '\u0627\u0644\u0623\u0633\u0639\u0627\u0631 \u0628\u0627\u0644\u0631\u064a\u0627\u0644 \u0627\u0644\u064a\u0645\u0646\u064a \u0648\u0627\u0644\u062f\u0648\u0644\u0627\u0631'],
  cart: { label: 'السلة', itemCount: 0 },
  hero: { eyebrow: 'متجر شحن ألعاب في اليمن', title: 'شحن شدات ببجي', titleAccent: 'وجواهر فري فاير.', description: ['باقات PUBG Mobile UC وجواهر Free Fire في مكان واحد.', 'قارن الكميات والأسعار بالريال اليمني أو الدولار، وأرسل طلبك عبر WhatsApp.'], action: 'تصفح الألعاب' },
  games: { eyebrow: 'ألعاب الشحن المتاحة', title: 'اختر لعبة الشحن', description: ['اختر PUBG Mobile لشدات UC أو Free Fire للجواهر.', 'افتح صفحة اللعبة لمراجعة الفئات والأسعار المتاحة.'], cardLabel: 'GAME' },
  products: { heading: 'باقات الشحن المتاحة', title: 'باقات PUBG وFree Fire', previewLabel: 'الباقات المعتمدة', emptyTitle: 'لا توجد منتجات مطابقة.', emptyDescription: 'جرّب تغيير عبارة البحث أو اختيار تصنيف آخر.' },
  footer: { description: 'كتالوج شحن شدات PUBG Mobile UC وجواهر Free Fire، مع عرض الأسعار بالريال اليمني والدولار وإرسال الطلب عبر WhatsApp.', tagline: 'GameStoreKawasaki', location: 'اليمن', currencies: 'YER / USD' },
};
