"use client";

import { useEffect, useState } from "react";

type MapCoords = { lat: number; lon: number; displayName: string; bbox: [number, number, number, number] };

function readField(id: string): string {
  if (typeof document === "undefined") return "";
  const el = document.getElementById(id);
  return el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement ? el.value.trim() : "";
}

function bboxAround(lat: number, lon: number, box: string[] | undefined): [number, number, number, number] {
  if (box && box.length === 4) {
    const south = Number(box[0]);
    const north = Number(box[1]);
    const west = Number(box[2]);
    const east = Number(box[3]);
    if ([south, north, west, east].every((n) => Number.isFinite(n))) {
      const width = Math.max(east - west, 0.04);
      const height = Math.max(north - south, 0.03);
      const centreLon = (west + east) / 2;
      const centreLat = (south + north) / 2;
      return [centreLon - width / 2, centreLat - height / 2, centreLon + width / 2, centreLat + height / 2];
    }
  }
  return [lon - 0.03, lat - 0.02, lon + 0.03, lat + 0.02];
}

export default function JobLocationMap({ city }: { city: string }) {
  const [extras, setExtras] = useState({ street: "", county: "", postcode: "" });
  const [coords, setCoords] = useState<MapCoords | null>(null);
  const [status, setStatus] = useState<"idle" | "searching" | "found" | "not-found" | "error">("idle");
  const [query, setQuery] = useState("");

// Street address, county and postcode are uncontrolled fields in the form,
// so read them from the page and listen for changes to them.
useEffect(() => {
  const readExtras = () => setExtras({ street: readField("streetAddress"), county: readField("county"), postcode: readField("postcode") });
  readExtras();
  const listeners: Array<[HTMLElement, () => void]> = [];
  for (const id of ["streetAddress", "county", "postcode"]) {
    const el = document.getElementById(id);
    if (el) { el.addEventListener("input", readExtras); el.addEventListener("change", readExtras); listeners.push([el, readExtras]); }
  }
  return () => { for (const [el, handler] of listeners) { el.removeEventListener("input", handler); el.removeEventListener("change", handler); } };
}, []);

const fullQuery = [extras.street, city.trim(), extras.county, extras.postcode].filter((part) => part.trim().length > 0).join(", ");

// Geocode with the free OpenStreetMap Nominatim service, debounced so typing does not send a request on every keystroke.
useEffect(() => {
  if (!fullQuery) { setCoords(null); setStatus("idle"); setQuery(""); return; }
  setQuery(fullQuery);
  let cancelled = false;
  const timer = window.setTimeout(() => {
    setStatus("searching");
    fetch("https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=gb&q=" + encodeURIComponent(fullQuery + ", United Kingdom"), { headers: { Accept: "application/json" } })
    .then((res) => { if (!res.ok) throw new Error("Nominatim returned " + res.status); return res.json() as Promise<Array<{ lat: string; lon: string; display_name: string; boundingbox?: string[] }>>; })
    .then((results) => {
      if (cancelled) return;
      const result = results?.[0];
      if (!result) { setCoords(null); setStatus("not-found"); return; }
      const lat = Number(result.lat);
      const lon = Number(result.lon);
      if (!Number.isFinite(lat) || !Number.isFinite(lon)) { setCoords(null); setStatus("not-found"); return; }
      setCoords({ lat, lon, displayName: result.display_name, bbox: bboxAround(lat, lon, result.boundingbox) });
      setStatus("found");
      })
    .catch(() => { if (!cancelled) { setCoords(null); setStatus("error"); } });
  }, 700);
  return () => { cancelled = true; window.clearTimeout(timer); };
}, [fullQuery]);

// Default view: the whole United Kingdom, with no marker, so an empty
// form never shows a wrong job location.
const ukBbox: [number, number, number, number] = [-5.6, 49.9, 1.9, 58.7];
  const ukMapUrl = "https://www.openstreetmap.org/#map=6/54.5/-2.0";
  const bbox = coords ? coords.bbox : ukBbox;
  const embedSrc = "https://www.openstreetmap.org/export/embed.html?bbox=" + bbox.join("%2C") + "&layer=mapnik" + (coords ? "&marker=" + coords.lat + "%2C" + coords.lon : "");
  const largerMapHref = coords ? "https://www.openstreetmap.org/?mlat=" + coords.lat + "&mlon=" + coords.lon + "#map=15/" + coords.lat + "/" + coords.lon : ukMapUrl;

return (
  <div style={{ width: "100%" }}>
    <iframe title={coords ? "OpenStreetMap map of " + coords.displayName : "OpenStreetMap map of the United Kingdom"} src={embedSrc} style={{ width: "100%", height: 260, border: 0, borderRadius: 6, display: "block", background: "#e8f1f5" }} loading="lazy" />
    <p style={{ fontSize: 12, margin: "8px 0 4px", color: "#476486" }}>
      {status === "searching" ? "Finding \"" + query + "\" on the map..." : status === "found" && coords ? "Showing: " + coords.displayName : status === "not-found" ? "We couldn't find \"" + query + "\" on OpenStreetMap - check the city or postcode." : status === "error" ? "The map lookup is unavailable right now - the United Kingdom map is shown instead." : "United Kingdom - enter a city or postcode above to zoom to the job location."}
    </p>p>
    <a href={largerMapHref} target="_blank" rel="noreferrer" style={{ fontSize: 12, fontWeight: 700, color: "#c8102e" }}>View larger map on OpenStreetMap</a>a>
    <span style={{ fontSize: 12, color: "#476486" }}>{"© OpenStreetMap contributors"}</span>span>
  </div>div>
  );
}
