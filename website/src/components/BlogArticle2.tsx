import { ChevronRight, Calendar, User, Clock, ExternalLink, Share2, Facebook, Twitter, Linkedin } from 'lucide-react';
import { motion } from 'motion/react';
import logo from 'figma:asset/3cc22344a2703c78fa70eb9a115168a985620927.png';

interface BlogArticle2Props {
  onBack: () => void;
}

export function BlogArticle2({ onBack }: BlogArticle2Props) {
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
              <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full">React</span>
            </div>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            React و TypeScript: أفضل الممارسات لتطوير تطبيقات قوية
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-[#bbc9c3]">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>12 فبراير 2026</span>
            </div>
            <div className="flex items-center gap-1">
              <User className="w-4 h-4" />
              <span>مطورو Hoska Dev</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>12 دقيقة قراءة</span>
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
              React و TypeScript هما مزيج قوي لبناء تطبيقات ويب حديثة، آمنة، وقابلة للصيانة. في هذا المقال، سنشارك معكم الخبرات التي اكتسبناها في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a> عبر سنوات من تطوير مشاريع React مع TypeScript.
            </p>

            <h2 className="text-2xl font-bold text-[#6a34a8] mt-8 mb-4">لماذا React و TypeScript معاً؟</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              React هي مكتبة JavaScript شهيرة لبناء واجهات المستخدم، بينما TypeScript هي لغة برمجة توفر الأنواع الثابتة (Static Typing) لـ JavaScript. الجمع بينهما يوفر مزايا عديدة:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4 mr-4">
              <li><strong>اكتشاف الأخطاء مبكراً:</strong> TypeScript يساعد في اكتشاف الأخطاء أثناء الكتابة بدلاً من وقت التشغيل</li>
              <li><strong>أدوات تطوير أفضل:</strong> الإكمال التلقائي والتوثيق المدمج يحسن من إنتاجية المطورين</li>
              <li><strong>صيانة أسهل:</strong> الكود المكتوب بـ TypeScript أسهل في الفهم والص��انة</li>
              <li><strong>توسع أفضل:</strong> مثالي للمشاريع الكبيرة والفرق الكبيرة</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mb-4">
              في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a>، نستخدم React مع TypeScript في جميع مشاريعنا الجديدة، بما في ذلك تطبيق EL AMRIA ENTREPRISES الذي تستخدمه الآن.
            </p>

            <h2 className="text-2xl font-bold text-[#6a34a8] mt-8 mb-4">إعداد مشروع React مع TypeScript</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              بدء مشروع React مع TypeScript أصبح أسهل من أي وقت مضى. يمكنك استخدام Vite لإنشاء مشروع جديد بأمر واحد:
            </p>
            <div className="bg-gray-900 text-green-400 p-4 rounded-lg mb-4 overflow-x-auto" dir="ltr">
              <code>npm create vite@latest my-app -- --template react-ts</code>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">
              هذا الأمر ينشئ مشروع React جديد مع إعداد TypeScript الكامل. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a>، نفضل استخدام Vite لسرعته الفائقة مقارنة بأدوات البناء الأخرى.
            </p>

            <h2 className="text-2xl font-bold text-[#6a34a8] mt-8 mb-4">أفضل الممارسات لكتابة مكونات React مع TypeScript</h2>

            <h3 className="text-xl font-bold text-[#124a30] mt-6 mb-3">1. تعريف أنواع Props بشكل صحيح</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              من أهم الممارسات هو تعريف أنواع Props بوضوح. هذا يضمن أن المكونات تستقبل البيانات الصحيحة ويحسن من تجربة التطوير.
            </p>
            <div className="bg-gray-900 text-green-400 p-4 rounded-lg mb-4 overflow-x-auto font-mono text-sm" dir="ltr">
              <pre>{`interface ButtonProps {
  text: string;
  onClick: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary';
}

export function Button({ text, onClick, disabled = false, variant = 'primary' }: ButtonProps) {
  return (
    <button 
      onClick={onClick}
      disabled={disabled}
      className={\`btn btn-\${variant}\`}
    >
      {text}
    </button>
  );
}`}</pre>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">
              في هذا المثال، قمنا بتعريف interface يوضح جميع الخصائص المتوقعة للمكون. فريق <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a> يستخدم هذا النمط في جميع المكونات لضمان الوضوح والأمان.
            </p>

            <h3 className="text-xl font-bold text-[#124a30] mt-6 mb-3">2. استخدام Hooks مع TypeScript</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              React Hooks مثل useState و useEffect تعمل بشكل رائع مع TypeScript. المفتاح هو تحديد نوع الحالة (State) بوضوح:
            </p>
            <div className="bg-gray-900 text-green-400 p-4 rounded-lg mb-4 overflow-x-auto font-mono text-sm" dir="ltr">
              <pre>{`interface User {
  id: string;
  name: string;
  email: string;
}

function UserProfile() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    // جلب بيانات المستخدم
    fetchUser();
  }, []);

  const fetchUser = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/user');
      const data: User = await response.json();
      setUser(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {loading ? <p>Loading...</p> : user && <p>{user.name}</p>}
    </div>
  );
}`}</pre>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">
              في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a>، نحرص دائماً على تحديد أنواع الحالة لتجنب الأخطاء الشائعة وتحسين تجربة التطوير.
            </p>

            <h3 className="text-xl font-bold text-[#124a30] mt-6 mb-3">3. استخدام Generic Types للمكونات القابلة لإعادة الاستخدام</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              عندما تحتاج إلى مكونات مرنة تعمل مع أنواع مختلفة من البيانات، استخدم Generic Types:
            </p>
            <div className="bg-gray-900 text-green-400 p-4 rounded-lg mb-4 overflow-x-auto font-mono text-sm" dir="ltr">
              <pre>{`interface ListProps<T> {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
}

function List<T>({ items, renderItem }: ListProps<T>) {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{renderItem(item)}</li>
      ))}
    </ul>
  );
}

// الاستخدام
<List 
  items={users} 
  renderItem={(user) => <span>{user.name}</span>} 
/>`}</pre>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">
              هذا النمط يسمح بإنشاء مكونات مرنة وآمنة في نفس الوقت. نستخدمه بكثرة في مشاريع <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a> لبناء مكتبات مكونات قابلة لإعادة الاستخدام.
            </p>

            <h2 className="text-2xl font-bold text-[#6a34a8] mt-8 mb-4">إدارة الحالة مع TypeScript</h2>

            <h3 className="text-xl font-bold text-[#124a30] mt-6 mb-3">Context API مع TypeScript</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Context API هو حل مدمج في React لإدارة الحالة العامة. إليك كيفية استخدامه بشكل صحيح مع TypeScript:
            </p>
            <div className="bg-gray-900 text-green-400 p-4 rounded-lg mb-4 overflow-x-auto font-mono text-sm" dir="ltr">
              <pre>{`interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string) => {
    // تسجيل الدخول
  };

  const logout = () => {
    setUser(null);
  };

  const value = {
    user,
    login,
    logout,
    isAuthenticated: !!user
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}`}</pre>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">
              هذا النمط يضمن أن استخدام Context يكون آمناً ومحمياً من الأخطاء. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a>، نستخدم هذه الطريقة لإدارة حالة المصادقة، السمات، واللغة في تطبيقاتنا.
            </p>

            <h2 className="text-2xl font-bold text-[#6a34a8] mt-8 mb-4">التعامل مع الأحداث والنماذج</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              التعامل مع الأحداث والنماذج في React مع TypeScript يتطلب فهماً جيداً لأنواع الأحداث:
            </p>
            <div className="bg-gray-900 text-green-400 p-4 rounded-lg mb-4 overflow-x-auto font-mono text-sm" dir="ltr">
              <pre>{`function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // إرسال النموذج
  };

  return (
    <form onSubmit={handleSubmit}>
      <input 
        type="text" 
        name="name" 
        value={formData.name}
        onChange={handleChange}
      />
      {/* المزيد من الحقول */}
    </form>
  );
}`}</pre>
            </div>

            <h2 className="text-2xl font-bold text-[#6a34a8] mt-8 mb-4">أدوات وإضافات مفيدة</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a>، نستخدم مجموعة من الأدوات لتحسين تجربة التطوير مع React و TypeScript:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4 mr-4">
              <li><strong>ESLint:</strong> لفحص الكود والتأكد من اتباع أفضل الممارسات</li>
              <li><strong>Prettier:</strong> لتنسيق الكود تلقائياً</li>
              <li><strong>TypeScript ESLint:</strong> قواعد إضافية خاصة بـ TypeScript</li>
              <li><strong>React DevTools:</strong> لفحص المكونات وتتبع الحالة</li>
              <li><strong>TypeScript Error Translator:</strong> لفهم رسائل الخطأ بشكل أفضل</li>
            </ul>

            <h2 className="text-2xl font-bold text-[#6a34a8] mt-8 mb-4">نصائح متقدمة من خبراء Hoska Dev</h2>

            <h3 className="text-xl font-bold text-[#124a30] mt-6 mb-3">1. استخدم Utility Types</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              TypeScript توفر أنواع أدوات مفيدة مثل Partial, Pick, Omit التي تجعل العمل مع الأنواع أسهل:
            </p>
            <div className="bg-gray-900 text-green-400 p-4 rounded-lg mb-4 overflow-x-auto font-mono text-sm" dir="ltr">
              <pre>{`interface User {
  id: string;
  name: string;
  email: string;
  age: number;
}

// استخدام Partial لجعل جميع الخصائص اختيارية
type UpdateUser = Partial<User>;

// استخدام Pick لاختيار خصائص محددة
type UserPreview = Pick<User, 'id' | 'name'>;

// استخدام Omit لاستبعاد خصائص محددة
type UserWithoutAge = Omit<User, 'age'>;`}</pre>
            </div>

            <h3 className="text-xl font-bold text-[#124a30] mt-6 mb-3">2. تجنب any قدر الإمكان</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              استخدام <code className="bg-gray-100 px-2 py-1 rounded text-sm">any</code> يلغي فوائد TypeScript. بدلاً من ذلك، استخدم <code className="bg-gray-100 px-2 py-1 rounded text-sm">unknown</code> أو حدد النوع بدقة. في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a>، لدينا قاعدة صارمة ضد استخدام <code className="bg-gray-100 px-2 py-1 rounded text-sm">any</code> في الكود الإنتاجي.
            </p>

            <h3 className="text-xl font-bold text-[#124a30] mt-6 mb-3">3. استخدم readonly عند الحاجة</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              عندما لا تريد أن تتغير بعض الخصائص، استخدم <code className="bg-gray-100 px-2 py-1 rounded text-sm">readonly</code>:
            </p>
            <div className="bg-gray-900 text-green-400 p-4 rounded-lg mb-4 overflow-x-auto font-mono text-sm" dir="ltr">
              <pre>{`interface Config {
  readonly apiUrl: string;
  readonly timeout: number;
}

const config: Config = {
  apiUrl: 'https://api.example.com',
  timeout: 5000
};

// هذا سيسبب خطأ
// config.apiUrl = 'https://new-api.com';`}</pre>
            </div>

            <h2 className="text-2xl font-bold text-[#6a34a8] mt-8 mb-4">الخلاصة</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              React و TypeScript معاً يشكلان أساساً قوياً لبناء تطبيقات ويب حديثة وموثوقة. باتباع أفضل الممارسات التي شاركناها في هذا المقال، يمكنك كتابة كود أكثر أماناً وقابلية للصيانة.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              في <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a>، نحن ملتزمون باستخدام أحدث التقنيات وأفضل الممارسات لتقديم حلول برمجية متميزة. تطبيق EL AMRIA ENTREPRISES الذي تستخدمه هو مثال حي على قوة React و TypeScript عند استخدامهما بشكل صحيح.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              نأمل أن تكون هذه النصائح والأمثلة مفيدة في رحلتك لتعلم React و TypeScript. تذكر أن الممارسة المستمرة وقراءة الوثائق الرسمية هما مفتاح النجاح.
            </p>

            {/* Call to Action */}
            <div className="mt-8 p-6 bg-gradient-to-br from-[#bbc9c3] to-[#a8b9b3] rounded-xl">
              <h3 className="text-xl font-bold text-[#124a30] mb-3">هل تبحث عن فريق محترف لتطوير مشروعك؟</h3>
              <p className="text-gray-800 mb-4">
                <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#6a34a8] hover:text-[#5a2888] font-bold">Hoska Dev</a> متخصصون في تطوير ��طبيقات React مع TypeScript. لدينا خبرة واسعة في بناء تطبيقات ويب سريعة، آمنة، وقابلة للتوسع. تواصل معنا اليوم لمناقشة مشروعك!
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
                  href="https://twitter.com/hoskadev" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-[#6a34a8] px-6 py-3 rounded-xl hover:bg-gray-100 transition-colors"
                >
                  <Twitter className="w-5 h-5" />
                  تابعنا على Twitter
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
