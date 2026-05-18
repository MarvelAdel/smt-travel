"use client";

import React, { useState } from 'react';
import { ShieldCheck, Phone, CheckSquare, ArrowRight } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { useLanguage } from '../../context/LanguageContext';

export default function Login() {
  const [phone, setPhone] = useState('');
  const [nationalId, setNationalId] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const { t, language } = useLanguage();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg('');
    setErrorMsg('');

    // Admin Override Check
    const isAdmin = phone === "01000000000" && nationalId === "admin";

    if (!isAdmin) {
      // 1. Phone Validation
      const phoneRegex = /^01[0-9]{9}$/;
      if (!phoneRegex.test(phone)) {
        setErrorMsg(language === 'ar' ? 'رقم الموبايل غير صحيح. يجب أن يتكون من 11 رقماً ويبدأ بـ 01' : 'Invalid mobile number. Must be 11 digits and start with 01');
        return;
      }

      // 2. National ID Validation
      const nationalIdRegex = /^[0-9]{14}$/;
      if (!nationalIdRegex.test(nationalId)) {
        setErrorMsg(language === 'ar' ? 'الرقم القومي غير صحيح. يجب أن يتكون من 14 رقماً فقط' : 'Invalid National ID. Must be exactly 14 digits');
        return;
      }
    }

    setLoading(true);

    try {
      const response = await fetch('http://127.0.0.1:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, nationalId })
      });
      const data = await response.json();
      
      if (data.success && data.token) {
        localStorage.setItem('user', JSON.stringify(data.user));
        localStorage.setItem('token', data.token);

        // Dispatch storage event to notify Navbar
        window.dispatchEvent(new Event('storage'));

        setSuccessMsg(data.message || (language === 'ar' ? "تم تسجيل الدخول بنجاح! جاري تحويلك..." : "Logged in successfully! Redirecting..."));

        // Redirect after a short delay so they can read the message
        setTimeout(() => {
          if (data.user.role === 'admin') {
            window.location.href = '/admin';
          } else {
            const params = new URLSearchParams(window.location.search);
            const redirectUrl = params.get('redirect');
            if (redirectUrl) {
              window.location.href = redirectUrl;
            } else {
              window.location.href = '/dashboard';
            }
          }
        }, 2000);

      } else {
        throw new Error(data.message || (language === 'ar' ? 'فشل تسجيل الدخول' : 'Login failed'));
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || (language === 'ar' ? 'رقم الهاتف أو الرقم القومي غير مسجل أو غير صحيح' : 'Incorrect or unregistered phone/National ID'));
    }
    setLoading(false);
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-smt-sand pt-28 pb-16 flex items-center justify-center">
        <div className="glass-panel rounded-3xl p-8 max-w-md w-full shadow-2xl border border-smt-blue/10">
          
          {/* Headline */}
          <div className="text-center mb-8">
            <span className="text-smt-blue font-black text-[10px] uppercase tracking-widest">San Mena Identity Hub</span>
            <h2 className="text-2xl font-black text-smt-navy mt-1">{t('auth.login.title')}</h2>
            <p className="text-gray-400 text-xs mt-1">{t('auth.login.subtitle')}</p>
          </div>

          {errorMsg && (
            <div className="mb-6 bg-red-500/10 border border-red-500/30 text-red-500 rounded-xl p-3.5 text-xs font-bold text-center leading-normal">
              {errorMsg}
            </div>
          )}

          {successMsg && (
            <div className="mb-6 bg-smt-green/10 border border-smt-green/30 text-smt-green rounded-xl p-3.5 text-xs font-bold text-center leading-normal">
              {successMsg}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            
            {/* Phone */}
            <div className="flex flex-col">
              <label className="text-[10px] font-black uppercase text-gray-400 mb-2 flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-smt-blue" />
                <span>{language === 'ar' ? 'رقم الهاتف المحمول' : 'Mobile Phone Number'}</span>
              </label>
              <input 
                type="tel"
                required
                maxLength={11}
                placeholder={language === 'ar' ? 'مثال: 01012345678' : 'e.g. 01012345678'}
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, ''))}
                className="bg-white border border-smt-blue/15 rounded-xl px-4 py-3 font-bold text-xs focus:outline-none focus:ring-2 focus:ring-smt-blue text-smt-navy"
              />
            </div>

            {/* National ID */}
            <div className="flex flex-col">
              <label className="text-[10px] font-black uppercase text-gray-400 mb-2 flex items-center gap-1">
                <CheckSquare className="w-3.5 h-3.5 text-smt-blue" />
                <span>{language === 'ar' ? 'الرقم القومي (14 رقماً)' : 'National ID (14 digits)'}</span>
              </label>
              <input 
                type="text"
                required
                maxLength={14}
                placeholder={language === 'ar' ? 'أدخل الـ 14 رقماً للبطاقة الشخصية' : 'Enter 14 numeric digits'}
                value={nationalId}
                onChange={(e) => setNationalId(e.target.value)}
                className="bg-white border border-smt-blue/15 rounded-xl px-4 py-3 font-bold text-xs focus:outline-none focus:ring-2 focus:ring-smt-blue text-smt-navy"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-smt-gradient hover:bg-gold-gradient text-white hover:text-smt-navy font-black py-3.5 px-6 rounded-2xl text-xs uppercase tracking-widest transition-all duration-300 border-b-4 border-smt-navy shadow-md cursor-pointer"
            >
              {loading ? (language === 'ar' ? 'جاري التحقق من الحساب...' : 'Securing login check...') : t('auth.btn.login')}
            </button>

            <div className="text-center mt-6">
              <p className="text-xs text-gray-400 font-bold">
                {language === 'ar' ? 'ليس لديك حساب بعد؟' : 'Don\'t have an account yet?'}{' '}
                <a href="/signup" className="text-smt-blue hover:text-smt-gold underline transition-colors inline-flex items-center gap-1">
                  <span>{language === 'ar' ? 'سجل حساباً جديداً هنا' : 'Register a new profile here'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </p>
            </div>

          </form>

        </div>
      </div>

      <Footer />
    </>
  );
}
