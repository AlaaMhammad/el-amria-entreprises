import { useState } from 'react';
import { User } from '../App';
import { Mail, Lock, Eye, EyeOff, AlertCircle, ChevronRight } from 'lucide-react';
import logo from 'figma:asset/3cc22344a2703c78fa70eb9a115168a985620927.png';

interface LoginScreenProps {
  onLogin: (user: User) => void;
  onForgotPassword: () => void;
  onSignUp: () => void;
  onBack?: () => void;
  onPrivacy?: () => void;
  onTerms?: () => void;
}

export function LoginScreen({ onLogin, onForgotPassword, onSignUp, onBack, onPrivacy, onTerms }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  // بيانات الحساب التجريبي
  const DEMO_EMAIL = 'demo@elamriaentreprises.shop';
  const DEMO_PASSWORD = '123456';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('يرجى إدخال البريد الإلكتروني وكلمة المرور');
      return;
    }

    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      const user: User = {
        name: 'مستخدم تجريبي',
        email: DEMO_EMAIL,
        photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
      };
      onLogin(user);
    } else {
      setError('البريد الإلكتروني أو كلمة المرور غير صحيحة');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f0e8f8] via-[#bbc9c3] to-[#f0e8f8] flex items-center justify-center p-4" dir="rtl">
      <div className="max-w-md w-full my-8">
        {/* Back to Website Button */}
        {onBack && (
          <button
            onClick={onBack}
            className="mb-6 text-[#6a34a8] hover:text-[#5a2888] flex items-center gap-2 transition-colors group"
          >
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            <span>رجوع للموقع</span>
          </button>
        )}

        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center shadow-2xl overflow-hidden">
              <img src={logo} alt="EL AMRIA ENTREPRISES" className="w-full h-full object-contain" />
            </div>
          </div>
          <h1 className="text-3xl text-[#6a34a8] mb-2">EL AMRIA ENTREPRISES</h1>
          <p className="text-gray-600">تنظيف اللوحات الإشهارية</p>
          <p className="text-sm text-gray-500 mt-2">خدمات تنظيف متخصصة</p>
        </div>

        {/* Login Form */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl">
          <h2 className="text-2xl text-[#6a34a8] mb-6 text-center">تسجيل الدخول</h2>
          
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
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm text-gray-700 mb-2">كلمة المرور</label>
              <div className="relative">
                <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pr-11 pl-11 py-3 border-2 border-[#bbc9c3] rounded-xl focus:outline-none focus:border-[#6a34a8] transition-colors bg-white"
                  placeholder="••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#6a34a8] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-[#bbc9c3] text-[#6a34a8] focus:ring-[#6a34a8]"
                />
                <span className="text-gray-700">تذكرني</span>
              </label>
              <button
                type="button"
                onClick={onForgotPassword}
                className="text-[#6a34a8] hover:underline"
              >
                نسيت كلمة المرور؟
              </button>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#6a34a8] to-[#5a2888] text-white py-3 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02]"
            >
              دخول
            </button>
          </form>
        </div>

        {/* Sign Up Link */}
        <div className="text-center mt-6">
          <p className="text-gray-600 text-sm">
            ليس لديك حساب؟{' '}
            <button
              onClick={onSignUp}
              className="text-[#6a34a8] font-medium hover:underline"
            >
              إنشاء حساب جد��د
            </button>
          </p>
        </div>

        {/* Footer Links */}
        <div className="flex justify-center gap-4 mt-8 text-xs text-gray-500">
          <button onClick={onPrivacy} className="hover:text-[#6a34a8] hover:underline">
            سياسة الخصوصية
          </button>
          <span>•</span>
          <button onClick={onTerms} className="hover:text-[#6a34a8] hover:underline">
            الشروط والأحكام
          </button>
        </div>
      </div>
    </div>
  );
}