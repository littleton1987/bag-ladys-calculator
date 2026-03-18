import {
  EventDetails,
  WeatherData,
  DistanceData,
  PricingResult,
  PremiumFactors,
  PremiumDetail,
  TravelFeeDetails,
} from './types';
import { getHolidayPremium, getDayOfWeekPremium, getSeasonPremium } from './holidays';

// ============================================
// Constants (non-negotiable business rules)
// ============================================
const TAX_RATE = 0.0925;
const GRATUITY_RATE = 0.18;
const OP_FEE_RATE = 0.23;
const HARD_FLOOR = 1500;
const TRAVEL_FEE_THRESHOLD_MILES = 50;
const TRAVEL_FEE_PER_MILE = 3.50; // premium market rate per mile

// ============================================
// Base Price Per Head (sliding scale)
// ============================================
export function getBasePerHead(guestCount: number): number {
  if (guestCount <= 50) return 16.00;
  if (guestCount <= 80) return 15.50;
  if (guestCount <= 120) return 15.00;
  if (guestCount <= 200) return 14.50;
  if (guestCount <= 300) return 13.75;
  if (guestCount <= 500) return 13.25;
  return 12.00;
}

// ============================================
// Event Type Multiplier
// ============================================
function getEventTypeMultiplier(eventType: string): { multiplier: number; label: string } {
  switch (eventType) {
    case 'corporate': return { multiplier: 1.10, label: 'Corporate premium' };
    case 'wedding': return { multiplier: 1.15, label: 'Wedding premium' };
    case 'festival': return { multiplier: 1.00, label: '' };
    case 'private': return { multiplier: 1.05, label: 'Private party premium' };
    case 'nonprofit': return { multiplier: 0.95, label: 'Non-profit discount' };
    default: return { multiplier: 1.00, label: '' };
  }
}

// ============================================
// Travel Fee (50+ miles from home base)
// ============================================
export function calculateTravelFee(miles: number): { fee: number; details?: TravelFeeDetails; flag?: string } {
  if (miles <= TRAVEL_FEE_THRESHOLD_MILES) {
    return { fee: 0 };
  }

  const roundTripMiles = miles * 2;
  const total = Math.round(roundTripMiles * TRAVEL_FEE_PER_MILE * 100) / 100;

  return {
    fee: total,
    details: {
      miles,
      ratePerMile: TRAVEL_FEE_PER_MILE,
      roundTripMiles,
      total,
    },
    flag: miles > 100 ? 'Long distance event, confirm logistics with client' : undefined,
  };
}

// ============================================
// Weather Pricing Adjustment
// ============================================
function getWeatherMultiplier(weather: WeatherData): { multiplier: number; label: string } {
  if (weather.severeWarning) {
    return { multiplier: 1.0, label: 'Severe weather warning, review manually' };
  }
  if (weather.rainChance > 60) {
    return { multiplier: 1.05, label: 'Rain forecast, tent/cover logistics' };
  }
  if (weather.temp > 95) {
    return { multiplier: 1.05, label: 'Extreme heat, extra ice/cold beverages' };
  }
  if (weather.temp < 45) {
    return { multiplier: 0.97, label: 'Cold weather discount' };
  }
  return { multiplier: 1.0, label: '' };
}

// ============================================
// Minimum Floor Enforcement
// ============================================
function enforceMinimum(subtotal: number): { adjusted: number; applied: boolean } {
  if (subtotal < HARD_FLOOR) {
    return { adjusted: HARD_FLOOR, applied: true };
  }
  return { adjusted: subtotal, applied: false };
}

