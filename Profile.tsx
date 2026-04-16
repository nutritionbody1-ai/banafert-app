import { useState } from 'react';
import { User, Phone, Mail, Bell, Globe, CreditCard, LogOut, Save, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../lib/LanguageContext';
import { cn } from '../lib/utils';
import { useNotifications } from '../lib/NotificationContext';
import { useUser } from '../lib/UserContext';

export default function Profile() {
  const { t, language, setLanguage } = useLanguage();
  const { addNotification } = useNotifications();
  const { profile, updateProfile } = useUser();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({ ...profile });
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      updateProfile(formData);
      setIsSaving(false);
      addNotification({
        title: t('saved'),
        message: t('profileUpdated'),
        type: 'success'
      });
    }, 1000);
  };

  return (
    <div className="p-6 space-y-8 pb-24">
      <div className="space-y-2">
        <h2 className="font-serif text-3xl text-slate-800">{t('profile')}</h2>
      </div>

      {/* Profile Header */}
      <div className="flex items-center gap-4 p-6 rounded-3xl bg-primary text-white shadow-xl shadow-primary/20">
        <div className="w-20 h-20 rounded-2xl bg-white/20 flex items-center justify-center border-2 border-white/30 overflow-hidden">
          <img 
            src="https://picsum.photos/seed/farmer/200" 
            alt="Profile" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="space-y-1">
          <h3 className="font-serif text-xl font-bold">{profile.fullName}</h3>
          <div className="flex items-center gap-2 text-white/70 text-sm">
            <CheckCircle2 size={14} className="text-accent" />
            <span>{profile.subscriptionActive ? t(profile.subscriptionPlan === 'small' ? 'planSmall' : profile.subscriptionPlan === 'medium' ? 'planMedium' : 'planLarge') : t('inactive')}</span>
          </div>
        </div>
      </div>

      {/* Personal Info */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-primary">
          <User size={18} />
          <h4 className="font-bold uppercase text-xs tracking-widest">{t('personalInfo')}</h4>
        </div>
        <div className="space-y-3">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">{t('fullName')}</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                value={formData.fullName}
                onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                className="w-full pl-12 pr-4 py-3 rounded-2xl bg-secondary border-none focus:ring-2 focus:ring-primary/20 text-sm"
              />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">{t('phone')}</label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="tel" 
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full pl-12 pr-4 py-3 rounded-2xl bg-secondary border-none focus:ring-2 focus:ring-primary/20 text-sm"
              />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">{t('email')}</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="email" 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full pl-12 pr-4 py-3 rounded-2xl bg-secondary border-none focus:ring-2 focus:ring-primary/20 text-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Preferences */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-primary">
          <Globe size={18} />
          <h4 className="font-bold uppercase text-xs tracking-widest">{t('preferences')}</h4>
        </div>
        <div className="p-4 rounded-3xl bg-white border border-slate-100 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-secondary text-slate-600">
                <Globe size={18} />
              </div>
              <span className="text-sm font-medium text-slate-700">{t('language')}</span>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => setLanguage('fr')}
                className={cn(
                  "px-3 py-1 rounded-lg text-xs font-bold transition-all",
                  language === 'fr' ? "bg-primary text-white" : "bg-secondary text-slate-400"
                )}
              >
                FR
              </button>
              <button 
                onClick={() => setLanguage('ar')}
                className={cn(
                  "px-3 py-1 rounded-lg text-xs font-bold transition-all",
                  language === 'ar' ? "bg-primary text-white" : "bg-secondary text-slate-400"
                )}
              >
                AR
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-secondary text-slate-600">
                <Bell size={18} />
              </div>
              <span className="text-sm font-medium text-slate-700">{t('notifications')}</span>
            </div>
            <button 
              onClick={() => setFormData({...formData, notifications: !formData.notifications})}
              className={cn(
                "w-12 h-6 rounded-full transition-colors relative",
                formData.notifications ? "bg-primary" : "bg-slate-200"
              )}
            >
              <div className={cn(
                "absolute top-1 w-4 h-4 bg-white rounded-full transition-all",
                formData.notifications ? (language === 'ar' ? "right-7" : "left-7") : (language === 'ar' ? "right-1" : "left-1")
              )} />
            </button>
          </div>
        </div>
      </section>

      {/* Subscription */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-primary">
          <CreditCard size={18} />
          <h4 className="font-bold uppercase text-xs tracking-widest">{t('subscriptionStatus')}</h4>
        </div>
        <div className={cn(
          "p-6 rounded-3xl border-2 flex items-center justify-between",
          profile.subscriptionActive ? "border-primary bg-primary/5" : "border-slate-100 bg-white"
        )}>
          <div className="space-y-1">
            <p className="font-bold text-slate-800">{t('subscription')}</p>
            <p className="text-xs text-slate-500">{profile.subscriptionActive ? t(profile.subscriptionPlan === 'small' ? 'planSmall' : profile.subscriptionPlan === 'medium' ? 'planMedium' : 'planLarge') : t('inactive')}</p>
          </div>
          <button 
            onClick={() => navigate('/subscription')}
            className="text-primary text-sm font-bold underline"
          >
            {t('learnMore')}
          </button>
        </div>
      </section>

      {/* Actions */}
      <div className="pt-4 space-y-3">
        <button 
          onClick={handleSave}
          className="w-full py-4 rounded-2xl bg-accent text-white font-bold shadow-lg shadow-accent/20 flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform"
        >
          {isSaving ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <Save size={20} />
              {t('save')}
            </>
          )}
        </button>
        <button className="w-full py-4 rounded-2xl bg-white border border-red-100 text-red-500 font-bold flex items-center justify-center gap-2 hover:bg-red-50 transition-colors">
          <LogOut size={20} />
          {t('logout')}
        </button>
      </div>
    </div>
  );
}
