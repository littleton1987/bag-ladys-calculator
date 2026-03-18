'use client';

import { EventDetails, EventType, EventSetting } from '@/lib/types';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CalendarDays, Users, MapPin } from 'lucide-react';

interface ProposalFormProps {
  details: EventDetails;
  onChange: (details: EventDetails) => void;
}

export function ProposalForm({ details, onChange }: ProposalFormProps) {
  const update = (field: keyof EventDetails, value: string | number | boolean) => {
    onChange({ ...details, [field]: value });
  };

  return (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle className="text-xl font-bold flex items-center gap-2">
          <CalendarDays className="h-5 w-5 text-primary" />
          Event Details
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="date" className="text-sm font-semibold">Event Date</Label>
            <Input
              id="date"
              type="date"
              value={details.date}
              onChange={(e) => update('date', e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="time" className="text-sm font-semibold">Event Time</Label>
            <Input
              id="time"
              type="time"
              value={details.time}
              onChange={(e) => update('time', e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="guestCount" className="text-sm font-semibold flex items-center gap-1.5">
            <Users className="h-4 w-4 text-muted-foreground" />
            Guest Count
          </Label>
          <Input
            id="guestCount"
            type="number"
            min={1}
            placeholder="e.g. 100"
            value={details.guestCount || ''}
            onChange={(e) => update('guestCount', parseInt(e.target.value, 10) || 0)}
          />
          {details.guestCount > 0 && details.guestCount < 25 && (
            <p className="text-xs text-destructive">Minimum 25 guests required</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="location" className="text-sm font-semibold flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            Event Location / Address
          </Label>
          <Input
            id="location"
            placeholder="e.g. 123 Commerce St, Nashville, TN"
            value={details.location}
            onChange={(e) => update('location', e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-semibold">Event Type</Label>
          <Select
            value={details.eventType}
            onValueChange={(val) => update('eventType', val as EventType)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select event type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="corporate">Corporate</SelectItem>
              <SelectItem value="wedding">Wedding</SelectItem>
              <SelectItem value="festival">Festival / Public</SelectItem>
              <SelectItem value="private">Private Party</SelectItem>
              <SelectItem value="nonprofit">Non-Profit</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-semibold">Setting</Label>
          <div className="flex gap-3">
            {(['indoor', 'outdoor', 'both'] as EventSetting[]).map((setting) => (
              <Button
                key={setting}
                type="button"
                variant={details.setting === setting ? 'default' : 'outline'}
                size="default"
                onClick={() => update('setting', setting)}
                className="capitalize rounded-full px-5"
              >
                {setting}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between py-1">
          <Label htmlFor="taxExempt" className="text-sm font-semibold">Tax Exempt</Label>
          <Switch
            id="taxExempt"
            checked={details.taxExempt}
            onCheckedChange={(val) => update('taxExempt', val)}
          />
        </div>
      </CardContent>
    </Card>
  );
}
