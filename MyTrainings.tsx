import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, MapPin, ArrowLeft, Download, ExternalLink, AlertCircle, CheckCircle2, History as HistoryIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../lib/LanguageContext';
import { Booking, Training, TrainingSlot } from '../types';
import { TRAININGS } from './Trainings';
import { SLOTS } from './TrainingSlots';
import { cn } from '../lib/utils';

export default function MyTrainings() {
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState<Booking[]>([]);

  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('myBookings') || '[]');
    setBookings(saved);
  }, []);

  const getTraining = (id: string) => TRAININGS.find(t => t.id === id);
  const getSlot = (id: string) => SLOTS.find(s => s.id === id);

  const upcoming = bookings.filter(b => b.status === 'confirmed' || b.status === 'pending');
  const history = bookings.filter(b => b.status === 'completed' || b.status === 'cancelled');

  const handleModify = (booking: Booking) => {
    navigate(`/trainings/${booking.trainingId}/slots`, { 
      state: { isModifying: true, bookingId: booking.id } 
    });
  };

  return (
    <div className="pb-24 min-h-screen bg-slate-50">
      {/* Header */}
      <div className="p-6 bg-white border-b border-slate-100 sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 rounded-full bg-secondary">
            <ArrowLeft size={20} className={language === 'ar' ? "rotate-180" : ""} />
          </button>
          <h2 className="font-serif text-2xl text-slate-800">{t('myTrainings')}</h2>
        </div>
      </div>

      <div className="p-6 space-y-8">
        {/* Upcoming */}
        <section className="space-y-4">
          <h3 className="font-serif text-xl text-slate-800 flex items-center gap-2">
            <Calendar className="text-primary" size={20} />
            {t('upcomingTrainings')}
          </h3>
          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {upcoming.length > 0 ? (
                upcoming.map((booking) => {
                  const training = getTraining(booking.trainingId);
                  const slot = getSlot(booking.slotId);
                  if (!training || !slot) return null;

                  return (
                    <motion.div
                      key={booking.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 space-y-4"
                    >
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <h4 className="font-bold text-slate-800">
                            {language === 'ar' ? training.name_ar : training.name_fr}
                          </h4>
                          <div className="flex items-center gap-2 text-primary font-bold text-xs">
                            <Calendar size={14} />
                            <span>
                              {new Date(slot.date).toLocaleDateString(language === 'ar' ? 'ar-MA' : 'fr-FR', { 
                                day: 'numeric', 
                                month: 'long' 
                              })} – {slot.start_time}
                            </span>
                          </div>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-green-100 text-green-600 text-[10px] font-bold uppercase">
                          {booking.status === 'confirmed' ? t('statusConfirmed') : t('statusPending')}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-slate-500">
                        <MapPin size={16} className="text-slate-300" />
                        <span className="truncate">{slot.location}</span>
                      </div>

                      <div className="flex gap-2 pt-2">
                        <button 
                          onClick={() => setSelectedBooking(booking)}
                          className="flex-1 py-2 rounded-xl bg-secondary text-slate-600 font-bold text-xs hover:bg-slate-200 transition-colors"
                        >
                          {t('viewTicket')}
                        </button>
                        <button 
                          onClick={() => handleModify(booking)}
                          className="flex-1 py-2 rounded-xl bg-secondary text-slate-600 font-bold text-xs hover:bg-slate-200 transition-colors"
                        >
                          {t('modify')}
                        </button>
                      </div>
                    </motion.div>
                  );
                })
              ) : (
                <div className="text-center py-12 bg-white rounded-3xl border border-dashed border-slate-200 space-y-2">
                  <AlertCircle className="mx-auto text-slate-200" size={40} />
                  <p className="text-slate-400 text-sm">{t('noEvents')}</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* History */}
        <section className="space-y-4">
          <h3 className="font-serif text-xl text-slate-800 flex items-center gap-2">
            <HistoryIcon className="text-slate-400" size={20} />
            {t('trainingHistory')}
          </h3>
          <div className="space-y-4">
            {history.length > 0 ? (
              history.map((booking) => {
                const training = getTraining(booking.trainingId);
                const slot = getSlot(booking.slotId);
                if (!training || !slot) return null;

                return (
                  <div key={booking.id} className="bg-white/60 rounded-3xl p-6 border border-slate-100 space-y-4 opacity-70">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <h4 className="font-bold text-slate-800">
                          {language === 'ar' ? training.name_ar : training.name_fr}
                        </h4>
                        <p className="text-xs text-slate-400">
                          {new Date(slot.date).toLocaleDateString(language === 'ar' ? 'ar-MA' : 'fr-FR', { 
                            day: 'numeric', 
                            month: 'long',
                            year: 'numeric'
                          })}
                        </p>
                      </div>
                      <CheckCircle2 size={20} className="text-green-500" />
                    </div>
                    <button className="w-full py-3 rounded-2xl border-2 border-slate-100 text-slate-600 font-bold text-xs flex items-center justify-center gap-2 hover:bg-white transition-colors">
                      <Download size={16} />
                      {t('downloadCertificate')}
                    </button>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-8">
                <p className="text-slate-300 text-xs italic">{t('noTrainingHistory')}</p>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Ticket Modal */}
      <AnimatePresence>
        {selectedBooking && (() => {
          const training = getTraining(selectedBooking.trainingId);
          const slot = getSlot(selectedBooking.slotId);
          if (!training || !slot) return null;

          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm p-6 flex items-center justify-center"
              onClick={() => setSelectedBooking(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="w-full max-w-sm bg-white rounded-[2.5rem] shadow-2xl relative overflow-hidden"
                onClick={e => e.stopPropagation()}
              >
                <div className="bg-primary p-8 text-white text-center space-y-2 relative">
                  <button 
                    onClick={() => setSelectedBooking(null)}
                    className="absolute top-4 right-4 p-1 rounded-full bg-white/20 text-white"
                  >
                    <X size={16} />
                  </button>
                  <h2 className="font-serif text-2xl font-bold">{t('trainingTicket')}</h2>
                  <p className="text-xs text-white/70 uppercase tracking-widest">#{selectedBooking.id}</p>
                </div>

                <div className="p-8 space-y-6">
                  <div className="space-y-1 text-center">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{t('training')}</p>
                    <p className="font-bold text-slate-800 leading-tight text-lg">
                      {language === 'ar' ? training.name_ar : training.name_fr}
                    </p>
                  </div>

                  <hr className="border-dashed border-slate-100" />

                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{t('date')}</p>
                      <div className="flex items-center gap-2 text-primary">
                        <Calendar size={14} />
                        <p className="text-sm font-bold text-slate-700">
                          {new Date(slot.date).toLocaleDateString(language === 'ar' ? 'ar-MA' : 'fr-FR', { day: 'numeric', month: 'short' })}
                        </p>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{t('hour')}</p>
                      <div className="flex items-center gap-2 text-primary">
                        <Clock size={14} />
                        <p className="text-sm font-bold text-slate-700">{slot.start_time}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{t('location')}</p>
                    <div className="flex items-center gap-2 text-primary">
                      <MapPin size={14} />
                      <p className="text-sm font-bold text-slate-700">{slot.location}</p>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-dashed border-slate-200 flex flex-col items-center space-y-4">
                    <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                      {/* Fake QR Code */}
                      <div className="w-40 h-40 bg-white p-3 border border-slate-200 rounded-2xl flex items-center justify-center relative">
                        <div className="grid grid-cols-5 gap-1.5 w-full h-full opacity-10">
                          {Array.from({ length: 25 }).map((_, i) => (
                            <div key={i} className={cn("rounded-sm", (i * 7) % 3 === 0 ? "bg-black" : "bg-transparent")} />
                          ))}
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center opacity-30">
                          <CheckCircle2 size={64} className="text-primary" />
                        </div>
                      </div>
                    </div>
                    <button 
                      className="w-full py-4 rounded-2xl bg-secondary text-slate-600 font-bold text-sm flex items-center justify-center gap-2 hover:bg-slate-200 transition-colors"
                    >
                      <Download size={18} />
                      {t('downloadTicket')}
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </div>
  );
}

function X({ size, className }: { size?: number, className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size || 24} 
      height={size || 24} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
    </svg>
  );
}
