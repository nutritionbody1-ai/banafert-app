import { useState, useRef, ChangeEvent, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, Upload, X, Loader2, RefreshCw, MapPin, Sprout, MessageSquare, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { analyzeSoil } from '../lib/gemini';
import { useLanguage } from '../lib/LanguageContext';
import { AnalysisMetadata } from '../types';

export default function Scan() {
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [culture, setCulture] = useState('');
  const [manualSoilType, setManualSoilType] = useState('');
  const [additionalInfo, setAdditionalInfo] = useState('');
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [region, setRegion] = useState<string>('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { t, language } = useLanguage();

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setLocation({ lat: latitude, lng: longitude });
          // Simple mock region detection for Morocco
          // In a real app, use reverse geocoding
          if (latitude > 30 && latitude < 32 && longitude > -9 && longitude < -7) {
            setRegion('Marrakech-Safi');
          } else if (latitude > 33 && latitude < 34) {
            setRegion('Casablanca-Settat');
          } else {
            setRegion('Marrakech-Safi'); // Default for demo
          }
        },
        (error) => console.error("Geolocation error:", error)
      );
    }
  }, []);

  const getSeason = () => {
    const month = new Date().getMonth();
    if (month >= 2 && month <= 4) return 'printemps';
    if (month >= 5 && month <= 7) return 'été';
    if (month >= 8 && month <= 10) return 'automne';
    return 'hiver';
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!image) return;
    setIsAnalyzing(true);
    
    const metadata: AnalysisMetadata = {
      latitude: location?.lat,
      longitude: location?.lng,
      region: region,
      culture: culture,
      season: getSeason(),
      additionalInfo: additionalInfo,
      manualSoilType: manualSoilType,
      language: language
    };

    try {
      const result = await analyzeSoil(image, metadata);
      localStorage.setItem('lastAnalysis', JSON.stringify(result));
      navigate('/results');
    } catch (error) {
      console.error('Analysis failed:', error);
      alert(t('analysisError'));
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="p-6 pb-24 h-full flex flex-col space-y-6 overflow-y-auto">
      <div className="flex items-center justify-between">
        <h2 className="font-serif text-2xl text-slate-800">{t('soilAnalysis')}</h2>
        <button onClick={() => navigate(-1)} className="p-2 rounded-full bg-secondary">
          <X size={20} />
        </button>
      </div>

      <div className="flex flex-col items-center justify-center space-y-6">
        <AnimatePresence mode="wait">
          {!image ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full aspect-square rounded-3xl border-4 border-dashed border-slate-200 flex flex-col items-center justify-center p-8 text-center space-y-4 bg-slate-50"
            >
              <div className="p-6 bg-white rounded-full shadow-sm text-slate-400">
                <Camera size={48} />
              </div>
              <div className="space-y-1">
                <p className="font-bold text-slate-700">{t('takeSoilPhoto')}</p>
                <p className="text-xs text-slate-400">{t('lightingAdvice')}</p>
              </div>
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="bg-primary text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform"
              >
                {t('openCamera')}
              </button>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                accept="image/*" 
                capture="environment"
                className="hidden" 
              />
            </motion.div>
          ) : (
            <motion.div
              key="preview"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full space-y-6"
            >
              <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <img src={image} alt="Soil preview" className="w-full h-full object-cover" />
                <button 
                  onClick={() => setImage(null)}
                  className="absolute top-4 right-4 p-2 bg-black/50 text-white rounded-full backdrop-blur-md"
                >
                  <RefreshCw size={20} />
                </button>
              </div>

              {/* Metadata Form */}
              <div className="space-y-4 p-6 rounded-3xl bg-secondary/30 border border-secondary">
                <div className="space-y-1">
                  <label className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase ml-1">
                    <Sprout size={12} />
                    {t('culture')}
                  </label>
                  <select 
                    value={culture}
                    onChange={(e) => setCulture(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white border-none text-sm focus:ring-2 focus:ring-primary/20 appearance-none"
                  >
                    <option value="">{t('selectCulture')}</option>
                    <option value="tomate">{t('crops.tomate')}</option>
                    <option value="ble">{t('crops.ble')}</option>
                    <option value="olivier">{t('crops.olivier')}</option>
                    <option value="agrumes">{t('crops.agrumes')}</option>
                    <option value="maraichage">{t('crops.maraichage')}</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase ml-1">
                    <Layers size={12} />
                    {t('manualSoilType')}
                  </label>
                  <select 
                    value={manualSoilType}
                    onChange={(e) => setManualSoilType(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white border-none text-sm focus:ring-2 focus:ring-primary/20 appearance-none"
                  >
                    <option value="">{t('autoDetect')}</option>
                    <option value="Sableux">{t('soilTypes.sableux')}</option>
                    <option value="Limoneux">{t('soilTypes.limoneux')}</option>
                    <option value="Argileux">{t('soilTypes.argileux')}</option>
                    <option value="Calcaire">{t('soilTypes.calcaire')}</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase ml-1">
                    <MessageSquare size={12} />
                    {t('additionalInfo')}
                  </label>
                  <textarea 
                    value={additionalInfo}
                    onChange={(e) => setAdditionalInfo(e.target.value)}
                    placeholder={language === 'ar' ? 'أدخل ملاحظاتك هنا...' : 'Entrez vos observations ici...'}
                    className="w-full px-4 py-3 rounded-xl bg-white border-none text-sm focus:ring-2 focus:ring-primary/20 h-20 resize-none"
                  />
                </div>

                {location && (
                  <div className="flex items-center gap-2 text-[10px] font-bold text-primary uppercase">
                    <MapPin size={12} />
                    {region || 'Localisation détectée'}
                  </div>
                )}
              </div>

              <button
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className="w-full bg-primary text-white py-4 rounded-2xl font-bold text-lg shadow-xl shadow-primary/30 flex items-center justify-center gap-3 disabled:opacity-70"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="animate-spin" />
                    {t('analyzing')}
                  </>
                ) : (
                  <>
                    <Upload size={20} />
                    {t('startDiagnostic')}
                  </>
                )}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-4 bg-secondary/50 rounded-2xl border border-secondary text-center">
        <p className="text-xs text-slate-500 italic">
          "{t('aiAdvice')}"
        </p>
      </div>
    </div>
  );
}
