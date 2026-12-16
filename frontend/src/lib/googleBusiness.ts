export const googleBusinessProfileUrl = "https://share.google/edXxJgCEp2hFijzNT";

const businessName = "Alteration Master";
const businessAddress =
  "4733 Hardhyan Singh Road, Reghar Pura, Karol Bagh, Delhi 110005";

export function getDirectionsUrl() {
  const destination = encodeURIComponent(`${businessName}, ${businessAddress}`);
  return `https://www.google.com/maps/dir/?api=1&destination=${destination}`;
}
