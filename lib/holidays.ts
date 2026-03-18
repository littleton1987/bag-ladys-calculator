import { getDay, getMonth, getDate } from 'date-fns';

interface HolidayInfo {
  name: string;
  multiplier: number;
}

// Fixed-date holidays (month is 0-indexed)
const FIXED_HOLIDAYS: Record<string, HolidayInfo> = {
  '0-1': { name: "New Year's Day", multiplier: 1.25 },
  '6-4': { name: 'July 4th', multiplier: 1.25 },
  '11-24': { name: 'Christmas Eve', multiplier: 1.20 },
  '11-25': { name: 'Christmas Day', multiplier: 1.20 },
  '11-31': { name: "New Year's Eve", multiplier: 1.25 },
};

// Floating holidays need year-specific calculation
function getMLKDay(year: number): Date {
  // Third Monday of January
  return getNthWeekday(year, 0, 1, 3); // Jan, Monday, 3rd
}

function getPresidentsDay(year: number): Date {
  // Third Monday of February
  return getNthWeekday(year, 1, 1, 3);
}

function getMemorialDay(year: number): Date {
  // Last Monday of May
  return getLastWeekday(year, 4, 1);
}

function getLaborDay(year: number): Date {
  // First Monday of September
  return getNthWeekday(year, 8, 1, 1);
}

function getThanksgiving(year: number): Date {
  // Fourth Thursday of November
  return getNthWeekday(year, 10, 4, 4);
}

function getNthWeekday(year: number, month: number, weekday: number, n: number): Date {
  const first = new Date(year, month, 1);
  let dayOfWeek = first.getDay();
  let diff = weekday - dayOfWeek;
  if (diff < 0) diff += 7;
  return new Date(year, month, 1 + diff + (n - 1) * 7);
}

function getLastWeekday(year: number, month: number, weekday: number): Date {
  const last = new Date(year, month + 1, 0); // last day of month
  let dayOfWeek = last.getDay();
  let diff = dayOfWeek - weekday;
  if (diff < 0) diff += 7;
  return new Date(year, month, last.getDate() - diff);
}

function isSameDay(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();
}

export function getHolidayPremium(date: Date): { isHoliday: boolean; name: string; multiplier: number } {
  const month = getMonth(date);
  const day = getDate(date);
  const year = date.getFullYear();

  // Check fixed holidays
  const key = `${month}-${day}`;
  if (FIXED_HOLIDAYS[key]) {
    return { isHoliday: true, ...FIXED_HOLIDAYS[key] };
  }

  // Check floating holidays
  const floatingHolidays: { date: Date; info: HolidayInfo }[] = [
    { date: getMLKDay(year), info: { name: 'MLK Day', multiplier: 1.10 } },
    { date: getPresidentsDay(year), info: { name: "Presidents' Day", multiplier: 1.10 } },
    { date: getMemorialDay(year), info: { name: 'Memorial Day', multiplier: 1.25 } },
    { date: getLaborDay(year), info: { name: 'Labor Day', multiplier: 1.25 } },
    { date: getThanksgiving(year), info: { name: 'Thanksgiving', multiplier: 1.20 } },
  ];

  // Also check day after Thanksgiving (Black Friday) and weekend around it
  const thanksgiving = getThanksgiving(year);
  const blackFriday = new Date(thanksgiving);
  blackFriday.setDate(blackFriday.getDate() + 1);
  floatingHolidays.push({
    date: blackFriday,
    info: { name: 'Thanksgiving Weekend', multiplier: 1.20 },
  });

  // Christmas week (Dec 26-30)
  for (let d = 26; d <= 30; d++) {
    if (month === 11 && day === d) {
      return { isHoliday: true, name: 'Christmas Week', multiplier: 1.20 };
    }
  }

  for (const holiday of floatingHolidays) {
    if (isSameDay(date, holiday.date)) {
      return { isHoliday: true, ...holiday.info };
    }
  }

  return { isHoliday: false, name: '', multiplier: 1.0 };
}

export function getDayOfWeekPremium(date: Date): { multiplier: number; label: string } {
  const day = getDay(date); // 0 = Sunday, 6 = Saturday

  switch (day) {
    case 0: return { multiplier: 1.10, label: 'Sunday premium' };
    case 5: return { multiplier: 1.08, label: 'Friday premium' };
    case 6: return { multiplier: 1.15, label: 'Saturday premium' };
    default: return { multiplier: 1.00, label: '' };
  }
}

export function getSeasonPremium(date: Date): { multiplier: number; label: string } {
  const month = getMonth(date); // 0-indexed

  // Peak season: April (3) through October (9)
  if (month >= 3 && month <= 9) {
    return { multiplier: 1.05, label: 'Peak season (Apr-Oct)' };
  }
  return { multiplier: 1.00, label: '' };
}
