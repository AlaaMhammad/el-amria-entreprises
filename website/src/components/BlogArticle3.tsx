import { ChevronRight, Calendar, User, Clock, ExternalLink, Share2, Facebook, Twitter, Linkedin } from 'lucide-react';
import { motion } from 'motion/react';
import logo from 'figma:asset/3cc22344a2703c78fa70eb9a115168a985620927.png';

interface BlogArticle3Props {
  onBack: () => void;
}

export function BlogArticle3({ onBack }: BlogArticle3Props) {
  return (
    <div className="min-h-screen bg-gray-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#6a34a8] to-[#5a2888] text-white p-6 rounded-b-3xl">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={onBack}
            className="mb-4 text-[#bbc9c3] hover:text-white flex items-center gap-2 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
            <span>رجوع للمدونة</span>
          </button>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-[#bbc9c3] rounded-xl flex items-center justify-center overflow-hidden">
              <img src={logo} alt="EL AMRIA ENTREPRISES" className="w-full h-full object-contain" />
            </div>
            <div>
              <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full">الأداء</span>
            </div>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            تحسين أداء تطبيقات الويب: استراتيجيات متقدمة
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-[#bbc9c3]">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>10 فبراير 2026</span>
            </div>
            <div className="flex items-center gap-1">
              <User className="w-4 h-4" />
              <span>خبراء Hoska Dev</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>15 دقيقة قراءة</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 -mt-4">
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-8 shadow-xl border-2 border-[#6a34a8]"
        >
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-700 leading-relaxed mb-6 font-medium">
              الأداء هو أحد أهم العوامل التي تحدد نجاح تطبيق الويب. في هذا المقال الشامل، سنشارك معكم الاستراتيجيات والتقنيات المتقدمة التي نستخدمها في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a> لتحسين أداء التطبيقات وضمان تجربة مستخدم سريعة وسلسة.
            </p>

            <h2 className="text-2xl font-bold text-[#6a34a8] mt-8 mb-4">لماذا الأداء مهم؟</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              الأداء ليس مجرد رفاهية، بل هو ضرورة في عالم الويب الحديث. الدراسات تظهر أن:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4 mr-4">
              <li><strong>53% من المستخدمين</strong> يتركون الموقع إذا استغرق تحميله أكثر من 3 ثوان</li>
              <li><strong>تحسين الأداء بنسبة 1 ثانية</strong> يمكن أن يزيد معدل التحويل بنسبة 7%</li>
              <li><strong>محركات البحث</strong> مثل Google تعطي الأولوية للمواقع السريعة في نتائج البحث</li>
              <li><strong>تجربة المستخدم</strong> تتحسن بشكل كبير مع التطبيقات السريعة</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mb-4">
              في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a>، نضع الأداء في قلب عملية التطوير منذ البداية. كل تطبيق نطوره، بما في ذلك تطبيق EL AMRIA ENTREPRISES، يخضع لاختبارات أداء صارمة قبل الإطلاق.
            </p>

            <h2 className="text-2xl font-bold text-[#6a34a8] mt-8 mb-4">مقاييس الأداء الأساسية (Core Web Vitals)</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Google حددت ثلاثة مقاييس رئيسية لقياس أداء الويب:
            </p>

            <h3 className="text-xl font-bold text-[#124a30] mt-6 mb-3">1. Largest Contentful Paint (LCP)</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              يقيس الوقت الذي يستغرقه تحميل أكبر عنصر مرئي في الصفحة. الهدف المثالي هو أقل من 2.5 ثانية. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a>، نضمن تحقيق هذا الهدف من خلال:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4 mr-4">
              <li>تحسين الصور واستخدام تنسيقات حديثة مثل WebP و AVIF</li>
              <li>تحميل الموارد الحرجة بشكل أولوي</li>
              <li>استخدام CDN لتوزيع المحتوى</li>
              <li>تنفيذ Server-Side Rendering عند الحاجة</li>
            </ul>

            <h3 className="text-xl font-bold text-[#124a30] mt-6 mb-3">2. First Input Delay (FID)</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              يقيس الوقت من أول تفاعل للمستخدم حتى استجابة المتصفح. الهدف هو أقل من 100 مللي ثانية. نحققه من خلال:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4 mr-4">
              <li>تقليل JavaScript المحمل في الصفحة الأولى</li>
              <li>تقسيم الكود (Code Splitting)</li>
              <li>استخدام Web Workers للعمليات الثقيلة</li>
              <li>تأجيل تحميل السكريبتات غير الضرورية</li>
            </ul>

            <h3 className="text-xl font-bold text-[#124a30] mt-6 mb-3">3. Cumulative Layout Shift (CLS)</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              يقيس استقرار المحتوى المرئي. الهدف هو أقل من 0.1. نحسنه من خلال:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4 mr-4">
              <li>تحديد أبعاد الصور والفيديوهات مسبقاً</li>
              <li>تجنب إضافة محتوى ديناميكي فوق المحتوى الموجود</li>
              <li>استخدام CSS Grid و Flexbox بشكل صحيح</li>
              <li>تحميل الخطوط بطريقة محسنة</li>
            </ul>

            <h2 className="text-2xl font-bold text-[#6a34a8] mt-8 mb-4">استراتيجيات تحسين الأداء في React</h2>

            <h3 className="text-xl font-bold text-[#124a30] mt-6 mb-3">1. Code Splitting و Lazy Loading</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              تقسيم الكود يسمح بتحميل أجزاء من التطبيق فقط عند الحاجة. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a>، نستخدم React.lazy و Suspense:
            </p>
            <div className="bg-gray-900 text-green-400 p-4 rounded-lg mb-4 overflow-x-auto font-mono text-sm" dir="ltr">
              <pre>{`import { lazy, Suspense } from 'react';

// تحميل المكون فقط عند الحاجة
const Dashboard = lazy(() => import('./Dashboard'));
const Profile = lazy(() => import('./Profile'));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Suspense>
  );
}`}</pre>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">
              هذا النمط يقلل حجم الحزمة الأولية بشكل كبير، مما يحسن وقت التحميل الأولي.
            </p>

            <h3 className="text-xl font-bold text-[#124a30] mt-6 mb-3">2. Memoization و Optimization Hooks</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              استخدام useMemo و useCallback يمنع إعادة الحسابات والرندر غير الضرورية:
            </p>
            <div className="bg-gray-900 text-green-400 p-4 rounded-lg mb-4 overflow-x-auto font-mono text-sm" dir="ltr">
              <pre>{`import { useMemo, useCallback } from 'react';

function ExpensiveComponent({ data }) {
  // حساب القيمة فقط عندما تتغير data
  const processedData = useMemo(() => {
    return data.map(item => ({
      ...item,
      processed: heavyCalculation(item)
    }));
  }, [data]);

  // إنشاء دالة مرة واحدة فقط
  const handleClick = useCallback(() => {
    console.log('Clicked');
  }, []);

  return (
    <div>
      {processedData.map(item => (
        <Item key={item.id} data={item} onClick={handleClick} />
      ))}
    </div>
  );
}`}</pre>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">
              في مشاريع <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a>، نستخدم هذه الـ hooks بشكل استراتيجي في المكونات التي تحتوي على عمليات حسابية معقدة أو قوائم طويلة.
            </p>

            <h3 className="text-xl font-bold text-[#124a30] mt-6 mb-3">3. Virtual Scrolling للقوائم الطويلة</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              عند عرض قوائم طويلة، Virtual Scrolling يعرض فقط العناصر المرئية على الشاشة:
            </p>
            <div className="bg-gray-900 text-green-400 p-4 rounded-lg mb-4 overflow-x-auto font-mono text-sm" dir="ltr">
              <pre>{`import { FixedSizeList } from 'react-window';

function LargeList({ items }) {
  const Row = ({ index, style }) => (
    <div style={style}>
      {items[index].name}
    </div>
  );

  return (
    <FixedSizeList
      height={600}
      itemCount={items.length}
      itemSize={50}
      width="100%"
    >
      {Row}
    </FixedSizeList>
  );
}`}</pre>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">
              هذا يحسن الأداء بشكل كبير عند العمل مع آلاف العناصر. نستخدمه في تطبيقات <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a> التي تتعامل مع بيانات كبيرة.
            </p>

            <h2 className="text-2xl font-bold text-[#6a34a8] mt-8 mb-4">تحسين الصور والوسائط</h2>

            <h3 className="text-xl font-bold text-[#124a30] mt-6 mb-3">استخدام تنسيقات حديثة</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              الصور غالباً ما تكون أكبر الملفات في تطبيق الويب. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a>، نستخدم:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4 mr-4">
              <li><strong>WebP:</strong> يوفر حتى 30% من الحجم مقارنة بـ JPEG/PNG</li>
              <li><strong>AVIF:</strong> أحدث تنسيق يوفر حتى 50% من الحجم</li>
              <li><strong>Responsive Images:</strong> تحميل صورة مناسبة لحجم الشاشة</li>
              <li><strong>Lazy Loading:</strong> تحميل الصور فقط عندما تصبح مرئية</li>
            </ul>
            <div className="bg-gray-900 text-green-400 p-4 rounded-lg mb-4 overflow-x-auto font-mono text-sm" dir="ltr">
              <pre>{`<picture>
  <source srcSet="/image.avif" type="image/avif" />
  <source srcSet="/image.webp" type="image/webp" />
  <img 
    src="/image.jpg" 
    alt="Description"
    loading="lazy"
    width="800"
    height="600"
  />
</picture>`}</pre>
            </div>

            <h3 className="text-xl font-bold text-[#124a30] mt-6 mb-3">CDN و Image Optimization Services</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              استخدام خدمات مثل Cloudflare Images أو Cloudinary يحسن توصيل الصور بشكل كبير. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a>، نعتمد على CDN لجميع المحتوى الثابت لتقليل زمن الوصول (Latency).
            </p>

            <h2 className="text-2xl font-bold text-[#6a34a8] mt-8 mb-4">تحسين JavaScript و CSS</h2>

            <h3 className="text-xl font-bold text-[#124a30] mt-6 mb-3">1. Minification و Compression</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              تصغير الملفات وضغطها يقلل حجم النقل بشكل كبير:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4 mr-4">
              <li><strong>Minification:</strong> إزالة المسافات والتعليقات من الكود</li>
              <li><strong>Gzip/Brotli:</strong> ضغط الملفات قبل الإرسال (تحسين حتى 70%)</li>
              <li><strong>Tree Shaking:</strong> إزالة الكود غير المستخدم من الحزمة النهائية</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mb-4">
              أدوات البناء الحديثة مثل Vite التي نستخدمها في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a> تقوم بهذه العمليات تلقائياً.
            </p>

            <h3 className="text-xl font-bold text-[#124a30] mt-6 mb-3">2. Critical CSS</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              تحميل CSS الضروري فقط للمحتوى المرئي أولاً، ثم تحميل باقي الأنماط:
            </p>
            <div className="bg-gray-900 text-green-400 p-4 rounded-lg mb-4 overflow-x-auto font-mono text-sm" dir="ltr">
              <pre>{`<!-- CSS الحرج في الـ head -->
<style>
  /* الأنماط الضرورية للمحتوى المرئي */
  .hero { /* ... */ }
  .nav { /* ... */ }
</style>

<!-- باقي الـ CSS يحمل لاحقاً -->
<link rel="preload" href="/styles.css" as="style" onload="this.onload=null;this.rel='stylesheet'">
<noscript><link rel="stylesheet" href="/styles.css"></noscript>`}</pre>
            </div>

            <h2 className="text-2xl font-bold text-[#6a34a8] mt-8 mb-4">Caching Strategies</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              التخزين المؤقت الذكي يمكن أن يحسن الأداء بشكل كبير. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a>، نستخدم استراتيجيات متعددة:
            </p>

            <h3 className="text-xl font-bold text-[#124a30] mt-6 mb-3">1. Browser Caching</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              إعداد headers صحيحة للتحكم في التخزين المؤقت:
            </p>
            <div className="bg-gray-900 text-green-400 p-4 rounded-lg mb-4 overflow-x-auto font-mono text-sm" dir="ltr">
              <pre>{`# Apache
<filesMatch "\\.(ico|pdf|flv|jpg|jpeg|png|gif|webp|js|css|swf)$">
  Header set Cache-Control "max-age=31536000, public"
</filesMatch>

# Nginx
location ~* \\.(jpg|jpeg|png|gif|ico|css|js|webp)$ {
  expires 1y;
  add_header Cache-Control "public, immutable";
}`}</pre>
            </div>

            <h3 className="text-xl font-bold text-[#124a30] mt-6 mb-3">2. Service Workers</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Service Workers تسمح بإنشاء تطبيقات تعمل offline وتحسن الأداء بشكل كبير:
            </p>
            <div className="bg-gray-900 text-green-400 p-4 rounded-lg mb-4 overflow-x-auto font-mono text-sm" dir="ltr">
              <pre>{`// service-worker.js
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});`}</pre>
            </div>

            <h2 className="text-2xl font-bold text-[#6a34a8] mt-8 mb-4">أدوات قياس الأداء</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a>، نستخدم مجموعة من الأدوات لقياس وتحسين الأداء:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4 mr-4">
              <li><strong>Lighthouse:</strong> أداة Google الشاملة لتحليل الأداء</li>
              <li><strong>WebPageTest:</strong> اختبار مفصل من مواقع مختلفة حول العالم</li>
              <li><strong>Chrome DevTools:</strong> تحليل الأداء في الوقت الفعلي</li>
              <li><strong>Bundle Analyzer:</strong> تحليل حجم الحزمة وتحديد الملفات الكبيرة</li>
              <li><strong>Core Web Vitals:</strong> قياس مقاييس Google الأساسية</li>
            </ul>

            <h2 className="text-2xl font-bold text-[#6a34a8] mt-8 mb-4">Server-Side Optimization</h2>

            <h3 className="text-xl font-bold text-[#124a30] mt-6 mb-3">1. Server-Side Rendering (SSR)</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              SSR يحسن وقت التحميل الأول ويحسن SEO. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a>، نستخدم Next.js للمشاريع التي تحتاج SSR:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4 mr-4">
              <li>تحميل أسرع للمحتوى الأولي</li>
              <li>تحسين SEO بشكل كبير</li>
              <li>تجربة مستخدم أفضل على الأجهزة الضعيفة</li>
            </ul>

            <h3 className="text-xl font-bold text-[#124a30] mt-6 mb-3">2. Static Site Generation (SSG)</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              للمحتوى الذي لا يتغير كثيراً، SSG يوفر أفضل أداء ممكن:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4 mr-4">
              <li>صفحات HTML ثابتة جاهزة للتقديم فوراً</li>
              <li>لا حاجة لخادم ديناميكي</li>
              <li>يمكن استضافتها على CDN</li>
              <li>أمان أعلى وتكلفة أقل</li>
            </ul>

            <h2 className="text-2xl font-bold text-[#6a34a8] mt-8 mb-4">Database و API Optimization</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              الأداء لا يتعلق فقط بالـ Frontend. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a>، نحسن أيضاً Backend:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4 mr-4">
              <li><strong>Database Indexing:</strong> إضافة فهارس للاستعلامات الشائعة</li>
              <li><strong>Query Optimization:</strong> كتابة استعلامات فعالة</li>
              <li><strong>API Caching:</strong> تخزين نتائج API المؤقت</li>
              <li><strong>Rate Limiting:</strong> حماية من الحمل الزائد</li>
              <li><strong>Load Balancing:</strong> توزيع الحمل على عدة خوادم</li>
            </ul>

            <h2 className="text-2xl font-bold text-[#6a34a8] mt-8 mb-4">Monitoring و Analytics</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              تحسين الأداء عملية مستمرة. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a>، نستخدم أدوات مراقبة مثل:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4 mr-4">
              <li><strong>Google Analytics:</strong> تتبع تفاعل المستخدمين</li>
              <li><strong>Sentry:</strong> مراقبة الأخطاء والأداء</li>
              <li><strong>New Relic:</strong> مراقبة شاملة للتطبيق</li>
              <li><strong>Real User Monitoring (RUM):</strong> بيانات أداء حقيقية من المستخدمين</li>
            </ul>

            <h2 className="text-2xl font-bold text-[#6a34a8] mt-8 mb-4">الخلاصة</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              تحسين أداء تطبيقات الويب هو عملية شاملة تشمل Frontend, Backend, Infrastructure, وغيرها. لا يوجد حل واحد يناسب الجميع، بل يجب تطبيق مجموعة من الاستراتيجيات حسب احتياجات كل مشروع.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a>، نحن ملتزمون بتطبيق أفضل ممارسات الأداء في جميع مشاريعنا. تطبيق EL AMRIA ENTREPRISES الذي تستخدمه الآن هو مثال على كيفية تطبيق هذه الاستراتيجيات لإنشاء تطبيق سريع وفعال.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              نأمل أن تساعدك هذه الاستراتيجيات في تحسين أداء تطبيقاتك. تذكر أن القياس المستمر والتحسين التدريجي هما مفتاح النجاح في هذا المجال.
            </p>

            {/* Call to Action */}
            <div className="mt-8 p-6 bg-gradient-to-br from-[#bbc9c3] to-[#a8b9b3] rounded-xl">
              <h3 className="text-xl font-bold text-[#124a30] mb-3">هل تحتاج إلى تحسين أداء تطبيقك؟</h3>
              <p className="text-gray-800 mb-4">
                فريق <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a> يقدم خدمات تحليل وتحسين الأداء للتطبيقات الموجودة، بالإضافة إلى تطوير تطبيقات جديدة محسنة للأداء منذ البداية. دعنا نساعدك في تقديم تجربة مستخدم سريعة ومميزة!
              </p>
              <div className="flex flex-wrap gap-3">
                <a 
                  href="https://hoskadev.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#6a34a8] text-white px-6 py-3 rounded-xl hover:bg-[#5a2888] transition-colors"
                >
                  <ExternalLink className="w-5 h-5" />
                  زيارة موقعنا
                </a>
                <a 
                  href="https://www.linkedin.com/company/hoskadev" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-[#6a34a8] px-6 py-3 rounded-xl hover:bg-gray-100 transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                  تابعنا على LinkedIn
                </a>
              </div>
            </div>
          </div>
        </motion.article>

        {/* Share Section */}
        <div className="mt-6 bg-white rounded-2xl p-6 shadow-lg border-2 border-[#bbc9c3]">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-[#6a34a8] flex items-center gap-2">
              <Share2 className="w-5 h-5" />
              شارك المقال
            </h3>
            <div className="flex gap-3">
              <button className="w-10 h-10 rounded-full bg-[#1877F2] text-white flex items-center justify-center hover:opacity-80 transition-opacity">
                <Facebook className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 rounded-full bg-[#1DA1F2] text-white flex items-center justify-center hover:opacity-80 transition-opacity">
                <Twitter className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 rounded-full bg-[#0A66C2] text-white flex items-center justify-center hover:opacity-80 transition-opacity">
                <Linkedin className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
