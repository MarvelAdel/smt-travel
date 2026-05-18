"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { MapPin, Star, Sparkles, ArrowRight } from 'lucide-react';

interface TripCardProps {
  id: string;
  name: string;
  location: string;
  image_url: string | null;
  rating: number | string;
  pricing?: {
    totalPrice?: number;
    dblPriceEstimate?: number;
    boardNote?: string;
    nights?: number;
  };
}

export default function TripCard({ id, name, location, image_url, rating, pricing }: TripCardProps) {
  // Safe price evaluation
  const hasSelectedDates = (pricing?.totalPrice ?? 0) > 0;
  const nightsCount = pricing?.nights || 1;
  
  const pricePerNight = hasSelectedDates 
    ? Math.round((pricing?.totalPrice ?? 0) / nightsCount)
    : (pricing?.dblPriceEstimate || 1850);

  const displayPrice = pricePerNight;
  const boardType = pricing?.boardNote || 'Soft All Inclusive';

  const defaultImage = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      whileHover={{ y: -8 }}
      className="glass-panel rounded-3xl overflow-hidden shadow-md hover:shadow-xl border border-smt-blue/10 flex flex-col h-full transition-all duration-300"
    >
      {/* Hotel Image & Luxury Overlay */}
      <div className="relative h-64 w-full overflow-hidden">
        <Image 
          src={image_url || defaultImage} 
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 hover:scale-110"
        />
        
        {/* Rating Floating Badge */}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full flex items-center space-x-1.5 shadow-md border border-smt-gold/30">
          <Star className="w-4 h-4 text-smt-gold fill-current" />
          <span className="font-extrabold text-xs text-smt-navy">{rating}</span>
        </div>

        {/* Boarding Badge */}
        <div className="absolute bottom-4 left-4 bg-smt-navy/85 backdrop-blur-sm px-3.5 py-1.5 rounded-full flex items-center space-x-1 shadow-md">
          <Sparkles className="w-3.5 h-3.5 text-smt-gold" />
          <span className="font-bold text-[10px] text-white tracking-wider uppercase">{boardType}</span>
        </div>
      </div>

      {/* Hotel Description Body */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Location badge */}
        <div className="flex items-center space-x-1 text-smt-blue font-bold text-xs uppercase tracking-widest mb-2.5">
          <MapPin className="w-3.5 h-3.5" />
          <span>{location}</span>
        </div>

        {/* Hotel Name */}
        <h3 className="font-black text-lg text-smt-navy line-clamp-1 mb-2 tracking-tight group-hover:text-smt-blue transition-colors">
          {name}
        </h3>
        
        <p className="text-gray-500 text-xs leading-relaxed mb-5 line-clamp-2">
          Experience world-class leisure and premium dining at this breathtaking resort in {location}, exclusively curated for SMT Travel VIP customers.
        </p>

        {/* Pricing Segment */}
        <div className="mt-auto pt-4 border-t border-smt-navy/5 flex justify-between items-center">
          <div className="flex flex-col">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
              {hasSelectedDates ? "Average Nightly Rate" : "Starting DBL Rate"}
            </span>
            <div className="flex items-baseline space-x-1">
              <span className="font-black text-xl text-smt-navy">{displayPrice.toLocaleString()}</span>
              <span className="font-bold text-xs text-gray-500">EGP</span>
              <span className="text-[10px] text-gray-400 font-medium">/ night</span>
            </div>
            {hasSelectedDates && nightsCount > 1 && (
              <span className="text-[9px] text-smt-blue font-extrabold mt-0.5">
                Total: {(pricing?.totalPrice || 0).toLocaleString()} EGP (for {nightsCount} nights)
              </span>
            )}
          </div>

          {/* Luxury CTA Button */}
          <Link 
            href={`/trips/${id}`}
            className="bg-smt-gradient hover:bg-gold-gradient text-white hover:text-smt-navy px-4.5 py-2.5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all duration-300 flex items-center space-x-1 shadow-sm border border-smt-navy/20 group"
          >
            <span>Details</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
