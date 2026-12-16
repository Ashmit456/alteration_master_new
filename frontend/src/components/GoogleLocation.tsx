import { getDirectionsUrl, googleBusinessProfileUrl } from "@/lib/googleBusiness";
import Reveal from "@/components/Reveal";

export default function GoogleLocation() {
  return (
    <Reveal as="section" className="google-location" aria-label="Workshop location">
      <div className="map-fallback">
        <h2>Visit the workshop</h2>
        <address>4733 Hardhyan Singh Road, Reghar Pura<br />Karol Bagh, Delhi 110005</address>
      </div>
      <div className="map-actions">
        <a className="button" href={getDirectionsUrl()} target="_blank" rel="noopener noreferrer">
          Get directions <span aria-hidden="true">↗</span>
        </a>
        <a className="text-link" href={googleBusinessProfileUrl} target="_blank" rel="noopener noreferrer">
          Open in Google Maps <span aria-hidden="true">↗</span>
        </a>
      </div>
    </Reveal>
  );
}
