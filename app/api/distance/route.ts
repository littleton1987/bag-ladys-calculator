import { NextRequest, NextResponse } from 'next/server';
import { DistanceData } from '@/lib/types';

const GOOGLE_MAPS_API_KEY = process.env.GOOGLE_MAPS_API_KEY;
const NASHVILLE_CENTER_LAT = parseFloat(process.env.NASHVILLE_CENTER_LAT || '36.1868');
const NASHVILLE_CENTER_LNG = parseFloat(process.env.NASHVILLE_CENTER_LNG || '-86.8065');

function getMockDistance(): DistanceData {
  return {
    miles: 15,
    driveTime: '20 min',
    lat: 36.1868,
    lng: -86.8065,
    surchargePerHead: 0,
    isMock: true,
  };
}

export async function POST(req: NextRequest) {
  try {
    const { address } = await req.json();

    if (!address) {
      return NextResponse.json(getMockDistance());
    }

    if (!GOOGLE_MAPS_API_KEY) {
      return NextResponse.json(getMockDistance());
    }

    // Geocode the address first
    const geocodeUrl = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${GOOGLE_MAPS_API_KEY}`;
    const geocodeRes = await fetch(geocodeUrl);
    const geocodeData = await geocodeRes.json();

    if (!geocodeData.results?.[0]) {
      return NextResponse.json(getMockDistance());
    }

    const { lat, lng } = geocodeData.results[0].geometry.location;

    // Distance Matrix
    const distUrl = `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${NASHVILLE_CENTER_LAT},${NASHVILLE_CENTER_LNG}&destinations=${lat},${lng}&units=imperial&key=${GOOGLE_MAPS_API_KEY}`;
    const distRes = await fetch(distUrl);
    const distData = await distRes.json();

    const element = distData.rows?.[0]?.elements?.[0];
    if (!element || element.status !== 'OK') {
      return NextResponse.json(getMockDistance());
    }

    // Distance in miles (API returns meters)
    const miles = Math.round(element.distance.value / 1609.34);
    const driveTime = element.duration.text;

    const result: DistanceData = {
      miles,
      driveTime,
      lat,
      lng,
      surchargePerHead: 0, // travel fee is now calculated in the pricing engine
      isMock: false,
    };

    return NextResponse.json(result);
  } catch {
    return NextResponse.json(getMockDistance());
  }
}
