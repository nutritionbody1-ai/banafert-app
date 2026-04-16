import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Camera, Mic, ArrowRight, ShoppingCart } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../lib/LanguageContext';
import { cn } from '../lib/utils';
import VoiceModal from './VoiceModal';
import WeatherWidget from './WeatherWidget';
import FertilizerCalculator from './FertilizerCalculator';

export default function Dashboard() {
  const { t, language } = useLanguage();
  const [isVoiceOpen, setIsVoiceOpen] = useState(false);
  const navigate = useNavigate();

  const handleVoiceCommand = (command: string) => {
    console.log('Voice command received:', command);
    const cmd = command.toLowerCase();
    
    if (cmd.includes('analyse') || cmd.includes('حلل')) {
      navigate('/scan');
    } else if (cmd.includes('commande') || cmd.includes('طلب')) {
      // If the command is specifically "commander" or "طلب", we initiate the order
      const shouldAutoOrder = cmd.includes('commander') || cmd.includes('طلب');
      navigate('/shop', { state: { autoOrder: shouldAutoOrder } });
    }
  };

  return (
    <div className="p-6 space-y-8">
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-primary p-8 text-white shadow-lg"
      >
        <div className="relative z-10 space-y-4">
          <h2 className={language === 'ar' ? "font-sans text-3xl leading-tight" : "font-serif text-3xl leading-tight"}>
            {t('slogan')}
          </h2>
          <p className="text-white/80 text-sm max-w-[200px]">{t('subSlogan')}</p>
          <Link 
            to="/scan"
            className="inline-flex items-center gap-2 bg-white text-primary px-6 py-3 rounded-full font-bold text-sm hover:bg-secondary transition-colors"
          >
            <Camera size={18} />
            {t('takePhoto')}
          </Link>
        </div>
        {/* Abstract background shape */}
        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
      </motion.div>

      {/* Weather Widget */}
      <WeatherWidget />

      {/* Fertilizer Calculator */}
      <FertilizerCalculator />

      {/* Voice Section */}
      <div className="space-y-4">
        <h3 className="font-serif text-xl text-slate-800">{t('orSpeak')}</h3>
        <button 
          onClick={() => setIsVoiceOpen(true)}
          className="w-full flex items-center justify-between p-4 rounded-2xl border-2 border-dashed border-slate-200 hover:border-primary hover:bg-primary/5 transition-all group"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-secondary rounded-xl group-hover:bg-primary group-hover:text-white transition-colors">
              <Mic size={24} />
            </div>
            <div className="text-left">
              <p className="font-bold text-slate-700">{t('voiceCommand')}</p>
              <p className="text-xs text-slate-400">{t('darijaOrFrench')}</p>
            </div>
          </div>
          <ArrowRight size={20} className={cn("text-slate-300 group-hover:text-primary", language === 'ar' && "rotate-180")} />
        </button>
      </div>

      <VoiceModal 
        isOpen={isVoiceOpen} 
        onClose={() => setIsVoiceOpen(false)} 
        onCommand={handleVoiceCommand} 
      />

      {/* Recent Analyses */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-xl text-slate-800">{t('recentAnalyses')}</h3>
          <Link to="/history" className="text-xs font-bold text-primary uppercase tracking-wider">{t('viewAll')}</Link>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {[
            { date: '12/04/2026', type: t('soilTypes.argileux'), dose: '250 kg/ha' },
            { date: '10/04/2026', type: t('soilTypes.sableux'), dose: '180 kg/ha' },
          ].map((item, i) => (
            <div key={i} className="min-w-[160px] p-4 rounded-2xl bg-secondary border border-slate-100 space-y-2">
              <p className="text-[10px] font-bold text-slate-400 uppercase">{item.date}</p>
              <p className="font-serif text-lg text-slate-800">{t('soil')} {item.type}</p>
              <p className="text-sm font-bold text-primary">{item.dose}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Shop Preview */}
      <div className="rounded-3xl bg-accent/10 p-6 flex items-center justify-between border border-accent/20">
        <div className="space-y-1">
          <p className="text-xs font-bold text-accent uppercase tracking-widest">{t('shop')}</p>
          <h3 className="font-serif text-lg text-slate-800">{t('orderBanafert')}</h3>
          <p className="text-sm text-slate-600">{t('pricePerBag')}</p>
        </div>
        <Link to="/shop" className="p-4 bg-accent text-white rounded-2xl shadow-lg shadow-accent/30 hover:scale-105 transition-transform">
          <ShoppingCart size={24} />
        </Link>
      </div>
    </div>
  );
}
