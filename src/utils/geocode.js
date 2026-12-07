// Turns a Singapore postal code into coordinates (+ street address when available).
// 1. OneMap (Singapore Land Authority) – most accurate, needs a free account:
//    set ONEMAP_EMAIL and ONEMAP_PASSWORD in .env (register at https://www.onemap.gov.sg/apidocs/register)
// 2. OpenStreetMap Nominatim – free fallback, max 1 request/second, some postal codes missing.

const cache = new Map(); // postalCode -> { result, at }
const TTL = 7 * 24 * 60 * 60 * 1000;

let oneMapToken = null;
let oneMapTokenExpiry = 0;

async function getOneMapToken() {
  const { ONEMAP_EMAIL: email, ONEMAP_PASSWORD: password } = process.env;
  if (!email || !password) return null;
  if (oneMapToken && Date.now() < oneMapTokenExpiry - 60_000) return oneMapToken;
  const res = await fetch("https://www.onemap.gov.sg/api/auth/post/getToken", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`OneMap login failed (${res.status})`);
  const data = await res.json();
  oneMapToken = data.access_token;
  oneMapTokenExpiry = Number(data.expiry_timestamp) * 1000 || Date.now() + 2 * 24 * 3600 * 1000;
  return oneMapToken;
}

async function viaOneMap(postalCode) {
  const token = await getOneMapToken();
  if (!token) return undefined; // not configured
  const url = `https://www.onemap.gov.sg/api/common/elastic/search?searchVal=${postalCode}&returnGeom=Y&getAddrDetails=Y&pageNum=1`;
  const res = await fetch(url, { headers: { Authorization: token }, signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`OneMap search failed (${res.status})`);
  const data = await res.json();
  const hit = (data.results || []).find((r) => r.POSTAL === postalCode) || data.results?.[0];
  if (!hit) return null;
  const street = [hit.BLK_NO, hit.ROAD_NAME].filter((x) => x && x !== "NIL").join(" ");
  return {
    lat: Number(hit.LATITUDE),
    lng: Number(hit.LONGITUDE),
    street: titleCase(street),
    building: hit.BUILDING && hit.BUILDING !== "NIL" ? titleCase(hit.BUILDING) : "",
    source: "onemap",
  };
}

// Nominatim asks for at most 1 request per second
let lastNominatim = 0;
async function viaNominatim(postalCode) {
  const wait = lastNominatim + 1100 - Date.now();
  if (wait > 0) await new Promise((r) => setTimeout(r, wait));
  lastNominatim = Date.now();
  const url = `https://nominatim.openstreetmap.org/search?postalcode=${postalCode}&countrycodes=sg&format=jsonv2&addressdetails=1&limit=1`;
  const res = await fetch(url, {
    headers: { "User-Agent": "PetalsWorld-Delivery/1.0", "Accept-Language": "en" },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Nominatim failed (${res.status})`);
  const [hit] = await res.json();
  if (!hit) return null;
  const a = hit.address || {};
  return {
    lat: Number(hit.lat),
    lng: Number(hit.lon),
    street: [a.house_number, a.road].filter(Boolean).join(" "),
    building: "",
    area: a.suburb || a.city_district || a.neighbourhood || "",
    source: "openstreetmap",
  };
}

/** @returns {Promise<{lat:number,lng:number,street:string,building:string,area?:string,source:string}|null>} null = not found */
export async function geocodePostalCode(postalCode) {
  const pc = String(postalCode || "").trim();
  if (!/^\d{6}$/.test(pc)) return null;
  const hit = cache.get(pc);
  if (hit && Date.now() - hit.at < TTL) return hit.result;

  let result;
  try {
    result = await viaOneMap(pc);
  } catch (err) {
    console.warn("[geocode] OneMap:", err.message);
  }
  if (!result) {
    try {
      result = await viaNominatim(pc);
    } catch (err) {
      console.warn("[geocode] Nominatim:", err.message);
      return null; // service down: don't cache
    }
  }
  cache.set(pc, { result: result || null, at: Date.now() });
  return result || null;
}

/** Straight-line distance in km between two coordinates (haversine). */
export function distanceKm(a, b) {
  const R = 6371;
  const rad = (d) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

const titleCase = (s) => String(s).toLowerCase().replace(/\b([a-z])/g, (m) => m.toUpperCase());
