import { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { ArrowLeft, Package, Clock, CheckCircle2, Truck, Home, Calendar, MapPin, CreditCard } from 'lucide-react';
import { motion } from 'motion/react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { cn } from '../lib/utils';
import { useLanguage } from '../lib/LanguageContext';
import { useNotifications } from '../lib/NotificationContext';

// Fix for Leaflet marker icon issue in React
const customIcon = new L.DivIcon({
  html: `<div class="w-8 h-8 bg-primary rounded-full border-4 border-white shadow-lg flex items-center justify-center text-white">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
         </div>`,
  className: '',
  iconSize: [32, 32],
  iconAnchor: [16, 32],
});

type OrderStatus = 'pending' | 'confirmed' | 'shipped' | 'delivered';

export default function OrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { language, t } = useLanguage();
  const { addNotification } = useNotifications();
  
  const STATUS_STEPS: { status: OrderStatus; label: string; icon: any; description: string }[] = [
    { status: 'pending', label: t('pendingStatus'), icon: Clock, description: t('orderReceived') },
    { status: 'confirmed', label: t('confirmedStatus'), icon: CheckCircle2, description: t('prepInProgress') },
    { status: 'shipped', label: t('shippedStatus'), icon: Truck, description: t('onTheWay') },
    { status: 'delivered', label: t('deliveredStatus'), icon: Home, description: t('packageDropped') },
  ];

  // Use passed order data or fallback to mock
  const [order, setOrder] = useState(location.state?.order || {
    id: id || 'ORD-7721',
    date: '14 Avril 2026',
    status: 'confirmed' as OrderStatus,
    total: 1500,
    subtotal: 1500,
    discount: 0,
    address: 'Ferme Benali, Route de Safi, Marrakech',
    products: [
      { name: 'BANAFERT Premium', quantity: 10, weight: 25, price: 150, unit: 'kg', isLiquid: false }
    ]
  });

  const currentStepIndex = STATUS_STEPS.findIndex(s => s.status === order.status);

  // Simulate status changes for demo purposes
  useEffect(() => {
    if (order.status === 'pending') {
      const timer = setTimeout(() => {
        const nextStatus = 'confirmed';
        setOrder(prev => ({ ...prev, status: nextStatus }));
        addNotification({
          title: t('confirmedStatus'),
          message: language === 'ar' ? `طلبك #${order.id} قيد التحضير.` : `Votre commande #${order.id} est en cours de préparation.`,
          type: 'success'
        });
      }, 5000);
      return () => clearTimeout(timer);
    } else if (order.status === 'confirmed') {
      const timer = setTimeout(() => {
        const nextStatus = 'shipped';
        setOrder(prev => ({ ...prev, status: nextStatus }));
        addNotification({
          title: t('shippedStatus'),
          message: language === 'ar' ? `طلبك #${order.id} في الطريق إليك.` : `Votre commande #${order.id} est en route vers vous.`,
          type: 'success'
        });
      }, 10000);
      return () => clearTimeout(timer);
    }
  }, [order.status, order.id, language, addNotification, t]);

  return (
    <div className="pb-24">
      {/* Header */}
      <div className="p-6 flex items-center gap-4 sticky top-0 bg-white/80 backdrop-blur-md z-10 border-b border-secondary">
        <button onClick={() => navigate(-1)} className="p-2 rounded-full bg-secondary">
          <ArrowLeft size={20} className={cn(language === 'ar' && "rotate-180")} />
        </button>
        <h2 className="font-serif text-xl text-slate-800">
          {t('orderDetails')}
        </h2>
      </div>

      <div className="p-6 space-y-8">
        {/* Order ID & Date */}
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              {t('order')} #{order.id}
            </p>
            <div className="flex items-center gap-2 text-slate-600">
              <Calendar size={14} />
              <span className="text-sm">{order.date}</span>
            </div>
          </div>
          <div className="px-3 py-1 bg-primary/10 text-primary rounded-full text-[10px] font-bold uppercase tracking-wider">
            {STATUS_STEPS[currentStepIndex].label}
          </div>
        </div>

        {/* Visual Progress Indicator (Stepper) */}
        <section className="space-y-6">
          <h3 className="font-serif text-lg text-slate-800">
            {t('tracking')}
          </h3>
          <div className="relative">
            {/* Vertical Line */}
            <div className={cn(
              "absolute top-2 bottom-2 w-0.5 bg-slate-100",
              language === 'ar' ? "right-[19px]" : "left-[19px]"
            )} />
            
            <div className="space-y-8 relative">
              {STATUS_STEPS.map((step, index) => {
                const isCompleted = index <= currentStepIndex;
                const isCurrent = index === currentStepIndex;
                const Icon = step.icon;

                return (
                  <motion.div 
                    key={step.status}
                    initial={{ opacity: 0, x: language === 'ar' ? 10 : -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-6 items-start"
                  >
                    <div className={cn(
                      "relative z-10 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500",
                      isCompleted ? "bg-primary text-white shadow-lg shadow-primary/20" : "bg-white border-2 border-slate-100 text-slate-300"
                    )}>
                      <Icon size={20} strokeWidth={isCurrent ? 2.5 : 2} />
                      {isCurrent && (
                        <motion.div 
                          layoutId="pulse"
                          className="absolute inset-0 rounded-full bg-primary/30 animate-ping"
                        />
                      )}
                    </div>
                    <div className="space-y-1 pt-1">
                      <p className={cn(
                        "font-bold text-sm transition-colors",
                        isCompleted ? "text-slate-800" : "text-slate-400"
                      )}>
                        {step.label}
                      </p>
                      <p className="text-xs text-slate-400">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <hr className="border-secondary" />

        {/* Order Summary */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Package size={18} className="text-primary" />
            <h3 className="font-serif text-lg text-slate-800">
              {t('articles')}
            </h3>
          </div>
          <div className="space-y-3">
            {order.products.map((item: any, i: number) => (
              <div key={i} className="flex justify-between items-center p-4 rounded-2xl bg-secondary/50 border border-secondary">
                <div className="space-y-1">
                  <p className="font-bold text-slate-800 text-sm">{item.name}</p>
                  <p className="text-xs text-slate-500">
                    {item.quantity} x {item.isLiquid ? t('bidon') : t('sac')} {item.weight}{item.unit}
                  </p>
                </div>
                <p className="font-bold text-primary">{item.price * item.quantity} DH</p>
              </div>
            ))}
          </div>
        </section>

        {/* Delivery Info */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <MapPin size={18} className="text-primary" />
            <h3 className="font-serif text-lg text-slate-800">
              {t('livraison')}
            </h3>
          </div>
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-secondary/50 border border-secondary">
              <p className="text-sm text-slate-600 leading-relaxed">
                {order.address}
              </p>
            </div>
            
            {/* Interactive Map */}
            <div className="h-64 rounded-3xl overflow-hidden border-2 border-secondary shadow-sm relative z-0">
              <MapContainer 
                center={[31.6295, -7.9811]} 
                zoom={13} 
                scrollWheelZoom={false}
                className="h-full w-full"
                zoomControl={false}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={[31.6295, -7.9811]} icon={customIcon}>
                  <Popup>
                    <div className="text-center font-bold text-slate-800">
                      {t('deliveryLocation')}
                    </div>
                  </Popup>
                </Marker>
              </MapContainer>
              <div className="absolute bottom-4 right-4 z-[1000] bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full border border-secondary shadow-sm flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">
                  {t('livePosition')}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Payment Info */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <CreditCard size={18} className="text-primary" />
            <h3 className="font-serif text-lg text-slate-800">
              {t('payment')}
            </h3>
          </div>
          <div className="p-6 rounded-3xl bg-slate-900 text-white space-y-4">
            <div className="flex justify-between items-center text-sm text-slate-400">
              <span>{t('subtotal')}</span>
              <span>{order.subtotal} DH</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between items-center text-sm text-green-400">
                <span>{t('discountLabel')} (2%)</span>
                <span>-{order.discount.toFixed(0)} DH</span>
              </div>
            )}
            <div className="flex justify-between items-center text-sm text-slate-400">
              <span>{t('livraison')}</span>
              <span className="text-green-400 font-bold">{t('free')}</span>
            </div>
            <div className="pt-4 border-t border-white/10 flex justify-between items-center">
              <span className="font-serif text-lg">{t('total')}</span>
              <span className="text-2xl font-bold text-accent">{order.total.toFixed(0)} DH</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
