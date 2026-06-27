# الوسيط - ElWassit App

تطبيق أندرويد هجين (WebView + Native) لموقع [elwassit.info](https://www.elwassit.info) — منصة العقارات والخدمات في الجزائر.

## المميزات

- 🏠 تصفح العقارات والخدمات عبر WebView
- ⭐ حفظ العقارات والخدمات في المفضلة (تخزين محلي)
- 🔔 إشعارات محلية للتذكير بالعقارات المفضلة
- 📱 مشاركة العقارات عبر تطبيقات التواصل
- 📸 نشر عقار/خدمة مع رفع الصور
- 🌙 دعم كامل للعربية (RTL)
- 🎨 واجهة بألوان الموقع (أزرق #1A5276 + برتقالي #F39C12)

## المتطلبات

- **Java 17** (Temurin OpenJDK)
- **Android SDK** — platforms `android-34`، build-tools `34.0.0`
- **Node.js** 18+
- متغيرات البيئة: `JAVA_HOME` ← مسار JDK 17، `ANDROID_HOME` ← مسار SDK

## البناء

```bash
npm install
npx react-native bundle --platform android --dev false --entry-file index.js --bundle-output android/app/src/main/assets/index.android.bundle --assets-dest android/app/src/main/res
cd android
gradlew assembleRelease
```

APK الناتج: `android/app/build/outputs/apk/release/app-release.apk`

## البنية

```
src/
├── App.js                    # نقطة الدخول + Bottom Tab Navigator + RTL
├── theme/colors.js           # ألوان التطبيق
├── services/
│   ├── site.js               # روابط الموقع
│   ├── favorites.js          # إدارة المفضلة (AsyncStorage)
│   ├── notifications.js      # إشعارات محلية (Notifee)
│   └── share.js              # مشاركة عبر التطبيقات
├── components/
│   ├── WebViewScreen.js      # مكوّن WebView مع أخطاء وحالات فارغة
│   ├── Header.js             # شريط علوي قابل لإعادة الاستخدام
│   ├── QuickActionsFAB.js    # زر الإجراءات السريعة العائم
│   ├── EmptyState.js         # حالة فارغة عامة
│   ├── LoadingSkeleton.js    # هيكل تحميل متحرك
│   ├── PropertyCard.js       # بطاقة عقار
│   └── ServiceCard.js        # بطاقة خدمة
└── screens/
    ├── HomeScreen.js         # الشاشة الرئيسية (WebView)
    ├── SearchPropertiesScreen.js  # بحث العقارات
    ├── SearchServicesScreen.js    # بحث الخدمات
    ├── FavoritesScreen.js    # المفضلة
    ├── PostPropertyScreen.js # نشر عقار/خدمة
    └── AccountScreen.js      # الحساب
```

## الترخيص

مطور التطبيق (0XLOG)
