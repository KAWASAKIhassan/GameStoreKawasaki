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
  hero: { eyebrow: 'ساحة اللاعبين الرقمية', title: 'العبها على', titleAccent: 'طريقتك.', description: ['كل ما تحتاجه لجولتك القادمة، في مكان واحد.', 'نجهّز لك تجربة شحن ترتقي بمستوى لعبك.'], action: 'اكتشف الألعاب' },
  games: { eyebrow: 'اختر ساحة لعبك', title: 'أي فريق أنت؟', description: ['نبدأ بعوالمك المفضّلة، والمزيد', 'من الألعاب في الطريق.'], cardLabel: 'GAME' },
  products: { heading: 'اختيارات اللاعبين', title: 'جهّز عتادك', previewLabel: 'الباقات المعتمدة', emptyTitle: 'لا توجد منتجات مطابقة.', emptyDescription: 'جرّب تغيير عبارة البحث أو اختيار تصنيف آخر.' },
  footer: { description: 'مساحة اللاعبين الذين يعرفون أن الجولة القادمة تبدأ من هنا.', tagline: 'صُنع للاعبين، جولة بعد جولة', location: 'اليمن', currencies: 'YER / USD' },
};
