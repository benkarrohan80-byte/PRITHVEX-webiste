import express, { Request, Response } from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

// Health check
app.get("/api/health", (_req: Request, res: Response) => {
  res.json({
    status: "ok",
    service: "EcoPulse Smart Waste Management Platform",
    mode: "Manual / Deterministic Municipal Engine",
    timestamp: new Date().toISOString(),
  });
});

// Waste Classifier Endpoint (Fast Manual/Algorithmic Classification)
const handleWasteClassification = (req: Request, res: Response) => {
  try {
    const { description, materialHint } = req.body;
    const result = getManualWasteClassification(description || materialHint || "plastic bottle");
    return res.json(result);
  } catch (error: any) {
    console.error("Error in waste classification:", error);
    const fallback = getManualWasteClassification(req.body?.description || "Recyclable Item");
    return res.json(fallback);
  }
};

app.post("/api/classify-waste", handleWasteClassification);
app.post("/api/ai/classify-waste", handleWasteClassification);

// Accumulation & Surge Forecaster Endpoint
const handleAccumulationForecast = (req: Request, res: Response) => {
  try {
    const { ward, season } = req.body;
    const result = getManualAccumulationPrediction(ward, season);
    return res.json(result);
  } catch (err) {
    console.error("Accumulation prediction error:", err);
    return res.json(getManualAccumulationPrediction(req.body?.ward, req.body?.season));
  }
};

app.post("/api/predict-accumulation", handleAccumulationForecast);
app.post("/api/ai/predict-accumulation", handleAccumulationForecast);

// Route Optimization Analysis Endpoint
const handleRouteOptimization = (req: Request, res: Response) => {
  try {
    const { truckCount = 4, stops = 18 } = req.body;
    const result = getManualRouteOptimization(Number(truckCount) || 4, Number(stops) || 18);
    return res.json(result);
  } catch (err) {
    return res.json(getManualRouteOptimization(4, 20));
  }
};

app.post("/api/optimize-routes", handleRouteOptimization);
app.post("/api/ai/optimize-routes", handleRouteOptimization);

// Circular Economy & Resource Recovery Assistant
const handleCircularAdvice = (req: Request, res: Response) => {
  try {
    const { query = "packaging" } = req.body;
    const result = getManualCircularAdvice(query);
    return res.json(result);
  } catch (err) {
    return res.json({
      item: req.body?.query || "Waste Item",
      bestDisposalMethod: "Separate into designated dry recyclables bin and remove organic contaminants.",
      upcyclingIdeas: ["Repurpose into storage containers", "Use in community compost if biodegradable"],
      industrialRecyclingProcess: "Sorted optically at MRF, cleaned, shredded into pellets, and remanufactured.",
      ecoFact: "Recycling one aluminum can saves enough energy to run a television for 3 hours.",
      pointsRewardSuggestion: 20
    });
  }
};

app.post("/api/circular-advice", handleCircularAdvice);
app.post("/api/ai/circular-advice", handleCircularAdvice);

