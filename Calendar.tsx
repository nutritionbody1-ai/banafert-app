import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, CheckCircle2, Clock, AlertCircle, ArrowLeft, Package, Droplets } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../lib/LanguageContext';
import { useNotifications } from '../lib/NotificationContext';
import { cn } from '../lib/utils';

interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  type: 'fertilization' | 'irrigation';
  amount: string;
  status: 'pending' | 'completed';
  culture: string;
}

export default function Calendar() {
  const { t, language } = useLanguage();
  const { addNotification } = useNotifications();
  const navigate = useNavigate();
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const notificationShown = useRef(false);

  useEffect(() => {
    // Mock events - in a real app, these would come from a database
    const mockEvents: CalendarEvent[] = [
      {
        id: '1',
        title: t('beforePlanting'),
        date: new Date().toISOString().split('T')[0],
        type: 'fertilization',
        amount: '150 kg/ha',
        status: 'pending',
        culture: t('crops.tomate')
      },
      {
        id: '2',
        title: t('irrigation'),
        date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
        type: 'irrigation',
        amount: '30 m³/ha',
        status: 'pending',
        culture: t('crops.tomate')
      },
      {
        id: '3',
        title: t('atFlowering'),
        date: new Date(Date.now() + 86400000 * 14).toISOString().split('T')[0],
        type: 'fertilization',
        amount: '100 kg/ha',
        status: 'pending',
        culture: t('crops.tomate')
      }
    ];
    setEvents(mockEvents);

    // Push Notification Logic: Check for events in 24 hours
    const checkUpcomingEvents = () => {
      if (notificationShown.current) return;
      
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const tomorrowStr = tomorrow.toISOString().split('T')[0];

      let foundEvent = false;
      mockEvents.forEach(event => {
        if (event.date === tomorrowStr && event.status === 'pending') {
          const typeLabel = event.type === 'fertilization' ? 'BANAFERT' : t('irrigation');
          addNotification({
            title: t('notifTitle'),
            message: t('notifBody')
              .replace('{type}', typeLabel)
              .replace('{culture}', event.culture),
            type: 'info'
          });
          foundEvent = true;
        }
      });

      if (foundEvent) {
        notificationShown.current = true;
      }
    };

    // Run check on mount
    checkUpcomingEvents();
  }, [t, addNotification]);

  const toggleStatus = (id: string) => {
    setEvents(prev => prev.map(event => 
      event.id === id 
        ? { ...event, status: event.status === 'pending' ? 'completed' : 'pending' }
        : event
    ));
  };

  const daysInMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1).getDay();

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const padding = Array.from({ length: firstDayOfMonth }, (_, i) => i);

  return (
    <div className="pb-24 min-h-screen bg-slate-50">
      {/* Header */}
      <div className="p-6 bg-white border-b border-slate-100 sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 rounded-full bg-secondary">
            <ArrowLeft size={20} className={language === 'ar' ? "rotate-180" : ""} />
          </button>
          <div>
            <h2 className="font-serif text-2xl text-slate-800">{t('calendarTitle')}</h2>
            <p className="text-xs text-slate-400">{t('calendarSub')}</p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-8">
        {/* Calendar Grid */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-700">
              {selectedDate.toLocaleString(language === 'ar' ? 'ar-MA' : 'fr-FR', { month: 'long', year: 'numeric' })}
            </h3>
            <div className="flex gap-2">
              <button 
                onClick={() => setSelectedDate(new Date(selectedDate.setMonth(selectedDate.getMonth() - 1)))}
                className="p-2 rounded-xl bg-secondary hover:bg-slate-200 transition-colors"
              >
                <ChevronLeft size={20} className={language === 'ar' ? "rotate-180" : ""} />
              </button>
              <button 
                onClick={() => setSelectedDate(new Date(selectedDate.setMonth(selectedDate.getMonth() + 1)))}
                className="p-2 rounded-xl bg-secondary hover:bg-slate-200 transition-colors"
              >
                <ChevronRight size={20} className={language === 'ar' ? "rotate-180" : ""} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2 mb-2">
            {[t('sun'), t('mon'), t('tue'), t('wed'), t('thu'), t('fri'), t('sat')].map((d, i) => (
              <div key={i} className="text-center text-[10px] font-bold text-slate-400 uppercase">{d}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2">
            {padding.map(i => <div key={`p-${i}`} />)}
            {days.map(day => {
              const dateStr = `${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
              const hasEvent = events.some(e => e.date === dateStr);
              const isToday = new Date().toISOString().split('T')[0] === dateStr;

              return (
                <button
                  key={day}
                  className={cn(
                    "aspect-square rounded-xl flex flex-col items-center justify-center relative transition-all",
                    isToday ? "bg-primary text-white shadow-lg shadow-primary/20" : "hover:bg-secondary",
                    hasEvent && !isToday && "bg-primary/5 text-primary font-bold"
                  )}
                >
                  <span className="text-sm">{day}</span>
                  {hasEvent && (
                    <div className={cn(
                      "w-1 h-1 rounded-full absolute bottom-2",
                      isToday ? "bg-white" : "bg-primary"
                    )} />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Events List */}
        <div className="space-y-4">
          <h3 className="font-serif text-xl text-slate-800">{t('upcoming')}</h3>
          <div className="space-y-3">
            <AnimatePresence mode="popLayout">
              {events.length > 0 ? (
                events.map((event) => (
                  <motion.div
                    key={event.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className={cn(
                      "p-4 rounded-2xl border transition-all flex items-center justify-between",
                      event.status === 'completed' 
                        ? "bg-slate-100 border-slate-200 opacity-60" 
                        : "bg-white border-slate-100 shadow-sm"
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "p-3 rounded-xl",
                        event.type === 'fertilization' ? "bg-primary/10 text-primary" : "bg-blue-100 text-blue-500"
                      )}>
                        {event.type === 'fertilization' ? <Package size={20} /> : <Droplets size={20} />}
                      </div>
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <p className="font-bold text-slate-800">{event.title}</p>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-secondary text-slate-500 uppercase">
                            {event.culture}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 text-xs text-slate-400">
                          <span className="flex items-center gap-1">
                            <CalendarIcon size={12} />
                            {new Date(event.date).toLocaleDateString(language === 'ar' ? 'ar-MA' : 'fr-FR', { day: 'numeric', month: 'short' })}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock size={12} />
                            {event.amount}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button 
                      onClick={() => toggleStatus(event.id)}
                      className={cn(
                        "p-2 rounded-full transition-colors",
                        event.status === 'completed' ? "text-green-500" : "text-slate-300 hover:text-primary"
                      )}
                    >
                      <CheckCircle2 size={24} fill={event.status === 'completed' ? 'currentColor' : 'none'} />
                    </button>
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-12 space-y-2">
                  <AlertCircle className="mx-auto text-slate-200" size={48} />
                  <p className="text-slate-400">{t('noEvents')}</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
