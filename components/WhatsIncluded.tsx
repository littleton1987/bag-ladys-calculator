'use client';

import { MenuRecommendation } from '@/lib/types';
import { BEVERAGE_PACKAGE } from '@/lib/menu';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Check, UtensilsCrossed, GlassWater, Sparkles } from 'lucide-react';

interface WhatsIncludedProps {
  menu: MenuRecommendation | null;
}

export function WhatsIncluded({ menu }: WhatsIncludedProps) {
  if (!menu) {
    return (
      <Card className="bg-muted/50">
        <CardHeader>
          <CardTitle className="text-lg">What&apos;s Included</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Menu selections appear here based on your event details
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="pb-4 border-b border-border">
        <CardTitle className="text-lg flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          What&apos;s Included
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-4">
        {/* Top 3 Sellers */}
        <div className="space-y-1">
          <div className="flex items-center gap-2 mb-2">
            <UtensilsCrossed className="h-4 w-4 text-secondary-foreground" />
            <span className="text-sm font-semibold">3 Top Sellers</span>
          </div>
          {menu.entrees.map((item) => (
            <div key={item.id} className="flex items-start gap-2 pl-6">
              <Check className="h-4 w-4 text-secondary-foreground mt-0.5 shrink-0" />
              <div>
                <span className="text-sm font-medium">{item.name}</span>
                <p className="text-xs text-muted-foreground">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <Separator />

        {/* Lite Option */}
        <div className="space-y-1">
          <div className="flex items-center gap-2 mb-2">
            <UtensilsCrossed className="h-4 w-4 text-secondary-foreground" />
            <span className="text-sm font-semibold">1 Lite Option</span>
          </div>
          <div className="flex items-start gap-2 pl-6">
            <Check className="h-4 w-4 text-secondary-foreground mt-0.5 shrink-0" />
            <div>
              <span className="text-sm font-medium">{menu.lightOption.name}</span>
              <p className="text-xs text-muted-foreground">{menu.lightOption.description}</p>
            </div>
          </div>
        </div>

        <Separator />

        {/* Beverages */}
        <div className="space-y-1">
          <div className="flex items-center gap-2 mb-2">
            <GlassWater className="h-4 w-4 text-secondary-foreground" />
            <span className="text-sm font-semibold">Beverage Program</span>
          </div>
          <div className="flex items-start gap-2 pl-6">
            <Check className="h-4 w-4 text-secondary-foreground mt-0.5 shrink-0" />
            <div>
              <span className="text-sm font-medium">{BEVERAGE_PACKAGE.name}</span>
              <p className="text-xs text-muted-foreground">
                {BEVERAGE_PACKAGE.options.join(', ')}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-2 pl-6">
            <Check className="h-4 w-4 text-secondary-foreground mt-0.5 shrink-0" />
            <div>
              <span className="text-sm font-medium">Pepsi Products</span>
              <p className="text-xs text-muted-foreground">
                {BEVERAGE_PACKAGE.extras.join(', ')}
              </p>
            </div>
          </div>
        </div>

        {/* Menu reasoning */}
        {menu.reasoning && (
          <>
            <Separator />
            <p className="text-xs text-muted-foreground italic">
              {menu.reasoning}
            </p>
          </>
        )}
      </CardContent>
    </Card>
  );
}
