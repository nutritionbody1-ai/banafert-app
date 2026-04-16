import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home, Camera, ShoppingBag, History as HistoryIcon, User, Bell, Calendar as CalendarIcon, GraduationCap } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLanguage } from '../lib/LanguageContext';
import NotificationToast from './NotificationToast';

export default function Layout() {
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();

  const navItems = [
    { path: '/', icon: Home, label: t('home') },
    { path: '/scan', icon: Camera, label: t('scan') },
    { path: '/shop', icon: ShoppingBag, label: t('shop') },
    { path: '/calendar', icon: CalendarIcon, label: t('calendar') },
    { path: '/trainings', icon: GraduationCap, label: t('trainings') },
  ];

  return (
    <div className="flex flex-col h-full" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <NotificationToast />
      {/* Header */}
      <header className="px-6 py-4 flex items-center justify-between bg-white border-b border-secondary">
        <div className="flex flex-col">
          <h1 className="font-serif text-2xl font-bold text-primary tracking-tight">BANAFERT</h1>
          <p className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">
            {language === 'ar' ? 'من النفايات إلى الموارد' : 'Du déchet à la ressource'}
          </p>
        </div>
        <div className="flex gap-2 items-center">
          <button 
            onClick={() => setLanguage('fr')}
            className={cn(
              "text-xs font-bold px-2 py-1 rounded transition-colors",
              language === 'fr' ? "bg-secondary text-primary" : "text-slate-400 hover:bg-secondary/50"
            )}
          >
            FR
          </button>
          <button 
            onClick={() => setLanguage('ar')}
            className={cn(
              "text-xs font-bold px-2 py-1 rounded transition-colors",
              language === 'ar' ? "bg-secondary text-primary" : "text-slate-400 hover:bg-secondary/50"
            )}
          >
            AR
          </button>
          <div className="w-px h-4 bg-secondary mx-1" />
          <button className="p-2 rounded-full hover:bg-secondary transition-colors">
            <Bell size={20} className="text-slate-600" />
          </button>
          <Link to="/profile" className="p-2 rounded-full hover:bg-secondary transition-colors">
            <User size={20} className="text-slate-600" />
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-20">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-secondary px-6 py-3 flex justify-between items-center z-50">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex flex-col items-center gap-1 transition-all",
                isActive ? "text-primary scale-110" : "text-slate-400 hover:text-slate-600"
              )}
            >
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-bold uppercase tracking-tighter">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
