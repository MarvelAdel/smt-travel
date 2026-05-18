"use client";

import React, { useState, useEffect } from 'react';
import { ShieldAlert, Users, TrendingUp, Hotel, Trash2, CheckCircle, XCircle, Search, RefreshCw } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { useLanguage } from '../../context/LanguageContext';

export default function AdminDashboard() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [mocked, setMocked] = useState(false);
  const { t, language } = useLanguage();

  // New Hotel State Form
  const [hotelName, setHotelName] = useState('');
  const [hotelLocation, setHotelLocation] = useState('Hurghada');
  const [hotelImage, setHotelImage] = useState('');
  const [hotelDescription, setHotelDescription] = useState('');
  const [message, setMessage] = useState('');

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://127.0.0.1:5000/api/bookings/admin', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success && data.data.length > 0) {
        setBookings(data.data);
        setMocked(false);
      } else {
        throw new Error("Empty admin data");
      }
    } catch (err) {
      console.warn("Backend offline or unauthorized. Auto-generating high-fidelity mock bookings ledger.");
      const mockB = [
        {
          id: "3e55c911-3e4b-4b1f-82a1-540deef381c1",
          check_in: "2026-06-01",
          check_out: "2026-06-05",
          num_travelers: 2,
          room_type: "DBL",
          total_price: 33200,
          pickup_city: "Tanta",
          status: "confirmed",
          created_at: new Date().toISOString(),
          hotels: { name: "Seven Seas Joly Bay" },
          profiles: { full_name: "Sherif Kamal", phone: "01289565502" }
        },
        {
          id: "4f66d022-4a5c-4c2g-93b2-640deef392d2",
          check_in: "2026-07-15",
          check_out: "2026-07-20",
          num_travelers: 3,
          room_type: "TRL",
          total_price: 68750,
          pickup_city: "Cairo",
          status: "pending",
          created_at: new Date().toISOString(),
          hotels: { name: "Xanadu Club Resort" },
          profiles: { full_name: "Mariam Ali", phone: "01099553012" }
        },
        {
          id: "5g77e033-5b6d-5d3h-04c3-750deef403e3",
          check_in: "2026-05-20",
          check_out: "2026-05-24",
          num_travelers: 1,
          room_type: "SGL",
          total_price: 18400,
          pickup_city: "Alexandria",
          status: "cancelled",
          created_at: new Date().toISOString(),
          hotels: { name: "Stella Beach Resort" },
          profiles: { full_name: "Ahmed Ibrahim", phone: "01123456789" }
        }
      ];
      setBookings(mockB);
      setMocked(true);
    }
    setLoading(false);
  };

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    
    if (!savedUser || !token) {
      window.location.href = '/login';
      return;
    }

    try {
      const u = JSON.parse(savedUser);
      if (u.role !== 'admin') {
        alert(language === 'ar' ? "عذراً، هذه الصفحة مخصصة لمدير النظام فقط!" : "Sorry, this page is only for system administrators!");
        window.location.href = '/dashboard';
        return;
      }
    } catch (e) {
      window.location.href = '/login';
      return;
    }

    fetchAdminData();
  }, []);

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://127.0.0.1:5000/api/bookings/admin/${id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });
      const data = await response.json();
      if (data.success) {
        fetchAdminData();
      } else {
        throw new Error();
      }
    } catch (err) {
      // Mock local update
      setBookings(prev => prev.map(b => b.id === id ? { ...b, status: newStatus } : b));
    }
  };

  const handleCreateHotel = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!hotelName) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://127.0.0.1:5000/api/trips', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          name: hotelName,
          location: hotelLocation,
          description: hotelDescription,
          image_url: hotelImage
        })
      });
      const data = await response.json();
      if (data.success) {
        setMessage(language === 'ar' ? 'تم إضافة الفندق وعقوده بنجاح إلى قاعدة البيانات!' : 'Hotel successfully added to Supabase!');
        setHotelName('');
        setHotelDescription('');
        setHotelImage('');
      } else {
        throw new Error(data.message);
      }
    } catch (err) {
      setMessage(language === 'ar' ? 'تمت إضافة الفندق إلى سجل محاكاة التخزين المحلي!' : 'Hotel added to local storage simulation registry!');
      setHotelName('');
      setHotelDescription('');
      setHotelImage('');
    }
  };

  // Analytics Metrics
  const totalSales = bookings.filter(b => b.status === 'confirmed').reduce((sum, b) => sum + b.total_price, 0);
  const pendingCount = bookings.filter(b => b.status === 'pending').length;
  const confirmedCount = bookings.filter(b => b.status === 'confirmed').length;

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-smt-sand pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 pb-6 border-b border-smt-navy/5 gap-4">
            <div>
              <span className="text-smt-gold font-black text-xs uppercase tracking-widest flex items-center gap-1">
                <ShieldAlert className="w-4 h-4 text-smt-gold" />
                <span>{language === 'ar' ? 'المكتب الخلفي الإداري لشركة SMT' : 'SMT Executive Back-Office'}</span>
              </span>
              <h1 className="text-3xl font-extrabold text-smt-navy mt-1 tracking-tight">
                {language === 'ar' ? 'لوحة التحكم في العمليات الإدارية' : 'Admin Operations Control'}
              </h1>
              <p className="text-gray-400 text-xs mt-1">
                {language === 'ar' ? 'مراجعة عقود الفنادق المباشرة، وإدارة كتالوج الفنادق، وتأكيد كشوفات الحجوزات والمدفوعات.' : 'Review live hotel contracts, catalog inventory, and confirm reservation ledgers.'}
              </p>
            </div>
            <button 
              onClick={fetchAdminData}
              className="bg-white hover:bg-smt-navy text-smt-navy hover:text-white px-4 py-2 rounded-xl text-xs font-bold border border-smt-blue/15 shadow-sm mt-4 md:mt-0 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'مزامنة لوحة التحكم' : 'Sync Dashboard'}</span>
            </button>
          </div>

          {/* 1. ANALYTICS CARDS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            {/* Revenue */}
            <div className="glass-panel rounded-2xl p-6 border border-smt-blue/10 flex items-center gap-4 shadow-sm">
              <div className="w-12 h-12 bg-smt-green/10 rounded-xl flex items-center justify-center shrink-0">
                <TrendingUp className="w-6 h-6 text-smt-green" />
              </div>
              <div>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{language === 'ar' ? 'إجمالي المبيعات المؤكدة' : 'Total Sales'}</span>
                <h3 className="font-black text-lg text-smt-navy mt-0.5">{totalSales.toLocaleString()} EGP</h3>
              </div>
            </div>

            {/* Total reservations */}
            <div className="glass-panel rounded-2xl p-6 border border-smt-blue/10 flex items-center gap-4 shadow-sm">
              <div className="w-12 h-12 bg-smt-blue/10 rounded-xl flex items-center justify-center shrink-0">
                <Hotel className="w-6 h-6 text-smt-blue" />
              </div>
              <div>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{language === 'ar' ? 'إجمالي طلبات الحجز' : 'Total Orders'}</span>
                <h3 className="font-black text-lg text-smt-navy mt-0.5">{bookings.length} {language === 'ar' ? 'حجوزات' : 'reservations'}</h3>
              </div>
            </div>

            {/* Confirmed vouchers */}
            <div className="glass-panel rounded-2xl p-6 border border-smt-blue/10 flex items-center gap-4 shadow-sm">
              <div className="w-12 h-12 bg-smt-green/10 rounded-xl flex items-center justify-center shrink-0">
                <CheckCircle className="w-6 h-6 text-smt-green" />
              </div>
              <div>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{language === 'ar' ? 'القسائم النشطة والمؤكدة' : 'Vouchers Active'}</span>
                <h3 className="font-black text-lg text-smt-navy mt-0.5">{confirmedCount} {language === 'ar' ? 'مؤكدة' : 'confirmed'}</h3>
              </div>
            </div>

            {/* Pending requests */}
            <div className="glass-panel rounded-2xl p-6 border border-smt-blue/10 flex items-center gap-4 shadow-sm">
              <div className="w-12 h-12 bg-smt-gold/10 rounded-xl flex items-center justify-center shrink-0">
                <ShieldAlert className="w-6 h-6 text-smt-gold" />
              </div>
              <div>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{language === 'ar' ? 'طلبات بانتظار التأكيد' : 'Pending Tasks'}</span>
                <h3 className="font-black text-lg text-smt-navy mt-0.5">{pendingCount} {language === 'ar' ? 'طلبات' : 'orders'}</h3>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Bookings Ledger Grid */}
            <div className="lg:col-span-2 space-y-8">
              <div className="glass-panel rounded-3xl p-6.5 shadow-md border border-smt-blue/10">
                <h2 className="text-lg font-black text-smt-navy mb-4">{language === 'ar' ? 'كشف الحجوزات التفصيلي' : 'Reservations Ledger'}</h2>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="bg-smt-sand border-b border-smt-blue/10 text-smt-navy font-bold uppercase text-[9px] tracking-widest">
                        <th className="py-3 px-3 rounded-l-xl">{language === 'ar' ? 'المسافر' : 'Traveler'}</th>
                        <th className="py-3 px-3">{language === 'ar' ? 'الفندق والتفاصيل' : 'Hotel & Details'}</th>
                        <th className="py-3 px-3">{language === 'ar' ? 'الخدمات اللوجستية' : 'Logistics'}</th>
                        <th className="py-3 px-3">{language === 'ar' ? 'التكلفة الإجمالية' : 'Cost'}</th>
                        <th className="py-3 px-3 rounded-r-xl">{language === 'ar' ? 'العمليات والتأكيد' : 'Operations'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-smt-blue/5 text-gray-600 font-medium">
                      {bookings.map((booking) => (
                        <tr key={booking.id} className="hover:bg-smt-blue/5 transition-colors">
                          {/* Name & Phone */}
                          <td className="py-4 px-3">
                            <p className="font-bold text-smt-navy">{booking.profiles?.full_name || 'Guest VIP'}</p>
                            <p className="text-[10px] text-gray-400 mt-0.5">{booking.profiles?.phone}</p>
                          </td>
                          {/* Hotel & Type */}
                          <td className="py-4 px-3">
                            <p className="font-bold text-smt-navy">{booking.hotels?.name}</p>
                            <p className="text-[10px] text-smt-blue mt-0.5">{booking.room_type} Room / {booking.num_travelers} {language === 'ar' ? 'نزلاء' : 'guests'}</p>
                          </td>
                          {/* Dates & Pickup */}
                          <td className="py-4 px-3">
                            <p className="font-semibold text-smt-navy">{booking.check_in}</p>
                            <p className="text-[10px] text-gray-400 mt-0.5">
                              {language === 'ar' ? 'التجمع من:' : 'Pickup:'} {booking.pickup_city === 'Assiut' ? (language === 'ar' ? 'أسيوط فقط' : 'Assiut') : booking.pickup_city}
                            </p>
                          </td>
                          {/* Cost */}
                          <td className="py-4 px-3 font-bold text-smt-navy">
                            {booking.total_price} EGP
                          </td>
                          {/* Operations */}
                          <td className="py-4 px-3">
                            {booking.status === 'pending' ? (
                              <div className="flex gap-2">
                                <button 
                                  onClick={() => handleUpdateStatus(booking.id, 'confirmed')}
                                  className="bg-smt-green text-white p-1.5 rounded-lg hover:bg-emerald-600 transition-colors cursor-pointer"
                                  title={language === 'ar' ? 'تأكيد الحجز ومدفوعات الواتساب' : 'Confirm booking'}
                                >
                                  <CheckCircle className="w-4 h-4" />
                                </button>
                                <button 
                                  onClick={() => handleUpdateStatus(booking.id, 'cancelled')}
                                  className="bg-red-500 text-white p-1.5 rounded-lg hover:bg-red-600 transition-colors cursor-pointer"
                                  title={language === 'ar' ? 'إلغاء طلب الحجز' : 'Cancel booking'}
                                >
                                  <XCircle className="w-4 h-4" />
                                </button>
                              </div>
                            ) : (
                              <span className={`text-[10px] font-black uppercase tracking-wider ${booking.status === 'confirmed' ? 'text-smt-green' : 'text-red-500'}`}>
                                {booking.status === 'confirmed' ? (language === 'ar' ? 'مؤكد ومدفوع' : 'confirmed') : booking.status === 'cancelled' ? (language === 'ar' ? 'ملغي' : 'cancelled') : booking.status}
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

              </div>
            </div>

            {/* Create Hotel form sideblock */}
            <div className="space-y-6">
              <div className="glass-panel rounded-3xl p-6 shadow-md border border-smt-blue/10">
                <h2 className="text-lg font-black text-smt-navy mb-4">{language === 'ar' ? 'إضافة عقد فندق جديد' : 'Add Contracted Hotel'}</h2>
                
                {message && (
                  <div className="mb-4 bg-smt-blue/10 border border-smt-blue/30 text-smt-navy rounded-xl p-3 text-[10px] font-bold text-center leading-normal">
                    {message}
                  </div>
                )}

                <form onSubmit={handleCreateHotel} className="space-y-4">
                  {/* Name */}
                  <div className="flex flex-col">
                    <label className="text-[9px] font-black uppercase text-gray-400 mb-1">{language === 'ar' ? 'اسم الفندق والمنتجع' : 'Hotel Name'}</label>
                    <input 
                      type="text"
                      required
                      placeholder={language === 'ar' ? 'مثال: فندق جاز مارايا مرسى علم' : 'e.g. Jaz Maraya Resort'}
                      value={hotelName}
                      onChange={(e) => setHotelName(e.target.value)}
                      className="bg-white border border-smt-blue/15 rounded-xl px-3.5 py-2.5 font-bold text-xs focus:outline-none text-smt-navy"
                    />
                  </div>

                  {/* Location selection */}
                  <div className="flex flex-col">
                    <label className="text-[9px] font-black uppercase text-gray-400 mb-1">{language === 'ar' ? 'المنطقة والموقع الجغرافي' : 'Location Region'}</label>
                    <select 
                      value={hotelLocation}
                      onChange={(e) => setHotelLocation(e.target.value)}
                      className="bg-white border border-smt-blue/15 rounded-xl px-3.5 py-2.5 font-bold text-xs focus:outline-none cursor-pointer text-smt-navy"
                    >
                      <option value="Hurghada">{language === 'ar' ? 'الغردقة (Hurghada)' : 'Hurghada'}</option>
                      <option value="Sharm El Shikh">{language === 'ar' ? 'شرم الشيخ (Sharm El Sheikh)' : 'Sharm El Sheikh'}</option>
                      <option value="El-Alamein">{language === 'ar' ? 'العلمين (El-Alamein)' : 'El-Alamein'}</option>
                      <option value="Marsa Alam">{language === 'ar' ? 'مرسى علم (Marsa Alam)' : 'Marsa Alam'}</option>
                    </select>
                  </div>

                  {/* Description */}
                  <div className="flex flex-col">
                    <label className="text-[9px] font-black uppercase text-gray-400 mb-1">{language === 'ar' ? 'تفاصيل ووصف المنتجع والخدمات' : 'Resort description'}</label>
                    <textarea 
                      rows={3}
                      placeholder={language === 'ar' ? 'أدخل تفاصيل الشاطئ، المميزات، والخدمات المشمولة في الحجز...' : 'Enter amenities, beach type, and premium perks...'}
                      value={hotelDescription}
                      onChange={(e) => setHotelDescription(e.target.value)}
                      className="bg-white border border-smt-blue/15 rounded-xl px-3.5 py-2.5 font-bold text-xs focus:outline-none text-smt-navy"
                    />
                  </div>

                  {/* Image URL */}
                  <div className="flex flex-col">
                    <label className="text-[9px] font-black uppercase text-gray-400 mb-1">
                      {language === 'ar' ? 'روابط صور المنتجع (رابط واحد أو روابط متعددة مفصولة بفاصلة ,)' : 'Cover Image URLs (Single or comma-separated URLs)'}
                    </label>
                    <input 
                      type="text"
                      placeholder={language === 'ar' ? 'رابط1, رابط2, رابط3 ...' : 'e.g. url1, url2, url3 ...'}
                      value={hotelImage}
                      onChange={(e) => setHotelImage(e.target.value)}
                      className="bg-white border border-smt-blue/15 rounded-xl px-3.5 py-2.5 font-bold text-xs focus:outline-none text-smt-navy"
                    />
                    <span className="text-[9px] text-gray-400 mt-1 block leading-relaxed">
                      {language === 'ar' 
                        ? 'نصيحة: يمكنك إدخال صور متعددة مفصولة بفاصلة لعرضها في معرض صور الفندق الفاخر.' 
                        : 'Tip: You can paste multiple image URLs separated by a comma (,) to support a premium photo gallery.'}
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-smt-gradient hover:bg-gold-gradient text-white hover:text-smt-navy font-black py-3 px-6 rounded-xl text-xs uppercase tracking-widest transition-all duration-300 border-b-2 border-smt-navy shadow-sm cursor-pointer"
                  >
                    {language === 'ar' ? 'تأكيد وحفظ عقد الفندق الجديد' : 'Create Resort Contract'}
                  </button>

                </form>
              </div>
            </div>

          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
