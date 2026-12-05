'use client';

import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import api from '@/lib/apiClient';

const defaultSiteData = {
  company: {
    companyName: 'Paytm Service',
    tagline: 'Digital Payment, Merchant Onboarding & Business Solutions',
    contactEmail: 'support@finsevadigital.in',
    contactPhone: '+91 1800-120-4820',
    whatsappNumber: '+91 98110 48200',
    officeAddress: '4th Floor, Trade Tower, Sector 18, Gurugram, Haryana 122015',
    officeHours: 'Monday - Saturday, 9:30 AM - 6:30 PM IST',
  },
  stats: {
    merchantsOnboarded: 0,
    customersServed: 0,
    availableServices: 0,
    activeJobListings: 0,
  },
};

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [siteData, setSiteData] = useState(defaultSiteData);
  const [siteLoaded, setSiteLoaded] = useState(false);

  const refreshSiteData = useCallback(async () => {
    try {
      const res = await api.get('/site/public');
      setSiteData(res.data);
    } catch {
      // Keep defaults if API is unavailable during initial boot
    } finally {
      setSiteLoaded(true);
    }
  }, []);

  useEffect(() => {
    refreshSiteData();
  }, [refreshSiteData]);

  return (
    <SiteContext.Provider value={{ ...siteData, siteLoaded, refreshSiteData }}>
      {children}
    </SiteContext.Provider>
  );
}

export const useSite = () => useContext(SiteContext);
