import { User, FileText, CheckCircle, AlertTriangle, Phone, Mail, ArrowDown } from "lucide-react";
import step1Image from "figma:asset/5d531948a5a555e25bd9f23bf18682790551d86f.png";
import step2Image from "figma:asset/08bcb2b7e2428693a0befc3e350c3ad91c2c06cb.png";
import step3Image from "figma:asset/203258712754ccbe4f93b7905e2254494a7b0023.png";
import logoImage from "figma:asset/3cc22344a2703c78fa70eb9a115168a985620927.png";

export function DeleteAccountGuide() {
  const steps = [
    {
      number: 1,
      icon: User,
      title: "اضغط على أيقونة الحساب",
      description: "في أسفل التطبيق، اضغط على أيقونة \"حسابي\" البنفسجية (أيقونة المستخدم في أقصى اليسار من شريط التنقل السفلي) للوصول إلى صفحة الإعدادات الخاصة بك.",
      image: step1Image
    },
    {
      number: 2,
      icon: FileText,
      title: "ابحث عن زر حذف الحساب",
      description: 'في صفحة الإعدادات، قم بالتمرير للأسفل عبر الأقسام المختلفة: "معلومات الحساب"، "المساعدة والدعم"، "سياسة الخصوصية"، "الشروط والأحكام"، و"تسجيل الخروج". ستجد زر "حذف الحساب" باللون الأحمر الفاتح مع أيقونة سلة المهملات في الأسفل.',
      image: step2Image
    },
    {
      number: 3,
      icon: CheckCircle,
      title: "تأكيد حذف الحساب",
      description: 'ستظهر نافذة منبثقة بعنوان "تحذير: حذف الحساب" تسألك: "هل أنت متأكد من حذف حسابك؟ سيتم حذف جميع بياناتك وحجوزاتك بشكل نهائي ولا يمكن التراجع عن هذا الإجراء". اضغط على زر "حذف الحساب" البنفسجي لإتمام العملية، أو "إلغاء" للعودة.',
      image: step3Image
    }
  ];

  return (
    <div className="min-h-screen" dir="rtl" style={{ background: 'linear-gradient(135deg, #f5f5f5 0%, #e8f5e9 50%, #f3e5f5 100%)' }}>
      {/* Header */}
      <div className="text-white py-16 px-4" style={{ background: 'linear-gradient(135deg, #7b1fa2 0%, #9c27b0 50%, #66bb6a 100%)' }}>
        <div className="max-w-6xl mx-auto text-center">
          <img 
            src={logoImage} 
            alt="EL AMRIA ENTREPRISES Logo" 
            className="w-48 h-48 mx-auto mb-6 object-contain drop-shadow-2xl"
          />
          <h1 className="text-4xl mb-2">حذف الحساب على التطبيق</h1>
          <h2 className="text-3xl">EL AMRIA ENTREPRISES</h2>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Warning Banner */}
        <div className="p-6 rounded-3xl mb-12 flex gap-4" style={{ background: 'linear-gradient(to right, #ffebee, #fce4ec)', borderRight: '4px solid #e91e63' }}>
          <AlertTriangle className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: '#c62828' }} />
          <div>
            <h3 className="text-lg mb-2" style={{ color: '#b71c1c' }}>تحذير هام</h3>
            <p style={{ color: '#c62828' }}>
              حذف حسابك إجراء نهائي ولا يمكن التراجع عنه. سيتم حذف جميع بياناتك وحجوزاتك لخدمات التنظيف ومعلوماتك الشخصية بشكل دائم من EL AMRIA ENTREPRISES.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-12">
          {steps.map((step, index) => (
            <div key={step.number}>
              <div className="bg-white rounded-3xl shadow-xl p-8 hover:shadow-2xl transition-shadow" style={{ border: '2px solid transparent', backgroundImage: 'linear-gradient(white, white), linear-gradient(135deg, #7b1fa2, #9c27b0, #66bb6a)', backgroundOrigin: 'border-box', backgroundClip: 'padding-box, border-box' }}>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {/* Content Side */}
                  <div className="order-2 md:order-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 text-white rounded-full flex items-center justify-center text-2xl flex-shrink-0 shadow-lg" style={{ background: 'linear-gradient(135deg, #7b1fa2, #66bb6a)' }}>
                        {step.number}
                      </div>
                      <step.icon className="w-10 h-10" style={{ color: '#7b1fa2' }} />
                    </div>
                    <h3 className="text-3xl text-gray-800 mb-4">{step.title}</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Image Side */}
                  <div className="order-1 md:order-2">
                    <div className="relative">
                      <div className="rounded-3xl p-4 shadow-inner" style={{ background: 'linear-gradient(135deg, #f3e5f5, #e8f5e9)' }}>
                        <img 
                          src={step.image} 
                          alt={`الخطوة ${step.number}`}
                          className="w-full h-auto rounded-2xl shadow-lg"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Arrow between steps */}
              {index < steps.length - 1 && (
                <div className="flex justify-center my-8">
                  <ArrowDown className="w-10 h-10 animate-bounce" style={{ color: '#7b1fa2' }} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}