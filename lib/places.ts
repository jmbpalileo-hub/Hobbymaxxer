import { supabase } from './supabase';
import type { Venue } from '../types';

const BASE_URL = 'https://places.googleapis.com/v1';
const FIELD_MASK = [
  'places.id',
  'places.displayName',
  'places.formattedAddress',
  'places.addressComponents',
  'places.location',
  'places.rating',
  'places.userRatingCount',
  'places.priceLevel',
  'places.regularOpeningHours',
  'places.photos',
  'places.websiteUri',
  'places.nationalPhoneNumber',
].join(',');

const DETAIL_FIELD_MASK = FIELD_MASK.replace(/places\./g, '');

// Google Places API price level → integer
const PRICE_LEVEL_MAP: Record<string, number> = {
  PRICE_LEVEL_FREE:           0,
  PRICE_LEVEL_INEXPENSIVE:    1,
  PRICE_LEVEL_MODERATE:       2,
  PRICE_LEVEL_EXPENSIVE:      3,
  PRICE_LEVEL_VERY_EXPENSIVE: 4,
};

type GooglePlace = {
  id: string;
  displayName: { text: string };
  formattedAddress: string;
  addressComponents?: { longText: string; types: string[] }[];
  location?: { latitude: number; longitude: number };
  rating?: number;
  userRatingCount?: number;
  priceLevel?: string;
  regularOpeningHours?: { weekdayDescriptions?: string[] };
  photos?: { name: string }[];
  websiteUri?: string;
  nationalPhoneNumber?: string;
};

function apiKey(): string {
  return process.env.EXPO_PUBLIC_GOOGLE_PLACES_API_KEY ?? '';
}

function parseSuburb(components?: { longText: string; types: string[] }[]): string | null {
  if (!components) return null;
  const suburb = components.find((c) =>
    c.types.includes('locality') || c.types.includes('sublocality')
  );
  return suburb?.longText ?? null;
}

function parseHours(place: GooglePlace): Record<string, string> | null {
  const descriptions = place.regularOpeningHours?.weekdayDescriptions;
  if (!descriptions?.length) return null;
  const hours: Record<string, string> = {};
  for (const line of descriptions) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const day = line.slice(0, idx).trim();
    const time = line.slice(idx + 1).trim();
    hours[day] = time;
  }
  return hours;
}

function mapToVenue(place: GooglePlace): Omit<Venue, 'id' | 'is_verified' | 'is_featured'> {
  return {
    google_place_id: place.id,
    name: place.displayName.text,
    address: place.formattedAddress,
    suburb: parseSuburb(place.addressComponents),
    lat: place.location?.latitude ?? null,
    lng: place.location?.longitude ?? null,
    phone: place.nationalPhoneNumber ?? null,
    website: place.websiteUri ?? null,
    google_rating: place.rating ?? null,
    google_review_count: place.userRatingCount ?? null,
    price_level: place.priceLevel ? (PRICE_LEVEL_MAP[place.priceLevel] ?? null) : null,
    hours: parseHours(place),
    photo_reference: place.photos?.[0]?.name ?? null,
  };
}

export async function searchVenuesForHobby(
  query: string,
  hobbyId: string
): Promise<Venue[]> {
  const key = apiKey();
  if (!key || key === 'your_google_places_key') {
    console.warn('Google Places API key not configured');
    return [];
  }

  const res = await fetch(`${BASE_URL}/places:searchText`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': key,
      'X-Goog-FieldMask': FIELD_MASK,
    },
    body: JSON.stringify({
      textQuery: `${query} Brisbane`,
      locationBias: {
        circle: {
          center: { latitude: -27.4698, longitude: 153.0251 },
          radius: 30000.0,
        },
      },
      maxResultCount: 10,
    }),
  });

  if (!res.ok) {
    console.error('Places searchText error:', res.status, await res.text());
    return [];
  }

  const data = await res.json();
  const places: GooglePlace[] = data.places ?? [];
  const venues: Venue[] = [];

  for (const place of places) {
    const venue = await upsertVenue(place, hobbyId);
    if (venue) venues.push(venue);
  }

  return venues;
}

export async function getPlaceDetails(placeId: string): Promise<Venue | null> {
  const key = apiKey();
  if (!key || key === 'your_google_places_key') return null;

  const res = await fetch(`${BASE_URL}/places/${placeId}`, {
    headers: {
      'X-Goog-Api-Key': key,
      'X-Goog-FieldMask': DETAIL_FIELD_MASK,
    },
  });

  if (!res.ok) {
    console.error('Places details error:', res.status);
    return null;
  }

  const place: GooglePlace = await res.json();
  return upsertVenue(place, null);
}

async function upsertVenue(place: GooglePlace, hobbyId: string | null): Promise<Venue | null> {
  const venueData = mapToVenue(place);

  const { data, error } = await supabase
    .from('venues')
    .upsert(venueData, { onConflict: 'google_place_id' })
    .select()
    .single();

  if (error) {
    console.error('upsertVenue:', error.message);
    return null;
  }

  const venue = data as Venue;

  if (hobbyId) {
    await supabase
      .from('hobby_venues')
      .upsert({ hobby_id: hobbyId, venue_id: venue.id }, { onConflict: 'hobby_id,venue_id' });
  }

  return venue;
}