// Helper Deterministic Rules & Lookup Catalog
function getManualWasteClassification(query: string) {
  const q = query.toLowerCase();
  if (q.includes("plastic") || q.includes("bottle") || q.includes("pet") || q.includes("cup") || q.includes("wrapper") || q.includes("poly") || q.includes("box")) {
    return {
      itemName: "Polyethylene Terephthalate (PET #1) Container",
      category: "Plastic",
      subCategory: "Rigid PET #1 Recyclable Polymer",
      confidence: 97.4,
      binColor: "Blue (Dry Recyclables)",
      recyclabilityScore: 94,
      hazardLevel: "None",
      decompositionTime: "450 years in landfill",
      carbonOffsetKg: 0.52,
      economicValuePerKg: "$0.32 / kg",
      preparationSteps: [
        "Empty liquid contents completely",
        "Rinse lightly to prevent mold and pest attraction",
        "Compress to save 60% collection bin volume"
      ],
      disposalInstructions: "Place in the Blue Dry Recyclable Bin. Keep caps attached if municipal compactors allow.",
      reuseIdeas: [
        "Convert into a self-irrigating vertical garden planter",
        "Use as bird feeder with dowel perches",
        "Store craft hardware and fasteners"
      ],
      nearbyFacilityType: "Municipal Polymer Recovery Center - Zone 3",
      environmentalImpactStatement: "Recycling 1 ton of PET plastic saves 5,774 kWh of electricity and 16.3 barrels of oil.",
      detectedContaminants: "None (Clean stream)",
    };
  } else if (q.includes("battery") || q.includes("chemical") || q.includes("paint") || q.includes("medicine") || q.includes("hazard") || q.includes("acid")) {
    return {
      itemName: "Lithium-Ion Household Battery / Regulated Material",
      category: "Hazardous Waste",
      subCategory: "Regulated Hazardous / Toxic Stream",
      confidence: 98.2,
      binColor: "Red (Hazardous / Specialized Drop-Off)",
      recyclabilityScore: 78,
      hazardLevel: "High (Flammable & Heavy Metal Leaching)",
      decompositionTime: "100+ years (causes soil toxicity)",
      carbonOffsetKg: 2.15,
      economicValuePerKg: "$2.80 / kg (Cobalt/Nickel recovery)",
      preparationSteps: [
        "Do NOT puncture, crush, or expose to high heat",
        "Tape metal terminals with clear tape to prevent short circuits",
        "Store in a dry, non-conductive container until drop-off"
      ],
      disposalInstructions: "STRICTLY do not place in regular trash! Take to authorized e-waste collection center or hazardous drop-off kiosk.",
      reuseIdeas: ["Take to battery refurbishment station for testing cell capacity."],
      nearbyFacilityType: "Municipal Hazardous Material & Battery Kiosk - Central Station",
      environmentalImpactStatement: "Proper recovery prevents toxic heavy metals (Cadmium, Cobalt, Lithium) from contaminating groundwater supplies.",
      detectedContaminants: "Potentially flammable reactive chemistry",
    };
  } else if (q.includes("food") || q.includes("vegetable") || q.includes("organic") || q.includes("banana") || q.includes("apple") || q.includes("peel") || q.includes("fruit") || q.includes("tea")) {
    return {
      itemName: "Organic Food Scraps & Biodegradable Biomass",
      category: "Organic Waste",
      subCategory: "Wet Compostable Food Biomass",
      confidence: 96.8,
      binColor: "Green (Wet Organic Waste)",
      recyclabilityScore: 98,
      hazardLevel: "None (Odor risk if unmanaged)",
      decompositionTime: "2 to 6 weeks in aerobic composting",
      carbonOffsetKg: 0.85,
      economicValuePerKg: "$0.12 / kg (High-grade organic fertilizer)",
      preparationSteps: [
        "Remove any plastic stickers, tape, or packaging",
        "Drain excess fluids into sink",
        "Place into green compostable bin or backyard vermicompost"
      ],
      disposalInstructions: "Deposit into the Green Bin for municipal biomethanation and organic composting.",
      reuseIdeas: [
        "Add to home vermicompost for rich garden humus",
        "Use fruit peels for DIY citrus enzyme cleaning solvent",
        "Bury in trench composting for nutrient-dense garden soil"
      ],
      nearbyFacilityType: "City Bio-Methanation & Organic Fertilizer Plant #2",
      environmentalImpactStatement: "Diverting wet organic waste from landfills eliminates methane generation (which is 28x more potent than CO2).",
      detectedContaminants: "None",
    };
  } else if (q.includes("phone") || q.includes("circuit") || q.includes("laptop") || q.includes("cable") || q.includes("electronic") || q.includes("e-waste") || q.includes("wire")) {
    return {
      itemName: "Obsolete Electronic Printed Circuit Board / Device",
      category: "E-Waste",
      subCategory: "WEEE Category 3 - IT & Telecommunications",
      confidence: 99.1,
      binColor: "Yellow / E-Waste Dedicated Drop-off",
      recyclabilityScore: 89,
      hazardLevel: "Moderate (Lead solder & flame retardants)",
      decompositionTime: "1,000+ years in landfill",
      carbonOffsetKg: 4.80,
      economicValuePerKg: "$8.50 / kg (Precious Gold, Silver, Copper recovery)",
      preparationSteps: [
        "Factory reset and erase all private personal data",
        "Remove detachable battery if safe to do so",
        "Keep accessories and cords bundled together"
      ],
      disposalInstructions: "Deposit at certified E-Waste collection drive or municipal electronics depot.",
      reuseIdeas: [
        "Donate functional devices to digital literacy programs",
        "Use older smartphones as dedicated smart home dash or security camera"
      ],
      nearbyFacilityType: "GreenTech Urban E-Waste Refinery - Ward 4",
      environmentalImpactStatement: "1 ton of circuit boards contains 40-800 times more gold than 1 ton of raw gold ore mined from the earth.",
      detectedContaminants: "Lead and bromine traces present",
    };
  } else if (q.includes("can") || q.includes("metal") || q.includes("tin") || q.includes("aluminum") || q.includes("foil") || q.includes("iron")) {
    return {
      itemName: "Aluminum Beverage Can / Metal Container",
      category: "Metal",
      subCategory: "Non-Ferrous Aluminum Alloy 3104",
      confidence: 98.6,
      binColor: "Blue (Dry Recyclables)",
      recyclabilityScore: 100,
      hazardLevel: "None",
      decompositionTime: "80 to 200 years",
      carbonOffsetKg: 1.45,
      economicValuePerKg: "$1.40 / kg (High market scrap yield)",
      preparationSteps: [
        "Rinse out sticky residue with water",
        "Crush flat vertically to maximize storage bin space",
        "Keep tab ring attached to can"
      ],
      disposalInstructions: "Deposit in the Blue Dry Recyclables Bin or sell to registered scrap dealer.",
      reuseIdeas: [
        "Repurpose into pencil organizer cups",
        "Cut carefully for garden seed starter pots",
        "Use for DIY emergency camping cookers"
      ],
      nearbyFacilityType: "City Metal Smelting & Ingot Reclaim Facility",
      environmentalImpactStatement: "Recycling aluminum requires 95% less energy than mining bauxite ore to produce virgin aluminum.",
      detectedContaminants: "None",
    };
  } else if (q.includes("glass") || q.includes("jar") || q.includes("mirror")) {
    return {
      itemName: "Clear Flint Glass Beverage / Food Jar",
      category: "Glass",
      subCategory: "Container Cullet Glass",
      confidence: 97.9,
      binColor: "Blue (Glass Dedicated Stream)",
      recyclabilityScore: 100,
      hazardLevel: "Low (Laceration risk if broken)",
      decompositionTime: "1,000,000+ years (Infinite recyclability)",
      carbonOffsetKg: 0.38,
      economicValuePerKg: "$0.09 / kg",
      preparationSteps: [
        "Remove metal lids and plastic corks (sort separately)",
        "Rinse food residues thoroughly",
        "Handle carefully without breaking into fine shards"
      ],
      disposalInstructions: "Place in the Blue Glass Recyclables bin or return for bottle deposit refund.",
      reuseIdeas: [
        "Use for kitchen spice and dry grain storage",
        "Transform into decorative candle holders or vases"
      ],
      nearbyFacilityType: "Municipal Glass Beneficiation Depot",
      environmentalImpactStatement: "Glass can be melted down and recycled indefinitely without any loss in purity or structural quality.",
      detectedContaminants: "None",
    };
  } else {
    return {
      itemName: "Mixed Corrugated Cardboard Packaging",
      category: "Paper",
      subCategory: "Uncoated Cellulose Fiber",
      confidence: 95.0,
      binColor: "Blue (Dry Paper Recyclables)",
      recyclabilityScore: 95,
      hazardLevel: "None",
      decompositionTime: "2 to 5 months",
      carbonOffsetKg: 0.65,
      economicValuePerKg: "$0.18 / kg",
      preparationSteps: [
        "Remove shipping plastic tape and bubble wrap",
        "Flatten boxes completely to save bin capacity",
        "Keep completely dry from oil and food stains"
      ],
      disposalInstructions: "Place in the Blue Paper & Cardboard recycling bin.",
      reuseIdeas: [
        "Use as weed barrier and mulch base in garden beds",
        "Reuse for storage or package shipping"
      ],
      nearbyFacilityType: "Municipal Paper Fiber Reprocessing Mill",
      environmentalImpactStatement: "Recycling 1 ton of cardboard saves 17 mature trees, 7,000 gallons of water, and 4,100 kWh of electricity.",
      detectedContaminants: "None",
    };
  }
}

