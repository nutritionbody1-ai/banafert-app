import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { Calendar, Clock, MapPin, User, ArrowLeft, Check, CreditCard, Wallet, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../lib/LanguageContext';
import { useUser } from '../lib/UserContext';
import { TrainingSlot, Training, Booking } from '../types';
import { SLOTS } from './TrainingSlots';
import { TRAININGS } from './Trainings';
import { cn } from '../lib/utils';

export default function BookingForm() {
  const { slotId } = useParams<{ slotId: string }>();
  const { t, language } = useLanguage();
  const { profile } = useUser();
  const navigate = useNavigate();
  const location = useLocation();
  const isModifying = location.state?.isModifying;
  const existingId = location.state?.bookingId;
  
  const [slot, setSlot] = useState<TrainingSlot | null>(null);
  const [training, setTraining] = useState<Training | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'online' | 'on_site'>('on_site');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [bookingId, setBookingId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    fullName: profile.fullName || '',
    phone: profile.phone || '',
    email: profile.email || '',
    cooperative: ''
  });

  useEffect(() => {
    const foundSlot = SLOTS.find(s => s.id === slotId);
    if (foundSlot) {
      setSlot(foundSlot);
      const foundTraining = TRAININGS.find(tr => tr.id === foundSlot.trainingId);
      if (foundTraining) setTraining(foundTraining);
    } else {
      navigate('/trainings');
    }
  }, [slotId, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const id = isModifying ? existingId : `booking-${Math.floor(Math.random() * 1000)}`;
    setBookingId(id);

    // Mock booking creation
    const newBooking: Booking = {
      id: id,
      userId: 'user123',
      slotId: slot!.id,
      trainingId: training!.id,
      status: 'confirmed',
      booking_date: new Date().toISOString(),
      participant: {
        full_name: formData.fullName,
        phone: formData.phone,
        email: formData.email,
        cooperative: formData.cooperative
      },
      payment: {
        method: paymentMethod,
        amount: slot!.price,
        status: paymentMethod === 'online' ? 'paid' : 'pending'
      },
      notes: notes,
      certificate_generated: false
    };

    // Save to local storage for demo
    let bookings = JSON.parse(localStorage.getItem('myBookings') || '[]');
    if (isModifying) {
      bookings = bookings.map((b: Booking) => b.id === id ? newBooking : b);
    } else {
      bookings = [newBooking, ...bookings];
    }
    localStorage.setItem('myBookings', JSON.stringify(bookings));

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  if (!slot || !training) return null;

  if (isSuccess) {
    return (
      <div className="pb-24 min-h-screen bg-slate-50 flex flex-col">
        {/* Header */}
        <div className="p-6 bg-white border-b border-slate-100 sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/trainings')} className="p-2 rounded-full bg-secondary">
              <ArrowLeft size={20} className={language === 'ar' ? "rotate-180" : ""} />
            </button>
            <h2 className="font-serif text-2xl text-slate-800">{t('booking')}</h2>
          </div>
        </div>

        <div className="p-6 flex flex-col items-center justify-center flex-1 space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-sm bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-slate-100"
          >
          <div className="bg-primary p-8 text-white text-center space-y-2 relative">
            <div className="absolute -bottom-4 left-0 right-0 flex justify-center">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-primary shadow-lg">
                <Check size={20} />
              </div>
            </div>
            <h2 className="font-serif text-2xl font-bold">{t('bookingSuccess')}</h2>
            <p className="text-xs text-white/70 uppercase tracking-widest">{t('trainingTicket')}</p>
          </div>

          <div className="p-8 pt-10 space-y-6">
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{t('trainings')}</p>
              <p className="font-bold text-slate-800 leading-tight">
                {language === 'ar' ? training.name_ar : training.name_fr}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{t('date')}</p>
                <p className="text-sm font-bold text-slate-700">
                  {new Date(slot.date).toLocaleDateString(language === 'ar' ? 'ar-MA' : 'fr-FR', { day: 'numeric', month: 'short' })}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{t('hour')}</p>
                <p className="text-sm font-bold text-slate-700">{slot.start_time}</p>
              </div>
            </div>

            <div className="space-y-1">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{t('location')}</p>
              <p className="text-sm font-bold text-slate-700">{slot.location}</p>
            </div>

            <div className="pt-6 border-t border-dashed border-slate-200 flex flex-col items-center space-y-4">
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                {/* Mock QR Code */}
                <div className="w-32 h-32 bg-white p-2 border border-slate-200 rounded-lg flex items-center justify-center">
                  <div className="grid grid-cols-4 gap-1 w-full h-full opacity-20">
                    {Array.from({ length: 16 }).map((_, i) => (
                      <div key={i} className={cn("rounded-sm", i % 3 === 0 ? "bg-black" : "bg-transparent")} />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-[10px] font-mono text-slate-400">{bookingId}</p>
            </div>
          </div>
        </motion.div>

        <button 
          onClick={() => navigate('/my-trainings')}
          className="w-full max-w-sm py-4 rounded-2xl bg-primary text-white font-bold shadow-xl shadow-primary/20 hover:scale-[1.02] transition-transform"
        >
          {t('myTrainings')}
        </button>
      </div>
    </div>
    );
  }

  return (
    <div className="pb-24 min-h-screen bg-slate-50">
      {/* Header */}
      <div className="p-6 bg-white border-b border-slate-100 sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 rounded-full bg-secondary">
            <ArrowLeft size={20} className={language === 'ar' ? "rotate-180" : ""} />
          </button>
          <h2 className="font-serif text-2xl text-slate-800">{t('booking')}</h2>
        </div>
      </div>

      <div className="p-6 space-y-8">
        {/* Summary Card */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 space-y-4">
          <div className="space-y-1">
            <h3 className="font-bold text-slate-800">
              {language === 'ar' ? training.name_ar : training.name_fr}
            </h3>
            <div className="flex items-center gap-2 text-primary">
              <Calendar size={16} />
              <span className="text-sm font-bold">
                {new Date(slot.date).toLocaleDateString(language === 'ar' ? 'ar-MA' : 'fr-FR', { 
                  weekday: 'long', 
                  day: 'numeric', 
                  month: 'long' 
                })}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-50">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Clock size={14} />
              <span>{slot.start_time} - {slot.end_time}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <User size={14} />
              <span>{slot.trainer}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500 col-span-2">
              <MapPin size={14} />
              <span className="truncate">{slot.location}</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-sm text-slate-400 font-bold uppercase tracking-wider">{t('total')}</span>
            <span className="text-2xl font-bold text-primary">
              {slot.price === 0 ? t('free') : `${slot.price} DH`}
            </span>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Personal Info */}
          <div className="space-y-4">
            <h3 className="font-serif text-xl text-slate-800 flex items-center gap-2">
              <User className="text-primary" size={20} />
              {t('yourInfo')}
            </h3>
            <div className="space-y-3">
              <input 
                required
                type="text" 
                placeholder={t('fullName')}
                value={formData.fullName}
                onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                className="w-full px-4 py-3 rounded-xl bg-white border border-slate-100 text-sm focus:ring-2 focus:ring-primary/20"
              />
              <input 
                required
                type="tel" 
                placeholder={t('phone')}
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full px-4 py-3 rounded-xl bg-white border border-slate-100 text-sm focus:ring-2 focus:ring-primary/20"
              />
              <input 
                required
                type="email" 
                placeholder={t('email')}
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-3 rounded-xl bg-white border border-slate-100 text-sm focus:ring-2 focus:ring-primary/20"
              />
              <input 
                type="text" 
                placeholder={t('cooperative')}
                value={formData.cooperative}
                onChange={(e) => setFormData({...formData, cooperative: e.target.value})}
                className="w-full px-4 py-3 rounded-xl bg-white border border-slate-100 text-sm focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          {/* Payment Method */}
          {slot.price > 0 && (
            <div className="space-y-4">
              <h3 className="font-serif text-xl text-slate-800 flex items-center gap-2">
                <CreditCard className="text-primary" size={20} />
                {t('payment')}
              </h3>
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('online')}
                  className={cn(
                    "w-full p-4 rounded-2xl border-2 transition-all flex items-center gap-4",
                    paymentMethod === 'online' ? "border-primary bg-primary/5" : "border-white bg-white"
                  )}
                >
                  <div className={cn("p-2 rounded-lg", paymentMethod === 'online' ? "bg-primary text-white" : "bg-slate-100 text-slate-400")}>
                    <CreditCard size={20} />
                  </div>
                  <span className="font-bold text-slate-700 text-sm">{t('onlinePayment')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('on_site')}
                  className={cn(
                    "w-full p-4 rounded-2xl border-2 transition-all flex items-center gap-4",
                    paymentMethod === 'on_site' ? "border-primary bg-primary/5" : "border-white bg-white"
                  )}
                >
                  <div className={cn("p-2 rounded-lg", paymentMethod === 'on_site' ? "bg-primary text-white" : "bg-slate-100 text-slate-400")}>
                    <Wallet size={20} />
                  </div>
                  <span className="font-bold text-slate-700 text-sm">{t('onSitePayment')}</span>
                </button>
              </div>
            </div>
          )}

          {/* Notes */}
          <div className="space-y-4">
            <h3 className="font-serif text-xl text-slate-800 flex items-center gap-2">
              <MessageSquare className="text-primary" size={20} />
              {t('additionalNotes')}
            </h3>
            <textarea 
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white border border-slate-100 text-sm focus:ring-2 focus:ring-primary/20 h-24 resize-none"
            />
          </div>

          {/* Submit */}
          <div className="pt-4">
            <button
              type="submit"
              disabled={isSubmitting || isSuccess}
              className={cn(
                "w-full py-4 rounded-2xl font-bold text-lg shadow-xl transition-all flex items-center justify-center gap-3",
                isSuccess 
                  ? "bg-green-500 text-white shadow-green-500/30" 
                  : "bg-accent text-white shadow-accent/30 hover:scale-[1.02]"
              )}
            >
              {isSubmitting ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : isSuccess ? (
                <>
                  <Check size={24} />
                  {t('bookingSuccess')}
                </>
              ) : (
                t('confirmBooking')
              )}
            </button>
            <p className="text-center text-[10px] text-slate-400 mt-4 uppercase tracking-widest">
              {t('emailConfirmationSent')}
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
