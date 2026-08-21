export type Language = 'en' | 'hi' | 'mr' | 'ta' | 'te' | 'bn';

export type UserRole = 'citizen' | 'municipal';

export type WasteCategory =
  | 'Plastic'
  | 'Paper'
  | 'Metal'
  | 'Glass'
  | 'Organic Waste'
  | 'E-Waste'
  | 'Hazardous Waste'
  | 'Textile'
  | 'Mixed/Inert';

export interface MunicipalStats {
  dailyWasteCollectedTons: number;
  recyclingRatePercent: number;
  carbonFootprintReductionTons: number;
  landfillDiversionPercent: number;
  costSavingsUsd: number;
  activeFleetTrucks: number;
  totalSmartBinsDeployed: number;
  fuelConservedLiters: number;
  wardPerformance: Array<{
    ward: string;
    collectedTons: number;
    recyclingRate: number;
    grade: string;
  }>;
}

export interface WasteClassificationResult {
  itemName: string;
  category: WasteCategory;
  subCategory: string;
  confidence: number;
  binColor: string;
  recyclabilityScore: number;
  hazardLevel: 'None' | 'Low' | 'Moderate' | 'High';
  decompositionTime: string;
  carbonOffsetKg: number;
  economicValuePerKg: string;
  preparationSteps: string[];
  disposalInstructions: string;
  reuseIdeas: string[];
  nearbyFacilityType: string;
  environmentalImpactStatement: string;
  detectedContaminants: string;
  aiPowered?: boolean;
}

export interface SmartBin {
  id: string;
  name: string;
  ward: string;
  locationName: string;
  lat: number;
  lng: number;
  xPercent: number;
  yPercent: number;
  fillLevel: number; // 0 - 100
  batteryLevel: number;
  type: 'Plastic' | 'Organic' | 'Paper' | 'E-Waste' | 'General';
  status: 'normal' | 'warning' | 'overflow';
  temperatureC: number;
  lastEmptied: string;
  estimatedFullHours: number;
  odorIndex: 'Low' | 'Moderate' | 'High';
}

export interface CollectionTruck {
  id: string;
  code: string;
  driverName: string;
  phone: string;
  wardAssigned: string;
  status: 'Collecting' | 'En Route' | 'Full / Returning' | 'Idle';
  currentLoadPercent: number;
  capacityTons: number;
  fuelLevelPercent: number;
  speedKmh: number;
  xPercent: number;
  yPercent: number;
  targetBinId?: string;
  routeStopsCompleted: number;
  totalRouteStops: number;
  routeColor: string;
  co2SavedTodayKg: number;
}

export interface RecyclingCenter {
  id: string;
  name: string;
  address: string;
  distanceKm: number;
  rating: number;
  materialsAccepted: WasteCategory[];
  buybackRates: { [key: string]: string };
  operatingHours: string;
  contactNumber: string;
  isMunicipalVerified: boolean;
}

export interface CitizenRewardProfile {
  name: string;
  email: string;
  ward: string;
  ecoPoints: number;
  level: string;
  rank: number;
  totalLoggedKg: number;
  streakDays: number;
  carbonSavedKg: number;
  badges: Array<{
    id: string;
    title: string;
    description: string;
    icon: string;
    unlockedAt?: string;
    isUnlocked: boolean;
  }>;
  recentActivities: Array<{
    id: string;
    title: string;
    category: WasteCategory;
    weightKg: number;
    pointsEarned: number;
    date: string;
  }>;
}

export interface AlertItem {
  id: string;
  title: string;
  location: string;
  ward: string;
  type: 'overflow' | 'illegal_dumping' | 'delayed_pickup' | 'temperature_spike';
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  timestamp: string;
  status: 'Active' | 'Dispatched' | 'Resolved';
  assignedUnit?: string;
  reportedBy: string;
  details: string;
}

export interface HotspotZone {
  id: string;
  name: string;
  ward: string;
  xPercent: number;
  yPercent: number;
  radius: number;
  intensity: 'critical' | 'high' | 'moderate';
  wasteType: WasteCategory;
  weeklyGenerationTons: number;
  recyclingEfficiencyPercent: number;
  grade: 'A+' | 'A' | 'B' | 'C' | 'D';
}

export interface ReportTicket {
  id: string;
  category: WasteCategory;
  location: string;
  landmark: string;
  ward: string;
  description: string;
  urgency: 'Standard' | 'Urgent' | 'Hazardous Emergency';
  imageUrl?: string;
  status: 'Submitted' | 'AI Verified' | 'Truck Dispatched' | 'Resolved';
  timestamp: string;
  reportedBy: string;
  estimatedResolutionHours: number;
}

export interface AccumulationForecast {
  ward: string;
  riskLevel: 'High' | 'Medium' | 'Low';
  peakAccumulationDay: string;
  estimatedVolumeTons: number;
  surgeFactorPercentage: number;
  primaryWasteStream: string;
  recommendedAction: string;
  dailyForecast: Array<{
    day: string;
    volumeTons: number;
    risk: string;
    fillRate: number;
  }>;
  factors: string[];
}
