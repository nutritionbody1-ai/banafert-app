import { useState } from 'react';
import { Search, Filter, Calendar, MapPin, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../lib/LanguageContext';
import { cn } from '../lib/utils';

export default function History() {
  const { t, language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');

  const historyItems = [
    { id: '1', date: language === 'ar' ? '12 أبريل 2026' : '12 Avril 2026', type: t('soilTypes.argileux'), location: 'Marrakech-Safi', humidity: 35, dose: 250 },
    { id: '2', date: language === 'ar' ? '10 أبريل 2026' : '10 Avril 2026', type: t('soilTypes.sableux'), location: 'Marrakech-Safi', humidity: 15, dose: 180 },
    { id: '3', date: language === 'ar' ? '05 أبريل 2026' : '05 Avril 2026', type: t('soilTypes.argileux'), location: 'Béni Mellal', humidity: 28, dose: 220 },
    { id: '4', date: language === 'ar' ? '28 مارس 2026' : '28 Mars 2026', type: t('soilTypes.calcaire'), location: 'Agadir', humidity: 10, dose: 320 },
  ];

  return (
    <div className="p-6 space-y-8 pb-24">
      <div className="space-y-2">
        <h2 className="font-serif text-3xl text-slate-800">{t('history')}</h2>
        <p className="text-sm text-slate-500">{t('historySub')}</p>
      </div>

      {/* Search & Filter */}
      <div className="flex gap-3">
        <div className="flex-1 relative">
          <Search className={cn("absolute top-1/2 -translate-y-1/2 text-slate-400", language === 'ar' ? "right-4" : "left-4")} size={18} />
          <input 
            type="text" 
            placeholder={t('search')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={cn(
              "w-full py-3 rounded-2xl bg-secondary border-none focus:ring-2 focus:ring-primary/20 text-sm",
              language === 'ar' ? "pr-12 pl-4" : "pl-12 pr-4"
            )}
          />
        </div>
        <button className="p-3 bg-secondary rounded-2xl text-slate-600">
          <Filter size={20} />
        </button>
      </div>

      {/* History List */}
      <div className="space-y-4">
        {historyItems.map((item, i) => (
          <motion.button
            key={item.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="w-full p-5 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all flex items-center justify-between group"
          >
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-secondary overflow-hidden shrink-0">
                <img 
                  src={`https://picsum.photos/seed/${item.id}/200`} 
                  alt="Soil" 
                  className="w-full h-full object-cover opacity-80"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className={cn("space-y-1", language === 'ar' ? "text-right" : "text-left")}>
                <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase">
                  <Calendar size={10} />
                  {item.date}
                </div>
                <p className="font-serif text-lg text-slate-800">{t('soil')} {item.type}</p>
                <div className="flex items-center gap-1 text-xs text-slate-500">
                  <MapPin size={12} />
                  {item.location}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className={cn(language === 'ar' ? "text-left" : "text-right")}>
                <p className="text-sm font-bold text-primary">{item.dose} kg/ha</p>
                <p className="text-[10px] text-slate-400 uppercase font-bold">{item.humidity}% {t('humidity')}</p>
              </div>
              <ChevronRight size={20} className={cn("text-slate-300 group-hover:text-primary transition-colors", language === 'ar' && "rotate-180")} />
            </div>
          </motion.button>
        ))}
      </div>

      {/* Stats Card */}
      <div className="p-6 rounded-3xl bg-primary text-white space-y-4 shadow-xl shadow-primary/20">
        <div className="flex items-center justify-between">
          <h4 className="font-serif text-lg">{t('monthlySummary')}</h4>
          <span className="text-[10px] font-bold uppercase tracking-widest bg-white/20 px-2 py-1 rounded-md">{language === 'ar' ? 'أبريل 2026' : 'Avril 2026'}</span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <p className="text-[10px] text-white/60 uppercase font-bold">{t('analyses')}</p>
            <p className="text-2xl font-bold">12</p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] text-white/60 uppercase font-bold">{t('usedBanafert')}</p>
            <p className="text-2xl font-bold">2.4 T</p>
          </div>
        </div>
      </div>
    </div>
  );
}
