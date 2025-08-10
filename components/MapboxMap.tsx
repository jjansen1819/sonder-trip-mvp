"use client";
import { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN!;

export type Pin = { title: string; by: string; lng: number; lat: number };

export default function MapboxMap({ pins }: { pins: Pin[] }) {
  const mapContainer = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);

  useEffect(() => {
    if (!mapContainer.current || mapRef.current) return;
    mapRef.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/streets-v12",
      center: [-9.142685, 38.736946],
      zoom: 11
    });
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    pins.forEach(p => {
      const el = document.createElement("div");
      el.className = "w-3 h-3 bg-black rounded-full";
      new mapboxgl.Marker(el).setLngLat([p.lng, p.lat]).setPopup(
        new mapboxgl.Popup({ offset: 12 }).setHTML(`<b>${p.title}</b><br/>added by ${p.by}`)
      ).addTo(map);
    });
  }, [pins]);

  return <div ref={mapContainer} className="w-full h-72 rounded-2xl overflow-hidden border" />;
}
