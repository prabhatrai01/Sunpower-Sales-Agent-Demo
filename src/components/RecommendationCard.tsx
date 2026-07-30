import React from 'react';
import { RecommendationItem } from '../types';
import { getProductByName } from '../data/products';
import { CheckCircle2, Zap, ArrowRight, Star, Shield, Battery, Sun } from 'lucide-react';

interface RecommendationCardProps {
  item: RecommendationItem;
  onSelectQuote?: (productName: string) => void;
}

export const RecommendationCard: React.FC<RecommendationCardProps> = ({
  item,
  onSelectQuote,
}) => {
  const fullProduct = getProductByName(item.productName);

  return (
    <div
      className={`relative rounded-2xl border transition-all duration-300 p-5 ${
        item.isPrimary
          ? 'bg-gradient-to-br from-white via-slate-50 to-[#003B8E]/5 border-[#003B8E] shadow-md ring-2 ring-[#003B8E]/20'
          : 'bg-white border-slate-200 shadow-xs hover:border-[#003B8E]/40'
      }`}
    >
      {/* Badge Top */}
      <div className="flex items-center justify-between mb-3">
        <span
          className={`px-3 py-1 rounded-full text-xs font-bold tracking-wide flex items-center space-x-1 ${
            item.isPrimary
              ? 'bg-[#003B8E] text-white'
              : 'bg-slate-100 text-slate-700 border border-slate-200'
          }`}
        >
          {item.isPrimary ? (
            <>
              <Star className="w-3.5 h-3.5 text-[#F7941D] fill-[#F7941D]" />
              <span>RECOMMENDED BEST FIT</span>
            </>
          ) : (
            <>
              <Zap className="w-3.5 h-3.5 text-[#F7941D]" />
              <span>ALTERNATIVE OPTION</span>
            </>
          )}
        </span>

        {fullProduct?.category && (
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider bg-slate-100 px-2.5 py-0.5 rounded-md">
            {fullProduct.category}
          </span>
        )}
      </div>

      {/* Product Title & Tagline */}
      <div className="mb-3">
        <h3 className="text-xl font-extrabold text-[#003B8E] flex items-center space-x-2">
          <span>{item.productName}</span>
          {fullProduct && (
            <span className="text-xs font-normal text-slate-500">
              ({fullProduct.tagline})
            </span>
          )}
        </h3>
        <p className="text-xs font-semibold text-[#F7941D] mt-0.5">
          Best For: {item.bestFor}
        </p>
      </div>

      {/* Why Recommended */}
      <div className="mb-4 bg-slate-50 border border-slate-200/80 rounded-xl p-3 text-xs text-slate-700 leading-relaxed">
        <span className="font-bold text-[#003B8E] block mb-1 flex items-center space-x-1">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 inline" />
          <span>Why Recommended for You:</span>
        </span>
        {item.whyRecommended}
      </div>

      {/* Verified Product Capabilities List */}
      {fullProduct?.capabilities && fullProduct.capabilities.length > 0 && (
        <div className="mb-4">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center space-x-1">
            <Shield className="w-3 h-3 text-[#003B8E]" />
            <span>Verified System Features</span>
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {fullProduct.capabilities.slice(0, 4).map((cap, idx) => (
              <div
                key={idx}
                className="flex items-center space-x-1.5 text-xs text-slate-600 bg-white border border-slate-200/60 rounded-md px-2 py-1"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[#F7941D]"></div>
                <span className="truncate">{cap}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action CTA */}
      <div className="mt-2 pt-3 border-t border-slate-100 flex items-center justify-between">
        <div className="text-[11px] text-slate-400 font-medium flex items-center space-x-1">
          <Battery className="w-3.5 h-3.5 text-slate-400" />
          <span>Sunpower Verified Specification</span>
        </div>

        <button
          onClick={() => onSelectQuote?.(item.productName)}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 shadow-xs ${
            item.isPrimary
              ? 'bg-[#003B8E] hover:bg-[#002f73] text-white'
              : 'bg-[#F7941D] hover:bg-[#e08212] text-white'
          }`}
        >
          <span>Get Official Quote</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