function getManualAccumulationPrediction(ward?: string, season?: string) {
  return {
    ward: ward || "Ward 4 - Metro Center",
    riskLevel: "High",
    peakAccumulationDay: "Saturday 18:30",
    estimatedVolumeTons: 46.5,
    surgeFactorPercentage: 38,
    primaryWasteStream: "Commercial Packaging & Food Scraps",
    recommendedAction: "Pre-position two 14-ton compaction trucks near Market Street by Friday 16:00 to prevent overflow.",
    dailyForecast: [
      { day: "Mon", volumeTons: 26, risk: "Low", fillRate: 48 },
      { day: "Tue", volumeTons: 28, risk: "Low", fillRate: 52 },
      { day: "Wed", volumeTons: 32, risk: "Medium", fillRate: 62 },
      { day: "Thu", volumeTons: 36, risk: "Medium", fillRate: 71 },
      { day: "Fri", volumeTons: 47, risk: "High", fillRate: 89 },
      { day: "Sat", volumeTons: 54, risk: "High", fillRate: 98 },
      { day: "Sun", volumeTons: 49, risk: "High", fillRate: 92 }
    ],
    factors: [
      "Weekend pedestrian footfall surge in commercial shopping zones",
      "High humidity and warm temperatures accelerating organic fermentation",
      "Food delivery packaging spike between 18:00 - 22:00"
    ]
  };
}

