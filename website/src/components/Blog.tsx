import { useState } from 'react';
import { ChevronRight, Calendar, User, Clock, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import logo from 'figma:asset/3cc22344a2703c78fa70eb9a115168a985620927.png';

interface BlogProps {
  onBack: () => void;
  onReadArticle: (articleId: number) => void;
}

export function Blog({ onBack, onReadArticle }: BlogProps) {
  const articles = [
    {
      id: 1,
      title: 'تطوير تطبيقات الويب الحديثة: دليل شامل لعام 2026',
      excerpt: 'تعرف على أحدث تقنيات تطوير تطبيقات الويب وكيفية استخدامها لإنشاء تطبيقات سريعة وفعالة',
      date: '15 فبراير 2026',
      author: 'فريق Hoska Dev',
      readTime: '10 دقائق',
      category: 'تطوير الويب'
    },
    {
      id: 2,
      title: 'React و TypeScript: أفضل الممارسات لتطوير تطبيقات قوية',
      excerpt: 'اكتشف كيف تستخدم React مع TypeScript لبناء تطبيقات ويب آمنة وقابلة للصيانة',
      date: '12 فبراير 2026',
      author: 'مطورو Hoska Dev',
      readTime: '12 دقيقة',
      category: 'React'
    },
    {
      id: 3,
      title: 'تحسين أداء تطبيقات الويب: استراتيجيات متقدمة',
      excerpt: 'تقنيات وأدوات عملية لتحسين سرعة وأداء تطبيقات الويب الخاصة بك',
      date: '10 فبراير 2026',
      author: 'خبراء Hoska Dev',
      readTime: '15 دقيقة',
      category: 'الأداء'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#6a34a8] to-[#5a2888] text-white p-6 rounded-b-3xl">
        <div className="max-w-4xl mx-auto">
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
              <h1 className="text-2xl md:text-3xl">مدونة EL AMRIA ENTREPRISES</h1>
              <p className="text-[#bbc9c3] text-sm">مقالات تقنية حول تطوير التطبيقات</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid gap-6">
          {articles.map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-lg border-2 border-[#bbc9c3] hover:border-[#6a34a8] transition-all cursor-pointer"
              onClick={() => onReadArticle(article.id)}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="bg-gradient-to-r from-[#6a34a8] to-[#5a2888] text-white text-xs px-3 py-1 rounded-full">
                  {article.category}
                </span>
              </div>

              <h2 className="text-2xl font-bold text-[#6a34a8] mb-3 hover:text-[#5a2888] transition-colors">
                {article.title}
              </h2>

              <p className="text-gray-600 mb-4 leading-relaxed">
                {article.excerpt}
              </p>

              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>{article.date}</span>
                </div>
                <div className="flex items-center gap-1">
                  <User className="w-4 h-4" />
                  <span>{article.author}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{article.readTime}</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200">
                <button className="text-[#6a34a8] hover:text-[#5a2888] font-medium flex items-center gap-2 transition-colors">
                  اقرأ المزيد
                  <ChevronRight className="w-4 h-4 rotate-180" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* About Section */}
        <div className="mt-12 bg-gradient-to-br from-[#bbc9c3] to-[#a8b9b3] rounded-2xl p-8 border-2 border-[#6a34a8]">
          <h3 className="text-2xl font-bold text-[#124a30] mb-4">عن مطور التطبيق</h3>
          <p className="text-gray-800 mb-4 leading-relaxed">
            تم تطوير هذا التطبيق بواسطة <strong>Hoska Dev</strong>، شركة متخصصة في تطوير الحلول البرمجية المتكاملة. 
            نقدم خدمات تطوير تطبيقات الويب والهاتف ا��محمول باستخدام أحدث التقنيات والأطر البرمجية.
          </p>
          <a 
            href="https://hoskadev.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#6a34a8] text-white px-6 py-3 rounded-xl hover:bg-[#5a2888] transition-colors"
          >
            <ExternalLink className="w-5 h-5" />
            زيارة موقع Hoska Dev
          </a>
        </div>
      </div>
    </div>
  );
}
