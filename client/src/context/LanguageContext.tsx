"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'ar' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRtl: boolean;
}

const translations: Record<Language, Record<string, string>> = {
  ar: {
    // Navbar
    'nav.home': 'الرئيسية',
    'nav.explore': 'استكشف الفنادق',
    'nav.bookings': 'حجوزاتي',
    'nav.admin': 'لوحة الإدارة',
    'nav.login': 'تسجيل دخول المسافرين',
    'nav.logout': 'تسجيل خروج',
    'nav.guest': 'زائر VIP',

    // Footer
    'footer.title': 'سان مينا ترافل',
    'footer.subtitle': 'بوابتك الذهبية لأرقى المنتجعات السياحية في مصر. نسعى لتقديم خدمة استثنائية وتجربة سفر لا تُنسى.',
    'footer.quickLinks': 'روابط سريعة',
    'footer.contact': 'اتصل بنا',
    'footer.address': 'أسيوط - مقر الشركة الرئيسي، مصر',
    'footer.rights': 'جميع الحقوق محفوظة © ٢٠٢٦ لشركة سان مينا ترافل.',

    // Home Page
    'home.hero.goldText': 'سان مينا ترافل للسياحة والرحلات',
    'home.hero.title': 'بوابتك لعطلة أحلامك الفاخرة',
    'home.hero.subtitle': 'اكتشف أكثر من ١١٩ محصولاً ومنتجعاً حصرياً في الغردقة، شرم الشيخ، الساحل الشمالي، ومرسى علم بأفضل الأسعار الموسمية.',
    'home.hero.cta': 'استكشف منتجعاتنا الفاخرة',
    'home.search.title': 'ابحث عن فندقك المثالي',
    'home.search.region': 'اختر المنطقة',
    'home.search.all': 'كل المناطق',
    'home.search.dates': 'تاريخ السفر والرحلة',
    'home.search.monthMode': 'اختيار شهر محدد (سعر الموسم)',
    'home.search.rangeMode': 'تحديد تاريخ مخصص (ذهاب وعودة)',
    'home.search.month': 'اختر الشهر المفضّل',
    'home.search.checkin': 'تاريخ الذهاب',
    'home.search.checkout': 'تاريخ العودة',
    'home.search.roomType': 'نوع الغرفة المفضلة',
    'home.search.sgl': 'غرفة فردية (SGL)',
    'home.search.dbl': 'غرفة ثنائية (DBL)',
    'home.search.trl': 'غرفة ثلاثية (TRL)',
    'home.search.btn': 'ابحث عن عروض الفنادق والرحلات',
    'home.features.title': 'لماذا يختار المسافرون سان مينا ترافل؟',
    'home.features.subtitle': 'نحن نجمع بين الرفاهية والخدمة الاستثنائية والأسعار التنافسية لضمان عطلة مثالية.',
    'home.feature.contract.title': 'عقود فنادق مباشرة',
    'home.feature.contract.desc': 'أسعارنا موسمية وحقيقية مأخوذة مباشرة من عقود الفنادق دون أي تكاليف خفية.',
    'home.feature.assiut.title': 'أتوبيسات تجميع من أسيوط',
    'home.feature.assiut.desc': 'أتوبيسات سياحية فاخرة تنطلق مباشرة من أسيوط إلى جميع المنتجعات السياحية.',
    'home.feature.support.title': 'دعم واتساب متكامل على مدار الساعة',
    'home.feature.support.desc': 'فريق الدعم والحجز معك لحظة بلحظة عبر الواتساب لتأكيد دفعك وحجوزاتك فوراً.',
    'home.resorts.title': 'منتجعاتنا المختارة بعناية',
    'home.resorts.subtitle': 'مجموعة من أرقى المنتجعات الحاصلة على أعلى التقييمات السياحية لقضاء عطلة مميزة.',

    // Login & Signup
    'auth.login.title': 'تسجيل الدخول للمسافرين',
    'auth.login.subtitle': 'ادخل بياناتك للوصول إلى حجوزاتك ومتابعة رحلتك الفاخرة.',
    'auth.signup.title': 'إنشاء حساب مسافر جديد',
    'auth.signup.subtitle': 'انضم إلى عائلة سان مينا ترافل واستمتع بأسهل تجربة حجز عطلات.',
    'auth.label.fullName': 'الاسم الكامل (ثنائي على الأقل)',
    'auth.label.phone': 'رقم الهاتف المحمول (يبدأ بـ 01 ويحتوي على 11 رقماً)',
    'auth.label.nationalId': 'الرقم القومي (14 رقماً باللغة الإنجليزية)',
    'auth.btn.login': 'تسجيل الدخول الآمن',
    'auth.btn.signup': 'إنشاء حساب جديد وتفعيل الحجز',
    'auth.link.toSignup': 'ليس لديك حساب بعد؟ سجل حساباً جديداً هنا',
    'auth.link.toLogin': 'مسجل بالفعل؟ سجل دخولك من هنا',
    'auth.admin.tip': 'تسجيل دخول الأدمن (01000000000 / admin)',

    // Booking Page
    'booking.title': 'تأكيد وحجز رحلتك الفاخرة',
    'booking.subtitle': 'أنت على بعد خطوة واحدة من تأكيد عطلتك الفاخرة مع سان مينا ترافل.',
    'booking.details.title': 'تفاصيل الفندق المحدد والرحلة',
    'booking.roomSelection': 'نوع الغرفة المطلوب حجزها',
    'booking.dates': 'تواريخ السفر المحددة للرحلة',
    'booking.checkin': 'تاريخ الذهاب (وصول الفندق)',
    'booking.checkout': 'تاريخ العودة (مغادرة الفندق)',
    'booking.travelers': 'عدد الأفراد المسافرين بالكامل',
    'booking.traveler.placeholder': 'أدخل عدد الأفراد المسافرين',
    'booking.pickup': 'مدينة التجمع وركوب الأتوبيس في مصر',
    'booking.notes': 'ملاحظات إضافية أو طلبات خاصة للأدمن',
    'booking.notes.placeholder': 'مثال: تفضيل غرفة تطل على البحر، طعام محدد، أسرّة إضافية للأطفال...',
    'booking.bill.title': 'ملخص الفاتورة وحساب السعر الإجمالي',
    'booking.bill.roomType': 'نوع الغرفة',
    'booking.bill.duration': 'مدة الإقامة',
    'booking.bill.nights': 'ليالي',
    'booking.bill.busPrice': 'تذكرة الأتوبيس السياحي (أسيوط)',
    'booking.bill.busFree': 'شامل ومجاني',
    'booking.bill.total': 'السعر الإجمالي النهائي للفاتورة',
    'booking.btn.submit': 'تأكيد الحجز المبدئي وإصدار الفاتورة',
    
    // Booking Success
    'success.title': 'تم تسجيل طلب الحجز بنجاح! 🎉',
    'success.subtitle': 'الطلب الآن معلق (Pending) وبانتظار تأكيد استلام الدفع على الواتساب لتنشيط حجزك رسميًا.',
    'success.refCode': 'كود مرجع الفاتورة (يرجى حفظه)',
    'success.totalCost': 'السعر الإجمالي المطلوب دفعه',
    'success.instructions.title': 'خطوات تأكيد الدفع وحجز مقاعد الأتوبيس:',
    'success.instructions.step1': 'اضغط على الزر الأخضر بالأسفل لتفتح محادثة الواتساب مع إدارة الشركة.',
    'success.instructions.step2': 'أرسل تفاصيل حجزك التلقائية المجهزة لك، وقم بتحويل المبلغ المطلوب.',
    'success.instructions.step3': 'سيقوم صاحب الشركة بتأكيد الحجز فوراً وتنشيط مقاعدك في أتوبيس أسيوط.',
    'success.btn.wa': 'تأكيد الدفع وحجز المقاعد عبر الواتساب',
    'success.btn.dash': 'الانتقال إلى لوحة تحكم حجوزاتي',

    // Dashboard
    'dash.title': 'لوحة تحكم المسافر الخاصة بك',
    'dash.subtitle': 'تابع حالة حجوزاتك، قم بإلغائها، أو تواصل مع الدعم الفني لتأكيد الدفع.',
    'dash.noBookings': 'لا يوجد لديك أي حجوزات مسجلة حالياً.',
    'dash.btn.book': 'ابدأ استكشاف الفنادق واحجز رحلتك الأولى الآن',
    'dash.table.ref': 'الرقم المرجعي',
    'dash.table.hotel': 'الفندق والوجهة',
    'dash.table.logistics': 'التواريخ والتجمع',
    'dash.table.price': 'التكلفة الإجمالية',
    'dash.table.status': 'الحالة الحالية',
    'dash.table.actions': 'إجراءات الحجز',
    'dash.status.pending': 'قيد الانتظار',
    'dash.status.confirmed': 'مؤكد ومدفوع',
    'dash.status.cancelled': 'ملغي',
    'dash.btn.cancel': 'إلغاء الحجز',
    'dash.btn.confirmCancel': 'هل أنت متأكد من رغبتك في إلغاء هذا الحجز قبل الدفع؟ هذا الإجراء لا يمكن التراجع عنه.',
    'dash.btn.waConfirm': 'تأكيد الدفع وحجز الأتوبيس (WhatsApp)',

    // Hotel Details
    'details.overview': 'نظرة عامة على المنتجع',
    'details.rates': 'أسعار الغرف الموسمية ٢٠٢٦',
    'details.rates.desc': 'قائمة الأسعار الرسمية المعتمدة المستخرجة مباشرة من عقود السفر الخاصة بالشركة.',
    'details.table.period': 'الفترة الموسمية',
    'details.table.sgl': 'غرفة فردية',
    'details.table.dbl': 'غرفة ثنائية',
    'details.table.trl': 'غرفة ثلاثية',
    'details.table.board': 'نوع الإقامة',
    'details.btn.showAll': 'عرض كل الأسعار',
    'details.checkout.title': 'بوابة الحجز السريع للرحلة',
    'details.checkout.desc': 'سجل بيانات مسافريك، واختر مدينة التجمع، وتابع حجوزاتك بسهولة عبر بوابة السفر الذهبية.',
    'details.btn.book': 'طلب الحجز وحساب السعر'
  },
  en: {
    // Navbar
    'nav.home': 'Home',
    'nav.explore': 'Explore Resorts',
    'nav.bookings': 'My Bookings',
    'nav.admin': 'Admin Area',
    'nav.login': 'Traveler Login',
    'nav.logout': 'Logout',
    'nav.guest': 'Guest VIP',

    // Footer
    'footer.title': 'San Mena Travel',
    'footer.subtitle': 'Your golden gate to luxury beach resorts in Egypt. Delivering premium travel and unforgettable vacations.',
    'footer.quickLinks': 'Quick Links',
    'footer.contact': 'Contact Us',
    'footer.address': 'Assiut - Main HQ Office, Egypt',
    'footer.rights': 'All Rights Reserved © 2026 San Mena Travel.',

    // Home Page
    'home.hero.goldText': 'San Mena Travel & Tours',
    'home.hero.title': 'Your Gateway to Luxury vacations',
    'home.hero.subtitle': 'Discover over 119+ exclusive resorts in Hurghada, Sharm El Sheikh, North Coast, and Marsa Alam with dynamic seasonal contracts.',
    'home.hero.cta': 'Explore Premium Resorts',
    'home.search.title': 'Find Your Perfect Vacation',
    'home.search.region': 'Select Region',
    'home.search.all': 'All Regions',
    'home.search.dates': 'Trip Dates & Seasons',
    'home.search.monthMode': 'Select Specific Month (Seasonal Price)',
    'home.search.rangeMode': 'Select Custom Dates (Checkin - Checkout)',
    'home.search.month': 'Choose Preferred Month',
    'home.search.checkin': 'Check-In Date',
    'home.search.checkout': 'Check-Out Date',
    'home.search.roomType': 'Preferred Room Category',
    'home.search.sgl': 'Single Room (SGL)',
    'home.search.dbl': 'Double Room (DBL)',
    'home.search.trl': 'Triple Room (TRL)',
    'home.search.btn': 'Search Hotels & Offers',
    'home.features.title': 'Why Travelers Choose SMT Travel?',
    'home.features.subtitle': 'We combine luxury, exceptional hospitality, and direct pricing to secure your dream escape.',
    'home.feature.contract.title': 'Direct Hotel Contracts',
    'home.feature.contract.desc': 'Our pricing is seasonal, real, and taken straight from direct hotel contracts without hidden markup.',
    'home.feature.assiut.title': 'Bus Pickups from Assiut',
    'home.feature.assiut.desc': 'Premium air-conditioned tour buses departing directly from Assiut to all coastal resorts.',
    'home.feature.support.title': '24/7 Dedicated Support',
    'home.feature.support.desc': 'Our reservations support desk is with you step-by-step on WhatsApp to verify payments instantly.',
    'home.resorts.title': 'Handpicked Elite Resorts',
    'home.resorts.subtitle': 'Top-tier beach products highly rated by our luxury travelers for an premium summer escape.',

    // Login & Signup
    'auth.login.title': 'Traveler Portal Login',
    'auth.login.subtitle': 'Sign in to access your dashboard and track your premium booking reservations.',
    'auth.signup.title': 'Register New Traveler Profile',
    'auth.signup.subtitle': 'Join San Mena Travel family and experience a seamless booking catalog.',
    'auth.label.fullName': 'Full Name (Minimum 2 words)',
    'auth.label.phone': 'Mobile Number (11 digits, starts with 01)',
    'auth.label.nationalId': 'National ID (14 numeric digits)',
    'auth.btn.login': 'Secure Log In',
    'auth.btn.signup': 'Sign Up & Activate Booking',
    'auth.link.toSignup': 'New traveler? Create your profile here',
    'auth.link.toLogin': 'Already registered? Log in here',
    'auth.admin.tip': 'Admin Access Key (01000000000 / admin)',

    // Booking Page
    'booking.title': 'Secure Booking Checkout',
    'booking.subtitle': 'You are one step away from confirming your premium holiday with SMT Travel.',
    'booking.details.title': 'Selected Resort & Details',
    'booking.roomSelection': 'Selected Room Category',
    'booking.dates': 'Selected Vacation Dates',
    'booking.checkin': 'Arrival Date (Check-In)',
    'booking.checkout': 'Departure Date (Check-Out)',
    'booking.travelers': 'Total Passenger Travelers Count',
    'booking.traveler.placeholder': 'Enter number of travelers',
    'booking.pickup': 'Egypt Bus Pickup City',
    'booking.notes': 'Special Requests or Admin Instructions',
    'booking.notes.placeholder': 'e.g. Sea view preference, specific dietary requests, extra kid beds...',
    'booking.bill.title': 'Invoice Balance Summary',
    'booking.bill.roomType': 'Room Category',
    'booking.bill.duration': 'Stay Duration',
    'booking.bill.nights': 'nights',
    'booking.bill.busPrice': 'Luxury Bus Ticket (Assiut)',
    'booking.bill.busFree': 'Included & Free',
    'booking.bill.total': 'Total Invoice Balance Due',
    'booking.btn.submit': 'Propose Booking & Issue Invoice',

    // Booking Success
    'success.title': 'Reservation Proposed Successfully! 🎉',
    'success.subtitle': 'Your reservation status is pending until payment is validated via SMT WhatsApp support line.',
    'success.refCode': 'Invoice Reference Code (Save this)',
    'success.totalCost': 'Total Bill Balance to Pay',
    'success.instructions.title': 'Payment & Verification Steps:',
    'success.instructions.step1': 'Click the green payment CTA button below to contact SMT support.',
    'success.instructions.step2': 'Share your prefilled invoice details and complete the mobile transfer.',
    'success.instructions.step3': 'The admin will verify the transfer and confirm your bus seats instantly.',
    'success.btn.wa': 'Confirm Payment & Bus Seats (WhatsApp)',
    'success.btn.dash': 'Go to My Bookings Dashboard',

    // Dashboard
    'dash.title': 'Traveler Executive Dashboard',
    'dash.subtitle': 'Manage your upcoming bookings, cancel unpaid reservations, or verify payment vouchers.',
    'dash.noBookings': 'No reservation records found on your traveler profile.',
    'dash.btn.book': 'Explore Luxury Catalog & Book Now',
    'dash.table.ref': 'Reference ID',
    'dash.table.hotel': 'Hotel & Destination',
    'dash.table.logistics': 'Dates & Pickup',
    'dash.table.price': 'Total Bill',
    'dash.table.status': 'Current Status',
    'dash.table.actions': 'Operations',
    'dash.status.pending': 'Pending Transfer',
    'dash.status.confirmed': 'Confirmed & Active',
    'dash.status.cancelled': 'Cancelled',
    'dash.btn.cancel': 'Cancel Booking',
    'dash.btn.confirmCancel': 'Are you sure you want to cancel this unpaid reservation? This action is permanent and cannot be undone.',
    'dash.btn.waConfirm': 'Confirm Payment (WhatsApp)',

    // Hotel Details
    'details.overview': 'Resort Overview',
    'details.rates': 'Seasonal Rates Matrix 2026',
    'details.rates.desc': 'Official wholesale seasonal ledger parsed directly from contracted hotel rates.',
    'details.table.period': 'Seasonal Period',
    'details.table.sgl': 'Single Room',
    'details.table.dbl': 'Double Room',
    'details.table.trl': 'Triple Room',
    'details.table.board': 'Boarding Plan',
    'details.btn.showAll': 'View All Seasons',
    'details.checkout.title': 'Checkout Checkout Portal',
    'details.checkout.desc': 'Provide passenger statistics, determine pickup location, and keep track of booking state.',
    'details.btn.book': 'Book Trip & Calculate Cost'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('ar');

  useEffect(() => {
    const savedLang = localStorage.getItem('language') as Language;
    if (savedLang === 'ar' || savedLang === 'en') {
      setLanguageState(savedLang);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
    if (typeof window !== 'undefined') {
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      document.documentElement.lang = lang;
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
      document.documentElement.lang = language;
    }
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key] || translations['en'][key] || key;
  };

  const isRtl = language === 'ar';

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRtl }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
