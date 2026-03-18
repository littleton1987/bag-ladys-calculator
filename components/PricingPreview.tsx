'use client';

import { PricingResult, WeatherData, DistanceData } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { CloudSun, MapPin, Calendar, AlertTriangle, Info, Truck } from 'lucide-react';

interface PricingPreviewProps {
  pricing: PricingResult | null;
  weather: WeatherData | null;
  distance: DistanceData | null;
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

function formatPercent(multiplier: number): string {
  const pct = (multiplier - 1) * 100;
  if (pct === 0) return 'none';
  return `${pct > 0 ? '+' : ''}${pct.toFixed(0)}%`;
}

export function PricingPreview({ pricing, weather, distance }: PricingPreviewProps) {
  if (!pricing) {
    return (
      <Card className="bg-muted/50">
        <CardHeader>
          <CardTitle className="text-lg">Live Pricing</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Enter event details to see live pricing
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="pb-4 border-b border-border">
          <CardTitle className="text-lg">Live Pricing</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 pt-4">
          {/* Per-head and subtotal */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Per Head</span>
              <span className="text-lg font-semibold">{formatCurrency(pricing.adjustedPerHead)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Food Subtotal ({pricing.guestCount} guests)</span>
              <span>{formatCurrency(pricing.foodSubtotal)}</span>
            </div>
          </div>

          <Separator />

          {/* Fees breakdown */}
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">+ Operational Fee (23%)</span>
              <span>{formatCurrency(pricing.operationalFee)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">+ Gratuity (18%)</span>
              <span>{formatCurrency(pricing.gratuity)}</span>
            </div>
            {pricing.salesTax > 0 ? (
              <div className="flex justify-between">
                <span className="text-muted-foreground">+ Sales Tax (9.25%)</span>
                <span>{formatCurrency(pricing.salesTax)}</span>
              </div>
            ) : (
              <div className="flex justify-between text-secondary-foreground">
                <span>Tax Exempt</span>
                <span>$0.00</span>
              </div>
            )}
          </div>

          {/* Travel fee */}
          {pricing.travelFee > 0 && pricing.travelFeeDetails && (
            <>
              <Separator />
              <div className="flex justify-between items-start text-sm">
                <div className="flex items-start gap-2">
                  <Truck className="h-4 w-4 mt-0.5 text-muted-foreground shrink-0" />
                  <div>
                    <span className="text-muted-foreground">Travel Fee</span>
                    <p className="text-xs text-muted-foreground">
                      {pricing.travelFeeDetails.roundTripMiles} mi round trip @ ${pricing.travelFeeDetails.ratePerMile}/mi
                    </p>
                  </div>
                </div>
                <span className="font-medium">{formatCurrency(pricing.travelFee)}</span>
              </div>
            </>
          )}

          <Separator />

          {/* Grand total with gold highlight */}
          <div className="bg-primary/10 rounded-xl p-4 -mx-1">
            <div className="flex justify-between items-center">
              <span className="font-semibold text-base">TOTAL</span>
              <span className="text-2xl font-bold text-primary">{formatCurrency(pricing.grandTotal)}</span>
            </div>
          </div>

          <Separator />

          {/* Context badges */}
          <div className="space-y-2">
            {weather && (
              <div className="flex items-center gap-2 text-sm">
                <CloudSun className="h-4 w-4 text-muted-foreground" />
                <span>
                  {weather.emoji} {weather.temp}°F, {weather.description}
                  {weather.isMock && <span className="text-xs text-muted-foreground ml-1">(estimate)</span>}
                </span>
              </div>
            )}

            {distance && (
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span>
                  {distance.miles} miles from home base
                  {distance.isMock && <span className="text-xs text-muted-foreground ml-1">(estimate)</span>}
                </span>
              </div>
            )}

            {/* Applied premiums */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {pricing.premiumDetails
                .filter((d) => d.applied)
                .map((d, i) => (
                  <Badge key={i} variant="secondary" className="text-xs">
                    <Calendar className="h-3 w-3 mr-1" />
                    {d.label}
                  </Badge>
                ))}
              {pricing.minimumApplied && (
                <Badge variant="outline" className="text-xs text-amber-600 border-amber-300">
                  Minimum applied
                </Badge>
              )}
            </div>
          </div>

          {/* Flags/warnings */}
          {pricing.flagForRep && (
            <div className="flex items-start gap-2 p-3 bg-primary/5 border border-primary/20 rounded-lg text-sm text-foreground">
              <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
              <span>{pricing.flagForRep}</span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Pricing Rationale */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm flex items-center gap-2">
            <Info className="h-4 w-4" />
            Pricing Rationale
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-xs text-muted-foreground">
          <div>
            <span className="font-medium text-foreground">Base per head:</span>{' '}
            {formatCurrency(pricing.basePerHead)} for {pricing.guestCount} guests.
            {pricing.guestCount <= 50 && ' Small events carry a premium due to fixed setup, transport, and staffing costs that don\'t scale down.'}
            {pricing.guestCount > 50 && pricing.guestCount <= 120 && ' Mid-size events hit the sweet spot for per-head efficiency while maintaining full service quality.'}
            {pricing.guestCount > 120 && pricing.guestCount <= 300 && ' Larger events benefit from volume pricing as fixed costs spread across more guests.'}
            {pricing.guestCount > 300 && ' High-volume pricing reflects economies of scale for large-format service.'}
          </div>

          {pricing.premiums.dayOfWeek !== 1.0 && (
            <div>
              <span className="font-medium text-foreground">Day of week ({formatPercent(pricing.premiums.dayOfWeek)}):</span>{' '}
              Weekend events command premium pricing due to higher demand and staffing costs. Friday through Sunday are peak booking days in Nashville.
            </div>
          )}

          {pricing.premiums.holiday !== 1.0 && (
            <div>
              <span className="font-medium text-foreground">Holiday ({formatPercent(pricing.premiums.holiday)}):</span>{' '}
              Holiday events require premium staffing pay and compete with higher seasonal demand across all catering vendors.
            </div>
          )}

          {pricing.premiums.season !== 1.0 && (
            <div>
              <span className="font-medium text-foreground">Peak season ({formatPercent(pricing.premiums.season)}):</span>{' '}
              April through October is peak outdoor event season in Nashville. Higher demand across the market means tighter availability and premium positioning.
            </div>
          )}

          {pricing.premiums.eventType !== 1.0 && (
            <div>
              <span className="font-medium text-foreground">Event type ({formatPercent(pricing.premiums.eventType)}):</span>{' '}
              {pricing.premiums.eventType > 1.0
                ? 'This event type typically expects elevated service, presentation, and coordination, which is reflected in the pricing.'
                : 'Discounted rate applied to support community and non-profit events.'}
            </div>
          )}

          {pricing.premiums.weather !== 1.0 && (
            <div>
              <span className="font-medium text-foreground">Weather ({formatPercent(pricing.premiums.weather)}):</span>{' '}
              {pricing.premiums.weather > 1.0
                ? 'Weather conditions may require additional logistics like tent coverage, extra ice, or cold beverage prep.'
                : 'Cooler weather reduces some operational costs, passed along as a slight discount.'}
            </div>
          )}

          {pricing.travelFee > 0 && pricing.travelFeeDetails && (
            <div>
              <span className="font-medium text-foreground">Travel fee ({formatCurrency(pricing.travelFee)}):</span>{' '}
              Events beyond 50 miles from our home base include a travel fee at market rate ($3.50/mile round trip) covering fuel, drive time, and extended logistics.
            </div>
          )}

          {pricing.minimumApplied && (
            <div>
              <span className="font-medium text-foreground">Minimum applied:</span>{' '}
              The food subtotal was adjusted to meet the $1,500 minimum event threshold. This covers fixed costs including truck transport, generator, setup/breakdown, and dedicated staffing regardless of guest count.
            </div>
          )}

          <div>
            <span className="font-medium text-foreground">Fee structure:</span>{' '}
            The 23% operational fee covers truck logistics, generator fuel, equipment maintenance, insurance, and event coordination. The 18% gratuity goes directly to the on-site crew. Nashville sales tax is 9.25%.
          </div>

          <div className="pt-1 text-[10px] italic">
            Pricing is competitive with Nashville food truck catering market rates of $12-$25/head for comparable service levels.
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
