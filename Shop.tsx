import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, Package, Check, ArrowRight, Info, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { useLanguage } from '../lib/LanguageContext';
import { useUser } from '../lib/UserContext';

const PRODUCTS = [
  { id: '1', name: 'BANAFERT Premium', weight: 25, price: 150, unit: 'kg', description: 'Fertilisant 100% naturel. Idéal pour les grandes cultures.' },
  { id: '2', name: 'BANAFERT Jardin', weight: 5, price: 45, unit: 'kg', description: 'Format pratique pour le maraîchage et les jardins.' },
  { id: 'LIQ-5', name: 'BANAFERT Liquide 5L', weight: 5, price: 60, unit: 'L', description: 'Extrait fermenté naturel – Pour jardin et pépinière – Diluer 1L dans 10L d’eau' },
  { id: 'LIQ-20', name: 'BANAFERT Liquide 20L', weight: 20, price: 200, unit: 'L', description: 'Extrait fermenté naturel – Pour agriculteurs – Diluer 1L dans 10L d’eau' },
];

const PRODUCTS_AR = [
  { id: '1', name: 'بانافرت بريميوم', weight: 25, price: 150, unit: 'كغ', description: 'سماد طبيعي 100%. مثالي للمحاصيل الكبيرة.' },
  { id: '2', name: 'بانافرت للحدائق', weight: 5, price: 45, unit: 'كغ', description: 'حجم عملي للخضروات والحدائق.' },
  { id: 'LIQ-5', name: 'بانافيرت سائل 5 لتر', weight: 5, price: 60, unit: 'لتر', description: 'مستخلص طبيعي مخمر – للحديقة والمشتل – يخفف 1 لتر في 10 لتر ماء' },
  { id: 'LIQ-20', name: 'بانافيرت سائل 20 لتر', weight: 20, price: 200, unit: 'لتر', description: 'مستخلص طبيعي مخمر – للمزارعين – يخفف 1 لتر في 10 لتر ماء' },
];

