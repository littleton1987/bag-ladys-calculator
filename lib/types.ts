// ============================================
// Bag Lady's Proposal Calculator — Type Definitions
// ============================================

export type EventType = 'corporate' | 'wedding' | 'festival' | 'private' | 'nonprofit';
export type EventSetting = 'indoor' | 'outdoor' | 'both';

export interface EventDetails {
  date: string; // ISO date string
  time: string; // HH:MM format
  guestCount: number;
  location: string;
  eventType: EventType;
  setting: EventSetting;
  taxExempt: boolean;
  topSeller1: string; // menu item ID
  topSeller2: string;
  topSeller3: string;
  liteOption: string; // lite menu item ID
}

export interface WeatherData {
  temp: number; // Fahrenheit
  condition: string; // e.g. "Clear", "Rain", "Clouds"
  description: string; // e.g. "partly cloudy"
  rainChance: number; // 0-100 percentage
  emoji: string;
  summary: string; // human-readable
  pricingMultiplier: number;
  isMock: boolean;
  severeWarning?: string;
}

export interface DistanceData {
  miles: number;
  driveTime: string; // e.g. "25 min"
  lat: number;
  lng: number;
  surchargePerHead: number;
  isMock: boolean;
}

export interface PremiumFactors {
  dayOfWeek: number;
  holiday: number;
  weather: number;
  eventType: number;
  season: number;
}

export interface PremiumDetail {
  label: string;
  value: string;
  applied: boolean;
}

export interface TravelFeeDetails {
  miles: number;
  ratePerMile: number;
  roundTripMiles: number;
  total: number;
}

export interface PricingResult {
  basePerHead: number;
  adjustedPerHead: number;
  premiums: PremiumFactors;
  premiumDetails: PremiumDetail[];
  foodSubtotal: number;
  operationalFee: number;
  gratuity: number;
  preTaxTotal: number;
  salesTax: number;
  travelFee: number;
  travelFeeDetails?: TravelFeeDetails;
  grandTotal: number;
  guestCount: number;
  minimumApplied: boolean;
  distanceSurcharge: number; // kept for compat, always 0 now
  flagForRep?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  costPerServing: number;
  tags: string[];
}

export interface BeveragePackage {
  name: string;
  options: string[];
  extras: string[];
  costPerServing: number;
}

export interface MenuRecommendation {
  entrees: MenuItem[];
  lightOption: MenuItem;
  beverages: BeveragePackage;
  lemonadeRecommendation: string;
  reasoning: string;
}
