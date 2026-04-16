import { useState, useEffect } from 'react';
import { Cloud, Sun, CloudRain, Wind, Droplets, Thermometer, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../lib/LanguageContext';
import { cn } from '../lib/utils';

interface WeatherData {
  temp: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  feelsLike: number;
  location: string;
}

export default function WeatherWidget() {
  const { t, language } = useLanguage();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call to OpenWeatherMap or similar
    const fetchWeather = async () => {
      setLoading(true);
      try {
        // In a real app, we would use navigator.geolocation.getCurrentPosition
        // and then fetch from an API like:
        // const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`);
        
        // Mocking the response for Marrakech area
        setTimeout(() => {
          setWeather({
            temp: 28,
            condition: 'Sunny',
            humidity: 32,
            windSpeed: 12,
            feelsLike: 30,
            location: language === 'ar' ? 'مراكش' : 'Marrakech'
          });
          setLoading(false);
        }, 1500);
      } catch (error) {
        console.error("Error fetching weather:", error);
        setLoading(false);
      }
    };

    fetchWeather();
  }, [language]);

  if (loading) {
    return (
      <div className="w-full h-40 rounded-3xl bg-secondary/30 animate-pulse flex items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <Cloud className="text-slate-300 animate-bounce" size={32} />
          <span className="text-xs text-slate-400 font-bold uppercase tracking-widest">{t('analyzing')}</span>
        </div>
      </div>
    );
  }

  if (!weather) return null;

  const getAdvice = () => {
    if (weather.windSpeed > 20) return t('weatherAdviceBad');
    if (weather.condition === 'Rain') return t('weatherAdviceRain');
    return t('weatherAdviceGood');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-slate-900 to-slate-800 p-6 text-white shadow-xl"
    >
      {/* Background Decoration */}
      <div className="absolute -right-4 -top-4 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute -left-4 -bottom-4 w-24 h-24 bg-accent/10 rounded-full blur-2xl" />

      <div className="relative z-10 space-y-6">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <h3 className="font-serif text-xl">{t('weatherTitle')}</h3>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{weather.location}</p>
          </div>
          <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10">
            {weather.temp > 25 ? <Sun className="text-yellow-400" size={24} /> : <Cloud className="text-blue-300" size={24} />}
          </div>
        </div>

        {/* Main Stats */}
        <div className="flex items-end justify-between">
          <div className="flex items-baseline gap-1">
            <span className="text-5xl font-bold tracking-tighter">{weather.temp}</span>
            <span className="text-2xl font-light text-slate-400">°C</span>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-2">
            <div className="flex items-center gap-2">
              <Droplets size={14} className="text-blue-400" />
              <div className="flex flex-col">
                <span className="text-[8px] text-slate-500 uppercase font-bold">{t('humidity')}</span>
                <span className="text-xs font-bold">{weather.humidity}%</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Wind size={14} className="text-slate-400" />
              <div className="flex flex-col">
                <span className="text-[8px] text-slate-500 uppercase font-bold">{t('wind')}</span>
                <span className="text-xs font-bold">{weather.windSpeed} km/h</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Thermometer size={14} className="text-accent" />
              <div className="flex flex-col">
                <span className="text-[8px] text-slate-500 uppercase font-bold">{t('feelsLike')}</span>
                <span className="text-xs font-bold">{weather.feelsLike}°C</span>
              </div>
            </div>
          </div>
        </div>

        {/* Advice Banner */}
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex gap-3 items-start">
          <div className="p-1.5 rounded-lg bg-primary/20 text-primary shrink-0">
            <Info size={14} />
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-primary uppercase tracking-wider">{t('weatherAdvice')}</p>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              {getAdvice()}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
