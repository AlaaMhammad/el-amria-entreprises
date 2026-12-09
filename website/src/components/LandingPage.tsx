import { useState } from 'react';
import { Menu, X, ChevronDown, Star, Quote, Download, Send, ExternalLink, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';
import logo from 'figma:asset/3cc22344a2703c78fa70eb9a115168a985620927.png';

interface LandingPageProps {
  onNavigateToApp: () => void;
  onNavigateToBlog: () => void;
}

export function LandingPage({ onNavigateToApp, onNavigateToBlog }: LandingPageProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmitContact = (e: React.FormEvent) => {
    e.preventDefault();
    alert('شكراً لتواصلكم معنا! سنرد عليكم قريباً.');
    setContactForm({ name: '', email: '', message: '' });
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <img src={logo} alt="EL AMRIA ENTREPRISES" className="w-12 h-12 object-contain" />
              <div>
                <h1 className="text-xl font-bold text-[#6a34a8]">EL AMRIA ENTREPRISES</h1>
                <p className="text-xs text-[#124a30]">تنظيف اللوحات الإشهارية</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <button onClick={() => scrollToSection('hero')} className="text-gray-700 hover:text-[#6a34a8] transition-colors">الرئيسية</button>
              <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-[#6a34a8] transition-colors">الخدمات</button>
              <button onClick={() => scrollToSection('testimonials')} className="text-gray-700 hover:text-[#6a34a8] transition-colors">آراء العملاء</button>
              <button onClick={() => scrollToSection('download')} className="text-gray-700 hover:text-[#6a34a8] transition-colors">تحميل التطبيق</button>
              <button onClick={onNavigateToBlog} className="text-gray-700 hover:text-[#6a34a8] transition-colors flex items-center gap-1">
                <BookOpen className="w-4 h-4" />
                المدونة
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-[#6a34a8] transition-colors">تواصل معنا</button>
              <button onClick={onNavigateToApp} className="bg-gradient-to-r from-[#6a34a8] to-[#5a2888] text-white px-6 py-2 rounded-xl hover:shadow-lg transition-all">
                الدخول للتطبيق
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-[#6a34a8]"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white border-t border-gray-200"
          >
            <nav className="flex flex-col px-4 py-4 gap-3">
              <button onClick={() => scrollToSection('hero')} className="text-right py-2 text-gray-700 hover:text-[#6a34a8] transition-colors">الرئيسية</button>
              <button onClick={() => scrollToSection('services')} className="text-right py-2 text-gray-700 hover:text-[#6a34a8] transition-colors">الخدمات</button>
              <button onClick={() => scrollToSection('testimonials')} className="text-right py-2 text-gray-700 hover:text-[#6a34a8] transition-colors">آراء العملاء</button>
              <button onClick={() => scrollToSection('download')} className="text-right py-2 text-gray-700 hover:text-[#6a34a8] transition-colors">تحميل التطبيق</button>
              <button onClick={onNavigateToBlog} className="text-right py-2 text-gray-700 hover:text-[#6a34a8] transition-colors flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                المدونة
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-right py-2 text-gray-700 hover:text-[#6a34a8] transition-colors">تواصل معنا</button>
              <button onClick={onNavigateToApp} className="bg-gradient-to-r from-[#6a34a8] to-[#5a2888] text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all text-center">
                الدخول للتطبيق
              </button>
            </nav>
          </motion.div>
        )}
      </header>

      {/* Hero Section */}
      <section id="hero" className="pt-32 pb-20 px-4 bg-gradient-to-br from-[#6a34a8] via-[#5a2888] to-[#124a30]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
                احترافية في تنظيف اللوحات الإشهارية
              </h2>
              <p className="text-xl text-[#bbc9c3] mb-8 leading-relaxed">
                نقدم لكم خدمات تنظيف وصيانة اللوحات الإشهارية بأحدث التقنيات وأعلى معايير الجودة. فريقنا المحترف جاهز لخدمتكم في أي وقت.
              </p>
              <div className="flex gap-4">
                <button 
                  onClick={() => scrollToSection('download')}
                  className="bg-white text-[#6a34a8] px-8 py-4 rounded-xl font-medium hover:shadow-2xl transition-all flex items-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  حمل التطبيق الآن
                </button>
                <button 
                  onClick={onNavigateToApp}
                  className="bg-[#bbc9c3] text-[#124a30] px-8 py-4 rounded-xl font-medium hover:bg-opacity-90 transition-all"
                >
                  ابدأ الآن
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border-2 border-white/20">
                <img src={logo} alt="App Preview" className="w-full h-auto object-contain rounded-2xl" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-[#6a34a8] mb-4">خدماتنا المتميزة</h2>
            <p className="text-xl text-gray-600">نوفر لكم مجموعة شاملة من خدمات تنظيف اللوحات الإشهارية</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'اللوحات الكبيرة',
                description: 'تنظيف احترافي للوحات الإشهارية الكبيرة والعملاقة باستخدام معدات متطورة',
                icon: '🏢'
              },
              {
                title: 'شاشات LED',
                description: 'صيانة وتنظيف شاشات LED الإشهارية بعناية فائقة للحفاظ على جودة العرض',
                icon: '📺'
              },
              {
                title: 'لوحات الطرق السريعة',
                description: 'تنظيف لوحات الطرق السريعة بكفاءة عالية مع مراعاة معايير السلامة',
                icon: '🛣️'
              },
              {
                title: 'لوحات المحطات',
                description: 'خدمات تنظيف متخصصة للوحات الإعلانية في محطات الوقود والخدمات',
                icon: '⛽'
              },
              {
                title: 'الصيانة والتلميع',
                description: 'صيانة دورية وتلميع شامل لضمان مظهر احترافي دائم للوحاتكم',
                icon: '✨'
              },
              {
                title: 'خدمة 24/7',
                description: 'فريقنا متاح على مدار الساعة لتلبية احتياجاتكم في أي وقت',
                icon: '⏰'
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all border-2 border-[#bbc9c3] hover:border-[#6a34a8]"
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold text-[#6a34a8] mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-[#6a34a8] mb-4">آراء عملائنا</h2>
            <p className="text-xl text-gray-600">ثقة عملائنا هي أكبر إنجازاتنا</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'أحمد المالكي',
                company: 'شركة الرياض للإعلانات',
                rating: 5,
                text: 'خدمة ممتازة واحترافية عالية. فريق العمل محترف وملتزم بالمواعيد. أنصح بهم بشدة.',
                avatar: '👨‍💼'
              },
              {
                name: 'سارة العتيبي',
                company: 'مجموعة النور التجارية',
                rating: 5,
                text: 'تعاملنا معهم لتنظيف جميع لوحاتنا الإشهارية. النتيجة كانت رائعة والأسعار معقولة جداً.',
                avatar: '👩‍💼'
              },
              {
                name: 'محمد السعيد',
                company: 'شركة الخليج للتسويق',
                rating: 5,
                text: 'الاحترافية والجودة هي ما يميز EL AMRIA ENTREPRISES. سرعة في الإنجاز وجودة لا مثيل لها.',
                avatar: '👨‍💻'
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-[#bbc9c3] to-[#a8b9b3] rounded-2xl p-8 relative"
              >
                <Quote className="absolute top-4 left-4 w-10 h-10 text-[#6a34a8] opacity-20" />
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-4xl">{testimonial.avatar}</div>
                  <div>
                    <h4 className="font-bold text-[#124a30]">{testimonial.name}</h4>
                    <p className="text-sm text-gray-700">{testimonial.company}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#6a34a8] text-[#6a34a8]" />
                  ))}
                </div>
                <p className="text-gray-800 leading-relaxed">{testimonial.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 px-4 bg-gradient-to-br from-[#6a34a8] to-[#124a30]">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">حمل التطبيق الآن</h2>
            <p className="text-xl text-[#bbc9c3] mb-12 max-w-2xl mx-auto">
              احجز خدمات تنظيف اللوحات الإشهارية بسهولة من خلال تطبيقنا المتطور
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-[#6a34a8] px-8 py-4 rounded-xl font-medium hover:shadow-2xl transition-all flex items-center gap-3"
              >
                <Download className="w-6 h-6" />
                <div className="text-right">
                  <div className="text-xs text-gray-600">متوفر على</div>
                  <div className="text-lg font-bold">Google Play</div>
                </div>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-[#6a34a8] px-8 py-4 rounded-xl font-medium hover:shadow-2xl transition-all flex items-center gap-3"
              >
                <Download className="w-6 h-6" />
                <div className="text-right">
                  <div className="text-xs text-gray-600">متوفر على</div>
                  <div className="text-lg font-bold">App Store</div>
                </div>
              </motion.button>
            </div>
            <div className="mt-12">
              <p className="text-[#bbc9c3] mb-4">أو ابدأ مباشرة من المتصفح</p>
              <button 
                onClick={onNavigateToApp}
                className="bg-[#bbc9c3] text-[#124a30] px-12 py-4 rounded-xl font-medium hover:bg-white transition-all inline-flex items-center gap-2"
              >
                استخدم التطبيق الآن
                <ChevronDown className="w-5 h-5 rotate-[-90deg]" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-[#6a34a8] mb-4">تواصل معنا</h2>
            <p className="text-xl text-gray-600">نحن هنا للإجابة على استفساراتكم</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 shadow-xl border-2 border-[#6a34a8]"
          >
            <form onSubmit={handleSubmitContact} className="space-y-6">
              <div>
                <label className="block text-gray-700 font-medium mb-2">الاسم</label>
                <input
                  type="text"
                  required
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-[#bbc9c3] rounded-xl focus:border-[#6a34a8] focus:outline-none transition-colors"
                  placeholder="أدخل اسمك"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">البريد الإلكتروني</label>
                <input
                  type="email"
                  required
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-[#bbc9c3] rounded-xl focus:border-[#6a34a8] focus:outline-none transition-colors"
                  placeholder="example@email.com"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">الرسالة</label>
                <textarea
                  required
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  rows={5}
                  className="w-full px-4 py-3 border-2 border-[#bbc9c3] rounded-xl focus:border-[#6a34a8] focus:outline-none transition-colors resize-none"
                  placeholder="اكتب رسالتك هنا..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#6a34a8] to-[#5a2888] text-white px-8 py-4 rounded-xl font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                إرسال الرسالة
              </button>
            </form>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="text-center md:text-right">
                  <h4 className="font-bold text-[#6a34a8] mb-2">معلومات الاتصال</h4>
                  <p className="text-gray-600 mb-1">📧 info@elamriaentreprises.shop</p>
                  <p className="text-gray-600">🌐 https://elamriaentreprises.shop</p>
                </div>
                <div className="text-center md:text-right">
                  <h4 className="font-bold text-[#6a34a8] mb-2">مطور التطبيق</h4>
                  <a 
                    href="https://hoskadev.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-[#124a30] hover:text-[#6a34a8] transition-colors flex items-center justify-center md:justify-start gap-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Hoska Dev - حلول برمجية متكاملة
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#124a30] text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <img src={logo} alt="EL AMRIA ENTREPRISES" className="w-16 h-16 mb-4" />
              <h3 className="font-bold text-xl mb-2">EL AMRIA ENTREPRISES</h3>
              <p className="text-[#bbc9c3] text-sm">تنظيف اللوحات الإشهارية باحترافية</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">روابط سريعة</h4>
              <div className="space-y-2 text-sm">
                <button onClick={() => scrollToSection('services')} className="block text-[#bbc9c3] hover:text-white transition-colors">الخدمات</button>
                <button onClick={() => scrollToSection('testimonials')} className="block text-[#bbc9c3] hover:text-white transition-colors">آراء العملاء</button>
                <button onClick={onNavigateToBlog} className="block text-[#bbc9c3] hover:text-white transition-colors">المدونة</button>
                <button onClick={() => scrollToSection('contact')} className="block text-[#bbc9c3] hover:text-white transition-colors">تواصل معنا</button>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4">خدماتنا</h4>
              <div className="space-y-2 text-sm text-[#bbc9c3]">
                <p>تنظيف اللوحات الكبيرة</p>
                <p>صيانة شاشات LED</p>
                <p>لوحات الطرق السريعة</p>
                <p>لوحات المحطات</p>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4">تابعنا</h4>
              <div className="space-y-2 text-sm">
                <p className="text-[#bbc9c3]">ابق على تواصل معنا</p>
                <a 
                  href="https://hoskadev.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#bbc9c3] hover:text-white transition-colors flex items-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  Hoska Dev
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-[#bbc9c3]/20 pt-8 text-center text-sm text-[#bbc9c3]">
            <p>© 2026 EL AMRIA ENTREPRISES. جميع الحقوق محفوظة.</p>
            <p className="mt-2">
              مطور بواسطة{' '}
              <a 
                href="https://hoskadev.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white hover:text-[#6a34a8] transition-colors font-medium"
              >
                Hoska Dev
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
