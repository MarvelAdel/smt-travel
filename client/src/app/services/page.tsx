"use client";

import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export default function Services() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-smt-sand pt-28 pb-16 flex items-center justify-center">
        <div className="glass-panel rounded-3xl p-8 max-w-2xl w-full border border-smt-blue/10 shadow-md">
          <h1 className="text-3xl font-extrabold text-smt-navy mb-6">Terms & Conditions</h1>
          <p className="text-gray-600 text-sm leading-relaxed mb-4">
            Welcome to SMT Travel (San Mena Travel). By utilizing our platform and reserving hotel vouchers, you agree to comply with our seasonal rate and booking terms:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-gray-600 text-xs mb-6 leading-relaxed">
            <li><strong>Dynamic Seasonal Rates:</strong> Resort room rates vary significantly between summer months (May - September 2026) and peak holidays. Prices locked on booking remain valid only if travelers deposit manual reservation advances within 48 hours.</li>
            <li><strong>Egypt Bus Transport Logistics:</strong> Bus pickup stations are coordinated inside Cairo, Alexandria, Giza, and Tanta. Travelers must arrive at pickup locations at least 45 minutes prior to designated departure timelines.</li>
            <li><strong>Cancellation Timeline policies:</strong> Standard bookings are fully refundable if cancelled at least 7 business days prior to arrival check-in dates. Cancel requests within 3 days are subject to standard hotel room night penalty deductions.</li>
          </ul>
          <p className="text-gray-600 text-sm leading-relaxed">
            All disputes are governed under the direct jurisdiction of Egyptian tourism laws. Thank you for choosing SMT Tours for your premium Egyptian summer escape!
          </p>
        </div>
      </div>
      <Footer />
    </>
  );
}
