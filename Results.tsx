import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Share2, Download, Droplets, Package, Info, ArrowLeft, ShoppingCart, Calendar, Clock, CheckCircle2, ExternalLink, Search } from 'lucide-react';
import { motion } from 'motion/react';
import { SoilAnalysis } from '../types';
import { useLanguage } from '../lib/LanguageContext';

export default function Results() {
  const [analysis, setAnalysis] = useState<SoilAnalysis | null>(null);
  const navigate = useNavigate();
  const { t, language } = useLanguage();

  useEffect(() => {
    const last = localStorage.getItem('lastAnalysis');
    if (last) {
      setAnalysis(JSON.parse(last));
    } else {
      navigate('/');
    }
  }, [navigate]);

  if (!analysis) return null;

  const getFertilizationPlan = () => {
    const culture = analysis.metadata?.culture || 'maraichage';
    const totalDose = analysis.recommendations.banafertDose;

    const plans: Record<string, { timing: string; amount: string }[]> = {
      tomate: [
        { timing: t('beforePlanting'), amount: `${(totalDose * 0.6).toFixed(0)} kg/ha` },
        { timing: t('atFlowering'), amount: `${(totalDose * 0.4).toFixed(0)} kg/ha` }
      ],
      ble: [
        { timing: t('atSemis'), amount: `${totalDose.toFixed(0)} kg/ha` }
      ],
      olivier: [
        { timing: t('atAutumn'), amount: `${(totalDose * 0.5).toFixed(0)} kg/ha` },
        { timing: t('atSpring'), amount: `${(totalDose * 0.5).toFixed(0)} kg/ha` }
      ],
      agrumes: [
        { timing: t('atSpring'), amount: `${totalDose.toFixed(0)} kg/ha` }
      ],
      maraichage: [
        { timing: t('beforePlanting'), amount: `${(totalDose * 0.5).toFixed(0)} kg/ha` },
        { timing: t('atGrowth'), amount: `${(totalDose * 0.5).toFixed(0)} kg/ha` }
      ]
    };

    return plans[culture] || plans['maraichage'];
  };

  const fertPlan = getFertilizationPlan();

  const groundingChunks = analysis.groundingMetadata?.groundingChunks || [];
  const sources = groundingChunks
    .filter((chunk: any) => chunk.web?.uri)
    .map((chunk: any) => ({
      uri: chunk.web.uri,
      title: chunk.web.title || chunk.web.uri
    }));

  return (
    <div className="pb-24">
      {/* Header */}
      <div className="p-6 flex items-center justify-between sticky top-0 bg-white/80 backdrop-blur-md z-10">
        <button onClick={() => navigate('/')} className="p-2 rounded-full bg-secondary">
          <ArrowLeft size={20} className={language === 'ar' ? "rotate-180" : ""} />
        </button>
        <h2 className="font-serif text-xl text-slate-800">{t('diagnosticTitle')}</h2>
        <div className="flex gap-2">
          <button className="p-2 rounded-full bg-secondary"><Share2 size={18} /></button>
          <button className="p-2 rounded-full bg-secondary"><Download size={18} /></button>
        </div>
      </div>

      <div className="px-6 space-y-8">
        {/* Image Preview */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="aspect-video rounded-3xl overflow-hidden shadow-lg"
        >
          <img src={analysis.imageUrl} alt="Analyzed soil" className="w-full h-full object-cover" />
        </motion.div>

        {/* Key Metrics */}
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-secondary text-center space-y-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase">{t('type')}</p>
            <p className="font-serif text-sm text-slate-800">{t(`soilTypes.${analysis.soilType.toLowerCase()}`)}</p>
          </div>
          <div className="p-4 rounded-2xl bg-secondary text-center space-y-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase">{t('humidity')}</p>
            <p className="font-serif text-sm text-slate-800">{analysis.humidity}%</p>
          </div>
          <div className="p-4 rounded-2xl bg-secondary text-center space-y-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase">{t('fertility')}</p>
            <p className="font-serif text-sm text-slate-800">{analysis.fertility}</p>
          </div>
        </div>

        <hr className="border-secondary" />

        {/* Irrigation Section */}
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 text-blue-500 rounded-lg">
              <Droplets size={20} />
            </div>
            <h3 className="font-serif text-xl text-slate-800">{t('irrigation')}</h3>
          </div>
          <div className="p-6 rounded-3xl bg-blue-50/50 border border-blue-100 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">{t('recommendedQty')}</span>
              <span className="font-bold text-blue-600">{analysis.recommendations.waterDose} m³/ha</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">{t('interventionDelay')}</span>
              <span className="font-bold text-blue-600">{t('within')} {analysis.recommendations.irrigationDelay}h</span>
            </div>
          </div>
        </section>

        {/* Fertilizer Section */}
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 text-primary rounded-lg">
              <Package size={20} />
            </div>
            <h3 className="font-serif text-xl text-slate-800">BANAFERT</h3>
          </div>
          <div className="p-6 rounded-3xl bg-primary/5 border border-primary/10 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">{t('banafertDose')}</span>
              <span className="font-bold text-primary">{analysis.recommendations.banafertDose} kg/ha</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">{t('bagsCount')}</span>
              <span className="font-bold text-primary">{analysis.recommendations.bagsCount} {t('bags').toLowerCase()}</span>
            </div>
            <div className="flex justify-between items-center pt-4 border-t border-primary/10">
              <span className="text-sm font-bold text-slate-800">{t('estimatedPrice')}</span>
              <span className="text-xl font-bold text-primary">{analysis.recommendations.priceEstimate} DH</span>
            </div>
          </div>
        </section>

        {/* Advice Section */}
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-accent/10 text-accent rounded-lg">
              <Info size={20} />
            </div>
            <h3 className="font-serif text-xl text-slate-800">{t('expertAdvice')}</h3>
          </div>
          <div className="p-6 rounded-3xl bg-accent/5 border border-accent/10">
            <p className="text-slate-700 leading-relaxed italic">
              "{analysis.recommendations.advice}"
            </p>
          </div>
        </section>

        {/* Detailed Fertilization Plan */}
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 text-primary rounded-lg">
              <Calendar size={20} />
            </div>
            <h3 className="font-serif text-xl text-slate-800">{t('fertPlan')}</h3>
          </div>
          <div className="space-y-3">
            {fertPlan.map((step, index) => (
              <div key={index} className="p-4 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t('applicationTiming')}</p>
                    <p className="font-bold text-slate-800">{step.timing}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t('applicationAmount')}</p>
                  <p className="font-bold text-primary">{step.amount}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Sources & Grounding */}
        {sources.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-slate-100 text-slate-500 rounded-lg">
                <Search size={20} />
              </div>
              <h3 className="font-serif text-xl text-slate-800">{t('sources')}</h3>
            </div>
            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100 space-y-4">
              <p className="text-xs text-slate-500">{t('groundingInfo')}</p>
              <div className="space-y-2">
                {sources.map((source: any, i: number) => (
                  <a 
                    key={i} 
                    href={source.uri} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-xl bg-white border border-slate-100 hover:border-primary transition-colors group"
                  >
                    <span className="text-sm text-slate-600 font-medium truncate max-w-[200px]">{source.title}</span>
                    <ExternalLink size={14} className="text-slate-300 group-hover:text-primary" />
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Actions */}
        <div className="flex gap-4 pt-4">
          <button 
            onClick={() => navigate('/calendar')}
            className="flex-1 flex items-center justify-center gap-2 p-4 rounded-2xl border-2 border-slate-200 font-bold text-slate-700 hover:bg-slate-50 transition-colors"
          >
            <Calendar size={20} />
            {t('calendar')}
          </button>
          <button 
            onClick={() => navigate('/shop')}
            className="flex-1 flex items-center justify-center gap-2 p-4 rounded-2xl bg-accent text-white font-bold shadow-lg shadow-accent/30 hover:scale-105 transition-transform"
          >
            <ShoppingCart size={20} />
            {t('order')}
          </button>
        </div>
      </div>
    </div>
  );
}
