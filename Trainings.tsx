import { useNavigate } from 'react-router-dom';
import { GraduationCap, Clock, Users, ChevronRight, ArrowLeft, BookOpen, Microscope, Droplets, RefreshCw, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../lib/LanguageContext';
import { Training } from '../types';

export const TRAININGS: Training[] = [
  {
    id: "FORM-BASE",
    name_fr: "Initiation à BANAFERT",
    name_ar: "مقدمة إلى بانافيرت",
    duration_hours: 2,
    price: 0,
    description_fr: "Apprenez à utiliser BANAFERT sur vos cultures",
    description_ar: "تعلم كيفية استخدام بانافيرت على محاصيلك",
    prerequisites_fr: "Aucun",
    prerequisites_ar: "لا شيء",
    max_participants: 20
  },
  {
    id: "FORM-SOL",
    name_fr: "Diagnostic et analyse de sol",
    name_ar: "تشخيص وتحليل التربة",
    duration_hours: 3,
    price: 150,
    description_fr: "Apprenez à analyser votre sol et interpréter les résultats",
    description_ar: "تعلم كيفية تحليل تربتك وتفسير النتائج",
    prerequisites_fr: "Aucun",
    prerequisites_ar: "لا شيء",
    max_participants: 15
  },
  {
    id: "FORM-IRRIG",
    name_fr: "Optimisation de l'irrigation",
    name_ar: "تحسين الري",
    duration_hours: 2,
    price: 120,
    description_fr: "Optimisez l'irrigation avec BANAFERT liquide",
    description_ar: "تحسين الري باستخدام بانافيرت السائل",
    prerequisites_fr: "Avoir suivi FORM-BASE",
    prerequisites_ar: "يجب اتباع FORM-BASE",
    max_participants: 15
  },
  {
    id: "FORM-CIRCUL",
    name_fr: "Économie circulaire et compostage",
    name_ar: "الاقتصاد الدائري والسماد",
    duration_hours: 4,
    price: 200,
    description_fr: "Valorisez vos déchets organiques",
    description_ar: "ثمين نفاياتك العضوية",
    prerequisites_fr: "Aucun",
    prerequisites_ar: "لا شيء",
    max_participants: 25
  },
  {
    id: "FORM-PREMIUM",
    name_fr: "Formation complète BANAFERT",
    name_ar: "تدريب كامل بانافيرت",
    duration_hours: 14,
    price: 500,
    description_fr: "Module complet : sol, fertilisation, irrigation, économie circulaire",
    description_ar: "وحدة كاملة: التربة، التسميد، الري، الاقتصاد الدائري",
    prerequisites_fr: "Aucun",
    prerequisites_ar: "لا شيء",
    max_participants: 10
  }
];

export default function Trainings() {
  const { t, language } = useLanguage();
  const navigate = useNavigate();

  const getIcon = (id: string) => {
    switch (id) {
      case 'FORM-BASE': return <BookOpen size={24} />;
      case 'FORM-SOL': return <Microscope size={24} />;
      case 'FORM-IRRIG': return <Droplets size={24} />;
      case 'FORM-CIRCUL': return <RefreshCw size={24} />;
      case 'FORM-PREMIUM': return <Star size={24} />;
      default: return <GraduationCap size={24} />;
    }
  };

  return (
    <div className="pb-24 min-h-screen bg-slate-50">
      {/* Header */}
      <div className="p-6 bg-white border-b border-slate-100 sticky top-0 z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)} className="p-2 rounded-full bg-secondary">
              <ArrowLeft size={20} className={language === 'ar' ? "rotate-180" : ""} />
            </button>
            <div>
              <h2 className="font-serif text-2xl text-slate-800">{t('trainings')}</h2>
              <p className="text-xs text-slate-400">{t('trainingsSub')}</p>
            </div>
          </div>
          <button 
            onClick={() => navigate('/my-trainings')}
            className="p-2 rounded-xl bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
          >
            <GraduationCap size={20} />
          </button>
        </div>
      </div>

      <div className="p-6 space-y-6">
        <h3 className="font-serif text-xl text-slate-800 flex items-center gap-2">
          <GraduationCap className="text-primary" />
          {t('availableTrainings')}
        </h3>

        <div className="space-y-4">
          {TRAININGS.map((training, index) => (
            <motion.div
              key={training.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 space-y-4"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-2xl bg-primary/10 text-primary">
                    {getIcon(training.id)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">
                      {language === 'ar' ? training.name_ar : training.name_fr}
                    </h4>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase">
                        <Clock size={12} />
                        {training.duration_hours}h
                      </span>
                      <span className="w-1 h-1 rounded-full bg-slate-200" />
                      <span className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase">
                        <Users size={12} />
                        {training.max_participants} max
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className={cn(
                    "font-bold",
                    training.price === 0 ? "text-green-600" : "text-primary"
                  )}>
                    {training.price === 0 ? t('free') : `${training.price} DH`}
                  </p>
                </div>
              </div>

              <p className="text-sm text-slate-500 leading-relaxed">
                {language === 'ar' ? training.description_ar : training.description_fr}
              </p>

              <button 
                onClick={() => navigate(`/trainings/${training.id}/slots`)}
                className="w-full py-3 rounded-2xl bg-secondary text-primary font-bold text-sm flex items-center justify-center gap-2 hover:bg-primary/10 transition-colors group"
              >
                {t('viewSlots')}
                <ChevronRight size={16} className={cn("transition-transform", language === 'ar' ? "rotate-180 group-hover:-translate-x-1" : "group-hover:translate-x-1")} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}
