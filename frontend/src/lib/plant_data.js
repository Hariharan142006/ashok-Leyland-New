export const CURRENT_PLANTS = [
  {
    id: "plant-ennore",
    name: "Ennore Plant",
    state: "Tamil Nadu",
    location: "Chennai",
    lat: 13.2161,
    lng: 80.3292,
    type: "Trucks & Specialized Vehicles",
    description: "Mother plant of Ashok Leyland, producing a range of heavy and medium commercial vehicles.",
    features: ["Near Ennore Port", "Strong Vendor Ecosystem", "Experienced Workforce"],
    suitability: "Heavy Duty Trucks, Military Vehicles",
    stats: {
      vendorBase: 0.95,
      manpower: 0.90,
      capex: 450,
      govtNorms: "Standard",
      logisticsCost: 0.92,
      economiesOfScale: 9
    }
  },
  {
    id: "plant-hosur",
    name: "Hosur Hub",
    state: "Tamil Nadu",
    location: "Hosur",
    lat: 12.7311,
    lng: 77.8311,
    type: "LCVs & Engines",
    description: "Integrated manufacturing facility for engines and light commercial vehicles.",
    features: ["Near Bangalore Tech Hub", "Excellent Connectivity", "Advanced R&D Proximity"],
    suitability: "Engines, Light Commercial Vehicles (LCV), EVs",
    stats: {
      vendorBase: 0.90,
      manpower: 0.85,
      capex: 520,
      govtNorms: "High-Tech Subsidy",
      logisticsCost: 0.88,
      economiesOfScale: 8
    }
  },
  {
    id: "plant-bhandara",
    name: "Bhandara Unit",
    state: "Maharashtra",
    location: "Bhandara",
    lat: 21.1764,
    lng: 79.6581,
    type: "Heavy Trucks",
    description: "Key facility for heavy truck manufacturing and assembly.",
    features: ["Central India Connectivity", "NH6 Proximity", "Stable Industrial Zone"],
    suitability: "Heavy Commercial Vehicles (HCV), Chassis Assembly",
    stats: {
      vendorBase: 0.70,
      manpower: 0.75,
      capex: 380,
      govtNorms: "Basic SOP",
      logisticsCost: 0.85,
      economiesOfScale: 6
    }
  },
  {
    id: "plant-alwar",
    name: "Alwar Plant",
    state: "Rajasthan",
    location: "Alwar",
    lat: 27.5530,
    lng: 76.6346,
    type: "Bus Manufacturing",
    description: "Primary facility for high-end bus bodies and transit vehicles.",
    features: ["Near Delhi-NCR", "Delhi-Mumbai Industrial Corridor", "North India Hub"],
    suitability: "Passenger Buses, Electric Buses",
    stats: {
      vendorBase: 0.75,
      manpower: 0.80,
      capex: 410,
      govtNorms: "Tax-Free Zone",
      logisticsCost: 0.75,
      economiesOfScale: 7
    }
  },
  {
    id: "plant-pantnagar",
    name: "Pantnagar Hub",
    state: "Uttarakhand",
    location: "Pantnagar",
    lat: 29.0304,
    lng: 79.4674,
    type: "Integrated Trucks & Buses",
    description: "State-of-the-art facility producing the 'Dost' range and high-end trucks.",
    features: ["Tax Incentives", "Modern Infrastructure", "Strategic North Hub"],
    suitability: "Small Commercial Vehicles (SCV), Trucks",
    stats: {
      vendorBase: 0.80,
      manpower: 0.85,
      capex: 600,
      govtNorms: "Extensive Incentives",
      logisticsCost: 0.78,
      economiesOfScale: 8
    }
  },
  {
    id: "plant-mallavalli",
    name: "Mallavalli Unit",
    state: "Andhra Pradesh",
    location: "Vijayawada",
    lat: 16.5062,
    lng: 80.6480,
    type: "Body Building & Buses",
    description: "Newly established facility focused on bus body building and modern mobility solutions.",
    features: ["New Industrial Policy", "Connectivity to South-East Ports", "Greenfield Facility"],
    suitability: "Bus Body Building, Special Purpose Vehicles",
    stats: {
      vendorBase: 0.85,
      manpower: 0.80,
      capex: 480,
      govtNorms: "New Industrial Policy",
      logisticsCost: 0.82,
      economiesOfScale: 7
    }
  }
];

export const STATE_SUITABILITY = {
  "Tamil Nadu": {
    suitableFor: "Heavy Trucks, EVs, Marine Engines",
    reasons: ["Ennore & Chennai Port proximity for exports", "Established auto-component hub", "Skilled manpower availability"],
    features: ["Port Access", "Auto Cluster", "R&D Centers"]
  },
  "Maharashtra": {
    suitableFor: "Logistics Hub, LCVs, Alternative Fuels",
    reasons: ["Central location for nationwide distribution", "Robust infrastructure and road connectivity", "Industrial heartland"],
    features: ["Central Connectivity", "Expressway Network", "Vendor Density"]
  },
  "Gujarat": {
    suitableFor: "Export-oriented Units, EV Battery Plants",
    reasons: ["Mundra & Kandla port connectivity", "Favorable industrial policies", "Renewable energy availability"],
    features: ["Massive Port Capacity", "Stable Power Grid", "Business Friendly"]
  },
  "Rajasthan": {
    suitableFor: "Buses, North India Distribution",
    reasons: ["Proximity to Delhi-NCR market", "Lower land costs", "DMIC connectivity"],
    features: ["Market Proximity", "Incentive Zones", "Large Land Parcels"]
  },
  "Karnataka": {
    suitableFor: "Tech-heavy EVs, R&D Hub, Precision Engineering",
    reasons: ["IT & Engineering ecosystem of Bangalore", "High-tech manufacturing focus", "Innovation labs"],
    features: ["Tech Ecosystem", "Skill Density", "Global Connectivity"]
  },
  "Andhra Pradesh": {
    suitableFor: "Bus Body Building, Special Vehicles",
    reasons: ["Emerging industrial corridors", "Seaport access (Visakhapatnam)", "Government incentives"],
    features: ["Cost Efficiency", "New Corridors", "Rising Infrastructure"]
  },
  "Uttarakhand": {
    suitableFor: "Small Commercial Vehicles, Mountain-optimized Trucks",
    reasons: ["Legacy manufacturing base", "Specific North India logistics advantages", "Incentive legacy"],
    features: ["Stable Ecosystem", "Niche Logistics", "Resource Availability"]
  },
  "Uttar Pradesh": {
    suitableFor: "Mass Market Trucks, LCVs",
    reasons: ["High local demand due to infrastructure projects", "Excellent expressway connectivity", "Large labor pool"],
    features: ["Expressway Hub", "Labor Availability", "Huge Domestic Market"]
  }
};
