'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export const PROVINCE_COORDINATES = {
  1: { lat: 10.99, lon: 104.79, name: 'Takeo', coastal: false },
  2: { lat: 11.09, lon: 105.80, name: 'Svay Rieng', coastal: false },
  3: { lat: 13.53, lon: 105.97, name: 'Stung Treng', coastal: false },
  4: { lat: 13.36, lon: 103.86, name: 'Siem Reap', coastal: false },
  5: { lat: 13.74, lon: 107.00, name: 'Ratanakiri', coastal: false },
  6: { lat: 11.49, lon: 105.32, name: 'Prey Veng', coastal: false },
  7: { lat: 13.79, lon: 104.98, name: 'Preah Vihear', coastal: false },
  8: { lat: 12.54, lon: 103.92, name: 'Pursat', coastal: false },
  9: { lat: 11.56, lon: 104.93, name: 'Phnom Penh', coastal: false },
  10: { lat: 14.18, lon: 103.72, name: 'Oddar Meanchey', coastal: false },
  11: { lat: 12.45, lon: 107.19, name: 'Mondulkiri', coastal: false },
  12: { lat: 10.63, lon: 103.52, name: 'Preah Sihanouk', coastal: true },
  13: { lat: 12.85, lon: 102.61, name: 'Pailin', coastal: false },
  14: { lat: 12.49, lon: 106.02, name: 'Kratie', coastal: false },
  15: { lat: 11.22, lon: 104.89, name: 'Kandal', coastal: false },
  16: { lat: 10.61, lon: 104.18, name: 'Kampot', coastal: true },
  17: { lat: 12.71, lon: 104.89, name: 'Kampong Thom', coastal: false },
  18: { lat: 11.45, lon: 104.52, name: 'Kampong Speu', coastal: false },
  19: { lat: 12.25, lon: 104.67, name: 'Kampong Chhnang', coastal: false },
  20: { lat: 11.99, lon: 105.46, name: 'Kampong Cham', coastal: false },
  21: { lat: 10.48, lon: 104.32, name: 'Kep', coastal: true },
  22: { lat: 11.62, lon: 103.01, name: 'Koh Kong', coastal: true },
  23: { lat: 13.59, lon: 102.98, name: 'Banteay Meanchey', coastal: false },
  24: { lat: 13.10, lon: 103.20, name: 'Battambang', coastal: false },
  32: { lat: 12.05, lon: 105.85, name: 'Tboung Khmum', coastal: false },
};

interface ProvinceMapProps {
  selectedProvinceIds?: number[];
  currentProvinces?: string[];
}

export default function ProvinceMap({ 
  selectedProvinceIds = [],
  currentProvinces = []
}: ProvinceMapProps) {
  const mapRef = useRef<L.Map | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Initialize map centered on Cambodia
    const map = L.map(containerRef.current, {
      center: [12.5, 104.9],
      zoom: 7,
      scrollWheelZoom: false,
    });

    mapRef.current = map;

    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    // Custom icon for current provinces (green - active areas)
    const currentIcon = L.divIcon({
      className: 'custom-marker',
      html: `<div style="
        background-color: #10a34a;
        width: 32px;
        height: 32px;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        border: 3px solid white;
        box-shadow: 0 3px 10px rgba(0,0,0,0.3);
      "><div style="
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) rotate(45deg);
        width: 10px;
        height: 10px;
        background-color: white;
        border-radius: 50%;
      "></div></div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 32],
    });

    // Custom icon for target provinces (blue - expanding to)
    const targetIcon = L.divIcon({
      className: 'custom-marker',
      html: `<div style="
        background-color: #0099cc;
        width: 32px;
        height: 32px;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        border: 3px solid white;
        box-shadow: 0 3px 10px rgba(0,0,0,0.3);
      "><div style="
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) rotate(45deg);
        width: 10px;
        height: 10px;
        background-color: white;
        border-radius: 50%;
      "></div></div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 32],
    });

    // Only add markers for SELECTED provinces
    selectedProvinceIds.forEach((provinceId) => {
      const province = PROVINCE_COORDINATES[provinceId as keyof typeof PROVINCE_COORDINATES];
      if (!province) return;

      // Check if this province is in the current/active list
      const isCurrent = currentProvinces.some(name => 
        name.toLowerCase().includes(province.name.toLowerCase()) || 
        province.name.toLowerCase().includes(name.toLowerCase())
      );

      const icon = isCurrent ? currentIcon : targetIcon;
      const status = isCurrent ? 'Active Area' : 'Target Area';
      const color = isCurrent ? '#10a34a' : '#0099cc';

      L.marker([province.lat, province.lon], { icon })
        .addTo(map)
        .bindPopup(`
          <div style="font-family: system-ui, -apple-system, sans-serif; padding: 8px; min-width: 150px;">
            <strong style="font-size: 17px; color: ${color}; display: block; margin-bottom: 6px;">
              ${province.name}
            </strong>
            <div style="padding: 4px 8px; background-color: ${color}20; border-left: 3px solid ${color}; border-radius: 4px;">
              <p style="margin: 0; color: #666; font-size: 13px; font-weight: 600;">${status}</p>
            </div>
            ${province.coastal ? '<p style="margin: 8px 0 0 0; color: #0099cc; font-size: 12px; font-weight: 500;">🌊 Coastal Province</p>' : ''}
          </div>
        `);
    });

    // Cleanup
    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [selectedProvinceIds, currentProvinces]);

  return (
    <div className="w-full h-full">
      <div ref={containerRef} className="w-full h-[450px] rounded-lg z-0" />
      
      {/* Legend */}
      <div className="mt-4 flex gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-primary rounded-full border-2 border-white shadow"></div>
          <span className="text-gray-700 font-medium">Active Areas</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-secondary-blue rounded-full border-2 border-white shadow"></div>
          <span className="text-gray-700 font-medium">Target Areas</span>
        </div>
        {selectedProvinceIds.length > 0 && (
          <span className="ml-auto text-gray-600">
            {selectedProvinceIds.length} province{selectedProvinceIds.length !== 1 ? 's' : ''} displayed
          </span>
        )}
      </div>
    </div>
  );
}
