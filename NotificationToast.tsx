import { motion, AnimatePresence } from 'motion/react';
import { Bell, X, CheckCircle2, Truck, Package } from 'lucide-react';
import { useNotifications } from '../lib/NotificationContext';
import { cn } from '../lib/utils';
import { useLanguage } from '../lib/LanguageContext';

export default function NotificationToast() {
  const { notifications, removeNotification } = useNotifications();
  const { language } = useLanguage();

  return (
    <div className={cn(
      "fixed top-4 z-[100] flex flex-col gap-2 w-full max-w-sm px-4",
      language === 'ar' ? "left-0" : "right-0"
    )}>
      <AnimatePresence>
        {notifications.map((notif) => (
          <motion.div
            key={notif.id}
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
            className="bg-white rounded-2xl shadow-2xl border border-slate-100 p-4 flex items-start gap-4"
          >
            <div className={cn(
              "p-2 rounded-xl shrink-0",
              notif.type === 'success' ? "bg-green-100 text-green-600" : "bg-primary/10 text-primary"
            )}>
              {notif.title.includes('Livré') || notif.title.includes('تم التوصيل') ? <CheckCircle2 size={20} /> : 
               notif.title.includes('Expédié') || notif.title.includes('تم الشحن') ? <Truck size={20} /> : 
               <Package size={20} />}
            </div>
            <div className="flex-1 space-y-1">
              <h4 className="font-bold text-sm text-slate-800">{notif.title}</h4>
              <p className="text-xs text-slate-500 leading-relaxed">{notif.message}</p>
            </div>
            <button 
              onClick={() => removeNotification(notif.id)}
              className="p-1 text-slate-300 hover:text-slate-500 transition-colors"
            >
              <X size={16} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
