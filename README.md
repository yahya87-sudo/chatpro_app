# دليل الحصول على تطبيق CHATPRO على الهاتف

هذا الملف المضغوط (`CHATPRO_All_In_One.zip`) يجمع كل شيء في مكان واحد:
- واجهة وتطبيق CHATPRO الكامل (`src/App.jsx`)
- إعدادات Firebase (`firestore.rules`, `.env.example`)
- إعدادات الأندرويد Capacitor (`android/`, `capacitor.config.ts`)
- البناء التلقائي عبر GitHub Actions (`.github/workflows/build-apk.yml`)

## للحصول على ملف APK لتثبيته على هاتف أندرويد:
1. فك الضغط عن `CHATPRO_All_In_One.zip`.
2. ارفع الملفات إلى مستودع جديد على GitHub مع إضافة مفاتيح Firebase في Secrets.
3. من تبويب Actions في GitHub، بعد انتهاء البناء، حمّل `CHATPRO-debug-apk` وخذ منه `app-debug.apk` وثبّته على هاتفك.
4. 
