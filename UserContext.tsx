import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

export type SubscriptionPlan = 'none' | 'small' | 'medium' | 'large';

interface UserProfile {
  fullName: string;
  phone: string;
  email: string;
  notifications: boolean;
  subscriptionPlan: SubscriptionPlan;
  subscriptionActive: boolean;
}

interface UserContextType {
  profile: UserProfile;
  updateProfile: (updates: Partial<UserProfile>) => void;
  subscribeToPlan: (planId: SubscriptionPlan) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('banafert_profile');
    return saved ? JSON.parse(saved) : {
      fullName: 'Ahmed Benali',
      phone: '0612345678',
      email: 'ahmed.benali@email.com',
      notifications: true,
      subscriptionPlan: 'none',
      subscriptionActive: false
    };
  });

  useEffect(() => {
    localStorage.setItem('banafert_profile', JSON.stringify(profile));
  }, [profile]);

  const updateProfile = (updates: Partial<UserProfile>) => {
    setProfile(prev => ({ ...prev, ...updates }));
  };

  const subscribeToPlan = (planId: SubscriptionPlan) => {
    setProfile(prev => ({
      ...prev,
      subscriptionPlan: planId,
      subscriptionActive: planId !== 'none'
    }));
  };

  return (
    <UserContext.Provider value={{ profile, updateProfile, subscribeToPlan }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