export default function Shop() {
  const { t, language } = useLanguage();
  const { profile } = useUser();
  const products = language === 'ar' ? PRODUCTS_AR : PRODUCTS;
  const [selectedProduct, setSelectedProduct] = useState(products[0]);
  const [surface, setSurface] = useState<number>(1);
  const [quantity, setQuantity] = useState(1);
  const [isOrdered, setIsOrdered] = useState(false);
  const [customerInfo, setCustomerInfo] = useState({ 
    name: profile.fullName || '', 
    phone: profile.phone || '', 
    address: '' 
  });
  const navigate = useNavigate();
  const location = useLocation();

  // Optimal quantity calculation: 
  // Premium: 10 bags/ha
  // Jardin: 20 bags/ha
  // Liquid 5L: 4 bidons/ha
  // Liquid 20L: 1 bidon/ha
  const calculateOptimalQuantity = (surf: number, prodId: string) => {
    let ratio = 10;
    if (prodId === '2') ratio = 20;
    if (prodId === 'LIQ-5') ratio = 4;
    if (prodId === 'LIQ-20') ratio = 1;
    return Math.ceil(surf * ratio);
  };

  const subtotal = selectedProduct.price * quantity;
  
  // Subscription discount: 5% if active
  // Bulk discount: 2% if quantity > 6 (only if not subscribed)
  const subscriptionDiscount = profile.subscriptionActive ? 0.05 : 0;
  const bulkDiscount = (!profile.subscriptionActive && quantity > 6) ? 0.02 : 0;
  
  const totalDiscountRate = subscriptionDiscount + bulkDiscount;
  const discountAmount = subtotal * totalDiscountRate;
  const total = subtotal - discountAmount;
  const hasDiscount = totalDiscountRate > 0;

  const handleSurfaceChange = (val: number) => {
    const newSurface = Math.max(0.1, val);
    setSurface(newSurface);
    // Don't automatically set quantity anymore, just provide a suggestion button if needed
    // or let the user decide.
  };

  const handleProductChange = (product: typeof products[0]) => {
    setSelectedProduct(product);
  };

  const applyRecommended = () => {
    setQuantity(calculateOptimalQuantity(surface, selectedProduct.id));
  };

  const handleOrder = () => {
    if (!customerInfo.name || !customerInfo.phone || !customerInfo.address) {
      alert(t('fillAllInfo'));
      return;
    }
    setIsOrdered(true);
    
    // Create order object to pass to details page
    const orderData = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toLocaleDateString(language === 'ar' ? 'ar-MA' : 'fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }),
      status: 'pending',
      total: total,
      subtotal: subtotal,
      discount: discountAmount,
      address: customerInfo.address,
      customerName: customerInfo.name,
      products: [
        { 
          name: selectedProduct.name, 
          quantity: quantity, 
          weight: selectedProduct.weight, 
          price: selectedProduct.price,
          unit: selectedProduct.unit,
          isLiquid: selectedProduct.id.startsWith('LIQ')
        }
      ]
    };

    setTimeout(() => {
      setIsOrdered(false);
      navigate(`/order/${orderData.id}`, { state: { order: orderData } });
    }, 2000);
  };

  useEffect(() => {
    if (location.state?.autoOrder) {
      handleOrder();
      // Clear state to prevent re-ordering on refresh
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  return (
    <div className="p-6 space-y-8">
      <div className="space-y-2">
        <h2 className="font-serif text-3xl text-slate-800">{t('shopTitle')}</h2>
        <p className="text-sm text-slate-500">{t('shopSub')}</p>
      </div>

      {/* Product Selection */}
      <div className="space-y-4">
        {products.map((product) => (
          <button
            key={product.id}
            onClick={() => handleProductChange(product)}
            className={cn(
              "w-full p-6 rounded-3xl border-2 transition-all text-left flex items-center justify-between",
              selectedProduct.id === product.id 
                ? "border-primary bg-primary/5 shadow-md" 
                : "border-slate-100 bg-white hover:border-slate-200"
            )}
          >
            <div className="flex items-center gap-4">
              <div className={cn(
                "p-4 rounded-2xl transition-colors",
                selectedProduct.id === product.id ? "bg-primary text-white" : "bg-secondary text-slate-400"
              )}>
                <Package size={32} />
              </div>
              <div className="space-y-1">
                <p className="font-bold text-slate-800">{product.name}</p>
                <p className="text-xs text-slate-500">
                  {product.id.startsWith('LIQ') 
                    ? t('bidon') 
                    : t('sac')} {product.weight} {product.unit}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xl font-bold text-primary">{product.price} DH</p>
              {selectedProduct.id === product.id && <Check size={20} className={cn("text-primary mt-1", language === 'ar' ? "mr-auto" : "ml-auto")} />}
            </div>
          </button>
        ))}
      </div>

      {/* Product Details */}
      <div className="p-6 rounded-3xl bg-secondary/50 border border-secondary space-y-4">
        <div className="flex items-center gap-2 text-primary">
          <Info size={18} />
          <span className="text-xs font-bold uppercase tracking-wider">{t('description')}</span>
        </div>
        <p className="text-sm text-slate-600 leading-relaxed">
          {selectedProduct.description}
        </p>
      </div>

      {/* Surface Input */}
      <div className="p-6 rounded-3xl bg-secondary/30 border border-secondary space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h3 className="font-bold text-slate-800">{t('landSurface')}</h3>
            <p className="text-xs text-slate-400">{t('calcOptimal')}</p>
          </div>
          <div className="flex items-center gap-3 bg-white p-2 rounded-2xl shadow-sm border border-secondary">
            <input 
              type="number" 
              value={surface}
              onChange={(e) => handleSurfaceChange(parseFloat(e.target.value) || 0)}
              className="w-16 text-center font-bold text-primary bg-transparent border-none focus:ring-0"
              step="0.1"
              min="0.1"
            />
            <span className="text-xs font-bold text-slate-400 pr-2">HA</span>
          </div>
        </div>
      </div>

      {/* Order Controls */}
      <div className="space-y-6">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <span className="font-bold text-slate-700">{t('quantity')}</span>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                {t('enterQuantity')}
              </p>
            </div>
            <div className="flex items-center gap-4 bg-secondary p-2 rounded-2xl">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 flex items-center justify-center bg-white rounded-xl shadow-sm font-bold text-xl"
              >
                -
              </button>
              <input 
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 0))}
                className="font-bold text-lg w-12 text-center bg-transparent border-none focus:ring-0"
              />
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 flex items-center justify-center bg-white rounded-xl shadow-sm font-bold text-xl"
              >
                +
              </button>
            </div>
          </div>
          
          <button 
            onClick={applyRecommended}
            className="flex items-center gap-2 text-[10px] font-bold text-primary uppercase tracking-widest bg-primary/10 px-4 py-2 rounded-xl self-end hover:bg-primary/20 transition-colors"
          >
            <Star size={12} fill="currentColor" />
            {t('applyRecommended')} ({calculateOptimalQuantity(surface, selectedProduct.id)})
          </button>
        </div>

        {/* Customer Info Form */}
        <div className="space-y-4 p-6 rounded-3xl bg-white border border-slate-100 shadow-sm">
          <h3 className="font-serif text-lg text-slate-800 border-b border-secondary pb-2">
            {t('deliveryInfo')}
          </h3>
          <div className="space-y-3">
            <input 
              type="text" 
              placeholder={t('fullName')}
              value={customerInfo.name}
              onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
              className="w-full px-4 py-3 rounded-xl bg-secondary/50 border-none text-sm focus:ring-2 focus:ring-primary/20"
            />
            <input 
              type="tel" 
              placeholder={t('phone')}
              value={customerInfo.phone}
              onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
              className="w-full px-4 py-3 rounded-xl bg-secondary/50 border-none text-sm focus:ring-2 focus:ring-primary/20"
            />
            <textarea 
              placeholder={language === 'ar' ? 'العنوان الكامل' : 'Adresse complète'}
              value={customerInfo.address}
              onChange={(e) => setCustomerInfo({...customerInfo, address: e.target.value})}
              className="w-full px-4 py-3 rounded-xl bg-secondary/50 border-none text-sm focus:ring-2 focus:ring-primary/20 h-20 resize-none"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-secondary flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs text-slate-400 uppercase font-bold">{t('total')}</p>
            <div className="flex flex-col">
              {hasDiscount && (
                <span className="text-xs text-green-600 font-bold line-through opacity-50">
                  {subtotal} DH
                </span>
              )}
              <p className="text-3xl font-bold text-slate-800">{total.toFixed(0)} DH</p>
              {hasDiscount && (
                <span className="text-[10px] text-green-600 font-bold uppercase tracking-tighter">
                  {subscriptionDiscount > 0 
                    ? t('subDiscountApplied')
                    : t('bulkDiscountApplied')}
                </span>
              )}
            </div>
          </div>
          <button
            onClick={handleOrder}
            disabled={isOrdered}
            className={cn(
              "px-8 py-4 rounded-2xl font-bold text-lg shadow-xl transition-all flex items-center gap-3",
              isOrdered 
                ? "bg-green-500 text-white shadow-green-500/30" 
                : "bg-accent text-white shadow-accent/30 hover:scale-105"
            )}
          >
            {isOrdered ? (
              <>
                <Check size={24} />
                {t('ordered')}
              </>
            ) : (
              <>
                <ShoppingCart size={24} />
                {t('order')}
              </>
            )}
          </button>
        </div>
      </div>

      {/* Subscription Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-slate-900 p-6 text-white">
        <div className="relative z-10 space-y-2">
          <h4 className="font-serif text-lg">{t('subscription')}</h4>
          <p className="text-xs text-slate-400 max-w-[200px]">{t('subscriptionSub')}</p>
          <button 
            onClick={() => navigate('/subscription')}
            className="text-accent text-xs font-bold flex items-center gap-1 group"
          >
            {t('learnMore')} <ArrowRight size={14} className={cn("transition-transform", language === 'ar' ? "rotate-180 group-hover:-translate-x-1" : "group-hover:translate-x-1")} />
          </button>
        </div>
        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-accent/20 rounded-full blur-2xl" />
      </div>
    </div>
  );
}
