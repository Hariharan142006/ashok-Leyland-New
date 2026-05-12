"use client";

import { useJsApiLoader, GoogleMap, OverlayView } from '@react-google-maps/api';
import { Trophy, ArrowUpRight, Maximize2, Minimize2, Layers, Building2, MapPin } from 'lucide-react';
import { useMemo, useState, useCallback, useEffect } from 'react';
import { CURRENT_PLANTS } from '@/lib/plant_data';

// Extremely intense deeply stylized tech dark-mode array for Google Maps
const darkStyle = [
  { elementType: "geometry", stylers: [{ color: "#0a0a0a" }] },
  { elementType: "labels.icon", stylers: [{ visibility: "off" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#52525B" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#000000" }] },
  { featureType: "administrative", elementType: "geometry", stylers: [{ color: "#27272a" }, { visibility: "on" }] },
  { featureType: "administrative.country", elementType: "labels.text.fill", stylers: [{ color: "#71717A" }] },
  { featureType: "administrative.country", elementType: "geometry.stroke", stylers: [{ color: "#3f3f46" }] },
  { featureType: "administrative.province", elementType: "geometry.stroke", stylers: [{ color: "#27272a" }] },
  { featureType: "administrative.land_parcel", stylers: [{ visibility: "off" }] },
  { featureType: "administrative.locality", elementType: "labels.text.fill", stylers: [{ color: "#A1A1AA" }] },
  { featureType: "poi", elementType: "labels.text.fill", stylers: [{ color: "#757575" }] },
  { featureType: "poi.park", elementType: "geometry", stylers: [{ color: "#0f0f12" }] },
  { featureType: "poi.park", elementType: "labels.text.fill", stylers: [{ color: "#616161" }] },
  { featureType: "poi.park", elementType: "labels.text.stroke", stylers: [{ color: "#1b1b1b" }] },
  { featureType: "road", elementType: "geometry.fill", stylers: [{ color: "#18181b" }] },
  { featureType: "road", elementType: "labels.text.fill", stylers: [{ color: "#3f3f46" }] },
  { featureType: "road.arterial", elementType: "geometry", stylers: [{ color: "#27272a" }] },
  { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#27272a" }] },
  { featureType: "road.highway.controlled_access", elementType: "geometry", stylers: [{ color: "#3f3f46" }] },
  { featureType: "road.local", elementType: "labels.text.fill", stylers: [{ color: "#52525b" }] },
  { featureType: "transit", elementType: "labels.text.fill", stylers: [{ color: "#71717A" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#000000" }] },
  { featureType: "water", elementType: "labels.text.fill", stylers: [{ color: "#27272a" }] },
];

export default function GeospatialMap({ data, onSelectLocation, selectedId }) {
   const { isLoaded } = useJsApiLoader({
     id: 'google-map-script',
     googleMapsApiKey: "AIzaSyBEJljU8O2JQ2R2s6yh_or3xr9XCTCT72M"
   });

   const [mapRef, setMapRef] = useState(null);
   const [mapType, setMapType] = useState('roadmap');
   const [isFullscreen, setIsFullscreen] = useState(false);

   const onLoad = useCallback(function callback(map) {
      setMapRef(map);
   }, []);

   const onUnmount = useCallback(function callback(map) {
      setMapRef(null);
   }, []);

   // Calculate rough center of the dataset or default to India center
   const avgLat = data && data.length > 0 ? data.reduce((sum, item) => sum + parseFloat(item.Latitude || 0), 0) / data.length : 21.1458;
   const avgLng = data && data.length > 0 ? data.reduce((sum, item) => sum + parseFloat(item.Longitude || 0), 0) / data.length : 79.0882;

   const center = useMemo(() => ({ lat: avgLat, lng: avgLng }), [avgLat, avgLng]);

   // Track native fullscreen state
   useEffect(() => {
      const handleFullscreenChange = () => {
         setIsFullscreen(!!document.fullscreenElement);
      };
      document.addEventListener('fullscreenchange', handleFullscreenChange);
      return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
   }, []);

   const handleFullscreenToggle = () => {
      const container = document.getElementById('geo-map-wrapper');
      if (!container) return;
      if (!document.fullscreenElement) {
         container.requestFullscreen().catch(e => console.error(e));
      } else {
         if (document.exitFullscreen) document.exitFullscreen();
      }
   };

   const focusOnLocation = (lat, lng) => {
      if (mapRef) {
         mapRef.panTo({ lat: parseFloat(lat), lng: parseFloat(lng) });
         mapRef.setZoom(12);
      }
   };
   
   if (!isLoaded) return (
      <div className="h-full min-h-[500px] w-full bg-black/50 rounded-[40px] border border-blue-500/20 flex flex-col items-center justify-center p-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-500/5 pulse-shadow-engine" />
        <h1 className="text-xl text-blue-500 font-black italic animate-pulse uppercase tracking-widest relative z-10">Initializing Google Maps Engine</h1>
        <p className="text-[10px] text-muted-foreground font-bold tracking-[0.2em] mt-2 relative z-10">Connecting to Alphabet servers...</p>
      </div>
   );

   return (
      <div id="geo-map-wrapper" className="w-full h-full min-h-[500px] rounded-[40px] overflow-hidden border border-white/5 relative bg-[#0a0a0a] shadow-[0_0_100px_rgba(0,0,0,0.5)]">
         
         {/* Internal Overlay Tag */}
         <div className="absolute top-6 left-6 z-[400] bg-black/80 backdrop-blur-xl px-5 py-3 rounded-2xl border border-white/10 pointer-events-none shadow-2xl">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-white">Geospatial Intelligence</h3>
            <p className="text-[8px] text-blue-500 font-bold uppercase tracking-widest mt-1 filter drop-shadow-[0_0_5px_rgba(59,130,246,0.8)]">Live Optimization Matrix</p>
         </div>

         {/* Advanced Map Controls */}
         <div className="absolute top-6 right-6 z-[400] flex items-center gap-3">
            <div className="bg-black/80 backdrop-blur-xl p-1.5 rounded-2xl border border-white/10 flex items-center shadow-2xl pointer-events-auto">
               <button 
                  onClick={() => setMapType('roadmap')}
                  className={`px-5 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-[0.15em] transition-all flex items-center gap-2 ${mapType === 'roadmap' ? 'bg-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.5)]' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
               >
                  <Layers className="w-3 h-3" /> Cyber Dark
               </button>
               <button 
                  onClick={() => setMapType('hybrid')}
                  className={`px-5 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-[0.15em] transition-all flex items-center gap-2 ${mapType === 'hybrid' ? 'bg-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.5)]' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
               >
                  Satellite
               </button>
            </div>
            
            <button 
               onClick={handleFullscreenToggle}
               className="bg-black/80 backdrop-blur-xl p-3.5 rounded-2xl border border-white/10 text-gray-400 hover:text-white hover:bg-white/5 transition-all shadow-2xl pointer-events-auto flex items-center justify-center group"
            >
               {isFullscreen ? <Minimize2 className="w-4 h-4 group-hover:scale-90 transition-transform text-rose-400" /> : <Maximize2 className="w-4 h-4 group-hover:scale-110 transition-transform text-blue-400" />}
            </button>
         </div>

         <GoogleMap
            mapContainerStyle={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}
            center={center}
            zoom={5}
            onLoad={onLoad}
            onUnmount={onUnmount}
            mapTypeId={mapType}
            options={{
               styles: mapType === 'roadmap' ? darkStyle : [],
               disableDefaultUI: true,
               zoomControl: false, 
               mapTypeControl: false,
               streetViewControl: false,
               tilt: 45, 
            }}
         >
            {/* Render Current Plants */}
            {CURRENT_PLANTS.map((plant) => (
               <OverlayView
                  key={plant.id}
                  position={{ lat: plant.lat, lng: plant.lng }}
                  mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
                  getPixelPositionOffset={(width, height) => ({ x: -(width / 2), y: -(height / 2) })}
               >
                  <div 
                    className="group relative cursor-pointer"
                    onClick={() => {
                        focusOnLocation(plant.lat, plant.lng);
                        if (onSelectLocation) onSelectLocation(plant);
                    }}
                  >
                     <div className="relative flex items-center justify-center w-10 h-10">
                        <div className="absolute inset-0 rounded-full bg-blue-500/30 animate-ping opacity-75"></div>
                        <div className={`relative flex items-center justify-center w-8 h-8 bg-white rounded-full shadow-[0_0_15px_rgba(59,130,246,0.8)] z-10 border-2 ${selectedId === plant.id ? 'border-blue-500 scale-125' : 'border-blue-200'} transition-all duration-300 group-hover:scale-110`}>
                           <Building2 className="w-4 h-4 text-blue-600" />
                        </div>
                     </div>
                  </div>
               </OverlayView>
            ))}

            {/* Render Candidate Sites */}
            {data && data.map((site, index) => {
               if (!site.Latitude || !site.Longitude) return null;
               const isTop = site.rank === 1;
               const isSelected = selectedId === (site.id || `site-${index}`);
               
               return (
                  <OverlayView
                     key={site.id || index}
                     position={{ lat: parseFloat(site.Latitude), lng: parseFloat(site.Longitude) }}
                     mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
                     getPixelPositionOffset={(width, height) => ({ x: -(width / 2), y: -(height / 2) })}
                  >
                     <div 
                        className="group relative cursor-crosshair"
                        onClick={() => {
                           focusOnLocation(site.Latitude, site.Longitude);
                           if (onSelectLocation) onSelectLocation(site);
                        }}
                     >
                        <div className={`relative flex items-center justify-center w-6 h-6 transition-transform duration-300 ${isSelected ? 'scale-150' : 'group-hover:scale-125'}`}>
                           {isTop ? (
                               <>
                                 <div className="absolute inset-0 rounded-full bg-amber-500/40 animate-[ping_1.5s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
                                 <div className="relative flex w-3 h-3 bg-amber-500 rounded-full shadow-[0_0_15px_rgba(245,158,11,1)] z-10"></div>
                               </>
                           ) : (
                               <div className={`relative flex w-2 h-2 ${isSelected ? 'bg-blue-500' : 'bg-gray-500'} rounded-full shadow-lg z-10 transition-colors group-hover:bg-white border border-gray-400`}></div>
                           )}
                        </div>
                     </div>
                  </OverlayView>
               );
            })}
         </GoogleMap>

         {/* Legend Overlay */}
         <div className="absolute bottom-6 right-6 z-[400] bg-black/60 backdrop-blur-md border border-white/10 p-4 rounded-2xl flex flex-col gap-3 shadow-2xl">
            <div className="flex items-center gap-3">
               <div className="w-4 h-4 rounded-full bg-white flex items-center justify-center border border-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]">
                  <Building2 className="w-2.5 h-2.5 text-blue-600" />
               </div>
               <span className="text-[9px] font-black uppercase tracking-widest text-white">Current Plant</span>
            </div>
            <div className="flex items-center gap-3">
               <span className="w-3 h-3 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]"></span>
               <span className="text-[9px] font-black uppercase tracking-widest text-white">Top Recommendation</span>
            </div>
            <div className="flex items-center gap-3">
               <span className="w-2 h-2 rounded-full bg-gray-500 border border-gray-400"></span>
               <span className="text-[9px] font-black uppercase tracking-widest text-gray-400">Candidate Site</span>
            </div>
         </div>
      </div>
   );
}
