import { NextRequest, NextResponse } from 'next/server';
import { WeatherData } from '@/lib/types';

const OPENWEATHER_API_KEY = process.env.OPENWEATHER_API_KEY;

function getMockWeather(): WeatherData {
  return {
    temp: 75,
    condition: 'Clear',
    description: 'partly cloudy',
    rainChance: 15,
    emoji: '⛅',
    summary: '75°F, Partly Cloudy',
    pricingMultiplier: 1.0,
    isMock: true,
  };
}

function conditionToEmoji(condition: string): string {
  const map: Record<string, string> = {
    Clear: '☀️',
    Clouds: '☁️',
    Rain: '🌧️',
    Drizzle: '🌦️',
    Thunderstorm: '⛈️',
    Snow: '❄️',
    Mist: '🌫️',
    Fog: '🌫️',
    Haze: '🌫️',
  };
  return map[condition] || '🌤️';
}

function getWeatherPricingMultiplier(temp: number, rainChance: number, condition: string): number {
  if (['Thunderstorm'].includes(condition)) return 1.0; // Flag severe, don't multiply
  if (rainChance > 60) return 1.05;
  if (temp > 95) return 1.05;
  if (temp < 45) return 0.97;
  return 1.0;
}

export async function POST(req: NextRequest) {
  try {
    const { lat, lng, date } = await req.json();

    if (!OPENWEATHER_API_KEY) {
      return NextResponse.json(getMockWeather());
    }

    // OpenWeatherMap 5-day forecast
    const url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lng}&units=imperial&appid=${OPENWEATHER_API_KEY}`;
    const res = await fetch(url);

    if (!res.ok) {
      return NextResponse.json(getMockWeather());
    }

    const data = await res.json();

    // Find forecast closest to event date
    const eventDate = new Date(date);
    const now = new Date();
    const daysDiff = Math.ceil((eventDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

    if (daysDiff > 5 || daysDiff < 0) {
      return NextResponse.json({
        ...getMockWeather(),
        summary: 'Forecast unavailable (event is more than 5 days out)',
      });
    }

    // Find the noon forecast for the event day
    const targetDate = date;
    const forecast = data.list?.find((item: { dt_txt: string }) => {
      return item.dt_txt.startsWith(targetDate) && item.dt_txt.includes('12:00');
    }) || data.list?.[0];

    if (!forecast) {
      return NextResponse.json(getMockWeather());
    }

    const temp = Math.round(forecast.main.temp);
    const condition = forecast.weather[0]?.main || 'Clear';
    const description = forecast.weather[0]?.description || 'clear sky';
    const rainChance = (forecast.pop || 0) * 100;
    const emoji = conditionToEmoji(condition);

    const weatherData: WeatherData = {
      temp,
      condition,
      description,
      rainChance: Math.round(rainChance),
      emoji,
      summary: `${temp}°F, ${description}`,
      pricingMultiplier: getWeatherPricingMultiplier(temp, rainChance, condition),
      isMock: false,
      severeWarning: condition === 'Thunderstorm' ? 'Thunderstorm in forecast' : undefined,
    };

    return NextResponse.json(weatherData);
  } catch {
    return NextResponse.json(getMockWeather());
  }
}
