export interface GeoLocation {
  ip: string;
  country: string;
  city: string;
  region: string;
  geoDisplay: string;
}

export function extractGeoLocation(request: Request): GeoLocation {
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    '';
  const country = request.headers.get('x-vercel-ip-country') || '';
  let city = request.headers.get('x-vercel-ip-city') || '';
  try {
    city = decodeURIComponent(city);
  } catch {
    // ignore decoding errors
  }
  const region = request.headers.get('x-vercel-ip-country-region') || '';

  const locationParts = [city, region, country].filter(Boolean);
  const locationStr = locationParts.length > 0 ? locationParts.join(', ') : '';

  let geoDisplay = '–';
  if (locationStr && ip) {
    geoDisplay = `${locationStr} (IP: ${ip})`;
  } else if (locationStr) {
    geoDisplay = locationStr;
  } else if (ip) {
    geoDisplay = `IP: ${ip}`;
  }

  return { ip, country, city, region, geoDisplay };
}
