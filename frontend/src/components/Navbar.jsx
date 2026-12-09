import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sparkles, ShoppingBag, Shirt, Layers } from 'lucide-react';
import { useTryOn } from '../context/TryOnContext';

export default function Navbar() {
  const location = useLocation();
  const { cart } = useTryOn();
  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E8E2D5] bg-[#FAF8F5]/90 backdrop-blur-md transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Luxury Fashion Brand Logo: TrueFit */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-[#1A1817] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300">
            <Sparkles className="w-5 h-5 text-[#C59B27]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif text-3xl font-bold tracking-tight text-[#1A1817]">
                TrueFit
              </span>
              <span className="text-[9px] font-black tracking-widest uppercase bg-[#F4EFE6] text-[#8C6D3F] px-2 py-0.5 rounded-full border border-[#E8E2D5]">
                AI FASHION
              </span>
            </div>
            <p className="text-[9px] text-[#6E675F] font-medium tracking-widest uppercase">Virtual Fitting Studio</p>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-2 bg-[#F4EFE6] p-1.5 rounded-full border border-[#E8E2D5]">
          <Link
            to="/"
            className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold transition-all duration-200 ${
              location.pathname === '/' 
                ? 'bg-[#1A1817] text-white shadow-md' 
                : 'text-[#57524A] hover:text-[#1A1817] hover:bg-white/60'
            }`}
          >
            <Shirt className="w-3.5 h-3.5" /> Garment Catalog
          </Link>

          <Link
            to="/capture"
            className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold transition-all duration-200 ${
              location.pathname.startsWith('/capture') || location.pathname.startsWith('/fitting') || location.pathname.startsWith('/result')
                ? 'bg-[#1A1817] text-white shadow-md' 
                : 'text-[#57524A] hover:text-[#1A1817] hover:bg-white/60'
            }`}
          >
            <Layers className="w-3.5 h-3.5" /> Try-On Studio
          </Link>
        </nav>

        {/* Bag */}
        <div className="flex items-center gap-3">
          {/* Bag Button */}
          <Link
            to="/checkout"
            className="relative flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#E8E2D5] text-[#1A1817] hover:border-[#1A1817] transition-all duration-200 shadow-sm"
          >
            <ShoppingBag className="w-4 h-4 text-[#8C6D3F]" />
            <span className="text-xs font-bold hidden sm:inline">Bag</span>
            {totalCartItems > 0 && (
              <span className="flex items-center justify-center bg-[#1A1817] text-white text-[11px] font-bold w-5 h-5 rounded-full shadow-sm">
                {totalCartItems}
              </span>
            )}
          </Link>
        </div>

      </div>
    </header>
  );
}