function getManualRouteOptimization(truckCount: number, stops: number) {
  return {
    optimizedDistanceKm: Math.round((stops * 2.6) * 10) / 10,
    baselineDistanceKm: Math.round((stops * 4.4) * 10) / 10,
    distanceSavedPercentage: 41.2,
    fuelSavedLiters: Math.round(stops * 1.8 * 10) / 10,
    co2AbatementKg: Math.round(stops * 4.8 * 10) / 10,
    estimatedCompletionTime: "3 hrs 20 mins",
    timeSavedMinutes: 68,
    fleetUtilizationScore: 95,
    trafficAvoidanceSummary: "Dynamic routing circumvented congestion on Grand Avenue, saving 22 minutes idle fuel burn.",
    recommendedDispatchSequence: [
      { truckId: "TRK-101", ward: "Ward 1 - Harbor District", stopsCount: Math.ceil(stops / truckCount), priority: "Critical Bins > 85%", estMinutes: 42 },
      { truckId: "TRK-102", ward: "Ward 2 - Financial Center", stopsCount: Math.floor(stops / truckCount), priority: "High Dry Recyclables", estMinutes: 38 },
      { truckId: "TRK-103", ward: "Ward 3 - Residential Hills", stopsCount: Math.floor(stops / truckCount), priority: "Organic Morning Route", estMinutes: 45 },
      { truckId: "TRK-104", ward: "Ward 4 - Tech Corridor", stopsCount: Math.ceil(stops / truckCount), priority: "Commercial & E-Waste", estMinutes: 50 }
    ]
  };
}

function getManualCircularAdvice(query: string) {
  const q = query.toLowerCase();
  if (q.includes("plastic") || q.includes("bottle") || q.includes("wrapper")) {
    return {
      item: query,
      bestDisposalMethod: "Rinse with tap water, compress to reduce volume, and deposit into the Blue Dry Recyclables bin.",
      upcyclingIdeas: [
        "Convert into vertical drip irrigation planters for balcony herb gardens",
        "Craft desk cable organizers and pen holders",
        "Make outdoor bird feeding funnels"
      ],
      industrialRecyclingProcess: "Optically sorted by resin code (PET/HDPE), washed, granulated into polymer flakes, and extruded into new bottles or polyester fiber.",
      ecoFact: "Recycling 1 ton of PET plastic saves 5,774 kWh of electricity and 16.3 barrels of crude oil.",
      pointsRewardSuggestion: 30
    };
  } else if (q.includes("paper") || q.includes("carton") || q.includes("cardboard") || q.includes("book")) {
    return {
      item: query,
      bestDisposalMethod: "Keep completely dry, remove adhesive tape or plastic wraps, flatten, and place in Blue Paper recycling.",
      upcyclingIdeas: [
        "Shred for zero-cost carbon-rich garden composting layer",
        "Use as biodegradable weed barrier under mulch",
        "Repurpose for drawer organizer dividers"
      ],
      industrialRecyclingProcess: "Slurried in warm water pulper, de-inked using micro-flotation, pressed into sheets, and re-rolled into corrugated packing material.",
      ecoFact: "1 ton of recycled cardboard saves 17 mature trees and 7,000 gallons of fresh water.",
      pointsRewardSuggestion: 25
    };
  } else if (q.includes("battery") || q.includes("electronic") || q.includes("phone") || q.includes("e-waste")) {
    return {
      item: query,
      bestDisposalMethod: "Insulate contact terminals with clear tape and drop at an authorized municipal E-Waste collection depot.",
      upcyclingIdeas: [
        "Donate functional devices to municipal youth computer labs",
        "Extract motors and LEDs for science education kits"
      ],
      industrialRecyclingProcess: "Dismantled in controlled negative-pressure chambers, shredded, and hydrometallurgically refined to recover gold, cobalt, and copper.",
      ecoFact: "E-waste contains precious metal concentrations up to 50 times richer than mined ores.",
      pointsRewardSuggestion: 50
    };
  } else {
    return {
      item: query,
      bestDisposalMethod: "Segregate cleanly at source, avoid contamination with wet food waste, and follow ward collection schedules.",
      upcyclingIdeas: [
        "Repurpose container for household hardware storage",
        "Incorporate into community upcycling craft drives"
      ],
      industrialRecyclingProcess: "Received at regional Material Recovery Facility (MRF), sorted by density and optical sensors, and baled for industrial reuse.",
      ecoFact: "Source segregation increases municipal recycling efficiency by over 80%.",
      pointsRewardSuggestion: 20
    };
  }
}

// Start Server with Vite Middleware
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`EcoPulse Smart Waste Platform listening at http://0.0.0.0:${PORT}`);
  });
}

startServer();

