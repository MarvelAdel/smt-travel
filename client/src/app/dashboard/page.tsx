"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Compass, Briefcase, Calendar, MapPin, MessageSquare, AlertCircle, RefreshCw } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { useLanguage } from '../../context/LanguageContext';

export default function UserDashboard() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const { t, language } = useLanguage();

  const fetchMyBookings = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://127.0.0.1:5000/api/bookings/my-bookings', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success && data.data && data.data.length > 0) {
        setBookings(data.data);
      } else {
        setBookings([]);
      }
    } catch (err) {
      console.warn("Backend offline or empty bookings retrieved:", err);
      setBookings([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    fetchMyBookings();
  }, []);

  const handleCancelBooking = async (bookingId: string) => {
    const confirmCancel = window.confirm(language === 'ar' ? "هل أنت متأكد من رغبتك في إلغاء هذا الحجز قبل الدفع؟" : "Are you sure you want to cancel this booking before payment?");
    if (!confirmCancel) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://127.0.0.1:5000/api/bookings/${bookingId}/cancel`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (data.success) {
        alert(language === 'ar' ? "تم إلغاء طلب الحجز بنجاح." : "Booking proposal canceled successfully.");
        fetchMyBookings();
      } else {
        alert(data.message || (language === 'ar' ? "فشل إلغاء الحجز" : "Failed to cancel booking"));
      }
    } catch (err) {
      console.error(err);
      alert(language === 'ar' ? "حدث خطأ أثناء الاتصال بالخادم لإلغاء الحجز." : "An error occurred while communicating with server to cancel booking.");
    }
  };

  const getStatusColor = (status: string) => {
    if (status === 'confirmed') return 'bg-smt-green/10 border-smt-green/30 text-smt-green';
    if (status === 'pending') return 'bg-smt-gold/10 border-smt-gold/30 text-smt-gold';
    return 'bg-red-500/10 border-red-500/30 text-red-500';
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-smt-sand pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 pb-6 border-b border-smt-navy/5 gap-4">
            <div>
              <span className="text-smt-blue font-black text-xs uppercase tracking-widest">{language === 'ar' ? 'بوابة إدارة حجوزات المسافرين' : 'Traveler Ledger Control'}</span>
              <h1 className="text-3xl font-extrabold text-smt-navy mt-1 tracking-tight">
                {language === 'ar' ? 'أهلاً بك مجدداً، ' : 'Welcome back, '}<span className="text-smt-blue">{user?.full_name || 'Traveler'}</span>!
              </h1>
              <p className="text-gray-400 text-xs mt-1">
                {language === 'ar' ? 'تتبع ودرج حالة حجوزات المنتجعات الفاخرة والمدفوعات الخاصة بك.' : 'Manage and track your active luxury hotel reservations.'}
              </p>
            </div>
            <button 
              onClick={fetchMyBookings}
              className="bg-white hover:bg-smt-navy text-smt-navy hover:text-white px-4 py-2 rounded-xl text-xs font-bold border border-smt-blue/15 shadow-sm mt-4 md:mt-0 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'تحديث الكشف' : 'Refresh Ledger'}</span>
            </button>
          </div>


          {/* Bookings Display */}
          {loading ? (
            <div className="flex flex-col items-center justify-center py-24 gap-4">
              <div className="w-12 h-12 border-4 border-smt-blue border-t-transparent rounded-full animate-spin"></div>
              <span className="font-extrabold text-sm text-smt-navy tracking-wider">
                {language === 'ar' ? 'جاري مزامنة وتوثيق قسائم الحجز الآمنة...' : 'Synchronizing secure vouchers...'}
              </span>
            </div>
          ) : bookings.length > 0 ? (
            <div className="space-y-8">
              {bookings.map((booking) => (
                <div 
                  key={booking.id}
                  className="glass-panel rounded-3xl overflow-hidden shadow-md border border-smt-blue/10 flex flex-col md:flex-row h-full hover:shadow-lg transition-shadow duration-300"
                >
                  {/* Photo Section */}
                  <div className="relative w-full md:w-80 h-48 md:h-auto overflow-hidden shrink-0">
                    <Image 
                      src={booking.hotels?.image_url || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80'} 
                      alt={booking.hotels?.name || 'Hotel'}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Booking Info Body */}
                  <div className="p-6 md:p-8 flex flex-col flex-grow justify-between">
                    <div>
                      {/* Badge Row */}
                      <div className="flex justify-between items-center mb-4">
                        <div className="flex items-center gap-1 text-smt-blue font-bold text-[10px] uppercase tracking-widest">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{booking.hotels?.location}</span>
                        </div>
                        
                        <span className={`border px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-wider ${getStatusColor(booking.status)}`}>
                          {booking.status === 'confirmed' ? (language === 'ar' ? 'مؤكد ومدفوع' : 'confirmed') : booking.status === 'pending' ? (language === 'ar' ? 'قيد الانتظار والدفع' : 'pending') : (language === 'ar' ? 'ملغي' : booking.status)}
                        </span>
                      </div>

                      {/* Hotel Name */}
                      <h3 className="font-black text-xl text-smt-navy mb-2 tracking-tight">{booking.hotels?.name}</h3>
                      
                      {/* Logistics details grid */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs text-gray-500 font-medium py-4 border-y border-smt-navy/5 mb-4">
                        <div className="flex flex-col">
                          <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider mb-1">{language === 'ar' ? 'تاريخ الوصول' : 'Check In'}</span>
                          <span className="font-extrabold text-smt-navy flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-smt-blue" />
                            <span>{booking.check_in}</span>
                          </span>
                        </div>
                        
                        <div className="flex flex-col">
                          <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider mb-1">{language === 'ar' ? 'تاريخ المغادرة' : 'Check Out'}</span>
                          <span className="font-extrabold text-smt-navy flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-smt-blue" />
                            <span>{booking.check_out}</span>
                          </span>
                        </div>

                        <div className="flex flex-col">
                          <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider mb-1">{language === 'ar' ? 'الغرفة والمسافرين' : 'Room / Guest'}</span>
                          <span className="font-extrabold text-smt-navy">
                            {booking.room_type} Room / {booking.num_travelers} {language === 'ar' ? 'أفراد' : 'pax'}
                          </span>
                        </div>

                        <div className="flex flex-col">
                          <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider mb-1">{language === 'ar' ? 'التجمع وموقع الأتوبيس' : 'Bus Pickup'}</span>
                          <span className="font-extrabold text-smt-navy">
                            {booking.pickup_city === 'Assiut' ? (language === 'ar' ? 'أسيوط فقط' : 'Assiut') : booking.pickup_city}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Price and Action Footer */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-2 gap-4">
                      <div className="flex flex-col">
                        <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider">{language === 'ar' ? 'تكلفة البرنامج الإجمالية' : 'Package Cost'}</span>
                        <span className="font-black text-lg text-smt-navy">{booking.total_price} EGP</span>
                      </div>

                      <div className="flex items-center gap-3 flex-wrap">
                        {booking.status === 'pending' && (
                          <button
                            onClick={() => handleCancelBooking(booking.id)}
                            className="bg-red-500 hover:bg-red-600 text-white font-extrabold py-2.5 px-4 rounded-xl text-xs transition-colors shadow-sm cursor-pointer"
                          >
                            {language === 'ar' ? 'إلغاء الحجز' : 'Cancel Booking'}
                          </button>
                        )}

                        {booking.status === 'pending' && (
                          <a 
                            href={`https://wa.me/201017330386?text=${encodeURIComponent(`السلام عليكم SMT Travel، أود تأكيد الدفع وحجز مقاعد الأتوبيس لحجزي رقم: (${booking.id?.slice(0,8).toUpperCase()}) لفندق (${booking.hotels?.name || 'Premium SMT Resort'}).`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-[#25D366] hover:bg-[#128C7E] text-white font-black py-2.5 px-5 rounded-xl text-xs flex items-center gap-1.5 transition-all duration-300 shadow-md hover:scale-105 cursor-pointer"
                          >
                            <MessageSquare className="w-4 h-4 fill-current text-white animate-pulse" />
                            <span>{language === 'ar' ? 'تأكيد الدفع وحجز الأتوبيس (WhatsApp)' : 'Confirm Payment (WhatsApp)'}</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="glass-panel rounded-3xl p-16 text-center border border-smt-blue/10 max-w-xl mx-auto shadow-md">
              <span className="text-4xl">🧳</span>
              <h3 className="font-black text-lg text-smt-navy mt-4 mb-2">
                {language === 'ar' ? 'لا توجد حجوزات نشطة حالياً' : 'No active bookings yet'}
              </h3>
              <p className="text-gray-400 text-sm mb-6">
                {language === 'ar' 
                  ? 'استكشف أفضل أسعار الفنادق وعقود صيف ٢٠٢٦ الحصرية عبر مصر واحصل على قسيمة السفر الفاخرة الخاصة بك اليوم.' 
                  : 'Discover the best seasonal wholesale resort rates across Egypt and unlock your VIP vacation voucher today.'}
              </p>
              <Link 
                href="/trips"
                className="bg-smt-gradient text-white font-black px-6 py-3 rounded-2xl text-xs uppercase tracking-widest inline-block border-b-2 border-smt-navy cursor-pointer"
              >
                {language === 'ar' ? 'استعراض الفنادق والعروض' : 'Find Hotels'}
              </Link>
            </div>
          )}

        </div>
      </div>

      <Footer />
    </>
  );
}
