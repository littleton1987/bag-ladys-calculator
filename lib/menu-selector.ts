import { EventDetails, WeatherData, MenuRecommendation, MenuItem } from './types';
import { MENU_ITEMS, BEVERAGE_PACKAGE } from './menu';
import { getMonth } from 'date-fns';

function isSummer(date: string): boolean {
  if (!date) return false;
  const month = getMonth(new Date(date));
  return month >= 5 && month <= 8;
}

function findItemById(id: string): MenuItem | undefined {
  return [...MENU_ITEMS.entrees, ...MENU_ITEMS.light].find(item => item.id === id);
}

export function selectMenu(
  details: EventDetails,
  weather?: WeatherData | null
): MenuRecommendation {
  const isHot = weather ? weather.temp > 85 : isSummer(details.date);
  const isCold = weather ? weather.temp < 50 : false;

  // Use manually selected items if provided
  const manualEntrees: MenuItem[] = [];
  for (const id of [details.topSeller1, details.topSeller2, details.topSeller3]) {
    if (id) {
      const item = findItemById(id);
      if (item) manualEntrees.push(item);
    }
  }

  const manualLite = details.liteOption ? findItemById(details.liteOption) : undefined;

  // Fall back to defaults if not all selections made
  const topEntrees = manualEntrees.length === 3
    ? manualEntrees
    : MENU_ITEMS.entrees.slice(0, 3);

  const lightOption = manualLite || MENU_ITEMS.light[0];

  // Lemonade recommendation based on season/weather
  let lemonadeRec: string;
  if (isHot) {
    lemonadeRec = 'Watermelon/Strawberry and Original, perfect for the heat';
  } else if (isCold) {
    lemonadeRec = 'Peach and Original, warm crowd favorites';
  } else {
    lemonadeRec = 'Strawberry and Original, our best sellers';
  }

  const reasoning = manualEntrees.length === 3
    ? 'Hand-picked by your event specialist for the best crowd experience.'
    : 'Our top-selling combination for this event size.';

  return {
    entrees: topEntrees,
    lightOption,
    beverages: BEVERAGE_PACKAGE,
    lemonadeRecommendation: lemonadeRec,
    reasoning,
  };
}
