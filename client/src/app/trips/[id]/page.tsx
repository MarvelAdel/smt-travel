"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Star, MapPin, Calendar, Compass, Sparkles, MessageCircle, ArrowRight, Award, ShieldAlert, ChevronLeft, ChevronRight } from 'lucide-react';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import { useLanguage } from '../../../context/LanguageContext';

export default function HotelDetails() {
  const { id } = useParams();
  const [hotel, setHotel] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [rates, setRates] = useState<any[]>([]);
  const [activeFilters, setActiveFilters] = useState<any>(null);
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const { t, language } = useLanguage();

  useEffect(() => {
    // Load search filters from localStorage
    const savedLocation = localStorage.getItem('filter_location');
    const savedDateMode = localStorage.getItem('filter_dateMode');
    const savedMonthSelect = localStorage.getItem('filter_monthSelect');
    const savedCheckIn = localStorage.getItem('filter_checkIn');
    const savedCheckOut = localStorage.getItem('filter_checkOut');
    const savedRoomType = localStorage.getItem('filter_roomType');

    if (savedDateMode) {
      setActiveFilters({
        location: savedLocation || 'All',
        dateMode: savedDateMode,
        monthSelect: savedMonthSelect || '2026-06',
        checkIn: savedCheckIn || '2026-06-01',
        checkOut: savedCheckOut || '2026-06-04',
        roomType: savedRoomType || 'DBL'
      });
    }
  }, []);

  useEffect(() => {
    const fetchHotelDetails = async () => {
      setLoading(true);
      try {
        const response = await fetch(`http://127.0.0.1:5000/api/trips/${id}`);
        const resData = await response.json();
        
        if (resData.success && resData.data) {
          setHotel(resData.data);
          setRates(resData.data.rates || []);
        } else {
          throw new Error("Hotel not found locally, falling back to mock details");
        }
      } catch (err) {
        console.warn("Backend API offline. Loading premium mock hotel details.");
        // Rich mock details representing exact structures
        const mockHotel = {
          id: id,
          name: id === "seven-seas" ? "Seven Seas Joly Bay" : "Xenadu Makadi Resort",
          location: "Hurghada",
          description: `Experience the pinnacle of Mediterranean-infused architecture and Red Sea vibes. Managed under premium luxury standard by SMT Travel, this resort offers a unique mix of world-class water sports, a private white sand lagoon beach, heated pools, and multi-cuisine high-end buffet dining. All room categories offer stunning sea views.`,
          image_url: id === "seven-seas" 
            ? "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=1200&q=80" 
            : "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
          rating: 4.8
        };

        const mockRates = [
          { from_date: '2026-05-14', to_date: '2026-05-26', sgl_price: 6640, dbl_price: 8300, trl_price: 11620, board_note: 'Soft All Inclusive' },
          { from_date: '2026-05-27', to_date: '2026-05-31', sgl_price: 8960, dbl_price: 11200, trl_price: 15680, board_note: 'Special Peak Season Promo' },
          { from_date: '2026-06-01', to_date: '2026-06-30', sgl_price: 6640, dbl_price: 8300, trl_price: 11620, board_note: 'Soft All Inclusive' },
          { from_date: '2026-07-01', to_date: '2026-09-15', sgl_price: 0, dbl_price: 0, trl_price: 0, board_note: 'Rates Pending Summer Update' }
        ];

        setHotel(mockHotel);
        setRates(mockRates);
      }
      setLoading(false);
    };

    fetchHotelDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-smt-sand flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-smt-blue border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!hotel) {
    return (
      <div className="min-h-screen bg-smt-sand flex flex-col items-center justify-center p-8">
        <span className="text-4xl">⚠️</span>
        <h2 className="text-2xl font-black text-smt-navy mt-4 mb-2">
          {language === 'ar' ? 'تفاصيل الفندق غير متوفرة حالياً' : 'Hotel Details Unavailable'}
        </h2>
        <Link href="/trips" className="bg-smt-navy text-white px-6 py-2 rounded-full font-bold">
          {language === 'ar' ? 'العودة للكتالوج' : 'Return to Catalog'}
        </Link>
      </div>
    );
  }

  const getDatesForMonth = (monthStr: string) => {
    if (monthStr === '2026-05') return { checkIn: '2026-05-01', checkOut: '2026-05-31' };
    if (monthStr === '2026-06') return { checkIn: '2026-06-01', checkOut: '2026-06-30' };
    if (monthStr === '2026-07') return { checkIn: '2026-07-01', checkOut: '2026-07-31' };
    if (monthStr === '2026-08') return { checkIn: '2026-08-01', checkOut: '2026-08-31' };
    if (monthStr === '2026-09') return { checkIn: '2026-09-01', checkOut: '2026-09-30' };
    return { checkIn: '2026-06-01', checkOut: '2026-06-30' };
  };

  const getFilteredRates = () => {
    if (!activeFilters) return rates;

    const { dateMode, monthSelect, checkIn, checkOut } = activeFilters;
    let targetStart = checkIn;
    let targetEnd = checkOut;

    if (dateMode === 'month') {
      const dates = getDatesForMonth(monthSelect);
      targetStart = dates.checkIn;
      targetEnd = dates.checkOut;
    }

    const startLimit = new Date(targetStart);
    const endLimit = new Date(targetEnd);

    return rates.filter(rate => {
      const rateStart = new Date(rate.from_date || rate.from);
      const rateEnd = new Date(rate.to_date || rate.to);
      return rateStart <= endLimit && rateEnd >= startLimit;
    });
  };

  const filteredRates = getFilteredRates();
  
  const showSgl = !activeFilters || activeFilters.roomType === 'SGL';
  const showDbl = !activeFilters || activeFilters.roomType === 'DBL';
  const showTrl = !activeFilters || activeFilters.roomType === 'TRL';

  // Multi-images array parsing
  const images = hotel?.image_url && hotel.image_url.includes(',')
    ? hotel.image_url.split(',').map((img: string) => img.trim()).filter((img: string) => img.length > 0)
    : [hotel?.image_url || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80'];

  const nextImage = () => {
    setCurrentImgIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImgIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-smt-sand pt-24 pb-16">
        
        {/* Banner Section with Interactive Carousel */}
        <div className="relative w-full h-[450px] overflow-hidden group/carousel bg-smt-navy">
          <Image 
            src={images[currentImgIndex]} 
            alt={`${hotel.name} - Image ${currentImgIndex + 1}`}
            fill
            priority
            className="object-cover transition-all duration-700 ease-in-out"
          />
          {/* Cover gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-smt-navy via-transparent to-transparent"></div>
          
          {/* Carousel Navigation Arrows */}
          {images.length > 1 && (
            <>
              <button 
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-2.5 rounded-full backdrop-blur-md transition-all duration-300 border border-white/10 opacity-0 group-hover/carousel:opacity-100 shadow-md z-10 cursor-pointer"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button 
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-2.5 rounded-full backdrop-blur-md transition-all duration-300 border border-white/10 opacity-0 group-hover/carousel:opacity-100 shadow-md z-10 cursor-pointer"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          {/* Dots Indicator */}
          {images.length > 1 && (
            <div className="absolute bottom-28 left-1/2 -translate-x-1/2 flex gap-2 z-10">
              {images.map((_: any, idx: number) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImgIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${idx === currentImgIndex ? 'bg-smt-gold w-6' : 'bg-white/50 hover:bg-white'}`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          )}
          
          <div className="absolute bottom-10 left-0 w-full z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white flex flex-col md:flex-row justify-between items-start md:items-end">
              <div>
                <div className="flex items-center gap-1.5 text-smt-gold font-bold text-xs uppercase tracking-widest mb-3">
                  <MapPin className="w-4 h-4" />
                  <span>{hotel.location}</span>
                </div>
                <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-none mb-3">{hotel.name}</h1>
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20 w-fit">
                  <Star className="w-4 h-4 text-smt-gold fill-current" />
                  <span className="font-extrabold text-sm text-white">
                    {language === 'ar' ? `تقييم ${hotel.rating} / 5.0 مميز` : `${hotel.rating} / 5.0 Rating`}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Details Grid layout */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Description & Rate Sheet Column */}
            <div className="lg:col-span-2 space-y-10">
              
              {/* Hotel Overview */}
              <div className="glass-panel rounded-3xl p-8 shadow-md border border-smt-blue/10">
                <h2 className="text-xl font-black text-smt-navy tracking-tight mb-4 flex items-center gap-2">
                  <Award className="w-5.5 h-5.5 text-smt-blue" />
                  <span>{language === 'ar' ? 'نبذة عن المنتجع والخدمات' : 'Resort Overview'}</span>
                </h2>
                <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">{hotel.description}</p>
              </div>

              {/* Dynamic Rates Matrix */}
              <div className="glass-panel rounded-3xl p-8 shadow-md border border-smt-blue/10 overflow-hidden">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                  <div>
                    <h2 className="text-xl font-black text-smt-navy tracking-tight">
                      {language === 'ar' ? 'جدول الأسعار الموسمي ٢٠٢٦' : 'Seasonal Room Rates 2026'}
                    </h2>
                    <p className="text-xs text-gray-400 mt-1">
                      {language === 'ar' ? 'جدول أسعار الغرف والإقامة الرسمي المعتمد من عقود الشركة الحصرية.' : 'Official wholesale price sheet parsed from SMT contract updates.'}
                    </p>
                  </div>
                  <span className="bg-smt-green/10 border border-smt-green/30 text-smt-green text-[10px] font-black uppercase px-3 py-1 rounded-full mt-2 sm:mt-0 tracking-wider">
                    {language === 'ar' ? 'العقد ساري ومؤكد' : 'Contract Valid'}
                  </span>
                </div>

                {activeFilters && (
                  <div className="mb-6 bg-smt-blue/5 border border-smt-blue/15 p-4 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs gap-3">
                    <div className="flex items-center gap-2 text-smt-navy">
                      <span className="text-smt-gold font-bold text-sm">✨</span>
                      <span className="font-extrabold">
                        {language === 'ar' ? 'عرض الأسعار المطابقة لبحثك:' : 'Showing rates matching your search:'}{" "}
                        <span className="text-smt-blue font-black">
                          {activeFilters.dateMode === 'month' 
                            ? `${activeFilters.monthSelect === '2026-05' ? (language === 'ar' ? 'مايو' : 'May') : activeFilters.monthSelect === '2026-06' ? (language === 'ar' ? 'يونيو' : 'June') : activeFilters.monthSelect === '2026-07' ? (language === 'ar' ? 'يوليو' : 'July') : activeFilters.monthSelect === '2026-08' ? (language === 'ar' ? 'أغسطس' : 'August') : (language === 'ar' ? 'سبتمبر' : 'September')} 2026`
                            : `${activeFilters.checkIn} ${language === 'ar' ? 'إلى' : 'to'} ${activeFilters.checkOut}`}
                        </span>{" "}
                        &{" "}
                        <span className="text-smt-blue font-black">
                          {activeFilters.roomType === 'SGL' ? (language === 'ar' ? 'غرفة مفردة' : 'Single Room') : activeFilters.roomType === 'DBL' ? (language === 'ar' ? 'غرفة ثنائية' : 'Double Room') : (language === 'ar' ? 'غرفة ثلاثية' : 'Triple Room')}
                        </span>
                      </span>
                    </div>
                    <button 
                      onClick={() => setActiveFilters(null)}
                      className="text-smt-navy hover:text-white font-black transition-colors uppercase text-[9px] tracking-wider bg-white hover:bg-smt-navy border border-smt-blue/10 px-3 py-1.5 rounded-lg shadow-sm cursor-pointer"
                    >
                      {language === 'ar' ? 'عرض كافة المواسم والأسعار' : 'Show All Rates'}
                    </button>
                  </div>
                )}

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="bg-smt-sand border-b border-smt-blue/10 text-smt-navy font-bold uppercase text-[9px] tracking-widest">
                        <th className="py-4 px-4 rounded-l-2xl">{language === 'ar' ? 'الفترة الزمنية للأسعار' : 'Pricing Period'}</th>
                        {showSgl && <th className="py-4 px-3">{language === 'ar' ? 'غرفة مفردة' : 'Single Room'}</th>}
                        {showDbl && <th className="py-4 px-3">{language === 'ar' ? 'غرفة ثنائية' : 'Double Room'}</th>}
                        {showTrl && <th className="py-4 px-3">{language === 'ar' ? 'غرفة ثلاثية' : 'Triple Room'}</th>}
                        <th className="py-4 px-4 rounded-r-2xl">{language === 'ar' ? 'نوع وجبات الإقامة' : 'Boarding Note'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-smt-blue/5 text-gray-600 font-medium">
                      {filteredRates.length > 0 ? (
                        filteredRates.map((rate, idx) => (
                          <tr key={idx} className="hover:bg-smt-blue/5 transition-colors">
                            <td className="py-4.5 px-4 font-bold text-smt-navy">
                              {rate.from_date || rate.from} <span className="text-gray-400 mx-1">→</span> {rate.to_date || rate.to}
                            </td>
                            {showSgl && (
                              <td className="py-4.5 px-3">
                                {parseInt(rate.sgl_price || rate.sgl) > 0 ? `${parseInt(rate.sgl_price || rate.sgl).toLocaleString()} EGP` : '—'}
                              </td>
                            )}
                            {showDbl && (
                              <td className="py-4.5 px-3 font-bold text-smt-blue">
                                {parseInt(rate.dbl_price || rate.dbl) > 0 ? `${parseInt(rate.dbl_price || rate.dbl).toLocaleString()} EGP` : '—'}
                              </td>
                            )}
                            {showTrl && (
                              <td className="py-4.5 px-3">
                                {parseInt(rate.trl_price || rate.trl) > 0 ? `${parseInt(rate.trl_price || rate.trl).toLocaleString()} EGP` : '—'}
                              </td>
                            )}
                            <td className="py-4.5 px-4">
                              <span className="bg-smt-navy/5 text-smt-navy text-[10px] font-bold px-2.5 py-1 rounded-md border border-smt-navy/5">
                                {language === 'ar' 
                                  ? (rate.board_note === 'Soft All Inclusive' ? 'إقامة كاملة ومشروبات' : rate.board_note === 'Ultra All Inclusive' ? 'ألترا إقامة كاملة ومشروبات' : rate.board_note)
                                  : rate.board_note}
                              </span>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={5} className="py-8 text-center text-gray-400 font-bold">
                            {language === 'ar' ? 'لا توجد أسعار مطابقة للتواريخ المحددة حالياً.' : 'No seasonal rates found matching your active filter.'}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>

            {/* Quick checkout side block */}
            <div className="space-y-6">

              {/* Secure App Checkout Portal */}
              <div className="glass-panel rounded-3xl p-6.5 shadow-md border border-smt-blue/10 flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-6 bg-smt-blue rounded-full"></div>
                  <h3 className="font-extrabold text-lg text-smt-navy">
                    {language === 'ar' ? 'بوابة الحجز الفوري الآمن' : 'Secure Checkout'}
                  </h3>
                </div>
                <p className="text-gray-500 text-xs leading-relaxed">
                  {language === 'ar' 
                    ? 'سجل بيانات المسافرين، اختر مكان التجمع، وتابع حالة الحجز وتفاصيل الدفع الفوري بكل سهولة وأمان.' 
                    : 'Submit traveler details, choose pickup locations across Egypt, track booking states, and pay secure rates using SMT Travel customer portal.'}
                </p>

                <Link 
                  href={`/booking?hotelId=${hotel.id}`}
                  className="bg-smt-gradient hover:bg-gold-gradient text-white hover:text-smt-navy font-black py-3.5 px-6 rounded-2xl text-center text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 border border-smt-navy/10 shadow-sm cursor-pointer"
                >
                  <span>{language === 'ar' ? 'احجز عطلتك الفاخرة الآن' : 'Propose Reservation'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

            </div>

          </div>
        </div>

      </div>

      <Footer />
    </>
  );
}
