import { useState } from 'react';
import { Calculator, Sprout, MapPin, ArrowRight, Package } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../lib/LanguageContext';
import { cn } from '../lib/utils';
import { SoilType } from '../types';

const SOIL_DOSES: Record<SoilType, number> = {
  'Sableux': 175,
  'Limoneux': 225,
  'Argileux': 275,
  'Calcaire': 325
};

const CROPS = ['tomate', 'ble', 'olivier', 'agrumes', 'maraichage'];

export default function FertilizerCalculator() {
  const { t, language } = useLanguage();
  const [area, setArea] = useState<number>(1);
  const [soilType, setSoilType] = useState<SoilType>('Limoneux');
  const [culture, setCulture] = useState('tomate');
  const [result, setResult] = useState<{ dose: number; bags: number } | null>(null);

  const calculate = () => {
    const baseDose = SOIL_DOSES[soilType];
    // Simple multiplier for crops (mock logic)
    let multiplier = 1;
    if (culture === 'tomate' || culture === 'maraichage') multiplier = 1.2;
    if (culture === 'olivier') multiplier = 0.8;
    
    const totalDose = Math.round(baseDose * area * multiplier);
    const bags = Math.ceil(totalDose / 25);
    
    setResult({ dose: totalDose, bags });
  };

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-primary/10 text-primary rounded-lg">
          <Calculator size={20} />
        </div>
        <h3 className="font-serif text-xl text-slate-800">{t('calcTitle')}</h3>
      </div>

      <div className="p-6 rounded-3xl bg-white border border-slate-100 shadow-sm space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Area */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">{t('calcArea')}</label>
            <div className="relative">
              <input 
                type="number" 
                value={area}
                onChange={(e) => setArea(parseFloat(e.target.value) || 0)}
                className="w-full px-4 py-3 rounded-2xl bg-secondary border-none focus:ring-2 focus:ring-primary/20 text-sm font-bold"
                step="0.1"
                min="0.1"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">HA</span>
            </div>
          </div>

          {/* Soil Type */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">{t('calcSoil')}</label>
            <select 
              value={soilType}
              onChange={(e) => setSoilType(e.target.value as SoilType)}
              className="w-full px-4 py-3 rounded-2xl bg-secondary border-none focus:ring-2 focus:ring-primary/20 text-sm font-bold appearance-none"
            >
              <option value="Sableux">{t('soilTypes.sableux')}</option>
              <option value="Limoneux">{t('soilTypes.limoneux')}</option>
              <option value="Argileux">{t('soilTypes.argileux')}</option>
              <option value="Calcaire">{t('soilTypes.calcaire')}</option>
            </select>
          </div>

          {/* Culture */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">{t('culture')}</label>
            <select 
              value={culture}
              onChange={(e) => setCulture(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-secondary border-none focus:ring-2 focus:ring-primary/20 text-sm font-bold appearance-none"
            >
              {CROPS.map(c => (
                <option key={c} value={c}>{t(`crops.${c}`)}</option>
              ))}
            </select>
          </div>
        </div>

        <button 
          onClick={calculate}
          className="w-full py-4 rounded-2xl bg-primary text-white font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
        >
          <Calculator size={18} />
          {t('calcApply')}
        </button>

        {result && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="pt-6 border-t border-slate-100 space-y-4"
          >
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider text-center">{t('calcResult')}</p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-primary/5 border border-primary/10 text-center">
                <p className="text-2xl font-bold text-primary">{result.dose}</p>
                <p className="text-[10px] font-bold text-slate-500 uppercase">KG</p>
              </div>
              <div className="p-4 rounded-2xl bg-accent/5 border border-accent/10 text-center">
                <p className="text-2xl font-bold text-accent">{result.bags}</p>
                <p className="text-[10px] font-bold text-slate-500 uppercase">{t('bags')}</p>
              </div>
            </div>
            <p className="text-[10px] text-slate-400 italic text-center">
              {t('recommendationDisclaimer')}
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
