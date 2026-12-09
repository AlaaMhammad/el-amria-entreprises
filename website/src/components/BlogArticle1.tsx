import { ChevronRight, Calendar, User, Clock, ExternalLink, Share2, Facebook, Twitter, Linkedin } from 'lucide-react';
import { motion } from 'motion/react';
import logo from 'figma:asset/3cc22344a2703c78fa70eb9a115168a985620927.png';

interface BlogArticle1Props {
  onBack: () => void;
}

export function BlogArticle1({ onBack }: BlogArticle1Props) {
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
              <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full">تطوير الويب</span>
            </div>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            تطوير تطبيقات الويب الحديثة: دليل شامل لعام 2026
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-[#bbc9c3]">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>15 فبراير 2026</span>
            </div>
            <div className="flex items-center gap-1">
              <User className="w-4 h-4" />
              <span>فريق Hoska Dev</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>10 دقائق قراءة</span>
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
          {/* Introduction */}
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-700 leading-relaxed mb-6 font-medium">
              في عالم التكنولوجيا المتسارع، أصبح تطوير تطبيقات الويب الحديثة أكثر أهمية من أي وقت مضى. في هذا المقال الشامل، سنستعرض أحدث التقنيات والأدوات المستخدمة في تطوير تطبيقات الويب لعام 2026، بناءً على خبرتنا الواسعة في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a>.
            </p>

            <h2 className="text-2xl font-bold text-[#6a34a8] mt-8 mb-4">ما هو تطوير تطبيقات الويب الحديثة؟</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              تطوير تطبيقات الويب الحديثة هو عملية إنشاء تطبيقات تفاعلية وديناميكية تعمل عبر المتصفحات المختلفة. على مدى السنوات الأخيرة، شهدنا تطورًا هائلاً في الأدوات والتقنيات المستخدمة، مما أتاح للمطورين إنشاء تطبيقات أكثر تعقيدًا وكفاءة.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a>، نعتمد على أحدث المنهجيات لضمان تقديم حلول برمجية متميزة تلبي احتياجات عملائنا. نحن نؤمن بأن التطوير الحديث يجب أن يركز على ثلاثة محاور رئيسية: الأداء، الأمان، وتجربة المستخدم.
            </p>

            <h2 className="text-2xl font-bold text-[#6a34a8] mt-8 mb-4">التقنيات الأساسية في تطوير الويب الحديث</h2>
            
            <h3 className="text-xl font-bold text-[#124a30] mt-6 mb-3">1. React - مكتبة JavaScript الأكثر شعبية</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              React هي مكتبة JavaScript تم تطويرها بواسطة Facebook (Meta) وأصبحت المعيار الذهبي لبناء واجهات المستخدم التفاعلية. تتميز React بنظام المكونات (Components) الذي يسمح بإعادة استخدام الكود بكفاءة عالية.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              في مشاريعنا في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a>، نستخدم React بشكل مكثف لبناء تطبيقات ويب سريعة وقابلة للتطوير. نحن نستفيد من Hooks و Context API لإدارة الحالة بشكل فعال، ونعتمد على أفضل الممارسات لضمان أداء ممتاز.
            </p>

            <h3 className="text-xl font-bold text-[#124a30] mt-6 mb-3">2. TypeScript - الأمان والموثوقية</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              TypeScript هو نسخة محسنة من JavaScript تضيف الأنواع الثابتة (Static Typing) إلى اللغة. هذا يساعد في اكتشاف الأخطاء في وقت مبكر ويحسن من قابلية صيانة الكود.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              فريق <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a> يعتبر TypeScript أداة أساسية في جميع مشاريعنا الحديثة. نحن نؤمن بأن الاستثمار في كتابة كود آمن ومنظم يوفر الكثير من الوقت والجهد على المدى الطويل.
            </p>

            <h3 className="text-xl font-bold text-[#124a30] mt-6 mb-3">3. Tailwind CSS - تصميم سريع وفعال</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Tailwind CSS هو إطار عمل CSS يعتمد عل�� فئات الأدوات (Utility Classes) لبناء واجهات مستخدم مخصصة بسرعة. بدلاً من كتابة CSS مخصص، يمكنك استخدام فئات جاهزة لتطبيق الأنماط مباشرة في HTML.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              هذا التطبيق الذي تستخدمه الآن (EL AMRIA ENTREPRISES) تم تطويره بواسطة <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a> باستخدام React و Tailwind CSS، مما يوضح كيف يمكن لهذه التقنيات أن تعمل معًا لإنشاء تطبيق جميل وسريع.
            </p>

            <h2 className="text-2xl font-bold text-[#6a34a8] mt-8 mb-4">أدوات التطوير الحديثة</h2>
            
            <h3 className="text-xl font-bold text-[#124a30] mt-6 mb-3">Vite - أداة البناء السريعة</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Vite هي أداة بناء حديثة توفر تجربة تطوير سريعة بشكل لا يصدق. تعتمد على ES Modules الأصلية للمتصفح لتقديم تحديثات فورية (Hot Module Replacement) دون الحاجة لإعادة بناء كامل التطبيق.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a>، نستخدم Vite في معظم مشاريعنا الجديدة بسبب سرعتها الفائقة وسهولة إعدادها. هذا يسمح لنا بتطوير المشاريع بشكل أسرع وتسليمها لعملائنا في وقت قياسي.
            </p>

            <h3 className="text-xl font-bold text-[#124a30] mt-6 mb-3">Git و GitHub - إدارة الإصدارات</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Git هو نظام التحكم في الإصدارات الأكثر شعبية في العالم، و GitHub هي المنصة الرائدة لاستضافة المستودعات. استخدام Git يسمح للفرق بالعمل معًا بكفاءة وتتبع التغييرات في الكود.
            </p>

            <h2 className="text-2xl font-bold text-[#6a34a8] mt-8 mb-4">أفضل الممارسات في التطوير الحديث</h2>
            
            <h3 className="text-xl font-bold text-[#124a30] mt-6 mb-3">1. كتابة كود نظيف ومنظم</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              ا��كود النظيف هو أساس أي مشروع ناجح. يجب أن يكون الكود سهل القراءة والفهم، مع استخدام أسماء متغيرات ووظائف واضحة. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a>، نتبع معايير صارمة لجودة الكود ونستخدم أدوات مثل ESLint و Prettier للحفاظ على اتساق الكود.
            </p>

            <h3 className="text-xl font-bold text-[#124a30] mt-6 mb-3">2. التصميم المتجاوب (Responsive Design)</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              في عصر الهواتف الذكية، يجب أن تعمل التطبيقات بشكل مثالي على جميع الأجهزة والشاشات. نحن في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a> نضع التصميم المتجاوب في صميم عملية التطوير، مما يضمن تجربة مستخدم متميزة على الهواتف المحمولة والأجهزة اللوحية وأجهزة الكمبيوتر.
            </p>

            <h3 className="text-xl font-bold text-[#124a30] mt-6 mb-3">3. الأمان والخصوصي��</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              الأمان ليس خيارًا بل ضرورة. يجب حماية بيانات المستخدمين باستخدام HTTPS، تشفير البيانات الحساسة، والتحقق من المدخلات. فريقنا في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a> يضع الأمان في أولوياته القصوى عند تطوير أي تطبيق.
            </p>

            <h2 className="text-2xl font-bold text-[#6a34a8] mt-8 mb-4">تحسين الأداء</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              الأداء هو عامل حاسم في نجاح أي تطبيق ويب. المستخدمون يتوقعون تطبيقات سريعة الاستجابة، ومحركات البحث تفضل المواقع السريعة. بعض تقنيات تحسين الأداء تشمل:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4 mr-4">
              <li>تحميل الكود بشكل تدريجي (Code Splitting)</li>
              <li>تحسين الصور واستخدام صيغ حديثة مثل WebP</li>
              <li>استخدام التخزين المؤقت (Caching) بذكاء</li>
              <li>تقليل حجم الملفات المرسلة للمتصفح</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mb-4">
              في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a>، نستخدم أدوات مثل Lighthouse و Web Vitals لقياس وتحسين أداء التطبيقات التي نطورها.
            </p>

            <h2 className="text-2xl font-bold text-[#6a34a8] mt-8 mb-4">الخلاصة</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              تطوير تطبيقات الويب الحديثة يتطلب مزيجًا من المعرفة التقنية، أفضل الممارسات، والأدوات الصحيحة. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a>، نحن ملتزمون بالبقاء على اطلاع بأحدث التطورات في هذا المجال لتقديم أفضل الحلول لعملائنا.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              سواء كنت مطورًا مبتدئًا أو محترفًا، فإن فهم هذه التقنيات والممارسات سيساعدك على إنشاء تطبيقات ويب أفضل وأكثر كفاءة. نأمل أن يكون هذا الدليل مفيدًا لك في رحلتك في عالم تطوير الويب.
            </p>

            {/* Call to Action */}
            <div className="mt-8 p-6 bg-gradient-to-br from-[#bbc9c3] to-[#a8b9b3] rounded-xl">
              <h3 className="text-xl font-bold text-[#124a30] mb-3">هل تحتاج إلى تطوير تطبيق ويب احترافي؟</h3>
              <p className="text-gray-800 mb-4">
                <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a> تقدم خدمات تطوير تطبيقات الويب والهاتف المحمول باستخدام أحدث التقنيات. فريقنا من المطورين المحترفين جاهز لمساعدتك في تحويل فكرتك إلى واقع.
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
                  href="https://www.facebook.com/hoskadev" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-[#6a34a8] px-6 py-3 rounded-xl hover:bg-gray-100 transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                  تابعنا على Facebook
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
