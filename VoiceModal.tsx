import { useState, useEffect } from 'react';
import { Mic, X, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../lib/LanguageContext';
import { cn } from '../lib/utils';

interface VoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCommand: (command: string) => void;
}

export default function VoiceModal({ isOpen, onClose, onCommand }: VoiceModalProps) {
  const { t, language } = useLanguage();
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [status, setStatus] = useState<'idle' | 'listening' | 'processing' | 'success' | 'error'>('idle');

  useEffect(() => {
    if (isOpen) {
      startListening();
    } else {
      stopListening();
    }
  }, [isOpen]);

  const startListening = () => {
    setStatus('listening');
    setIsListening(true);
    setTranscript('');
    
    // Simulate speech recognition
    setTimeout(() => {
      // Randomly choose between analysis and order for variety in mock
      const isOrder = Math.random() > 0.5;
      let mockTranscript = "";
      
      if (isOrder) {
        mockTranscript = language === 'ar' ? 'طلب 5 أكياس' : 'Commander 5 sacs';
      } else {
        mockTranscript = language === 'ar' ? 'حلل تربتي' : 'Analyse mon sol';
      }
      
      setTranscript(mockTranscript);
      setStatus('processing');
      
      setTimeout(() => {
        setStatus('success');
        setTimeout(() => {
          onCommand(mockTranscript);
          onClose();
        }, 1500);
      }, 2000);
    }, 3000);
  };

  const stopListening = () => {
    setIsListening(false);
    setStatus('idle');
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end justify-center p-6 bg-black/40 backdrop-blur-sm">
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          className="w-full max-w-md bg-white rounded-t-[40px] p-8 space-y-8 shadow-2xl"
        >
          <div className="flex justify-between items-center">
            <h3 className="font-serif text-xl text-slate-800">{t('voiceCommand')}</h3>
            <button onClick={onClose} className="p-2 rounded-full bg-secondary">
              <X size={20} />
            </button>
          </div>

          <div className="flex flex-col items-center justify-center space-y-6 py-4">
            <div className="relative">
              <div className={cn(
                "w-24 h-24 rounded-full flex items-center justify-center transition-all duration-500",
                status === 'listening' ? "bg-primary text-white scale-110" : 
                status === 'processing' ? "bg-accent text-white" :
                status === 'success' ? "bg-green-500 text-white" : "bg-secondary text-slate-400"
              )}>
                {status === 'processing' ? <Loader2 className="animate-spin" size={32} /> :
                 status === 'success' ? <CheckCircle2 size={32} /> :
                 status === 'error' ? <AlertCircle size={32} /> : <Mic size={32} />}
              </div>
              {status === 'listening' && (
                <>
                  <motion.div 
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute inset-0 rounded-full bg-primary/20"
                  />
                  <motion.div 
                    animate={{ scale: [1, 2, 1], opacity: [0.3, 0, 0.3] }}
                    transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
                    className="absolute inset-0 rounded-full bg-primary/10"
                  />
                </>
              )}
            </div>

            <div className="text-center space-y-2">
              <p className={cn(
                "font-bold text-lg transition-colors",
                status === 'listening' ? "text-primary" : "text-slate-800"
              )}>
                {status === 'listening' ? t('listening') : 
                 status === 'processing' ? t('voiceProcessing') : 
                 status === 'success' ? t('understood') : t('voiceCommand')}
              </p>
              <p className="text-sm text-slate-400 italic min-h-[1.5rem]">
                {transcript || t('voiceExample')}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={onClose}
              className="py-4 rounded-2xl font-bold text-slate-500 bg-secondary hover:bg-secondary/80 transition-colors"
            >
              {t('cancel')}
            </button>
            <button 
              onClick={startListening}
              className="py-4 rounded-2xl font-bold text-white bg-primary shadow-lg shadow-primary/20 hover:scale-105 transition-transform"
            >
              {t('retry')}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
