import { useState } from 'react';
import { ChevronRight, Mail, CheckCircle } from 'lucide-react';
import logo from 'figma:asset/3cc22344a2703c78fa70eb9a115168a985620927.png';

interface ForgotPasswordProps {
  onBack: () => void;
}

export function ForgotPassword({ onBack }: ForgotPasswordProps) {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#fffef5] via-[#bbc9c3] to-[#fffef5] flex items-center justify-center p-4" dir="rtl">
        <div className="max-w-md w-full">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl text-center">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-[#bbc9c3] to-[#a8b9b3] rounded-full flex items-center justify-center">
                <CheckCircle className="w-12 h-12 text-[#6a34a8]" />
              </div>
            </div>
            <h2 className="text-2xl text-[#6a34a8] mb-4">تم إرسال الرابط!</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني. يرجى التحقق من صندوق الوارد الخاص بك.
            </p>
            <button
              onClick={onBack}
              className="w-full bg-gradient-to-r from-[#6a34a8] to-[#5a2888] text-white py-3 rounded-xl hover:shadow-lg transition-all"
            >
              العودة لتسجيل الدخول
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fffef5] via-[#bbc9c3] to-[#fffef5] flex items-center justify-center p-4" dir="rtl">
      <div className="max-w-md w-full my-8">
        <button
          onClick={onBack}
          className="mb-6 text-gray-600 hover:text-[#6a34a8] flex items-center gap-2 transition-colors bg-white/40 backdrop-blur-sm rounded-xl px-4 py-2"
        >
          <ChevronRight className="w-5 h-5" />
          <span>رجوع</span>
        </button>

        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-20 h-20 bg-gradient-to-br from-[#6a34a8] to-[#5a2888] rounded-3xl flex items-center justify-center shadow-xl overflow-hidden p-3">
              <img src={logo} alt="EL AMRIA ENTREPRISES" className="w-full h-full object-contain" />
            </div>
          </div>
          <h1 className="text-2xl text-[#6a34a8] mb-1">استعادة كلمة المرور</h1>
          <p className="text-sm text-gray-600">EL AMRIA ENTREPRISES</p>
        </div>

        {/* Form */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl">
          <p className="text-gray-600 mb-6 text-center">
            أدخل بريدك الإلكتروني وسنرسل لك رابطاً لإعادة تعيين كلمة المرور
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Input */}
            <div>
              <label className="block text-sm text-gray-700 mb-2">البريد الإلكتروني</label>
              <div className="relative">
                <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pr-11 pl-4 py-3 border-2 border-[#bbc9c3] rounded-xl focus:outline-none focus:border-[#6a34a8] transition-colors bg-white"
                  placeholder="example@elamriaentreprises.shop"
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#6a34a8] to-[#5a2888] text-white py-3 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02]"
            >
              إرسال رابط الاستعادة
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}