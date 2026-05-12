"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users, Banknote, Truck, Building2, Search,
  CheckCircle2, AlertCircle, ArrowUpRight, ArrowRight,
  Zap, Sparkles, Database, Weight, TrendingUp, UploadCloud, Play, FileText, Maximize2, Trophy, BarChart3, Download, MapPin, Info, Factory, Ship, Globe, ShieldCheck, Activity
} from "lucide-react";
import {
  Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer
} from "recharts";
import { cn } from "@/lib/utils";
import { STATE_SUITABILITY, CURRENT_PLANTS } from "@/lib/plant_data";

const dataChart = [
  { subject: 'Logistics', A: 120, B: 110, fullMark: 150 },
  { subject: 'Manpower',  A: 98,  B: 130, fullMark: 150 },
  { subject: 'Govt Norms',A: 86,  B: 130, fullMark: 150 },
  { subject: 'Capex',     A: 99,  B: 100, fullMark: 150 },
  { subject: 'Vendor',    A: 85,  B: 90,  fullMark: 150 },
  { subject: 'Scale',     A: 65,  B: 85,  fullMark: 150 },
];

const GeospatialMap = dynamic(() => import("@/components/GeospatialMap"), {
  ssr: false,
  loading: () => (
    <div className="h-[400px] w-full animate-pulse bg-white/5 rounded-[40px] border border-white/10 flex items-center justify-center">
      <h1 className="text-xl text-primary font-black italic animate-bounce">Loading Maps…</h1>
    </div>
  ),
});

