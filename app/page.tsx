'use client';

import { useState, useEffect, useCallback } from 'react';
import { EventDetails, PricingResult, WeatherData, DistanceData, MenuRecommendation } from '@/lib/types';
import { calculatePricing } from '@/lib/pricing-engine';
import { selectMenu } from '@/lib/menu-selector';
import { ProposalForm } from '@/components/ProposalForm';
import { PricingPreview } from '@/components/PricingPreview';
import { WhatsIncluded } from '@/components/WhatsIncluded';

const DEFAULT_DETAILS: EventDetails = {
  date: '',
  time: '17:00',
  guestCount: 100,
  location: '',
  eventType: 'corporate',
  setting: 'outdoor',
  taxExempt: false,
  topSeller1: '',
  topSeller2: '',
  topSeller3: '',
  liteOption: '',
};

export default function Home() {
  const [details, setDetails] = useState<EventDetails>(DEFAULT_DETAILS);
  const [pricing, setPricing] = useState<PricingResult | null>(null);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [distance, setDistance] = useState<DistanceData | null>(null);
  const [menu, setMenu] = useState<MenuRecommendation | null>(null);

  // Recalculate pricing whenever details, weather, or distance change
  useEffect(() => {
    if (details.guestCount >= 25) {
      const result = calculatePricing(details, weather, distance);
      setPricing(result);
    }
  }, [details, weather, distance]);

  // Update menu selection when relevant details change
  useEffect(() => {
    const m = selectMenu(details, weather);
    setMenu(m);
  }, [details, weather]);

  // Fetch weather + distance when location/date change
  const fetchExternalData = useCallback(async () => {
    if (!details.location) return;

    try {
      const distRes = await fetch('/api/distance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ address: details.location }),
      });
      if (distRes.ok) {
        const distData = await distRes.json();
        setDistance(distData);

        if (details.date && distData.lat && distData.lng) {
          const wxRes = await fetch('/api/weather', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              lat: distData.lat,
              lng: distData.lng,
              date: details.date,
            }),
          });
          if (wxRes.ok) {
            const wxData = await wxRes.json();
            setWeather(wxData);
          }
        }
      }
    } catch {
      // Silently fall back to mock data
    }
  }, [details.location, details.date]);

  useEffect(() => {
    if (!details.location) return;
    const timer = setTimeout(fetchExternalData, 800);
    return () => clearTimeout(timer);
  }, [details.location, details.date, fetchExternalData]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3">
          <ProposalForm
            details={details}
            onChange={setDetails}
          />
        </div>
        <div className="lg:col-span-2">
          <div className="lg:sticky lg:top-6 space-y-6">
            <PricingPreview pricing={pricing} weather={weather} distance={distance} />
            <WhatsIncluded menu={menu} />
          </div>
        </div>
      </div>
    </div>
  );
}