// ============================================
// Full Pricing Calculation
// ============================================
export function calculatePricing(
  details: EventDetails,
  weather?: WeatherData | null,
  distance?: DistanceData | null
): PricingResult {
  const eventDate = new Date(details.date);
  const guestCount = Math.max(details.guestCount, 1);

  // Base per-head price
  const basePerHead = getBasePerHead(guestCount);

  // Calculate all premium factors (no distance in per-head anymore)
  const dayOfWeek = getDayOfWeekPremium(eventDate);
  const holiday = getHolidayPremium(eventDate);
  const season = getSeasonPremium(eventDate);
  const eventTypeInfo = getEventTypeMultiplier(details.eventType);
  const weatherInfo = weather ? getWeatherMultiplier(weather) : { multiplier: 1.0, label: '' };

  // Travel fee is a separate line item, not baked into per-head
  const travelInfo = distance ? calculateTravelFee(distance.miles) : { fee: 0 };

  const premiums: PremiumFactors = {
    dayOfWeek: dayOfWeek.multiplier,
    holiday: holiday.multiplier,
    weather: weatherInfo.multiplier,
    eventType: eventTypeInfo.multiplier,
    season: season.multiplier,
  };

  // Build premium details for display
  const premiumDetails: PremiumDetail[] = [
    { label: dayOfWeek.label, value: `${((dayOfWeek.multiplier - 1) * 100).toFixed(0)}%`, applied: dayOfWeek.multiplier !== 1.0 },
    { label: holiday.isHoliday ? `${holiday.name}` : 'No holiday', value: `${((holiday.multiplier - 1) * 100).toFixed(0)}%`, applied: holiday.isHoliday },
    { label: season.label, value: `${((season.multiplier - 1) * 100).toFixed(0)}%`, applied: season.multiplier !== 1.0 },
    { label: eventTypeInfo.label, value: `${((eventTypeInfo.multiplier - 1) * 100).toFixed(0)}%`, applied: eventTypeInfo.multiplier !== 1.0 },
    { label: weatherInfo.label, value: `${((weatherInfo.multiplier - 1) * 100).toFixed(0)}%`, applied: weatherInfo.multiplier !== 1.0 },
  ].filter(d => d.label !== '');

  // Add travel fee as a premium detail if applicable
  if (travelInfo.fee > 0 && travelInfo.details) {
    premiumDetails.push({
      label: `Travel fee (${travelInfo.details.roundTripMiles} mi round trip @ $${TRAVEL_FEE_PER_MILE}/mi)`,
      value: `$${travelInfo.fee.toLocaleString()}`,
      applied: true,
    });
  }

  // Calculate adjusted per-head (no distance surcharge, just multipliers)
  const multipliedPerHead = basePerHead
    * dayOfWeek.multiplier
    * holiday.multiplier
    * season.multiplier
    * eventTypeInfo.multiplier
    * weatherInfo.multiplier;

  const adjustedPerHead = Math.round(multipliedPerHead * 100) / 100;

  // Food subtotal with minimum enforcement
  const rawFoodSubtotal = adjustedPerHead * guestCount;
  const { adjusted: foodSubtotal, applied: minimumApplied } = enforceMinimum(rawFoodSubtotal);

  // Fee calculation order:
  // Food Subtotal
  //   + Operational Fee (23% of food subtotal)
  //   = Service Subtotal
  //   + Gratuity (18% of food subtotal)
  //   = Pre-Tax Total
  //   + Sales Tax (9.25% of pre-tax total) unless tax exempt
  //   + Travel Fee (flat line item)
  //   = GRAND TOTAL
  const operationalFee = Math.round(foodSubtotal * OP_FEE_RATE * 100) / 100;
  const gratuity = Math.round(foodSubtotal * GRATUITY_RATE * 100) / 100;
  const preTaxTotal = foodSubtotal + operationalFee + gratuity;
  const salesTax = details.taxExempt ? 0 : Math.round(preTaxTotal * TAX_RATE * 100) / 100;
  const grandTotal = Math.round((preTaxTotal + salesTax + travelInfo.fee) * 100) / 100;

  // Build flags
  const flags: string[] = [];
  if (travelInfo.flag) flags.push(travelInfo.flag);
  if (weather?.severeWarning) flags.push(`Severe weather: ${weather.severeWarning}`);
  if (minimumApplied) flags.push('Minimum event price applied');

  return {
    basePerHead,
    adjustedPerHead: minimumApplied ? Math.round((foodSubtotal / guestCount) * 100) / 100 : adjustedPerHead,
    premiums,
    premiumDetails,
    foodSubtotal,
    operationalFee,
    gratuity,
    preTaxTotal,
    salesTax,
    travelFee: travelInfo.fee,
    travelFeeDetails: travelInfo.details,
    grandTotal,
    guestCount,
    minimumApplied,
    distanceSurcharge: 0, // deprecated, kept for compat
    flagForRep: flags.length > 0 ? flags.join(' | ') : undefined,
  };
}
