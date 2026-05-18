"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Compass, Shield, Users, PhoneCall, ArrowRight, Search, MapPin, Calendar } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import TripCard from '../components/TripCard';
import { useLanguage } from '../context/LanguageContext';

export default function Home() {
  const [location, setLocation] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [featuredHotels, setFeaturedHotels] = useState<any[]>([]);
  const { t, language } = useLanguage();

  useEffect(() => {
    const fetchFeaturedHotels = async () => {
      try {
        const response = await fetch('http://127.0.0.1:5000/api/trips');
        const resData = await response.json();
        if (resData.success && resData.data && resData.data.length > 0) {
          // Take the top 3 hotels as featured hotels
          setFeaturedHotels(resData.data.slice(0, 3));
        } else {
          throw new Error("No hotels found");
        }
      } catch (err) {
        console.warn("Backend API offline or empty. Displaying fallback catalog.");
        const fallbackFeatured = [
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
          }
        ];
        setFeaturedHotels(fallbackFeatured);
      }
    };

    fetchFeaturedHotels();
  }, []);

  return (
    <>
      <Navbar />

      {/* 1. HERO SECTION - Vibrant Premium Summer Vibe */}
      <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden bg-smt-navy">
        {/* Background Image Slider / Layer */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=85" 
            alt="Summer Sea Resort" 
            fill
            className="object-cover opacity-35"
            priority
          />
          {/* Wave Overlay */}
          <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
            <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[60px] fill-[#FAF7F2]">
              <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,72.31,27.18,120,40.94,183,59.38,252.12,68.13,321.39,56.44Z" />
            </svg>
          </div>
        </div>

        {/* Hero Interactive Elements */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-4 inline-flex items-center gap-2 bg-smt-gold/20 backdrop-blur-md border border-smt-gold/40 px-4 py-1.5 rounded-full text-smt-gold font-bold text-xs uppercase tracking-widest shadow-md"
          >
            <span>✨ {language === 'ar' ? 'سان مينا ترافل للسياحة والرحلات الفاخرة' : 'Premium Travel & Luxury Vacations'}</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-black tracking-tight leading-none mb-6 max-w-4xl"
          >
            {language === 'ar' ? (
              <>عطلتك الصيفية الفاخرة في <span className="text-smt-gold">مصر</span></>
            ) : (
              <>Experience Premium Luxury In <span className="text-smt-gold">Egypt</span></>
            )}
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg sm:text-xl text-gray-200 max-w-2xl leading-relaxed mb-12"
          >
            {t('home.hero.subtitle')}
          </motion.p>

          {/* 2. CENTRAL SEARCH WIDGET - Glassmorphic */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="glass-panel text-smt-navy rounded-3xl p-6 shadow-2xl border border-white/40 max-w-4xl w-full text-left"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Location filter */}
              <div className="flex flex-col">
                <label className="text-[10px] font-black uppercase tracking-wider text-gray-400 mb-2 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-smt-blue" />
                  <span>{t('home.search.region')}</span>
                </label>
                <select 
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="bg-smt-sand/65 border border-smt-blue/15 rounded-xl px-4 py-3 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-smt-blue cursor-pointer"
                >
                  <option value="All">{t('home.search.all')}</option>
                  <option value="Hurghada">{language === 'ar' ? 'الغردقة' : 'Hurghada'}</option>
                  <option value="Sharm El Shikh">{language === 'ar' ? 'شرم الشيخ' : 'Sharm El Sheikh'}</option>
                  <option value="El-Alamein">{language === 'ar' ? 'العلمين (الساحل الشمالي)' : 'El-Alamein'}</option>
                  <option value="Marsa Alam">{language === 'ar' ? 'مرسى علم' : 'Marsa Alam'}</option>
                </select>
              </div>

              {/* Date Filters */}
              <div className="flex flex-col">
                <label className="text-[10px] font-black uppercase tracking-wider text-gray-400 mb-2 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-smt-blue" />
                  <span>{t('home.search.dates')}</span>
                </label>
                <div className="bg-smt-sand/65 border border-smt-blue/15 rounded-xl px-4 py-3 font-bold text-xs flex justify-between items-center text-gray-600">
                  <span>{language === 'ar' ? 'تواريخ مرنة ومفتوحة صيف ٢٠٢٦' : 'Flexible Dates Summer 2026'}</span>
                </div>
              </div>

              {/* Search query */}
              <div className="flex flex-col">
                <label className="text-[10px] font-black uppercase tracking-wider text-gray-400 mb-2 flex items-center gap-1">
                  <Search className="w-3.5 h-3.5 text-smt-blue" />
                  <span>{t('home.search.title')}</span>
                </label>
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={language === 'ar' ? 'ابحث باسم الفندق (مثال: Jaz)...' : 'e.g. Jaz, Xanadu, Sunrise...'}
                  className="bg-smt-sand/65 border border-smt-blue/15 rounded-xl px-4 py-3 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-smt-blue"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="mt-6 flex justify-end">
              <Link 
                href={`/trips?location=${location}&search=${searchQuery}`}
                className="bg-smt-gradient hover:bg-gold-gradient text-white hover:text-smt-navy px-8 py-3.5 rounded-2xl font-black text-sm uppercase tracking-widest transition-all duration-300 flex items-center gap-2 border-b-4 border-smt-navy"
              >
                <span>{language === 'ar' ? 'ابحث عن أقوى العروض' : 'Find Premium Deals'}</span>
                <Compass className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. FEATURED DEALS GRID */}
      <section className="py-24 bg-smt-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
            <div>
              <span className="text-smt-blue font-black text-xs uppercase tracking-widest">{language === 'ar' ? 'أقوى العروض الحصرية صيف ٢٠٢٦' : 'Recommended Luxury Offers'}</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-smt-navy mt-1 tracking-tight">{t('home.resorts.title')}</h2>
            </div>
            <Link 
              href="/trips" 
              className="text-smt-blue hover:text-smt-navy font-bold text-sm flex items-center gap-1 mt-4 md:mt-0 transition-colors"
            >
              <span>{language === 'ar' ? 'استكشف كافة الفنادق (119+)' : 'Explore all 119+ hotels'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredHotels.map((hotel) => (
              <TripCard key={hotel.id} {...hotel} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US SECTION */}
      <section className="py-24 bg-white border-y border-smt-blue/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-smt-blue font-black text-xs uppercase tracking-widest">{language === 'ar' ? 'لماذا سان مينا ترافل؟' : 'Why SMT Travel'}</span>
            <h2 className="text-3xl font-extrabold text-smt-navy mt-1 tracking-tight">{language === 'ar' ? 'شريك سفرك الموثوق وعقود الفنادق المباشرة منذ ٢٠١٨' : 'Your Trusted Travel Agency Since 2018'}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Guarantee */}
            <div className="flex flex-col items-center text-center p-6 bg-smt-sand/35 rounded-3xl border border-smt-blue/5">
              <div className="w-14 h-14 bg-smt-blue/10 rounded-2xl flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-smt-blue" />
              </div>
              <h3 className="font-extrabold text-lg text-smt-navy mb-3">{t('home.feature.contract.title')}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {t('home.feature.contract.desc')}
              </p>
            </div>

            {/* Experience */}
            <div className="flex flex-col items-center text-center p-6 bg-smt-sand/35 rounded-3xl border border-smt-blue/5">
              <div className="w-14 h-14 bg-smt-gold/10 rounded-2xl flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-smt-gold" />
              </div>
              <h3 className="font-extrabold text-lg text-smt-navy mb-3">{t('home.feature.assiut.title')}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {t('home.feature.assiut.desc')}
              </p>
            </div>

            {/* AI Active */}
            <div className="flex flex-col items-center text-center p-6 bg-smt-sand/35 rounded-3xl border border-smt-blue/5">
              <div className="w-14 h-14 bg-smt-green/10 rounded-2xl flex items-center justify-center mb-6">
                <PhoneCall className="w-8 h-8 text-smt-green" />
              </div>
              <h3 className="font-extrabold text-lg text-smt-navy mb-3">{t('home.feature.support.title')}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {t('home.feature.support.desc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