const StatCard = ({ icon: Icon, label, value, trend, color, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-all flex items-start gap-4 relative overflow-hidden group"
  >
    <div className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform duration-300`}>
      <Icon className="w-7 h-7 text-white" />
    </div>
    <div className="flex-1 pt-1">
      <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">{label}</p>
      <h3 className="text-2xl font-black text-foreground tracking-tight">{value}</h3>
    </div>
    <div className="absolute top-4 right-4">
      <div className={`text-[9px] font-black px-2.5 py-1 rounded-full flex items-center gap-1 ${
        trend.includes('+') || trend.includes('Saved') || trend === 'Stable' 
          ? 'bg-emerald-500/10 text-emerald-500' 
          : 'bg-primary/10 text-primary'
      }`}>
        {trend}
      </div>
    </div>
  </motion.div>
);

export default function DashboardPage() {
  const router = useRouter();
  const [mapData, setMapData] = useState([]);
  const [features, setFeatures] = useState([]);
  const [selectedFeatures, setSelectedFeatures] = useState([]);
  const [workflowState, setWorkflowState] = useState({ data: false, weights: false, ranking: false });
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [selectedState, setSelectedState] = useState("Tamil Nadu");
  const [searchQuery, setSearchQuery] = useState("");

  const handleLoadSample = async () => {
     try {
       const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000"}/sample-dataset`);
       if (res.data && !res.data.error) {
          localStorage.setItem("dss_live_data", JSON.stringify(res.data.data));
          localStorage.setItem("dss_live_features", JSON.stringify(res.data.features));
          setFeatures(res.data.features);
          setMapData(res.data.data);
          setSelectedFeatures([]);
          setWorkflowState(prev => ({ ...prev, data: true }));
       }
     } catch (e) {
       console.error("Failed to load sample dataset", e);
     }
  };

  useEffect(() => {
     const stComp = localStorage.getItem("dss_computed_ranking");
     const stRaw  = localStorage.getItem("dss_live_data");
     const stFeat = localStorage.getItem("dss_live_features");
     const stAhp  = localStorage.getItem("dss_ahp_weights");

     const hasData    = !!(stRaw  && stRaw  !== "[]" && stRaw  !== "null");
     const hasWeights = !!(stAhp  && stAhp  !== "null");
     const hasRanking = !!(stComp && stComp !== "[]" && stComp !== "null");
     setWorkflowState({ data: hasData, weights: hasWeights, ranking: hasRanking });

     if (stFeat && stFeat !== "[]") setFeatures(JSON.parse(stFeat));
     if (stComp && stComp !== "[]") setMapData(JSON.parse(stComp));
     else if (stRaw && stRaw !== "[]") setMapData(JSON.parse(stRaw));
     else handleLoadSample();
  }, []);

  const filteredFeatures = features.filter(f =>
    !["Latitude", "Longitude", "Site", "id", "hybrid", "Risk", "name", "rank"].includes(f)
  );

  const displayData = [...mapData].map(site => ({ ...site }));
  if (selectedFeatures.length > 0 && displayData.length > 0) {
      displayData.forEach(site => site.customScore = 0);
      selectedFeatures.forEach(feature => {
         const isCost = feature.toLowerCase().includes("cost") || feature.toLowerCase().includes("capex") || feature.toLowerCase().includes("risk");
         let min = Infinity, max = -Infinity;
         displayData.forEach(s => {
             const val = parseFloat(s[feature]) || 0;
             if (val < min) min = val;
             if (val > max) max = val;
         });
         displayData.forEach(site => {
             const val = parseFloat(site[feature]) || 0;
             let normalized = max !== min ? (val - min) / (max - min) : 0;
             if (isCost) normalized = 1 - normalized;
             site.customScore += normalized;
         });
      });
      displayData.sort((a, b) => b.customScore - a.customScore);
      displayData.forEach((site, index) => { site.rank = index + 1; });
  }

  const selectedStateData = STATE_SUITABILITY[selectedState] || null;

  return (
    <div className="space-y-6 selection:bg-primary/20 selection:text-primary pb-20">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
        <div>
          <h2 className="text-3xl font-black text-foreground tracking-tight flex items-center gap-2">
            Decision Intelligence <span className="text-primary tracking-tighter">DSS</span>
          </h2>
          <p className="text-sm font-medium text-muted-foreground mt-1">Strategic insights for smarter plant location decisions.</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push('/dashboard/data')}
            className="px-5 py-2.5 rounded-full border border-primary/20 text-primary font-black uppercase tracking-widest text-[10px] hover:bg-primary/5 transition-all flex items-center gap-2"
          >
            <UploadCloud className="w-4 h-4" /> Upload Data
          </button>
          <button
            onClick={handleLoadSample}
            className="px-5 py-2.5 rounded-full bg-primary text-white font-black uppercase tracking-widest text-[10px] shadow-lg hover:shadow-primary/50 transition-all flex items-center gap-2"
            style={{boxShadow: '0 4px 15px var(--glow-cyan)'}}
          >
            <Database className="w-4 h-4" /> Load Sample
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={Building2} label="Candidate Sites"  value={mapData.length > 0 ? String(mapData.length).padStart(2,'0') : "0"} trend="Live" color="bg-primary"         delay={0}    />
        <StatCard icon={Factory}  label="Current Plants"  value={String(CURRENT_PLANTS.length).padStart(2,'0')}   trend="Operational"  color="bg-emerald-500"     delay={0.07} />
        <StatCard icon={Globe}     label="Strategic Zones"  value={Object.keys(STATE_SUITABILITY).length}       trend="Mapped"      color="bg-orange-500"      delay={0.14} />
        <StatCard icon={ShieldCheck} label="Confidence Index"   value="96.2%"      trend="Stable"     color="bg-violet-500"      delay={0.21} />
      </div>

      {/* Main Analysis Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* State Explorer Sidebar */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-card border border-border rounded-3xl p-6 shadow-sm flex flex-col gap-6">
            <div>
              <h3 className="text-sm font-black text-foreground uppercase tracking-widest flex items-center gap-2 mb-4">
                <MapPin className="w-4 h-4 text-primary" /> State Explorer
              </h3>
              
              {/* Search Bar */}
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                <input 
                  type="text"
                  placeholder="Search states..."
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-secondary/50 border border-border rounded-xl py-2 pl-9 pr-4 text-[10px] font-black uppercase tracking-widest focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>

              <div className="flex flex-col gap-1 max-h-[300px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-primary/10">
                {Object.keys(STATE_SUITABILITY)
                  .filter(state => state.toLowerCase().includes((searchQuery || "").toLowerCase()))
                  .map((state) => (
                    <button
                      key={state}
                      onClick={() => {
                        setSelectedState(state);
                        setSelectedLocation(null);
                      }}
                      className={cn(
                        "text-left px-4 py-3 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all",
                        selectedState === state 
                          ? "bg-primary text-white shadow-lg shadow-primary/20 scale-[1.02]" 
                          : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                      )}
                    >
                      {state}
                    </button>
                  ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              {selectedStateData && (
                <motion.div
                  key={selectedState}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4 pt-4 border-t border-border"
                >
                  <div className="bg-primary/5 rounded-2xl p-4 border border-primary/10">
                    <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-1">Suitable For</p>
                    <p className="text-xs font-bold text-foreground leading-relaxed">{selectedStateData.suitableFor}</p>
                  </div>
                  
                  <div>
                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-2">Key Features</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedStateData.features.map((f, i) => (
                        <span key={i} className="px-2.5 py-1 rounded-full bg-secondary border border-border text-[9px] font-black text-foreground">
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-2">Strategic Rationale</p>
                    {selectedStateData.reasons.map((r, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-1.5" />
                        <p className="text-[10px] text-muted-foreground font-medium italic">{r}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Map and Detail Panel */}
        <div className="lg:col-span-9 flex flex-col gap-6">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Map Card */}
            <div className="xl:col-span-2 bg-card border border-border rounded-3xl overflow-hidden shadow-sm flex flex-col h-[600px] relative">
              <GeospatialMap 
                data={displayData} 
                onSelectLocation={(loc) => {
                  setSelectedLocation(loc);
                  if (loc.state) setSelectedState(loc.state);
                }}
                selectedId={selectedLocation?.id || selectedLocation?.Site}
              />
            </div>

            {/* Selection Detail Card */}
            <div className="xl:col-span-1 bg-card border border-border rounded-3xl p-6 shadow-sm flex flex-col justify-between">
              <AnimatePresence mode="wait">
                {selectedLocation ? (
                  <motion.div
                    key={selectedLocation.id || selectedLocation.Site}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-6"
                  >
                    <div className="flex items-center justify-between">
                      <div className={cn(
                        "w-12 h-12 rounded-2xl flex items-center justify-center",
                        selectedLocation.lat ? "bg-blue-500/10 text-blue-500" : "bg-primary/10 text-primary"
                      )}>
                        {selectedLocation.lat ? <Building2 className="w-6 h-6" /> : <MapPin className="w-6 h-6" />}
                      </div>
                      <span className={cn(
                        "px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest",
                        selectedLocation.lat ? "bg-blue-500 text-white" : "bg-primary text-white"
                      )}>
                        {selectedLocation.lat ? "Current Plant" : "Candidate Site"}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-2xl font-black text-foreground tracking-tighter leading-tight uppercase italic">
                        {selectedLocation.name || selectedLocation.Site}
                      </h3>
                      <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mt-1">
                        {selectedLocation.location || "Potential Hub"} • {selectedLocation.state}
                      </p>
                    </div>

                    {selectedLocation.description && (
                      <p className="text-xs text-muted-foreground font-medium leading-relaxed italic border-l-2 border-primary/20 pl-4 py-1">
                        "{selectedLocation.description}"
                      </p>
                    )}

                    <div className="space-y-4">
                      {selectedLocation.stats ? (
                        <div>
                          <p className="text-[10px] font-black text-foreground uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                            <span className="w-3 h-3 text-primary"><Activity className="w-full h-full" /></span> Performance Metrics
                          </p>
                          <div className="grid grid-cols-2 gap-3">
                            <div className="bg-secondary/40 p-3 rounded-xl border border-border">
                              <p className="text-[8px] font-black text-muted-foreground uppercase tracking-widest mb-1">Vendor Saturation</p>
                              <p className="text-xs font-black text-foreground">{(selectedLocation.stats.vendorBase * 100).toFixed(0)}%</p>
                            </div>
                            <div className="bg-secondary/40 p-3 rounded-xl border border-border">
                              <p className="text-[8px] font-black text-muted-foreground uppercase tracking-widest mb-1">Skill Index</p>
                              <p className="text-xs font-black text-foreground">{(selectedLocation.stats.manpower * 100).toFixed(0)}%</p>
                            </div>
                            <div className="bg-secondary/40 p-3 rounded-xl border border-border">
                              <p className="text-[8px] font-black text-muted-foreground uppercase tracking-widest mb-1">Capex Index</p>
                              <p className="text-xs font-black text-foreground">{selectedLocation.stats.capex} Cr</p>
                            </div>
                            <div className="bg-secondary/40 p-3 rounded-xl border border-border">
                              <p className="text-[8px] font-black text-muted-foreground uppercase tracking-widest mb-1">Scale Potential</p>
                              <p className="text-xs font-black text-foreground">{selectedLocation.stats.economiesOfScale}/10</p>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div>
                          <p className="text-[10px] font-black text-foreground uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                            <span className="w-3 h-3 text-primary"><Info className="w-full h-full" /></span> Key Intelligence
                          </p>
                          <div className="grid grid-cols-1 gap-2">
                            {(selectedLocation.features || [selectedLocation["Govt Norms/Tax SOPs"], selectedLocation["Logistics Cost"]]).map((f, i) => (
                              <div key={i} className="bg-secondary/50 p-3 rounded-xl border border-border flex items-center gap-3">
                                <div className="w-6 h-6 rounded-lg bg-background flex items-center justify-center">
                                  {i === 0 ? <Ship className="w-3 h-3 text-blue-400" /> : <Truck className="w-3 h-3 text-emerald-400" />}
                                </div>
                                <span className="text-[10px] font-black text-foreground uppercase tracking-widest">{f}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="bg-primary/5 rounded-2xl p-4 border border-primary/10">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[9px] font-black text-primary uppercase tracking-widest">Recommended Output</span>
                          <Sparkles className="w-3 h-3 text-primary" />
                        </div>
                        <p className="text-sm font-black text-foreground italic">
                          {selectedLocation.suitability || "High-Capacity SCV & LCV Manufacturing"}
                        </p>
                      </div>
                    </div>

                    <button 
                      onClick={() => {
                        const path = selectedLocation.lat ? '/dashboard/optimization' : '/dashboard/analysis';
                        const id = selectedLocation.id || selectedLocation.Site;
                        router.push(`${path}?plantId=${id}`);
                      }}
                      className="w-full bg-foreground text-background py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] hover:bg-primary hover:text-white transition-all shadow-xl"
                    >
                      Deep Analysis Report
                    </button>
                  </motion.div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-50">
                    <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center">
                      <Search className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-foreground uppercase tracking-widest">Select a Location</p>
                      <p className="text-[9px] text-muted-foreground font-bold max-w-[150px] mx-auto mt-1">Click on map markers or state explorer to view details</p>
                    </div>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
