import { Order } from '../App';
import { MapPin, Calendar, Clock, DollarSign, Monitor, Tv, Navigation, Sparkles, RotateCcw } from 'lucide-react';
import logo from 'figma:asset/3cc22344a2703c78fa70eb9a115168a985620927.png';
import { useState } from 'react';

interface OrderHistoryProps {
  orders: Order[];
  onReorder: (order: Order) => void;
}

export function OrderHistory({ orders, onReorder }: OrderHistoryProps) {
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const getServiceIcon = (serviceType: string) => {
    switch (serviceType) {
      case 'large-billboards':
        return <Monitor className="w-5 h-5" />;
      case 'led-screens':
        return <Tv className="w-5 h-5" />;
      case 'highway-signs':
        return <Navigation className="w-5 h-5" />;
      case 'station-ads':
        return <MapPin className="w-5 h-5" />;
      case 'maintenance-polishing':
        return <Sparkles className="w-5 h-5" />;
      default:
        return <Monitor className="w-5 h-5" />;
    }
  };

  const getServiceName = (serviceType: string) => {
    switch (serviceType) {
      case 'large-billboards':
        return 'لوحات إشهارية كبيرة';
      case 'led-screens':
        return 'شاشات LED إشهارية';
      case 'highway-signs':
        return 'لوحات الطرق السريعة';
      case 'station-ads':
        return 'لوحات المحطات';
      case 'maintenance-polishing':
        return 'صيانة وتلميع شامل';
      default:
        return 'لوحات إشهارية';
    }
  };

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'pending':
        return { label: 'قيد الانتظار', color: 'bg-[#bbc9c3] bg-opacity-30 text-[#124a30]' };
      case 'completed':
        return { label: 'مكتمل', color: 'bg-green-100 text-green-800' };
      case 'cancelled':
        return { label: 'ملغي', color: 'bg-red-100 text-red-800' };
      default:
        return { label: 'غير معروف', color: 'bg-gray-100 text-gray-800' };
    }
  };

  const sortedOrders = [...orders].sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    return dateB.getTime() - dateA.getTime();
  });

  // تصفية الحجوزات حسب الفلتر
  const filteredOrders = statusFilter === 'all' 
    ? sortedOrders 
    : sortedOrders.filter(order => order.status === statusFilter);

  const filterButtons = [
    { id: 'all', label: 'الكل', count: orders.length },
    { id: 'pending', label: 'قيد الانتظار', count: orders.filter(o => o.status === 'pending').length },
    { id: 'completed', label: 'مكتمل', count: orders.filter(o => o.status === 'completed').length },
    { id: 'cancelled', label: 'ملغي', count: orders.filter(o => o.status === 'cancelled').length },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#6a34a8] to-[#5a2888] text-white p-6 rounded-b-3xl">
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#bbc9c3] rounded-xl flex items-center justify-center overflow-hidden">
              <img src={logo} alt="EL AMRIA ENTREPRISES" className="w-full h-full object-contain" />
            </div>
            <div>
              <h1 className="text-2xl">سجل الحجوزات</h1>
              <p className="text-[#bbc9c3] text-sm">جميع حجوزات التنظيف</p>
            </div>
          </div>
        </div>
      </div>

      {/* Orders List */}
      <div className="max-w-md mx-auto px-4 -mt-4">
        {/* Filter Buttons */}
        {orders.length > 0 && (
          <div className="bg-white rounded-2xl p-4 shadow-lg mb-4">
            <h3 className="text-sm text-gray-600 mb-3">تصفية حسب الحالة</h3>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {filterButtons.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setStatusFilter(filter.id)}
                  className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    statusFilter === filter.id
                      ? 'bg-gradient-to-r from-[#6a34a8] to-[#5a2888] text-white shadow-md'
                      : 'bg-[#bbc9c3] bg-opacity-30 text-[#124a30] hover:bg-opacity-50'
                  }`}
                >
                  {filter.label}
                  {filter.count > 0 && (
                    <span className={`mr-2 ${
                      statusFilter === filter.id 
                        ? 'bg-white text-[#6a34a8]' 
                        : 'bg-[#6a34a8] text-white'
                    } px-2 py-0.5 rounded-full text-xs`}>
                      {filter.count}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {orders.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 shadow-xl text-center">
            <div className="w-20 h-20 bg-[#bbc9c3] bg-opacity-30 rounded-full flex items-center justify-center mx-auto mb-4 overflow-hidden">
              <img src={logo} alt="EL AMRIA ENTREPRISES" className="w-12 h-12 object-contain" />
            </div>
            <h3 className="text-xl text-[#6a34a8] mb-2">لا توجد حجوزات</h3>
            <p className="text-gray-600 text-sm">ابدأ بحجز أول خدمة تنظيف الآن</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                <div className="w-16 h-16 bg-[#bbc9c3] bg-opacity-30 rounded-full flex items-center justify-center mx-auto mb-3 overflow-hidden">
                  <img src={logo} alt="EL AMRIA ENTREPRISES" className="w-10 h-10 object-contain" />
                </div>
                <h3 className="text-lg text-[#6a34a8] mb-1">لا توجد حجوزات بهذه الحالة</h3>
                <p className="text-gray-600 text-sm">جرب تصفية أخرى لعرض الحجوزات</p>
              </div>
            ) : (
              filteredOrders.map((order) => {
                const statusInfo = getStatusInfo(order.status);
                
                return (
                  <div
                    key={order.id}
                    className="bg-white rounded-2xl p-5 shadow-lg border-2 border-[#6a34a8] hover:shadow-xl transition-all"
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-[#bbc9c3] to-[#a8b9b3] rounded-xl flex items-center justify-center text-[#124a30]">
                          {getServiceIcon(order.serviceType)}
                        </div>
                        <div>
                          <h3 className="text-[#6a34a8] font-medium">{getServiceName(order.serviceType)}</h3>
                          <p className="text-sm text-gray-600">{order.details}</p>
                        </div>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-xs font-medium ${statusInfo.color}`}>
                        {statusInfo.label}
                      </div>
                    </div>

                    {/* Details */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar className="w-4 h-4 text-[#6a34a8]" />
                        <span>{order.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Clock className="w-4 h-4 text-[#6a34a8]" />
                        <span>{order.time} - المدة: {order.tourDuration}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin className="w-4 h-4 text-[#6a34a8]" />
                        <span>{order.address}</span>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t-2 border-[#bbc9c3]">
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-5 h-5 text-[#6a34a8]" />
                        <span className="text-xl text-[#6a34a8] font-medium">{order.price} ر.س</span>
                      </div>
                      
                      {order.status === 'completed' && (
                        <button
                          onClick={() => onReorder(order)}
                          className="flex items-center gap-2 bg-gradient-to-r from-[#6a34a8] to-[#5a2888] text-white px-4 py-2 rounded-xl hover:shadow-lg transition-all text-sm"
                        >
                          <RotateCcw className="w-4 h-4" />
                          <span>إعادة الحجز</span>
                        </button>
                      )}
                    </div>

                    {/* Special Requests */}
                    {order.specialRequests && (
                      <div className="mt-4 p-3 bg-[#bbc9c3] bg-opacity-20 rounded-xl">
                        <p className="text-sm text-gray-700">
                          <span className="font-medium">ملاحظات: </span>
                          {order.specialRequests}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* Summary */}
        {orders.length > 0 && (
          <div className="mt-6 bg-gradient-to-br from-[#bbc9c3] to-[#a8b9b3] rounded-2xl p-6 border-2 border-[#6a34a8]">
            <h3 className="text-[#124a30] font-medium mb-4">ملخص الحجوزات</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 text-center">
                <p className="text-2xl text-[#6a34a8] font-medium mb-1">
                  {orders.filter(o => o.status === 'pending').length}
                </p>
                <p className="text-sm text-gray-600">نشطة</p>
              </div>
              <div className="bg-white rounded-xl p-4 text-center">
                <p className="text-2xl text-[#6a34a8] font-medium mb-1">
                  {orders.filter(o => o.status === 'completed').length}
                </p>
                <p className="text-sm text-gray-600">مكتملة</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}