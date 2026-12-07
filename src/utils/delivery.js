import Settings from "../models/Settings.js";
import { distanceKm, geocodePostalCode } from "./geocode.js";

const round2 = (n) => Math.round(n * 100) / 100;

/** Pure fee calculation from settings + a known distance (or null when unknown). */
export function feeFor(delivery, km, subtotal = 0) {
  const tiers = [...(delivery.tiers || [])].sort((a, b) => a.upToKm - b.upToKm);
  if (delivery.freeAboveAmount > 0 && subtotal >= delivery.freeAboveAmount) {
    return { fee: 0, rule: `Free delivery on orders of S$${delivery.freeAboveAmount} or more` };
  }
  if (km == null) {
    return { fee: delivery.beyondFee, rule: "Standard charge – we couldn’t locate this postal code" };
  }
  if (km <= delivery.freeRadiusKm) return { fee: 0, rule: `Free delivery within ${delivery.freeRadiusKm} km` };
  const i = tiers.findIndex((t) => km <= t.upToKm);
  if (i >= 0) {
    const from = i ? tiers[i - 1].upToKm : delivery.freeRadiusKm;
    return { fee: tiers[i].fee, rule: `${from}–${tiers[i].upToKm} km band` };
  }
  return { fee: delivery.beyondFee, rule: `Beyond ${tiers.at(-1)?.upToKm ?? delivery.freeRadiusKm} km` };
}

/** Full quote for a postal code: looks it up, measures distance from the shop and applies the admin's rules. */
export async function quoteDelivery(postalCode, subtotal = 0) {
  const { delivery } = await Settings.getMain();
  const place = await geocodePostalCode(postalCode);
  const km = place ? round2(distanceKm({ lat: delivery.shopLat, lng: delivery.shopLng }, place)) : null;
  const { fee, rule } = feeFor(delivery, km, subtotal);
  return {
    postalCode,
    found: !!place,
    distanceKm: km,
    fee,
    free: fee === 0,
    rule,
    freeRadiusKm: delivery.freeRadiusKm,
    address: place ? { street: place.street, building: place.building, area: place.area || "" } : null,
    location: place ? { lat: place.lat, lng: place.lng } : null,
  };
}
