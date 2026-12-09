import { ServiceType } from '../App';
import { Monitor, Tv, Navigation, MapPin as Station, Sparkles } from 'lucide-react';
import logo from 'figma:asset/3cc22344a2703c78fa70eb9a115168a985620927.png';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  const services = [
    {
      id: 'large-billboards' as ServiceType,
      icon: Monitor,
      name: 'لوحات إشهارية كبيرة',
      description: 'تنظيف اللوحات الإشهارية الكبيرة',
      details: 'تنظيف شامل، إزالة الأتربة، تلميع الأسطح، استخدام معدات متطورة',
      price: 'من 1200',
      color: 'from-[#bbc9c3] to-[#d3e0dc]'
    },
    {
      id: 'led-screens' as ServiceType,
      icon: Tv,
      name: 'شاشات LED إشهارية',
      description: 'تنظيف وصيانة شاشات LED',
      details: 'تنظيف دقيق للشاشات، فحص الأداء، تلميع احترافي بدون خدوش',
      price: 'من 1800',
      color: 'from-[#d3e0dc] to-[#bbc9c3]'
    },
    {
      id: 'highway-signs' as ServiceType,
      icon: Navigation,
      name: 'لوحات الطرق السريعة',
      description: 'تنظيف لوحات الطرق السريعة',
      details: 'تنظيف آمن، الالتزام بمعايير السلامة، معدات متخصصة',
      price: 'من 1000',
      color: 'from-[#bbc9c3] to-[#a8b9b3]'
    },
    {
      id: 'station-ads' as ServiceType,
      icon: Station,
      name: 'لوحات المحطات',
      description: 'تنظيف لوحات المحطات والمرافق',
      details: 'تنظيف سريع، تلميع الزجاج والأسطح، خدمة مرنة',
      price: 'من 700',
      color: 'from-[#a8b9b3] to-[#bbc9c3]'
    },
    {
      id: 'maintenance-polishing' as ServiceType,
      icon: Sparkles,
      name: 'صيانة وتلميع شامل',
      description: 'خدمات الصيانة والتلميع الاحترافي',
      details: 'صيانة كاملة، تلميع احترافي، فحص شامل، إصلاح الأعطال البسيطة',
      price: 'من 2000',
      color: 'from-[#6a34a8] to-[#5a2888]',
      isSpecial: true
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#6a34a8] to-[#5a2888] text-white p-6 rounded-b-3xl">
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-[#bbc9c3] rounded-xl flex items-center justify-center overflow-hidden">
              <img src={logo} alt="EL AMRIA ENTREPRISES" className="w-full h-full object-contain" />
            </div>
            <div>
              <h1 className="text-xl">اختر نوع الخدمة</h1>
              <p className="text-sm text-[#bbc9c3]">خدمات تنظيف متخصصة</p>
            </div>
          </div>
        </div>
      </div>

      {/* Services List */}
      <div className="max-w-md mx-auto px-4 -mt-4">
        <div className="space-y-4">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <button
                key={service.id}
                onClick={() => onSelectService(service.id)}
                className={`w-full bg-gradient-to-br ${service.color} rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] border-2 ${
                  service.isSpecial ? 'border-[#bbc9c3]' : 'border-[#6a34a8]'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-16 h-16 ${
                    service.isSpecial ? 'bg-[#bbc9c3]' : 'bg-white'
                  } rounded-2xl flex items-center justify-center shadow-md flex-shrink-0`}>
                    <Icon className={`w-8 h-8 ${
                      service.isSpecial ? 'text-[#124a30]' : 'text-[#6a34a8]'
                    }`} />
                  </div>
                  
                  <div className="flex-1 text-right">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className={`text-lg font-medium ${
                        service.isSpecial ? 'text-white' : 'text-[#124a30]'
                      }`}>
                        {service.name}
                      </h3>
                      <span className={`text-sm font-medium ${
                        service.isSpecial ? 'text-[#bbc9c3]' : 'text-[#6a34a8]'
                      }`}>
                        {service.price} ر.س
                      </span>
                    </div>
                    <p className={`text-sm mb-2 ${
                      service.isSpecial ? 'text-[#bbc9c3]' : 'text-gray-700'
                    }`}>
                      {service.description}
                    </p>
                    <p className={`text-xs ${
                      service.isSpecial ? 'text-white/70' : 'text-gray-600'
                    }`}>
                      {service.details}
                    </p>
                  </div>
                </div>

                {service.isSpecial && (
                  <div className="mt-4 pt-4 border-t border-[#bbc9c3]/30">
                    <div className="flex items-center justify-center gap-2 text-[#bbc9c3] text-sm">
                      <Sparkles className="w-4 h-4" />
                      <span>الباقة الأكثر شمولاً</span>
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Info Box */}
        <div className="mt-6 bg-white rounded-2xl p-6 shadow-md border-2 border-[#6a34a8]">
          <h3 className="text-[#6a34a8] font-medium mb-3">📋 معلومات مهمة</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-[#6a34a8] rounded-full mt-1.5 flex-shrink-0"></span>
              <span>الأسعار شاملة ضريبة القيمة المضافة</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-[#6a34a8] rounded-full mt-1.5 flex-shrink-0"></span>
              <span>إنجاز العمل خلال الوقت المحدد</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-[#6a34a8] rounded-full mt-1.5 flex-shrink-0"></span>
              <span>الدفع نقداً عند الانتهاء من العمل</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-[#6a34a8] rounded-full mt-1.5 flex-shrink-0"></span>
              <span>إمكانية إلغاء الحجز قبل 24 ساعة</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}