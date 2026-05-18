"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Compass, Briefcase, Shield, User, LogOut } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState<any>(null);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) setScrolled(true);
      else setScrolled(false);
    };
    
    // Load mock or real user from localStorage
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    window.location.href = '/';
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass-panel shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-smt-gold shadow-md bg-white">
              <Image 
                src="/logo.jpg" 
                alt="SMT Travel Logo" 
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-300"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg tracking-tight text-smt-navy leading-none">San Mena Travel</span>
              <span className="text-[9px] font-bold text-smt-gold leading-none mt-1">سان مينا ترافل للسياحة والرحلات</span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-smt-navy hover:text-smt-blue font-bold tracking-wide transition-colors duration-200">{t('nav.home')}</Link>
            <Link href="/trips" className="text-smt-navy hover:text-smt-blue font-bold tracking-wide transition-colors duration-200 flex items-center gap-1">
              <Compass className="w-4 h-4 text-smt-gold" />
              <span>{t('nav.explore')}</span>
            </Link>
            <Link href="/dashboard" className="text-smt-navy hover:text-smt-blue font-bold tracking-wide transition-colors duration-200 flex items-center gap-1">
              <Briefcase className="w-4 h-4 text-smt-gold" />
              <span>{t('nav.bookings')}</span>
            </Link>
            
            {user && user.role === 'admin' && (
              <Link href="/admin" className="text-smt-navy hover:text-smt-blue font-bold tracking-wide transition-colors duration-200 flex items-center gap-1 bg-smt-gold/10 px-3 py-1.5 rounded-full border border-smt-gold/30">
                <Shield className="w-4 h-4 text-smt-gold" />
                <span className="text-smt-gold font-extrabold">{t('nav.admin')}</span>
              </Link>
            )}
          </div>

          {/* User Auth Portal & Language Switcher */}
          <div className="hidden md:flex items-center gap-4">
            {/* Language Switcher Button */}
            <button 
              onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
              className="border border-smt-gold/30 hover:border-smt-gold bg-white/50 backdrop-blur-sm text-smt-navy hover:text-smt-blue font-extrabold px-3 py-1.5 rounded-full text-xs transition-all duration-300 shadow-sm flex items-center gap-1 cursor-pointer"
            >
              <span>🌐</span>
              <span className="font-extrabold">{language === 'ar' ? 'English' : 'العربية'}</span>
            </button>

            {user ? (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-smt-blue/10 px-4 py-2 rounded-full border border-smt-blue/30">
                  <User className="w-4 h-4 text-smt-blue" />
                  <span className="font-extrabold text-smt-navy text-sm">{user.full_name || t('nav.guest')}</span>
                </div>
                <button 
                  onClick={handleLogout} 
                  className="flex items-center gap-1.5 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white px-4 py-2 rounded-full border border-red-500/30 transition-all duration-300 font-bold text-sm cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>{t('nav.logout')}</span>
                </button>
              </div>
            ) : (
              <Link 
                href="/login" 
                className="bg-smt-gradient hover:shadow-lg hover:shadow-smt-blue/30 text-white font-extrabold px-6 py-2.5 rounded-full tracking-wider transition-all duration-300 transform hover:-translate-y-0.5 border-b-2 border-smt-navy flex items-center gap-2"
              >
                <span>{t('nav.login')}</span>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-smt-navy p-2 hover:bg-smt-blue/10 rounded-full transition-colors">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden glass-panel border-t border-smt-navy/10 py-4 px-6 absolute top-full left-0 w-full shadow-lg flex flex-col gap-4 wave-animation">
          {/* Mobile Language Switcher */}
          <button 
            onClick={() => {
              setLanguage(language === 'ar' ? 'en' : 'ar');
              setIsOpen(false);
            }}
            className="border border-smt-gold/30 hover:border-smt-gold bg-white/50 backdrop-blur-sm text-smt-navy hover:text-smt-blue font-bold py-2.5 px-6 rounded-full text-xs shadow-sm flex items-center justify-center gap-2 cursor-pointer w-full"
          >
            <span>🌐</span>
            <span className="font-extrabold">{language === 'ar' ? 'Switch to English' : 'تغيير إلى العربية'}</span>
          </button>

          <Link href="/" onClick={() => setIsOpen(false)} className="text-smt-navy font-bold py-2 border-b border-smt-navy/5 flex items-center gap-2">
            <span>{t('nav.home')}</span>
          </Link>
          <Link href="/trips" onClick={() => setIsOpen(false)} className="text-smt-navy font-bold py-2 border-b border-smt-navy/5 flex items-center gap-2">
            <Compass className="w-4 h-4 text-smt-blue" />
            <span>{t('nav.explore')}</span>
          </Link>
          <Link href="/dashboard" onClick={() => setIsOpen(false)} className="text-smt-navy font-bold py-2 border-b border-smt-navy/5 flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-smt-blue" />
            <span>{t('nav.bookings')}</span>
          </Link>
          
          {user && user.role === 'admin' && (
            <Link href="/admin" onClick={() => setIsOpen(false)} className="text-smt-gold font-black py-2 border-b border-smt-navy/5 flex items-center gap-2">
              <Shield className="w-4 h-4" />
              <span>{t('nav.admin')}</span>
            </Link>
          )}

          {user ? (
            <div className="flex flex-col gap-3 pt-2">
              <div className="flex items-center gap-2 bg-smt-blue/10 px-4 py-2 rounded-full">
                <User className="w-4 h-4 text-smt-blue" />
                <span className="font-extrabold text-smt-navy">{user.full_name || t('nav.guest')}</span>
              </div>
              <button 
                onClick={handleLogout} 
                className="bg-red-500 text-white font-bold py-2 px-4 rounded-full flex items-center justify-center gap-2 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>{t('nav.logout')}</span>
              </button>
            </div>
          ) : (
            <Link 
              href="/login" 
              onClick={() => setIsOpen(false)}
              className="bg-smt-gradient text-white text-center font-extrabold py-3 px-6 rounded-full border-b-2 border-smt-navy"
            >
              {t('nav.login')}
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
