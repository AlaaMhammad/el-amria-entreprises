import { Monitor, Tv, Navigation, MapPin as Station, Sparkles, TrendingUp, Clock, MapPin } from 'lucide-react';
import { Order } from '../App';
import logo from 'figma:asset/3cc22344a2703c78fa70eb9a115168a985620927.png';

interface HomeScreenProps {
  onSelectService: () => void;
  onViewHistory: () => void;
  orders: Order[];
}

export function HomeScreen({ onSelectService, onViewHistory, orders }: HomeScreenProps) {
  const pendingOrders = orders.filter(order => order.status === 'pending');

  return (
    <div className="pb-24">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#6a34a8] via-[#5a2888] to-[#6a34a8] text-white p-8 rounded-b-[2rem]">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-[#bbc9c3] to-[#a8b9b3] rounded-2xl flex items-center justify-center shadow-xl overflow-hidden">
            <img src={logo} alt="EL AMRIA ENTREPRISES" className="w-full h-full object-contain" />
          </div>
          <div>
            <h1 className="text-2xl">EL AMRIA ENTREPRISES</h1>
            <p className="text-[#bbc9c3] text-sm">تنظيف اللوحات الإشهارية</p>
          </div>
        </div>
        
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
          <div className="flex items-center gap-3 mb-4">
            <Monitor className="w-6 h-6 text-[#bbc9c3]" />
            <h2 className="text-lg">احجز خدمة تنظيف الآن</h2>
          </div>
          <p className="text-white/80 text-sm mb-4 leading-relaxed">
            خدمات تنظيف متخصصة للوحات الإشهارية، شاشات LED، والإعلانات على الطرق السريعة
          </p>
          <button
            onClick={onSelectService}
            className="w-full bg-gradient-to-r from-[#bbc9c3] to-[#a8b9b3] text-[#124a30] py-3 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] font-medium"
          >
            اختر نوع الخدمة
          </button>
        </div>
      </div>

      {/* Stats Section */}
      <div className="px-4 -mt-8 mb-6">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-xl p-4 shadow-lg border-2 border-[#6a34a8]">
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 bg-gradient-to-br from-[#bbc9c3] to-[#a8b9b3] rounded-full flex items-center justify-center mb-2">
                <Clock className="w-5 h-5 text-[#124a30]" />
              </div>
              <p className="text-2xl text-[#6a34a8] mb-1">{pendingOrders.length}</p>
              <p className="text-xs text-gray-600 text-center">قيد الانتظار</p>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-lg border-2 border-[#6a34a8]">
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 bg-gradient-to-br from-[#6a34a8] to-[#5a2888] rounded-full flex items-center justify-center mb-2">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <p className="text-2xl text-[#6a34a8] mb-1">{orders.length}</p>
              <p className="text-xs text-gray-600 text-center">جاري التنفيذ</p>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-lg border-2 border-[#6a34a8]">
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 bg-gradient-to-br from-[#bbc9c3] to-[#a8b9b3] rounded-full flex items-center justify-center mb-2">
                <Sparkles className="w-5 h-5 text-[#124a30]" />
              </div>
              <p className="text-2xl text-[#6a34a8] mb-1">{orders.length}</p>
              <p className="text-xs text-gray-600 text-center">إجمالي الحجوزات</p>
            </div>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="px-4 mb-6">
        <h2 className="text-xl text-[#6a34a8] mb-4">خدماتنا</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-[#bbc9c3] to-[#d3e0dc] rounded-2xl p-5 border-2 border-[#6a34a8] hover:shadow-lg transition-all">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-3 shadow-md">
              <Monitor className="w-6 h-6 text-[#6a34a8]" />
            </div>
            <h3 className="text-[#124a30] font-medium mb-1">لوحات كبيرة</h3>
            <p className="text-xs text-gray-700">تنظيف اللوحات الإشهارية الكبيرة</p>
          </div>
          
          <div className="bg-gradient-to-br from-[#d3e0dc] to-[#bbc9c3] rounded-2xl p-5 border-2 border-[#6a34a8] hover:shadow-lg transition-all">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-3 shadow-md">
              <Tv className="w-6 h-6 text-[#6a34a8]" />
            </div>
            <h3 className="text-[#124a30] font-medium mb-1">شاشات LED</h3>
            <p className="text-xs text-gray-700">تنظيف شاشات LED الإشهارية</p>
          </div>
          
          <div className="bg-gradient-to-br from-[#bbc9c3] to-[#a8b9b3] rounded-2xl p-5 border-2 border-[#6a34a8] hover:shadow-lg transition-all">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-3 shadow-md">
              <Navigation className="w-6 h-6 text-[#6a34a8]" />
            </div>
            <h3 className="text-[#124a30] font-medium mb-1">لوحات الطرق</h3>
            <p className="text-xs text-gray-700">تنظيف لوحات الطرق السريعة</p>
          </div>
          
          <div className="bg-gradient-to-br from-[#a8b9b3] to-[#bbc9c3] rounded-2xl p-5 border-2 border-[#6a34a8] hover:shadow-lg transition-all">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-3 shadow-md">
              <Station className="w-6 h-6 text-[#6a34a8]" />
            </div>
            <h3 className="text-[#124a30] font-medium mb-1">لوحات المحطات</h3>
            <p className="text-xs text-gray-700">تنظيف لوحات المحطات</p>
          </div>

          <div className="col-span-2 bg-gradient-to-r from-[#6a34a8] to-[#5a2888] rounded-2xl p-5 hover:shadow-lg transition-all">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#bbc9c3] rounded-xl flex items-center justify-center shadow-md">
                <Sparkles className="w-6 h-6 text-[#124a30]" />
              </div>
              <div>
                <h3 className="text-white font-medium">صيانة وتلميع</h3>
                <p className="text-[#bbc9c3] text-xs">خدمات الصيانة والتلميع الاحترافي</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      {orders.length > 0 && (
        <div className="px-4 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl text-[#6a34a8]">آخر الحجوزات</h2>
            <button
              onClick={onViewHistory}
              className="text-sm text-[#6a34a8] hover:underline"
            >
              عرض الكل
            </button>
          </div>
          
          <div className="space-y-3">
            {orders.slice(0, 3).map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-xl p-4 shadow-md border-2 border-[#6a34a8] hover:shadow-lg transition-all"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <p className="text-[#6a34a8] font-medium mb-1">{order.details}</p>
                    <p className="text-sm text-gray-600 flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {order.address}
                    </p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                    order.status === 'pending' ? 'bg-[#bbc9c3] text-[#124a30]' :
                    order.status === 'completed' ? 'bg-green-100 text-green-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {order.status === 'pending' ? 'قيد الانتظار' :
                     order.status === 'completed' ? 'مكتمل' : 'ملغي'}
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>{order.date} - {order.time}</span>
                  <span className="text-[#6a34a8] font-medium">{order.price} ر.س</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Info Section */}
      <div className="px-4 mb-6">
        <div className="bg-gradient-to-br from-[#bbc9c3] to-[#a8b9b3] rounded-2xl p-6 border-2 border-[#6a34a8]">
          <h3 className="text-[#124a30] font-medium mb-3 flex items-center gap-2">
            <Monitor className="w-5 h-5" />
            لماذا EL AMRIA ENTREPRISES؟
          </h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#6a34a8] rounded-full"></span>
              خدمات تنظيف متخصصة للوحات الإشهارية
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#6a34a8] rounded-full"></span>
              تنظيف شاشات LED بأحدث المعدات
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#6a34a8] rounded-full"></span>
              خدمات صيانة وتلميع احترافية
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#6a34a8] rounded-full"></span>
              تسليم سريع خلال 24-48 ساعة
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}