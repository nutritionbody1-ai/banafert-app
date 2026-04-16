import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Calendar, Clock, MapPin, User, Users, ArrowLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../lib/LanguageContext';
import { TrainingSlot, Training } from '../types';
import { TRAININGS } from './Trainings';

export const SLOTS: TrainingSlot[] = [
  {
    id: "slot-001",
    trainingId: "FORM-BASE",
    date: "2026-05-15",
    start_time: "09:00",
    end_time: "11:00",
    location: "Marrakech - Cité d'Innovation",
    location_url: "https://maps.google.com/?q=Cité+Innovation+Marrakech",
    max_participants: 20,
    registered: 8,
    available: 12,
    trainer: "Mohamed Sfisi",
    price: 0
  },
  {
    id: "slot-002",
    trainingId: "FORM-BASE",
    date: "2026-05-20",
    start_time: "14:00",
    end_time: "16:00",
    location: "Casablanca - AgriTech Center",
    location_url: "https://maps.google.com/?q=AgriTech+Center+Casablanca",
    max_participants: 20,
    registered: 3,
    available: 17,
    trainer: "Mohamed Sfisi",
    price: 0
  },
  {
    id: "slot-003",
    trainingId: "FORM-SOL",
    date: "2026-05-22",
    start_time: "09:00",
    end_time: "12:00",
    location: "Marrakech - Cité d'Innovation",
    location_url: "https://maps.google.com/?q=Cité+Innovation+Marrakech",
    max_participants: 15,
    registered: 5,
    available: 10,
    trainer: "Mohamed Sfisi",
    price: 150
  },
  {
    id: "slot-004",
    trainingId: "FORM-IRRIG",
    date: "2026-05-25",
    start_time: "10:00",
    end_time: "12:00",
    location: "Agadir - Complexe Agricole",
    location_url: "https://maps.google.com/?q=Complexe+Agricole+Agadir",
    max_participants: 15,
    registered: 2,
    available: 13,
    trainer: "Mohamed Sfisi",
    price: 120
  },
  {
    id: "slot-005",
    trainingId: "FORM-CIRCUL",
    date: "2026-05-28",
    start_time: "09:00",
    end_time: "13:00",
    location: "Marrakech - Cité d'Innovation",
    location_url: "https://maps.google.com/?q=Cité+Innovation+Marrakech",
    max_participants: 25,
    registered: 12,
    available: 13,
    trainer: "Mohamed Sfisi",
    price: 200
  },
  {
    id: "slot-006",
    trainingId: "FORM-PREMIUM",
    date: "2026-06-05",
    start_time: "09:00",
    end_time: "17:00",
    location: "Marrakech - Cité d'Innovation",
    location_url: "https://maps.google.com/?q=Cité+Innovation+Marrakech",
    max_participants: 10,
    registered: 4,
    available: 6,
    trainer: "Mohamed Sfisi",
    price: 500
  }
];

export default function TrainingSlots() {
  const { id } = useParams<{ id: string }>();
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const [training, setTraining] = useState<Training | null>(null);
  const [slots, setSlots] = useState<TrainingSlot[]>([]);

  useEffect(() => {
    const foundTraining = TRAININGS.find(t => t.id === id);
    if (foundTraining) {
      setTraining(foundTraining);
      setSlots(SLOTS.filter(s => s.trainingId === id));
    } else {
      navigate('/trainings');
    }
  }, [id, navigate]);

  if (!training) return null;

  return (
    <div className="pb-24 min-h-screen bg-slate-50">
      {/* Header */}
      <div className="p-6 bg-white border-b border-slate-100 sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 rounded-full bg-secondary">
            <ArrowLeft size={20} className={language === 'ar' ? "rotate-180" : ""} />
          </button>
          <div>
            <h2 className="font-serif text-2xl text-slate-800">{t('availableSlots')}</h2>
            <p className="text-xs text-slate-400">
              {language === 'ar' ? training.name_ar : training.name_fr}
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        <div className="space-y-4">
          {slots.map((slot, index) => (
            <motion.div
              key={slot.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-primary">
                  <Calendar size={20} />
                  <span className="font-bold">
                    {new Date(slot.date).toLocaleDateString(language === 'ar' ? 'ar-MA' : 'fr-FR', { 
                      weekday: 'long', 
                      day: 'numeric', 
                      month: 'long', 
                      year: 'numeric' 
                    })}
                  </span>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-primary">
                    {slot.price === 0 ? t('free') : `${slot.price} DH`}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Clock size={16} className="text-slate-400" />
                    <span>{slot.start_time} - {slot.end_time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <User size={16} className="text-slate-400" />
                    <span>{slot.trainer}</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Users size={16} className="text-slate-400" />
                    <span>{slot.available} / {slot.max_participants} {t('available')}</span>
                  </div>
                  <a 
                    href={slot.location_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-primary hover:underline"
                  >
                    <MapPin size={16} />
                    <span className="truncate max-w-[120px]">{slot.location}</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>

              <button 
                onClick={() => navigate(`/trainings/book/${slot.id}`)}
                className="w-full py-4 rounded-2xl bg-accent text-white font-bold shadow-lg shadow-accent/30 hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 group"
              >
                {t('reservePlace')}
                <ChevronRight size={18} className={cn("transition-transform", language === 'ar' ? "rotate-180 group-hover:-translate-x-1" : "group-hover:translate-x-1")} />
              </button>
            </motion.div>
          ))}

          {slots.length === 0 && (
            <div className="text-center py-12 space-y-4">
              <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto text-slate-300">
                <Calendar size={40} />
              </div>
              <p className="text-slate-400">{t('noEvents')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}
