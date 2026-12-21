# GameStoreKawasaki

واجهة متجر ألعاب رقمية مبنية بـ React وVite وJavaScript وCSS. تحتفظ المرحلة الحالية بالتصميم والمكونات الموجودة، وتهيئ نقطة تكامل مستقبلية مع ASP.NET Core Web API دون إضافة Backend.

## خطة المراحل المعتمدة

1. الواجهة: React + Vite + JavaScript + CSS (المرحلة الحالية).
2. API: ASP.NET Core Web API + C# (مرحلة مستقبلية، لم تبدأ).
3. قاعدة البيانات: SQL Server + Entity Framework Core.
4. بوابات الدفع والإشعارات والأتمتة.

## تشغيل المشروع

يتطلب Node.js وnpm. بعد تثبيتهما:

```sh
npm install
npm run dev
```

لإنشاء نسخة الإنتاج:

```sh
npm run build
npm run preview
```

## البيانات والتكامل

- `src/data/games.js`: game card labels and visual metadata used by the independent game routes.
- `src/data/products.js`: 24 approved products (14 PUBG Mobile UC, 5 Free Fire diamonds in tier one, and 5 in tier two). Both supplied currency prices are retained exactly.
- `src/data/storefront.js`: نصوص وإعدادات الواجهة، مفصولة عن مكونات العرض.
- `src/services/apiClient.js`: عميل طلبات JSON جاهز للاستخدام عند إنشاء الـ API في المرحلة الثانية. لا تستدعيه الواجهة حالياً ولا يوجد Backend.

The cart is stored in browser `localStorage`. Prices are available in YER (default) and USD; both values come from the supplied catalog without recalculation. WhatsApp uses the centrally configured store number, overridable with `VITE_WHATSAPP_NUMBER`. API configuration remains future-facing through `VITE_API_BASE_URL`.
