import { ChevronRight, Phone, MessageSquare, Mail, Globe, Clock, HelpCircle } from 'lucide-react';
import { useState } from 'react';
import logo from 'figma:asset/3cc22344a2703c78fa70eb9a115168a985620927.png';

interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: 'كيف يمكنني حجز خدمة تنظيف اللوحات الإشهارية؟',
      answer: 'يمكنك حجز خدمة التنظيف بسهولة عن طريق اختيار نوع اللوحة الإشهارية من الصفحة الرئيسية، ثم تعبئة معلومات الحجز واختيار الموعد المناسب. سيتم تأكيد الحجز فوراً.'
    },
    {
      question: 'ما هي مدة تنفيذ خدمات التنظيف؟',
      answer: 'تعتمد المدة على حجم اللوحة الإشهارية ونوعها. عادة ما يستغرق تنظيف اللوحة الواحدة من 1-3 ساعات، بينما المشاريع الكبيرة (عدة لوحات) قد تستغرق يوماً كاملاً.'
    },
    {
      question: 'ما هي طرق الدفع المتاحة؟',
      answer: 'حالياً نقبل الدفع نقداً فقط بعد الانتهاء من خدمة التنظيف. جميع الأسعار المعروضة شاملة ضريبة القيمة المضافة 15%.'
    },
    {
      question: 'هل يمكنني إلغاء أو تعديل موعد الحجز؟',
      answer: 'نعم، يمكنك إلغاء أو تعديل الحجز قبل 24 ساعة من الموعد المحدد دون أي رسوم إضافية. للتعديل يرجى التواصل معنا عبر الهاتف أو البريد الإلكتروني.'
    },
    {
      question: 'هل توفرون مواد التنظيف والمعدات؟',
      answer: 'نعم، نوفر جميع مواد التنظيف والمعدات المتخصصة لتنظيف اللوحات الإشهارية. نستخدم منتجات تنظيف عالية الجودة وآمنة على جميع أنواع اللوحات.'
    },
    {
      question: 'ما الذي تشمله خدمة الصيانة والتلميع الشامل؟',
      answer: 'تشمل تنظيف شامل للوحة، إزالة الأوساخ والأتربة، معالجة الخدوش السطحية، تلميع الأسطح، فحص الإضاءة والكهرباء، وضمان جاهزية اللوحة بأفضل حالة.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#6a34a8] to-[#5a2888] text-white p-6 rounded-b-3xl">
        <div className="max-w-md mx-auto">
          <button
            onClick={onBack}
            className="mb-4 text-[#bbc9c3] hover:text-white flex items-center gap-2 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
            <span>رجوع</span>
          </button>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#bbc9c3] rounded-xl flex items-center justify-center overflow-hidden">
              <img src={logo} alt="EL AMRIA ENTREPRISES" className="w-full h-full object-contain" />
            </div>
            <div>
              <h1 className="text-2xl">المساعدة والدعم</h1>
              <p className="text-[#bbc9c3] text-sm">نحن هنا للمساعدة</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Methods */}
      <div className="max-w-md mx-auto px-4 -mt-4">
        <div className="bg-white rounded-2xl p-6 shadow-xl border-2 border-[#6a34a8] mb-6">
          <h2 className="text-lg text-[#6a34a8] mb-4 flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            تواصل معنا
          </h2>

          <div className="space-y-3">
            <a
              href="tel:+966500000000"
              className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#bbc9c3] to-[#a8b9b3] rounded-xl hover:shadow-md transition-all"
            >
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                <Phone className="w-6 h-6 text-[#6a34a8]" />
              </div>
              <div>
                <p className="text-sm text-gray-600">اتصل بنا</p>
                <p className="text-[#124a30] font-medium">+966 50 000 0000</p>
              </div>
            </a>

            <a
              href="mailto:info@elamriaentreprises.shop"
              className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#bbc9c3] to-[#a8b9b3] rounded-xl hover:shadow-md transition-all"
            >
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                <Mail className="w-6 h-6 text-[#6a34a8]" />
              </div>
              <div>
                <p className="text-sm text-gray-600">البريد الإلكتروني</p>
                <p className="text-[#124a30] font-medium">info@elamriaentreprises.shop</p>
              </div>
            </a>

            <a
              href="https://elamriaentreprises.shop"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#bbc9c3] to-[#a8b9b3] rounded-xl hover:shadow-md transition-all"
            >
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                <Globe className="w-6 h-6 text-[#6a34a8]" />
              </div>
              <div>
                <p className="text-sm text-gray-600">الموقع الإلكتروني</p>
                <p className="text-[#124a30] font-medium">elamriaentreprises.shop</p>
              </div>
            </a>

            <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#bbc9c3] to-[#a8b9b3] rounded-xl">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-[#6a34a8]" />
              </div>
              <div>
                <p className="text-sm text-gray-600">ساعات العمل</p>
                <p className="text-[#124a30] font-medium">السبت - الخميس: 8 ص - 8 م</p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="bg-white rounded-2xl p-6 shadow-xl border-2 border-[#6a34a8]">
          <h2 className="text-lg text-[#6a34a8] mb-4 flex items-center gap-2">
            <HelpCircle className="w-5 h-5" />
            الأسئلة الشائعة
          </h2>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div key={index} className="border-2 border-[#bbc9c3] rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-4 hover:bg-[#bbc9c3] hover:bg-opacity-20 transition-colors"
                >
                  <span className="text-right text-[#6a34a8] font-medium">{faq.question}</span>
                  <ChevronRight 
                    className={`w-5 h-5 text-[#6a34a8] transform transition-transform ${
                      openFaq === index ? 'rotate-90' : ''
                    }`}
                  />
                </button>
                {openFaq === index && (
                  <div className="p-4 pt-0 text-gray-700 text-sm leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Service Info */}
        <div className="mt-6 bg-gradient-to-br from-[#bbc9c3] to-[#a8b9b3] rounded-2xl p-6 border-2 border-[#6a34a8]">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden">
              <img src={logo} alt="EL AMRIA ENTREPRISES" className="w-8 h-8 object-contain" />
            </div>
            <div>
              <h3 className="text-[#124a30] font-medium mb-2">EL AMRIA ENTREPRISES</h3>
              <p className="text-sm text-gray-700 leading-relaxed mb-3">
                نحن متخصصون في تنظيف وصيانة اللوحات الإشهارية بجميع أنواعها بأحدث المعدات والتقنيات. فريقنا من المحترفين جاهز لخدمتك.
              </p>
              <ul className="space-y-1 text-sm text-gray-700">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#6a34a8] rounded-full"></span>
                  تنظيف احترافي عالي الجودة
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#6a34a8] rounded-full"></span>
                  معدات ومواد تنظيف متخصصة
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#6a34a8] rounded-full"></span>
                  أسعار تنافسية ومناسبة
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}