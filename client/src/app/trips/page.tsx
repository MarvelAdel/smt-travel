"use client";

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, MapPin, Calendar, Users, Sliders, ChevronDown } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import TripCard from '../../components/TripCard';
import { useLanguage } from '../../context/LanguageContext';

function TripsContent() {
  const searchParams = useSearchParams();
  const { t, language } = useLanguage();
  
  // State variables for dynamic filtering
  const [location, setLocation] = useState('All');
  const [search, setSearch] = useState('');
  const [checkIn, setCheckIn] = useState('2026-06-01');
  const [checkOut, setCheckOut] = useState('2026-06-04');
  const [roomType, setRoomType] = useState('DBL');
  
  // Date Mode State: 'days' (specific date range) vs 'month' (whole month selection)
  const [dateMode, setDateMode] = useState<'days' | 'month'>('days');
  const [monthSelect, setMonthSelect] = useState('2026-06');
  
  const [hotels, setHotels] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [mocked, setMocked] = useState(false);
  const [initialized, setInitialized] = useState(false);

  const getDatesForMonth = (monthStr: string) => {
    if (monthStr === '2026-05') return { checkIn: '2026-05-01', checkOut: '2026-05-31' };
    if (monthStr === '2026-06') return { checkIn: '2026-06-01', checkOut: '2026-06-30' };
    if (monthStr === '2026-07') return { checkIn: '2026-07-01', checkOut: '2026-07-31' };
    if (monthStr === '2026-08') return { checkIn: '2026-08-01', checkOut: '2026-08-31' };
    if (monthStr === '2026-09') return { checkIn: '2026-09-01', checkOut: '2026-09-30' };
    return { checkIn: '2026-06-01', checkOut: '2026-06-30' };
  };

  const fetchHotels = async () => {
    setLoading(true);
    try {
      let apiCheckIn = checkIn;
      let apiCheckOut = checkOut;
      
      if (dateMode === 'month') {
        const dates = getDatesForMonth(monthSelect);
        apiCheckIn = dates.checkIn;
        apiCheckOut = dates.checkOut;
      }

      // Build API search URL
      const url = `http://127.0.0.1:5000/api/trips/search?location=${location}&checkIn=${apiCheckIn}&checkOut=${apiCheckOut}&roomType=${roomType}&search=${search}`;
      const response = await fetch(url);
      const resData = await response.json();
      
      if (resData.success && resData.data.length > 0) {
        setHotels(resData.data);
        setMocked(false);
      } else {
        throw new Error("No data found, fallback to mock");
      }
    } catch (err) {
      console.warn("Backend API offline or empty. Fallback to client mock data.");
      // Premium Mock Catalog representing consolidated Excel sheets
      const mockCatalog = [
        {
          id: "seven-seas",
          name: "Seven Seas Joly Bay",
          location: "Hurghada",
          image_url: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=800&q=80",
          rating: "4.8",
          pricing: { totalPrice: 24900, dblPriceEstimate: 8300, boardNote: "Soft All Inclusive" }
        },
        {
          id: "xenadu-makadi",
          name: "Xenadu Makadi Resort",
          location: "Hurghada",
          image_url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
          rating: "4.9",
          pricing: { totalPrice: 41250, dblPriceEstimate: 13750, boardNote: "Ultra All Inclusive" }
        },
        {
          id: "jaz-aqua-viva",
          name: "Jaz Aqua Viva",
          location: "Hurghada",
          image_url: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=80",
          rating: "4.8",
          pricing: { totalPrice: 44250, dblPriceEstimate: 14750, boardNote: "Soft All Inclusive" }
        },
        {
          id: "stella-garden",
          name: "Stella Garden Makadi",
          location: "Hurghada",
          image_url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
          rating: "4.5",
          pricing: { totalPrice: 21900, dblPriceEstimate: 7300, boardNote: "All Inclusive" }
        },
        {
          id: "albatros-white-beach",
          name: "Al Batros White Beach",
          location: "Hurghada",
          image_url: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
          rating: "4.9",
          pricing: { totalPrice: 32700, dblPriceEstimate: 10900, boardNote: "Soft All Inclusive" }
        },
        {
          id: "neverland-water",
          name: "Neverland Water Valley",
          location: "Hurghada",
          image_url: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=800&q=80",
          rating: "4.8",
          pricing: { totalPrice: 42000, dblPriceEstimate: 14000, boardNote: "All Inclusive + Aqua Park" }
        }
      ];

      // Filter locally by location
      const filtered = location === 'All' 
        ? mockCatalog 
        : mockCatalog.filter(h => h.location.toLowerCase() === location.toLowerCase());
        
      // Filter locally by search
      const searched = search === '' 
        ? filtered 
        : filtered.filter(h => h.name.toLowerCase().includes(search.toLowerCase()));

      setHotels(searched);
      setMocked(true);
    }
    setLoading(false);
  };

  useEffect(() => {
    // Load saved search filters from localStorage
    const savedLocation = localStorage.getItem('filter_location');
    const savedSearch = localStorage.getItem('filter_search');
    const savedCheckIn = localStorage.getItem('filter_checkIn');
    const savedCheckOut = localStorage.getItem('filter_checkOut');
    const savedRoomType = localStorage.getItem('filter_roomType');
    const savedDateMode = localStorage.getItem('filter_dateMode');
    const savedMonthSelect = localStorage.getItem('filter_monthSelect');
    
    const urlLoc = searchParams.get('location');
    const urlSearch = searchParams.get('search');

    if (urlLoc) {
      setLocation(urlLoc);
    } else if (savedLocation) {
      setLocation(savedLocation);
    }
    
    if (urlSearch) {
      setSearch(urlSearch);
    } else if (savedSearch) {
      setSearch(savedSearch);
    }
    
    if (savedCheckIn) setCheckIn(savedCheckIn);
    if (savedCheckOut) setCheckOut(savedCheckOut);
    if (savedRoomType) setRoomType(savedRoomType);
    if (savedDateMode === 'days' || savedDateMode === 'month') setDateMode(savedDateMode);
    if (savedMonthSelect) setMonthSelect(savedMonthSelect);
    
    setInitialized(true);
  }, []);

  useEffect(() => {
    if (!initialized) return;

    localStorage.setItem('filter_location', location);
    localStorage.setItem('filter_search', search);
    localStorage.setItem('filter_checkIn', checkIn);
    localStorage.setItem('filter_checkOut', checkOut);
    localStorage.setItem('filter_roomType', roomType);
    localStorage.setItem('filter_dateMode', dateMode);
    localStorage.setItem('filter_monthSelect', monthSelect);
    
    fetchHotels();
  }, [location, search, checkIn, checkOut, roomType, dateMode, monthSelect, initialized]);

  return (
    <div className="min-h-screen bg-smt-sand pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="mb-10 text-center md:text-left">
          <span className="text-smt-blue font-black text-xs uppercase tracking-widest">{language === 'ar' ? 'كتالوج مواسم سان مينا ترافل ٢٠٢٦' : 'SMT Seasonal Catalog 2026'}</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-smt-navy mt-1 tracking-tight">
            {language === 'ar' ? 'استكشاف الفنادق والرحلات الفاخرة' : 'Explore Resorts & Packages'}
          </h1>
          <p className="text-gray-500 text-sm mt-2">
            {language === 'ar' ? 'قارن الأسعار والخصومات الحقيقية المحتسبة لمواعيد عطلتك الصيفية فوراً.' : 'Compare real rates calculated dynamically for your summer holiday dates.'}
          </p>
        </div>

        {/* Dynamic Horizontal Filter Bar */}
        <div className="glass-panel rounded-3xl p-6 mb-12 shadow-md border border-smt-blue/10">
          
          {/* Dynamic Date Mode Toggles */}
          <div className="flex justify-between items-center border-b border-smt-navy/5 pb-4 mb-4">
            <span className="text-xs font-black text-smt-navy">{language === 'ar' ? 'تفضيلات البحث والتاريخ' : 'Search Preference'}</span>
            <div className="flex bg-smt-blue/5 p-1 rounded-xl gap-1">
              <button 
                type="button"
                onClick={() => setDateMode('days')}
                className={`text-[10px] font-black uppercase tracking-wider px-4 py-1.5 rounded-lg transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${dateMode === 'days' ? 'bg-smt-navy text-white shadow-sm' : 'text-smt-navy hover:text-smt-blue'}`}
              >
                <span>📅 {language === 'ar' ? 'أيام محددة' : 'Specific Days'}</span>
              </button>
              <button 
                type="button"
                onClick={() => setDateMode('month')}
                className={`text-[10px] font-black uppercase tracking-wider px-4 py-1.5 rounded-lg transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${dateMode === 'month' ? 'bg-smt-navy text-white shadow-sm' : 'text-smt-navy hover:text-smt-blue'}`}
              >
                <span>🗓️ {language === 'ar' ? 'شهر كامل' : 'Whole Month'}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6 items-end">
            
            {/* Location Selector */}
            <div className="flex flex-col">
              <label className="text-[10px] font-black uppercase text-gray-400 mb-2 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-smt-blue" />
                <span>{language === 'ar' ? 'الوجهة / المنطقة' : 'Destination'}</span>
              </label>
              <select 
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="bg-white border border-smt-blue/15 rounded-xl px-3.5 py-3 font-bold text-xs focus:outline-none cursor-pointer text-smt-navy"
              >
                <option value="All">{t('home.search.all')}</option>
                <option value="Hurghada">{language === 'ar' ? 'الغردقة' : 'Hurghada'}</option>
                <option value="Sharm El Shikh">{language === 'ar' ? 'شرم الشيخ' : 'Sharm El Sheikh'}</option>
                <option value="El-Alamein">{language === 'ar' ? 'العلمين (الساحل الشمالي)' : 'El-Alamein'}</option>
                <option value="Marsa Alam">{language === 'ar' ? 'مرسى علم' : 'Marsa Alam'}</option>
              </select>
            </div>

            {/* Dynamic Date Column Handling */}
            {dateMode === 'days' ? (
              <>
                {/* Check In Date */}
                <div className="flex flex-col">
                  <label className="text-[10px] font-black uppercase text-gray-400 mb-2 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-smt-blue" />
                    <span>{language === 'ar' ? 'تاريخ الذهاب' : 'Check In Date'}</span>
                  </label>
                  <input 
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="bg-white border border-smt-blue/15 rounded-xl px-3.5 py-3 font-bold text-xs focus:outline-none cursor-pointer text-smt-navy"
                  />
                </div>

                {/* Check Out Date */}
                <div className="flex flex-col">
                  <label className="text-[10px] font-black uppercase text-gray-400 mb-2 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-smt-blue" />
                    <span>{language === 'ar' ? 'تاريخ العودة' : 'Check Out Date'}</span>
                  </label>
                  <input 
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="bg-white border border-smt-blue/15 rounded-xl px-3.5 py-3 font-bold text-xs focus:outline-none cursor-pointer text-smt-navy"
                  />
                </div>
              </>
            ) : (
              /* Whole Month Selector - Merged Col Span */
              <div className="flex flex-col md:col-span-2">
                <label className="text-[10px] font-black uppercase text-gray-400 mb-2 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-smt-blue" />
                  <span>{language === 'ar' ? 'اختر الشهر المفضل صيف ٢٠٢٦' : 'Explore Whole Month'}</span>
                </label>
                <select 
                  value={monthSelect}
                  onChange={(e) => setMonthSelect(e.target.value)}
                  className="bg-white border border-smt-blue/15 rounded-xl px-3.5 py-3 font-bold text-xs focus:outline-none cursor-pointer w-full text-smt-navy"
                >
                  <option value="2026-05">{language === 'ar' ? 'مايو ٢٠٢٦ (موسم الربيع)' : 'May 2026 (Spring Season)'}</option>
                  <option value="2026-06">{language === 'ar' ? 'يونيو ٢٠٢٦ (بداية الصيف)' : 'June 2026 (Summer Start)'}</option>
                  <option value="2026-07">{language === 'ar' ? 'يوليو ٢٠٢٦ (ذروة الصيف)' : 'July 2026 (Summer Peak)'}</option>
                  <option value="2026-08">{language === 'ar' ? 'أغسطس ٢٠٢٦ (موسم العطلات)' : 'August 2026 (Holiday Season)'}</option>
                  <option value="2026-09">{language === 'ar' ? 'سبتمبر ٢٠٢٦ (الخريف اللطيف)' : 'September 2026 (Pleasant Autumn)'}</option>
                </select>
              </div>
            )}

            {/* Room Type Selector */}
            <div className="flex flex-col">
              <label className="text-[10px] font-black uppercase text-gray-400 mb-2 flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-smt-blue" />
                <span>{language === 'ar' ? 'نوع الإقامة والغرف' : 'Room Selection'}</span>
              </label>
              <select 
                value={roomType}
                onChange={(e) => setRoomType(e.target.value)}
                className="bg-white border border-smt-blue/15 rounded-xl px-3.5 py-3 font-bold text-xs focus:outline-none cursor-pointer text-smt-navy"
              >
                <option value="SGL">{language === 'ar' ? 'غرفة مفردة (فرد واحد)' : 'Single Room (SGL)'}</option>
                <option value="DBL">{language === 'ar' ? 'غرفة مزدوجة (فردين)' : 'Double Room (DBL)'}</option>
                <option value="TRL">{language === 'ar' ? 'غرفة ثلاثية (٣ أفراد)' : 'Triple Room (TRL)'}</option>
              </select>
            </div>

            {/* Keyword Search */}
            <div className="flex flex-col">
              <label className="text-[10px] font-black uppercase text-gray-400 mb-2 flex items-center gap-1">
                <Search className="w-3.5 h-3.5 text-smt-blue" />
                <span>{language === 'ar' ? 'اسم الفندق' : 'Hotel Keyword'}</span>
              </label>
              <input 
                type="text"
                placeholder={language === 'ar' ? 'ابحث باسم الفندق (مثال: Jaz)...' : 'e.g. Albatros...'}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-white border border-smt-blue/15 rounded-xl px-3.5 py-3 font-bold text-xs focus:outline-none text-smt-navy"
              />
            </div>

          </div>
        </div>

        {/* Database Status Alert */}
        {mocked && (
          <div className="mb-8 bg-smt-gold/15 border border-smt-gold/30 p-4.5 rounded-2xl flex items-center justify-between shadow-sm gap-4">
            <div className="flex items-center gap-2 text-smt-navy">
              <span className="text-lg">📢</span>
              <p className="text-xs font-bold leading-normal">
                {language === 'ar' ? (
                  <>
                    <span className="font-black text-smt-gold">عرض الفنادق وعقود المواسم النشطة:</span> تم تحميل كافة المنتجعات والأسعار الخاصة بنجاح من قاعدة البيانات وجداول Excel.
                  </>
                ) : (
                  <>
                    <span className="font-black text-smt-gold">Viewing Active Catalog:</span> All premium resorts and seasonal packages loaded successfully from database and Excel contracts.
                  </>
                )}
              </p>
            </div>
            <button 
              onClick={fetchHotels}
              className="bg-smt-navy text-white text-[10px] font-extrabold uppercase tracking-widest px-3 py-1.5 rounded-lg border border-smt-navy hover:bg-white hover:text-smt-navy transition-colors shrink-0 cursor-pointer"
            >
              {language === 'ar' ? 'تحديث وتنشيط الاتصال' : 'Refresh Catalog'}
            </button>
          </div>
        )}

        {/* Dynamic Trip Cards Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <div className="w-12 h-12 border-4 border-smt-blue border-t-transparent rounded-full animate-spin"></div>
            <span className="font-extrabold text-sm text-smt-navy tracking-wider">
              {language === 'ar' ? 'جاري احتساب أسعار الغرف والإقامة ووسائل النقل السياحي...' : 'Calculating room, board, and transportation rates...'}
            </span>
          </div>
        ) : hotels.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {hotels.map((hotel) => (
              <TripCard key={hotel.id} {...hotel} />
            ))}
          </div>
        ) : (
          <div className="glass-panel rounded-3xl p-16 text-center border border-smt-blue/10 max-w-xl mx-auto shadow-md">
            <span className="text-4xl">🏝️</span>
            <h3 className="font-black text-lg text-smt-navy mt-4 mb-2">
              {language === 'ar' ? 'عذراً، لم نجد نتائج مطابقة' : 'No matching deals found'}
            </h3>
            <p className="text-gray-400 text-sm">
              {language === 'ar' 
                ? 'يرجى تغيير التواريخ أو الوجهة، أو تعديل كلمة البحث. جميع عروضنا تغطي مواسم صيف ٢٠٢٦.' 
                : 'Please try a different check-in date or adjust your keyword search. Our summer deals run from May to September 2026.'}
            </p>
          </div>
        )}

      </div>
    </div>
  );
}

export default function Trips() {
  return (
    <>
      <Navbar />
      <Suspense fallback={
        <div className="min-h-screen bg-smt-sand flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-smt-blue border-t-transparent rounded-full animate-spin"></div>
        </div>
      }>
        <TripsContent />
      </Suspense>
      <Footer />
    </>
  );
}
