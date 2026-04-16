export type SoilType = 'Sableux' | 'Limoneux' | 'Argileux' | 'Calcaire';

export interface AnalysisMetadata {
  latitude?: number;
  longitude?: number;
  region?: string;
  culture?: string;
  season?: string;
  additionalInfo?: string;
  manualSoilType?: string;
  language: string;
}

export interface SoilAnalysis {
  id: string;
  date: string;
  imageUrl: string;
  soilType: SoilType;
  details?: {
    texture: string;
    color: string;
    organicMatter: 'Faible' | 'Moyenne' | 'Élevée';
    drainage: string;
  };
  humidity: number;
  fertility: 'Riche' | 'Moyenne' | 'Pauvre';
  metadata?: AnalysisMetadata;
  groundingMetadata?: any;
  recommendations: {
    waterDose: number;
    irrigationDelay: number;
    banafertDose: number;
    bagsCount: number;
    priceEstimate: number;
    advice: string;
  };
}

export interface Product {
  id: string;
  name: string;
  weight: number;
  price: number;
  description: string;
}

export type Language = 'fr' | 'ar';

export interface Training {
  id: string;
  name_fr: string;
  name_ar: string;
  duration_hours: number;
  price: number;
  description_fr: string;
  description_ar: string;
  prerequisites_fr: string;
  prerequisites_ar: string;
  max_participants: number;
  image_url?: string;
}

export interface TrainingSlot {
  id: string;
  trainingId: string;
  date: string;
  start_time: string;
  end_time: string;
  location: string;
  location_url: string;
  max_participants: number;
  registered: number;
  available: number;
  trainer: string;
  price: number;
}

export interface Booking {
  id: string;
  userId: string;
  slotId: string;
  trainingId: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  booking_date: string;
  participant: {
    full_name: string;
    phone: string;
    email: string;
    cooperative?: string;
  };
  payment: {
    method: 'online' | 'on_site';
    amount: number;
    status: 'pending' | 'paid';
  };
  notes?: string;
  certificate_generated: boolean;
}
