import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, Zap, Shield, Truck, BarChart3, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../lib/LanguageContext';
import { cn } from '../lib/utils';
import { useNotifications } from '../lib/NotificationContext';
import { useUser, SubscriptionPlan } from '../lib/UserContext';

const PLANS = [
  {
    id: 'small' as SubscriptionPlan,
    nameKey: 'planSmall',
    price: 199,
    features: ['subBenefit1', 'subBenefit2'],
    color: 'bg-blue-500',
    icon: Truck
  },
  {
    id: 'medium' as SubscriptionPlan,
    nameKey: 'planMedium',
    price: 499,
    features: ['subBenefit1', 'subBenefit2', 'subBenefit3'],
    color: 'bg-primary',
    icon: Zap,
    popular: true
  },
  {
    id: 'large' as SubscriptionPlan,
    nameKey: 'planLarge',
    price: 999,
    features: ['subBenefit1', 'subBenefit2', 'subBenefit3', 'subBenefit4'],
    color: 'bg-slate-900',
    icon: Star
  }
];

export default function Subscription() {
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const { addNotification } = useNotifications();
  const { profile, subscribeToPlan } = useUser();
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan>(profile.subscriptionPlan !== 'none' ? profile.subscriptionPlan : 'medium');

  const handleSubscribe = (planId: SubscriptionPlan) => {
    subscribeToPlan(planId);
    addNotification({
      title: language === 'ar' ? 'تم الاشتراك' : 'Abonnement activé',
      message: language === 'ar' ? 'شكراً لاختيارك باقة بانافرت.' : 'Merci d\'avoir choisi un forfait BANAFERT.',
      type: 'success'
    });
    setTimeout(() => navigate('/profile'), 1500);
  };

  return (
    <div className="pb-24">
      {/* Header */}
      <div className="p-6 flex items-center gap-4 sticky top-0 bg-white/80 backdrop-blur-md z-10 border-b border-secondary">
        <button onClick={() => navigate(-1)} className="p-2 rounded-full bg-secondary">
          <ArrowLeft size={20} className={cn(language === 'ar' && "rotate-180")} />
        </button>
        <h2 className="font-serif text-xl text-slate-800">{t('subscription')}</h2>
      </div>

      <div className="p-6 space-y-8">
        {/* Hero */}
        <div className="text-center space-y-3">
          <h3 className="font-serif text-3xl text-slate-800 leading-tight">{t('subTitle')}</h3>
          <p className="text-slate-500 text-sm max-w-[280px] mx-auto">{t('subHero')}</p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="p-4 rounded-3xl bg-secondary/50 border border-secondary space-y-2">
              <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center text-primary shadow-sm">
                {i === 1 && <Truck size={18} />}
                {i === 2 && <Zap size={18} />}
                {i === 3 && <Shield size={18} />}
                {i === 4 && <BarChart3 size={18} />}
              </div>
              <p className="text-[10px] font-bold text-slate-700 leading-tight">
                {t(`subBenefit${i}`)}
              </p>
            </div>
          ))}
        </div>

        {/* Plans */}
        <div className="space-y-6">
          {PLANS.map((plan, index) => {
            const isSelected = selectedPlan === plan.id;
            const Icon = plan.icon;
            
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelectedPlan(plan.id)}
                className={cn(
                  "relative p-6 rounded-[2.5rem] border-2 transition-all cursor-pointer overflow-hidden",
                  isSelected ? "border-primary bg-white shadow-2xl shadow-primary/10" : "border-slate-100 bg-white"
                )}
              >
                {plan.popular && (
                  <div className="absolute top-0 right-8 px-4 py-1 bg-accent text-white text-[10px] font-bold uppercase rounded-b-xl">
                    {language === 'ar' ? 'الأكثر طلباً' : 'Populaire'}
                  </div>
                )}

                <div className="flex items-center gap-4 mb-6">
                  <div className={cn("p-3 rounded-2xl text-white", plan.color)}>
                    <Icon size={24} />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg text-slate-800">{t(plan.nameKey)}</h4>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-bold text-primary">{plan.price} DH</span>
                      <span className="text-xs text-slate-400">{t('perMonth')}</span>
                    </div>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-3 text-sm text-slate-600">
                      <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0">
                        <Check size={12} strokeWidth={3} />
                      </div>
                      {t(feat)}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSubscribe(plan.id);
                  }}
                  className={cn(
                    "w-full py-4 rounded-2xl font-bold transition-all",
                    isSelected ? "bg-primary text-white shadow-lg shadow-primary/30" : "bg-secondary text-slate-400"
                  )}
                >
                  {t('subscribe')}
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
