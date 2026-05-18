"use client";

import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export default function Privacy() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-smt-sand pt-28 pb-16 flex items-center justify-center">
        <div className="glass-panel rounded-3xl p-8 max-w-2xl w-full border border-smt-blue/10 shadow-md">
          <h1 className="text-3xl font-extrabold text-smt-navy mb-6">Privacy Policy</h1>
          <p className="text-gray-600 text-sm leading-relaxed mb-4">
            At SMT Travel (San Mena Travel), your privacy is our primary concern. We collect traveler details, including Full Name, Egyptian National ID, and Phone Numbers solely to secure wholesale resort reservations and ensure transport bus seat logistics across Egypt are fully coordinated.
          </p>
          <p className="text-gray-600 text-sm leading-relaxed mb-4">
            Your data is stored securely in RLS-compliant PostgreSQL databases managed by Supabase, and is never shared with third-party advertising companies. When you opt-in to book with Kolo Tamam AI, your reservation profile is temporarily processed using automated cognitive agents to calculate dynamic seasonal rates.
          </p>
          <p className="text-gray-600 text-sm leading-relaxed">
            If you have any questions or want to request user record deletions, please contact our Tanta downtown executive office or email support@smttravel.com.
          </p>
        </div>
      </div>
      <Footer />
    </>
  );
}
