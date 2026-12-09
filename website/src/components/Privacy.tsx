import { ChevronRight, Shield, Eye, Lock, UserCheck, Database, AlertCircle } from 'lucide-react';
import logo from 'figma:asset/3cc22344a2703c78fa70eb9a115168a985620927.png';

interface PrivacyProps {
  onBack: () => void;
}

export function Privacy({ onBack }: PrivacyProps) {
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
              <h1 className="text-2xl">سياسة الخصوصية</h1>
              <p className="text-[#bbc9c3] text-sm">كيف نحمي بياناتك</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 -mt-4">
        <div className="bg-white rounded-2xl p-6 shadow-xl border-2 border-[#6a34a8] mb-6">
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#bbc9c3] to-[#a8b9b3] rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-[#124a30]" />
              </div>
              <h2 className="text-lg text-[#6a34a8]">التزامنا بخصوصيتك</h2>
            </div>
            <p className="text-gray-700 text-sm leading-relaxed">
              في EL AMRIA ENTREPRISES، نحن ملتزمون بحماية خصوصيتك وأمان بياناتك الشخصية. توضح هذه السياسة كيفية جمعنا واستخدامنا وحماية معلوماتك.
            </p>
          </div>

          <div className="space-y-6">
            {/* Section 1 */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-[#bbc9c3] rounded-lg flex items-center justify-center">
                  <Database className="w-4 h-4 text-[#124a30]" />
                </div>
                <h3 className="text-[#6a34a8] font-medium">المعلومات التي نجمعها</h3>
              </div>
              <div className="pr-10 text-sm text-gray-700 space-y-2">
                <p>نقوم بجمع المعلومات التالية:</p>
                <ul className="space-y-1">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#6a34a8] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>المعلومات الشخصية: الاسم، البريد الإلكتروني، رقم الهاتف</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#6a34a8] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>معلومات الحجز: تفاصيل اللوحة الإشهارية، المواعيد، المواقع</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#6a34a8] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>معلومات الاستخدام: كيفية استخدامك للتطبيق</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 2 */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-[#bbc9c3] rounded-lg flex items-center justify-center">
                  <Eye className="w-4 h-4 text-[#124a30]" />
                </div>
                <h3 className="text-[#6a34a8] font-medium">كيف نستخدم معلوماتك</h3>
              </div>
              <div className="pr-10 text-sm text-gray-700 space-y-2">
                <p>نستخدم معلوماتك للأغراض التالية:</p>
                <ul className="space-y-1">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#6a34a8] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تقديم خدمات تنظيف اللوحات الإشهارية</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#6a34a8] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>إدارة وتأكيد الحجوزات</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#6a34a8] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>التواصل معك بخصوص خدماتنا</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#6a34a8] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تحسين جودة خدماتنا</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 3 */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-[#bbc9c3] rounded-lg flex items-center justify-center">
                  <Lock className="w-4 h-4 text-[#124a30]" />
                </div>
                <h3 className="text-[#6a34a8] font-medium">حماية معلوماتك</h3>
              </div>
              <div className="pr-10 text-sm text-gray-700 space-y-2">
                <p>نتخذ تدابير أمنية صارمة لحماية بياناتك:</p>
                <ul className="space-y-1">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#6a34a8] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تشفير البيانات أثناء النقل والتخزين</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#6a34a8] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>خوادم آمنة محمية بجدران نارية</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#6a34a8] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الوصول المحدود للبيانات للموظفين المصرح لهم فقط</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#6a34a8] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>مراجعة وتحديث إجراءات الأمان بشكل منتظم</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 4 */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-[#bbc9c3] rounded-lg flex items-center justify-center">
                  <UserCheck className="w-4 h-4 text-[#124a30]" />
                </div>
                <h3 className="text-[#6a34a8] font-medium">حقوقك</h3>
              </div>
              <div className="pr-10 text-sm text-gray-700 space-y-2">
                <p>لديك الحق في:</p>
                <ul className="space-y-1">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#6a34a8] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الوصول إلى بياناتك الشخصية</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#6a34a8] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تصحيح أو تحديث معلوماتك</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#6a34a8] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>طلب حذف حسابك وبياناتك</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#6a34a8] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الاعتراض على معالجة بياناتك</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 5 */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-[#bbc9c3] rounded-lg flex items-center justify-center">
                  <AlertCircle className="w-4 h-4 text-[#124a30]" />
                </div>
                <h3 className="text-[#6a34a8] font-medium">مشاركة المعلومات</h3>
              </div>
              <div className="pr-10 text-sm text-gray-700 space-y-2">
                <p>نحن لا نبيع أو نؤجر معلوماتك الشخصية لأطراف ثالثة. قد نشارك معلوماتك فقط في الحالات التالية:</p>
                <ul className="space-y-1">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#6a34a8] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>مع موافقتك الصريحة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#6a34a8] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>لتلبية متطلبات قانونية</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#6a34a8] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>لحماية حقوقنا وممتلكاتنا</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-gradient-to-br from-[#bbc9c3] to-[#a8b9b3] rounded-2xl p-6 border-2 border-[#6a34a8]">
          <h3 className="text-[#124a30] font-medium mb-3">اتص بنا</h3>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">
            إذا كان لديك أي أسئلة حول سياسة الخصوصية، يرجى التواصل معنا:
          </p>
          <div className="space-y-2 text-sm text-gray-700">
            <p className="flex items-center gap-2">
              <span className="text-[#6a34a8]">📧</span>
              info@elamriaentreprises.shop
            </p>
            <p className="flex items-center gap-2">
              <span className="text-[#6a34a8]">🌐</span>
              https://elamriaentreprises.shop
            </p>
          </div>
        </div>

        {/* Last Updated */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">آخر تحديث: 10 فبراير 2026</p>
        </div>
      </div>
    </div>
  );
}