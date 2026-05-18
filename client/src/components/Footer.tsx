"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, ShieldCheck, Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t, language } = useLanguage();

  return (
    <footer className="bg-smt-navy text-white pt-16 pb-8 border-t-4 border-smt-gold mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* SMT Travel Info */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full overflow-hidden bg-white border border-smt-gold">
                <Image src="/logo.jpg" alt="San Mena Travel Logo" fill className="object-cover" />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-base text-white leading-none">San Mena Travel</span>
                <span className="text-[9px] font-bold text-smt-gold leading-none mt-1">سان مينا ترافل للسياحة والرحلات</span>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              {t('footer.subtitle')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-smt-gold font-bold text-base uppercase tracking-wider mb-6">
              {language === 'ar' ? 'أشهر الوجهات السياحية' : 'Popular Destinations'}
            </h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link href="/trips?location=Hurghada" className="hover:text-smt-blue transition-colors">{language === 'ar' ? 'الغردقة وخليج مكادي' : 'Hurghada & Makadi Bay'}</Link></li>
              <li><Link href="/trips?location=Sharm%20El%20Shikh" className="hover:text-smt-blue transition-colors">{language === 'ar' ? 'منتجعات شرم الشيخ' : 'Sharm El Sheikh Resorts'}</Link></li>
              <li><Link href="/trips?location=El-Alamein" className="hover:text-smt-blue transition-colors">{language === 'ar' ? 'العلمين والساحل الشمالي' : 'El-Alamein & North Coast'}</Link></li>
              <li><Link href="/trips?location=Marsa%20Alam" className="hover:text-smt-blue transition-colors">{language === 'ar' ? 'رحلات مرسى علم والاستجمام' : 'Marsa Alam Diving Packages'}</Link></li>
            </ul>
          </div>

          {/* SMT Agency Contacts */}
          <div>
            <h3 className="text-smt-gold font-bold text-base uppercase tracking-wider mb-6">
              {language === 'ar' ? 'المقر الرئيسي للشركة' : 'SMT Headquarters'}
            </h3>
            <ul className="space-y-4 text-sm text-gray-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4.5 h-4.5 text-smt-blue shrink-0 mt-0.5" />
                <span>
                  {language === 'ar' 
                    ? 'شارع محمد عبده متفرع من شارع يسري راغب، خلف الجمعية الاستهلاكيكية، أمام خير زمان، أسيوط، مصر'
                    : 'Mohamed Abdu St, off Youssry Ragheb, Behind the Co-op, in front of Kheir Zaman, Assiut, Egypt'}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4.5 h-4.5 text-smt-blue" />
                <span dir="ltr">+20 101 733 0386</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4.5 h-4.5 text-smt-blue" />
                <span>reservations@smttravel.com</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="text-smt-blue font-extrabold text-sm w-4.5 text-center shrink-0">f</span>
                <a 
                  href="https://www.facebook.com/share/1CgXqQ3ntP/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-smt-blue transition-colors underline"
                >
                  {language === 'ar' ? 'صفحة سان مينا ترافل على فيسبوك' : 'SMT Travel Facebook'}
                </a>
              </li>
            </ul>
          </div>

          {/* Kolo Tamam AI & Tech Stack Integrity */}
          <div className="flex flex-col gap-4">
            <h3 className="text-smt-gold font-bold text-base uppercase tracking-wider mb-6">
              {language === 'ar' ? 'جاهزية الذكاء الاصطناعي' : 'AI Readiness'}
            </h3>
            <div className="bg-white/5 border border-white/10 p-4 rounded-xl flex items-start gap-3">
              <ShieldCheck className="w-6 h-6 text-smt-green shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-black text-white tracking-widest uppercase">
                  {language === 'ar' ? 'نظام كلو تمام نشط ومؤمن' : 'Kolo Tamam AI Active'}
                </h4>
                <p className="text-gray-400 text-xs mt-1">
                  {language === 'ar' 
                    ? 'يرتبط نظام الحجز هذا مباشرة بخوادم كلو تمام للذكاء الاصطناعي لضمان تسعير الفواتير الحقيقي وتوفير الدعم السريع.'
                    : 'This booking node integrates directly with Kolo Tamam cognitive systems for automated packages pricing and instant support.'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Base */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
          <p>{t('footer.rights')}</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-smt-blue">
              {language === 'ar' ? 'سياسة الخصوصية' : 'Privacy Policy'}
            </Link>
            <Link href="/services" className="hover:text-smt-blue">
              {language === 'ar' ? 'الشروط والأحكام' : 'Terms & Conditions'}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
