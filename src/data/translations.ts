import { Language } from '../types';

export interface TranslationDict {
  appName: string;
  tagline: string;
  nav: {
    home: string;
    classifier: string;
    tracking: string;
    routes: string;
    recycling: string;
    rewards: string;
    alerts: string;
    hotspots: string;
    calculator: string;
    prediction: string;
    mobileApp: string;
    analytics: string;
    howItWorks: string;
    reportWaste: string;
    portalCitizen: string;
    portalMunicipal: string;
  };
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    ctaGetStarted: string;
    ctaReport: string;
    ctaDashboard: string;
    statsLiveTons: string;
    statsDiversion: string;
    statsActiveTrucks: string;
    statsCitizens: string;
  };
  classifier: {
    title: string;
    subtitle: string;
    dropText: string;
    browseText: string;
    sampleHeader: string;
    analyzing: string;
    confidence: string;
    binColor: string;
    score: string;
    decomposition: string;
    carbonOffset: string;
    econValue: string;
    instructions: string;
    prepSteps: string;
    reuseIdeas: string;
    facility: string;
  };
  tracking: {
    title: string;
    subtitle: string;
    liveFleet: string;
    smartBins: string;
    fillRate: string;
    eta: string;
    schedulePickup: string;
    reportMissed: string;
  };
  rewards: {
    title: string;
    subtitle: string;
    points: string;
    level: string;
    streak: string;
    rank: string;
    logWasteBtn: string;
    redeemStore: string;
    leaderboard: string;
  };
  impact: {
    title: string;
    subtitle: string;
    calculateBtn: string;
    landfillDiverted: string;
    co2Saved: string;
    treesPlanted: string;
    waterSaved: string;
    energySaved: string;
  };
  predictive: {
    title: string;
    subtitle: string;
  };
  dashboard: {
    title: string;
    subtitle: string;
    wardMatrix: string;
  };
}

export const translations: Record<Language, TranslationDict> = {
  en: {
    appName: "PRITHVEX",
    tagline: "Smart Municipal & Citizen Waste Management Platform",
    nav: {
      home: "Home",
      classifier: "Smart Classifier",
      tracking: "Live GPS Tracking",
      routes: "Route Optimizer",
      recycling: "Recycling Hub",
      rewards: "Citizen Rewards",
      alerts: "Alert Center",
      hotspots: "Waste Hotspots",
      calculator: "Impact Calculator",
      prediction: "Demand Forecaster",
      mobileApp: "Citizen App",
      analytics: "Municipal Analytics",
      howItWorks: "How It Works",
      reportWaste: "Report Waste",
      portalCitizen: "Citizen Portal",
      portalMunicipal: "Municipal Command",
    },
    hero: {
      badge: "Smart Urban Cleanliness Infrastructure",
      headline: "Transforming Cities Through Smart Waste Management",
      subheadline:
        "Helping citizens, municipalities, and recycling facilities optimize waste collection, improve recycling rates, and create cleaner, smarter cities.",
      ctaGetStarted: "Get Started Free",
      ctaReport: "Report Waste Anomaly",
      ctaDashboard: "View Command Dashboard",
      statsLiveTons: "Tons Diverted",
      statsDiversion: "Recycling Rate",
      statsActiveTrucks: "Smart Fleet Online",
      statsCitizens: "Active Citizens",
    },
    classifier: {
      title: "Waste Material Classification",
      subtitle:
        "Upload or snap a photo of any waste item. Our automated catalog instantly identifies material type, segregation bin, recycling protocol, and circular reuse opportunities.",
      dropText: "Drag & drop your waste photo here, or",
      browseText: "Browse / Take Photo",
      sampleHeader: "Or test with real-world sample materials:",
      analyzing: "PRITHVEX Automated Engine Analyzing Composition...",
      confidence: "Accuracy Score",
      binColor: "Designated Disposal Bin",
      score: "Recyclability Rating",
      decomposition: "Decomposition Time",
      carbonOffset: "Carbon Abatement",
      econValue: "Est. Recovery Value",
      instructions: "Segregation & Municipal Guide",
      prepSteps: "Preparation Checklist",
      reuseIdeas: "Upcycling & Circular Ideas",
      facility: "Nearest Processing Facility",
    },
    tracking: {
      title: "Smart Waste Collection & Live GPS Fleet",
      subtitle:
        "Track connected collection trucks in real-time, view bin telemetry, and monitor neighborhood pickup status.",
      liveFleet: "Active Compaction Vehicles",
      smartBins: "IoT Smart Sensor Bins",
      fillRate: "Average City Fill Rate",
      eta: "Estimated Neighborhood Pickup ETA",
      schedulePickup: "Request Bulky Pickup",
      reportMissed: "Report Missed Collection",
    },
    rewards: {
      title: "Citizen Sustainability Program",
      subtitle:
        "Earn Eco Points, unlock prestigious green badges, climb community leaderboards, and redeem municipal incentives for responsible waste segregation.",
      points: "Eco Points Balance",
      level: "Sustainability Level",
      streak: "Day Segregation Streak",
      rank: "Ward Rank",
      logWasteBtn: "Log Recycled Waste (+Points)",
      redeemStore: "Redeem Incentives & Perks",
      leaderboard: "Ward Sustainability Leaderboard",
    },
    impact: {
      title: "Environmental Impact Calculator",
      subtitle:
        "Simulate your household or municipal community footprint and see tangible carbon offsets, water savings, and tree equivalents.",
      calculateBtn: "Recalculate Savings",
      landfillDiverted: "Landfill Waste Diverted",
      co2Saved: "Net Greenhouse CO₂ Avoided",
      treesPlanted: "Equivalent Trees Planted",
      waterSaved: "Liters of Fresh Water Conserved",
      energySaved: "Clean kWh Electricity Saved",
    },
    predictive: {
      title: "Waste Accumulation & Demand Forecaster",
      subtitle:
        "Analyze seasonal events, demographic inflow, and historical collection schedules to project high-risk surge periods and optimize vehicle deployment.",
    },
    dashboard: {
      title: "Municipal Operations Command Dashboard",
      subtitle:
        "Executive real-time monitoring of city-wide landfill diversion, fleet route efficiency, ESG compliance metrics, and materials recovery facility operations.",
      wardMatrix: "Ward Compliance & Segregation Matrix",
    },
  },
  hi: {
    appName: "PRITHVEX",
    tagline: "स्मार्ट नागरिक एवं नगरपालिका कचरा प्रबंधन प्रणाली",
    nav: {
      home: "मुख्य पृष्ठ",
      classifier: "कचरा पहचान एवं वर्गीकरण",
      tracking: "लाइव जीपीएस ट्रैकिंग",
      routes: "मार्ग अनुकूलन",
      recycling: "पुनर्चक्रण केंद्र",
      rewards: "नागरिक पुरस्कार",
      alerts: "अलर्ट डैशबोर्ड",
      hotspots: "कचरा हॉटस्पॉट मैप",
      calculator: "पर्यावरण प्रभाव",
      prediction: "मांग पूर्वानुमान",
      mobileApp: "नागरिक मोबाइल ऐप",
      analytics: "नगर निगम डैशबोर्ड",
      howItWorks: "यह कैसे काम करता है",
      reportWaste: "कचरा रिपोर्ट करें",
      portalCitizen: "नागरिक पोर्टल",
      portalMunicipal: "नगर निगम नियंत्रण",
    },
    hero: {
      badge: "स्मार्ट सिटी स्वच्छता तकनीक",
      headline: "स्मार्ट कचरा प्रबंधन से शहरों का कायाकल्प",
      subheadline:
        "नागरिकों, नगर पालिकाओं और रीसाइक्लिंग केंद्रों को कचरा संग्रहण अनुकूलित करने, पुनर्चक्रण दर बढ़ाने और स्वच्छ, स्मार्ट शहर बनाने में सशक्त बनाना।",
      ctaGetStarted: "शुरू करें",
      ctaReport: "कचरा रिपोर्ट करें",
      ctaDashboard: "डैशबोर्ड देखें",
      statsLiveTons: "कचरा पुनर्चक्रित (टन)",
      statsDiversion: "रीसाइक्लिंग दर",
      statsActiveTrucks: "सक्रिय वाहन",
      statsCitizens: "जुड़े नागरिक",
    },
    classifier: {
      title: "कचरा पहचान एवं वर्गीकरण",
      subtitle:
        "कचरे की फोटो अपलोड करें। हमारा सिस्टम तुरंत सामग्री, सही डस्टबिन का रंग, रीसाइक्लिंग निर्देश और पर्यावरण प्रभाव की पहचान करता है।",
      dropText: "कचरे की फोटो यहाँ खींचें या",
      browseText: "फोटो चुनें / कैमरा खोलें",
      sampleHeader: "या नमूना सामग्री से परीक्षण करें:",
      analyzing: "कचरे का विश्लेषण चालू है...",
      confidence: "सटीकता दर",
      binColor: "सही डस्टबिन रंग",
      score: "रीसाइक्लिंग स्कोर",
      decomposition: "गलने का समय",
      carbonOffset: "कार्बन कटौती",
      econValue: "अनुमानित मूल्य",
      instructions: "निपटान निर्देश",
      prepSteps: "तैयारी के कदम",
      reuseIdeas: "पुनः उपयोग के विचार",
      facility: "निकटतम प्रसंस्करण केंद्र",
    },
    tracking: {
      title: "स्मार्ट कचरा संग्रहण एवं लाइव ट्रैकिंग",
      subtitle: "संग्रहण वाहनों की वास्तविक समय में स्थिति और स्मार्ट डिब्बे की क्षमता देखें।",
      liveFleet: "सक्रिय कचरा गाड़ियाँ",
      smartBins: "स्मार्ट आईओटी डिब्बे",
      fillRate: "औसत भराव स्तर",
      eta: "अनुमानित आगमन समय (ETA)",
      schedulePickup: "उठाव का अनुरोध करें",
      reportMissed: "छूटे हुए कचरे की शिकायत करें",
    },
    rewards: {
      title: "नागरिक पुरस्कार एवं प्रोत्साहन प्रणाली",
      subtitle: "कचरा अलग करने पर इको-पॉइंट्स कमाएं और नगर निगम छूट एवं कूपन प्राप्त करें।",
      points: "इको पॉइंट्स",
      level: "सस्टेनेबिलिटी स्तर",
      streak: "लगातार दिन",
      rank: "वार्ड रैंक",
      logWasteBtn: "कचरा रीसायकल दर्ज करें",
      redeemStore: "रिवार्ड्स स्टोर",
      leaderboard: "नागरिक लीडरबोर्ड",
    },
    impact: {
      title: "पर्यावरणीय प्रभाव कैलकुलेटर",
      subtitle: "अपने कचरा पुनर्चक्रण से बचाई गई कार्बन, पानी और पेड़ों की गणना करें।",
      calculateBtn: "पुनः गणना करें",
      landfillDiverted: "लैंडफिल से बचाया गया कचरा",
      co2Saved: "रोका गया कार्बन उत्सर्जन",
      treesPlanted: "पेड़ों के बराबर लाभ",
      waterSaved: "बचाया गया स्वच्छ जल (लीटर)",
      energySaved: "बचाई गई बिजली (kWh)",
    },
    predictive: {
      title: "कचरा संचय और मांग पूर्वानुमान",
      subtitle: "त्योहारों, मौसम और आबादी के आधार पर कचरा संग्रहण की अग्रिम योजना बनाएं।",
    },
    dashboard: {
      title: "नगरपालिका संचालन कमान डैशबोर्ड",
      subtitle: "शहर भर में लैंडफिल डायवर्सन, वाहन दक्षता और ईएसजी मेट्रिक्स की निगरानी करें।",
      wardMatrix: "वार्ड वार प्रदर्शन और वर्गीकरण स्थिति",
    },
  },
  mr: {
    appName: "PRITHVEX",
    tagline: "स्मार्ट कचरा व्यवस्थापन प्रणाली",
    nav: {
      home: "मुख्यपृष्ठ",
      classifier: "कचरा वर्गीकरण यंत्रणा",
      tracking: "थेट जीपीएस ट्रॅकिंग",
      routes: "मार्ग ऑप्टिमायझेशन",
      recycling: "पुनर्वापर केंद्र",
      rewards: "नागरिक बक्षिसे",
      alerts: "अधिसूचना केंद्र",
      hotspots: "कचरा हॉटस्पॉट नकाशा",
      calculator: "पर्यावरण प्रभाव",
      prediction: "मागणी अंदाज",
      mobileApp: "नागरिक ॲप",
      analytics: "महानगरपालिका डॅशबोर्ड",
      howItWorks: "हे कसे कार्य करते",
      reportWaste: "कचरा नोंदवा",
      portalCitizen: "नागरिक पोर्टल",
      portalMunicipal: "मनपा नियंत्रण कक्ष",
    },
    hero: {
      badge: "स्मार्ट शहर स्वच्छता उपक्रम",
      headline: "स्मार्ट कचरा व्यवस्थापनातून शहरांचे रूपांतर",
      subheadline:
        "नागरिक, महापालिका आणि रिसायकलिंग केंद्रांना कचरा संकलन अधिक कार्यक्षम करण्यास मदत करणारे स्मार्ट तंत्रज्ञान.",
      ctaGetStarted: "सुरू करा",
      ctaReport: "कचरा तक्रार करा",
      ctaDashboard: "डॅशबोर्ड पहा",
      statsLiveTons: "पुनर्प्रक्रिया कचरा (टन)",
      statsDiversion: "रिसायकलिंग प्रमाण",
      statsActiveTrucks: "सक्रिय गाड्या",
      statsCitizens: "सहभागी नागरिक",
    },
    classifier: {
      title: "कचरा वर्गीकरण यंत्रणा",
      subtitle: "कचऱ्याचा फोटो अपलोड करा. यंत्रणा तत्काळ कचऱ्याचा प्रकार, योग्य कचराकुंडी आणि रिसायकलिंग मार्गदर्शक सांगेल.",
      dropText: "फोटो येथे ड्रॅग करा किंवा",
      browseText: "फोटो निवडा / कॅमेरा उघडा",
      sampleHeader: "किंवा नमुन्यांवर चाचणी करा:",
      analyzing: "कचरा विश्लेषण चालू आहे...",
      confidence: "अचूकता टक्केवारी",
      binColor: "योग्य कचराकुंडीचा रंग",
      score: "रिसायकलेबिलिटी रेटिंग",
      decomposition: "विघटनाचा कालावधी",
      carbonOffset: "कार्बन कपात",
      econValue: "अंदाजे मूल्य",
      instructions: "विल्हेवाट सूचना",
      prepSteps: "तयारीच्या पायऱ्या",
      reuseIdeas: "पुनर्वापर कल्पना",
      facility: "जवळचे प्रक्रिया केंद्र",
    },
    tracking: {
      title: "स्मार्ट कचरा संकलन व थेट ट्रॅकिंग",
      subtitle: "संकलन वाहनांचे थेट स्थान व स्मार्ट कचराकुंड्यांचे स्तर तपासा.",
      liveFleet: "सक्रिय संकलन वाहने",
      smartBins: "स्मार्ट सेन्सर कुंड्या",
      fillRate: "सरासरी भराव प्रमाण",
      eta: "अपेक्षित आगमन वेळ",
      schedulePickup: "विशेष कचरा संकलन",
      reportMissed: "सुटलेल्या कचऱ्याची नोंद",
    },
    rewards: {
      title: "नागरिक बक्षीस व प्रोत्साहन योजना",
      subtitle: "कचरा वर्गीकरण करून इको पॉइंट्स मिळवा व सवलतींचा लाभ घ्या.",
      points: "इको पॉइंट्स शिल्लक",
      level: "पर्यावरण स्तर",
      streak: "सलग दिवस",
      rank: "प्रभाग क्रमांक",
      logWasteBtn: "रिसायकलिंग नोंद करा",
      redeemStore: "बक्षीस दालन",
      leaderboard: "प्रभाग लीडरबोर्ड",
    },
    impact: {
      title: "पर्यावरणीय प्रभाव गणक",
      subtitle: "तुमच्या कचरा वर्गीकरणाने वाचवलेले कार्बन, पाणी आणि झाडांची मोजणी करा.",
      calculateBtn: "गणना करा",
      landfillDiverted: "डंपिंगपासून वाचवलेला कचरा",
      co2Saved: "कमी झालेले कार्बन उत्सर्जन",
      treesPlanted: "वाचवलेली झाडे",
      waterSaved: "वाचवलेले पाणी (लिटर)",
      energySaved: "वाचवलेली वीज (kWh)",
    },
    predictive: {
      title: "कचरा संचय आणि मागणी अंदाज",
      subtitle: "सण, ऋतू आणि लोकसंख्येच्या आधारावर कचरा संकलन नियोजन करा.",
    },
    dashboard: {
      title: "महानगरपालिका कामकाज डॅशबोर्ड",
      subtitle: "संपूर्ण शहरातील कचरा संकलन, पुनर्प्रक्रिया आणि वाहनांची कार्यक्षमता पहा.",
      wardMatrix: "प्रभागनिहाय कामगिरी आणि वर्गीकरण स्तर",
    },
  },
  ta: {
    appName: "PRITHVEX",
    tagline: "ஸ்மார்ட் கழிவு மேலாண்மை தளம்",
    nav: {
      home: "முகப்பு",
      classifier: "கழிவு வகைப்படுத்தல்",
      tracking: "நேரலை ஜிபிஎஸ் கண்காணிப்பு",
      routes: "பாதை உகப்பாக்கம்",
      recycling: "மறுசுழற்சி மையம்",
      rewards: "குடிமக்கள் வெகுமதிகள்",
      alerts: "எச்சரிக்கை மையம்",
      hotspots: "கழிவு ஹாட்ஸ்பாட் வரைபடம்",
      calculator: "சுற்றுச்சூழல் கால்குலேட்டர்",
      prediction: "தேவை முன்கணிப்பு",
      mobileApp: "குடிமக்கள் செயலி",
      analytics: "மாநகராட்சி டாஷ்போர்டு",
      howItWorks: "செயல்முறை",
      reportWaste: "கழிவை பதிவு செய்",
      portalCitizen: "குடிமக்கள் தளம்",
      portalMunicipal: "மாநகராட்சி மையம்",
    },
    hero: {
      badge: "ஸ்மார்ட் நகர கழிவு மேலாண்மை",
      headline: "ஸ்மார்ட் கழிவு மேலாண்மை மூலம் நவீன நகரங்களின் மாற்றம்",
      subheadline:
        "குடிமக்கள், நகராட்சிகள் மற்றும் மறுசுழற்சி மையங்கள் கழிவு சேகரிப்பை மேம்படுத்தி தூய்மையான நகரங்களை உருவாக்க உதவுகிறது.",
      ctaGetStarted: "தொடங்குங்கள்",
      ctaReport: "புகார் செய்க",
      ctaDashboard: "டாஷ்போர்டு",
      statsLiveTons: "மறுசுழற்சி செய்யப்பட்ட கழிவு",
      statsDiversion: "மறுசுழற்சி விகிதம்",
      statsActiveTrucks: "செயலில் உள்ள வாகனங்கள்",
      statsCitizens: "இணைந்த குடிமக்கள்",
    },
    classifier: {
      title: "கழிவு வகைப்படுத்தல்",
      subtitle: "புகைப்படத்தை பதிவேற்றுங்கள்; கணினி உடனே சரியான தொட்டி மற்றும் மறுசுழற்சி முறையை கண்டறியும்.",
      dropText: "படத்தை இழுத்து விடுக அல்லது",
      browseText: "புகைப்படம் எடுக்கவும்",
      sampleHeader: "மாதிரி பொருட்கள்:",
      analyzing: "ஆய்வு செய்கிறது...",
      confidence: "துல்லியம்",
      binColor: "தொட்டியின் நிறம்",
      score: "மறுசுழற்சி தரம்",
      decomposition: "சிதையும் காலம்",
      carbonOffset: "கார்பன் குறைப்பு",
      econValue: "மதிப்பு",
      instructions: "அகற்றும் வழிகாட்டி",
      prepSteps: "தயாரிப்பு நிலைகள்",
      reuseIdeas: "மறுபயன்பாட்டு யோசனைகள்",
      facility: "அருகிலுள்ள மையம்",
    },
    tracking: {
      title: "வாகன நேரலை கண்காணிப்பு",
      subtitle: "கழிவு சேகரிப்பு வாகனங்களின் நேரலை இருப்பிடம் மற்றும் தொட்டி நிலவரம்.",
      liveFleet: "வாகனங்கள்",
      smartBins: "ஸ்மார்ட் தொட்டிகள்",
      fillRate: "நிரம்பிய அளவு",
      eta: "வருகை நேரம்",
      schedulePickup: "சேகரிப்பு பதிவு",
      reportMissed: "விடுபட்ட கழிவு புகார்",
    },
    rewards: {
      title: "குடிமக்கள் வெகுமதி திட்டம்",
      subtitle: "கழிவை பிரித்து எறிந்து புள்ளிகளை பெற்று சலுகைகளை வெல்லுங்கள்.",
      points: "ஈகோ புள்ளிகள்",
      level: "நிலை",
      streak: "தொடர் நாட்கள்",
      rank: "தரவரிசை",
      logWasteBtn: "கழிவை பதிவு செய்",
      redeemStore: "சலுகைகள் கடை",
      leaderboard: "முன்னிலை பட்டியல்",
    },
    impact: {
      title: "சுற்றுச்சூழல் தாக்கம்",
      subtitle: "உங்கள் கழிவு மறுசுழற்சி மூலம் காப்பாற்றப்பட்ட மரம், நீர் மற்றும் கார்பனை கணக்கிடுங்கள்.",
      calculateBtn: "கணக்கிடுக",
      landfillDiverted: "தவிர்க்கப்பட்ட கழிவு",
      co2Saved: "குறைக்கப்பட்ட கார்பன்",
      treesPlanted: "மரங்களின் சம அளவு",
      waterSaved: "சேமிக்கப்பட்ட நீர்",
      energySaved: "சேமிக்கப்பட்ட மின்சாரம்",
    },
    predictive: {
      title: "கழிவு குவிப்பு மற்றும் தேவை முன்கணிப்பு",
      subtitle: "பண்டிகைகள் மற்றும் பருவநிலைக்கு ஏற்ப கழிவு சேகரிப்பை முன்கூட்டியே திட்டமிடுங்கள்.",
    },
    dashboard: {
      title: "மாநகராட்சி செயல்பாட்டு டாஷ்போர்டு",
      subtitle: "நகர அளவிலான கழிவு மேலாண்மை மற்றும் வாகனங்களின் செயல்திறனை கண்காணியுங்கள்.",
      wardMatrix: "வார்டு வாரியான செயல்பாடு",
    },
  },
  te: {
    appName: "PRITHVEX",
    tagline: "స్మార్ట్ వ్యర్థాల నిర్వహణ వ్యవస్థ",
    nav: {
      home: "హోమ్",
      classifier: "వ్యర్థాల వర్గీకరణ",
      tracking: "లైవ్ GPS ట్రాకింగ్",
      routes: "రూట్ ఆప్టిమైజేషన్",
      recycling: "రీసైక్లింగ్ హబ్",
      rewards: "పౌర రివార్డులు",
      alerts: "హెచ్చరికల కేంద్రం",
      hotspots: "హాట్‌స్పాట్ మ్యాప్",
      calculator: "పర్యావరణ కాలిక్యులేటర్",
      prediction: "డిమాండ్ అంచనా",
      mobileApp: "పౌర యాప్",
      analytics: "మున్సిపల్ డాష్‌బోర్డ్",
      howItWorks: "ఇది ఎలా పనిచేస్తుంది",
      reportWaste: "వ్యర్థాల ఫిర్యాదు",
      portalCitizen: "పౌర పోర్టల్",
      portalMunicipal: "మున్సిపల్ కమాండ్",
    },
    hero: {
      badge: "స్మార్ట్ సిటీ స్వచ్ఛత సాంకేతికత",
      headline: "స్మార్ట్ సాంకేతికతతో నగరాల వ్యర్థాల నిర్వహణ పరివర్తన",
      subheadline:
        "పౌరులు, మున్సిపాలిటీలు మరియు రీసైక్లింగ్ కేంద్రాల కోసం అత్యంత సమర్థవంతమైన స్వచ్ఛ నగరాల రూపకల్పన.",
      ctaGetStarted: "ప్రారంభించండి",
      ctaReport: "ఫిర్యాదు చేయండి",
      ctaDashboard: "డాష్‌బోర్డ్ చూడండి",
      statsLiveTons: "రీసైకిల్ చేసిన వ్యర్థాలు",
      statsDiversion: "రీసైక్లింగ్ రేటు",
      statsActiveTrucks: "యాక్టివ్ వాహనాలు",
      statsCitizens: "పౌరుల భాగస్వామ్యం",
    },
    classifier: {
      title: "వ్యర్థాల గుర్తింపు మరియు వర్గీకరణ",
      subtitle: "ఫోటోను అప్‌లోడ్ చేయండి. సిస్టమ్ క్షణాల్లో డస్ట్‌బిన్ రంగు మరియు రీసైక్లింగ్ పద్ధతులను తెలియజేస్తుంది.",
      dropText: "ఇక్కడ ఫోటో డ్రాగ్ చేయండి లేదా",
      browseText: "ఫోటో తీయండి / ఎంచుకోండి",
      sampleHeader: "నమూనా వ్యర్థాలు:",
      analyzing: "విశ్లేషిస్తోంది...",
      confidence: "ఖచ్చితత్వం",
      binColor: "డస్ట్‌బిన్ రంగు",
      score: "రీసైక్లింగ్ స్కోరు",
      decomposition: "కరగడానికి పట్టే సమయం",
      carbonOffset: "కార్బన్ తగ్గింపు",
      econValue: "విలువ",
      instructions: "విసర్జన సూచనలు",
      prepSteps: "ముందస్తు జాగ్రత్తలు",
      reuseIdeas: "పునర్వినియోగ ఆలోచనలు",
      facility: "సమీప రీసైక్లింగ్ కేంద్రం",
    },
    tracking: {
      title: "లైవ్ జీపీఎస్ ట్రాకింగ్ మరియు స్మార్ట్ బిన్లు",
      subtitle: "వ్యర్థ సేకరణ వాహనాల ప్రత్యక్ష స్థానాన్ని మరియు డస్ట్‌బిన్ల స్థాయిని చూడండి.",
      liveFleet: "యాక్టివ్ వాహనాలు",
      smartBins: "స్మార్ట్ డస్ట్‌బిన్లు",
      fillRate: "సగటు నిండిన స్థాయి",
      eta: "రాక సమయం (ETA)",
      schedulePickup: "సేకరణ అభ్యర్థన",
      reportMissed: "మిస్సయిన చెత్త ఫిర్యాదు",
    },
    rewards: {
      title: "పౌర ప్రోత్సాహక రివార్డులు",
      subtitle: "చెత్తను వేరుచేసి ఎకో పాయింట్లు పొందండి, ప్రభుత్వ ప్రోత్సాహకాలు పొందండి.",
      points: "ఎకో పాయింట్లు",
      level: "స్థాయి",
      streak: "వరుస రోజులు",
      rank: "వార్డు ర్యాంకు",
      logWasteBtn: "రీసైక్లింగ్ నమోదు",
      redeemStore: "రివార్డ్స్ స్టోర్",
      leaderboard: "లీడర్‌బోర్డ్",
    },
    impact: {
      title: "పర్యావరణ ప్రభావ కాలిక్యులేటర్",
      subtitle: "మీ చెత్త రీసైక్లింగ్ ద్వారా కాపాడిన నీరు, వృక్షాలు మరియు కార్బన్ గణన.",
      calculateBtn: "గణించండి",
      landfillDiverted: "తగ్గించిన వ్యర్థాలు",
      co2Saved: "ఆపిన కార్బన్ ఉద్గారాలు",
      treesPlanted: "కాపాడిన చెట్లు",
      waterSaved: "ఆదా చేసిన నీరు (లీటర్లు)",
      energySaved: "ఆదా చేసిన విద్యుత్ (kWh)",
    },
    predictive: {
      title: "వ్యర్థాల సంచయం మరియు డిమాండ్ అంచనా",
      subtitle: "పండుగలు మరియు వాతావరణం ఆధారంగా వ్యర్థాల సేకరణను ముందుగానే ప్లాన్ చేయండి.",
    },
    dashboard: {
      title: "మున్సిపల్ కార్యకలాపాల డాష్‌బోర్డ్",
      subtitle: "నగరవ్యాప్తంగా వ్యర్థాల సేకరణ, రీసైక్లింగ్ మరియు వాహనాల సామర్థ్యాన్ని పర్యవేక్షించండి.",
      wardMatrix: "వార్డు వారీ పనితీరు",
    },
  },
  bn: {
    appName: "PRITHVEX",
    tagline: "স্মার্ট পৌর বর্জ্য ব্যবস্থাপনা প্ল্যাটফর্ম",
    nav: {
      home: "হোম",
      classifier: "বর্জ্য শ্রেণীবিভাগ",
      tracking: "লাইভ জিপিএস ট্র্যাকিং",
      routes: "রুট অপ্টিমাইজেশন",
      recycling: "রিসাইক্লিং হাব",
      rewards: "নাগরিক পুরস্কার",
      alerts: "সতর্কবার্তা কেন্দ্র",
      hotspots: "বর্জ্য হটস্পট ম্যাপ",
      calculator: "পরিবেশগত প্রভাব",
      prediction: "চাহিদা পূর্বাভাস",
      mobileApp: "নাগরিক অ্যাপ",
      analytics: "পৌরসভা ড্যাশবোর্ড",
      howItWorks: "কার্যপ্রণালী",
      reportWaste: "বর্জ্য रिपोर्ट করুন",
      portalCitizen: "নাগরিক পোর্টাল",
      portalMunicipal: "পৌরসভা কমান্ড",
    },
    hero: {
      badge: "স্মার্ট সিটি পরিচ্ছন্নতা প্রযুক্তি",
      headline: "স্মার্ট প্রযুক্তির মাধ্যমে আধুনিক বর্জ্য ব্যবস্থাপনা রূপান্তর",
      subheadline:
        "নাগরিক, পৌরসভা ও রিসাইক্লিং কেন্দ্রগুলির জন্য পরিচ্ছন্ন, স্বাস্থ্যকর ও স্মার্ট নগর গড়ার সমন্বিত সমাধান।",
      ctaGetStarted: "শুরু করুন",
      ctaReport: "বর্জ্য রিপোর্ট করুন",
      ctaDashboard: "ড্যাশবোর্ড দেখুন",
      statsLiveTons: "রিসাইকেল বর্জ্য (টন)",
      statsDiversion: "রিসাইক্লিং হার",
      statsActiveTrucks: "সক্রিয় গাড়ি",
      statsCitizens: "যুক্ত नागरिक",
    },
    classifier: {
      title: "বর্জ্য সনাক্তকরণ ও শ্রেণীবিভাগ",
      subtitle: "বর্জ্যের ছবি তুলুন বা আপলোড করুন। সিস্টেম সঙ্গে সঙ্গে সঠিক ডাস্টবিন ও রিসাইক্লিং নির্দেশিকা জানাবে।",
      dropText: "এখানে ছবি ড্র্যাগ করুন অথবা",
      browseText: "ছবি আপলোড / ক্যামেরা খুলুন",
      sampleHeader: "নমুনা বর্জ্য দিয়ে পরীক্ষা করুন:",
      analyzing: "বিশ্লেষণ চলছে...",
      confidence: "নির্ভুলতা",
      binColor: "নির্দিষ্ট ডাস্টবিন রং",
      score: "রিসাইক্লিং স্কোর",
      decomposition: "পচনের সময়",
      carbonOffset: "কার্বন হ্রাস",
      econValue: "আনুমানিক মূল্য",
      instructions: "অপসারণ নির্দেশাবলী",
      prepSteps: "প্রস্তুতি ধাপ",
      reuseIdeas: "পুনর্ব্যবহার ধারণা",
      facility: "নিকটবর্তী প্রক্রিয়াকরণ কেন্দ্র",
    },
    tracking: {
      title: "স্মার্ট সংগ্রহ ও লাইভ জিপিএস ট্র্যাকিং",
      subtitle: "বর্জ্য সংগ্রহকারী গাড়ি ও স্মার্ট বিনের রিয়েল-টাইম অবস্থান পর্যবেক্ষণ করুন।",
      liveFleet: "সক্রিয় যানবাহন",
      smartBins: "স্মার্ট আইওটি বিন",
      fillRate: "গড় ভরাট হার",
      eta: "পৌঁছানোর আনুমানিক সময়",
      schedulePickup: "সংগ্রহের আবেদন",
      reportMissed: "মিস হওয়া বর্জ্য রিপোর্ট",
    },
    rewards: {
      title: "নাগরিক পুরস্কার ও গ্যামিফিকেশন",
      subtitle: "বর্জ্য আলাদা করে ইকো পয়েন্ট অর্জন করুন এবং পৌর সুবিধা ও কুপন লাভ করুন।",
      points: "ইকো পয়েন্ট",
      level: "পরিবেশ স্তর",
      streak: "ধারাবাহিক দিন",
      rank: "ওয়ার্ড র‍্যাঙ্ক",
      logWasteBtn: "রিসাইকেল জমা করুন",
      redeemStore: "রিওয়ার্ড স্টোর",
      leaderboard: "নাগরিক লিডারবোর্ড",
    },
    impact: {
      title: "পরিবেশগত প্রভাব ক্যালকুলেটর",
      subtitle: "আপনার বর্জ্য রিসাইক্লিং দ্বারা সংরক্ষিত জল, গাছপালা ও কার্বনের হিসাব জানুন।",
      calculateBtn: "হিসাব করুন",
      landfillDiverted: "ল্যান্ডফিল থেকে বাঁচানো বর্জ্য",
      co2Saved: "হ্রাসকৃত কার্বন নিঃসরণ",
      treesPlanted: "গাছের সমতুল্য লাভ",
      waterSaved: "সংরক্ষিত জল (লিটার)",
      energySaved: "সংরক্ষিত বিদ্যুৎ (kWh)",
    },
    predictive: {
      title: "বর্জ্য সঞ্চয়ন ও চাহিদা পূর্বাভাস",
      subtitle: "উৎসব এবং ঋতুভিত্তিক পরিবর্তনের উপর ভিত্তি করে বর্জ্য সংগ্রহের আগাম পরিকল্পনা।",
    },
    dashboard: {
      title: "পৌরসভা পরিচালনা ড্যাশবোর্ড",
      subtitle: "শহরব্যাপী বর্জ্য ব্যবস্থাপনা ও যানবাহনের কার্যকারিতা পর্যবেক্ষণ করুন।",
      wardMatrix: "ওয়ার্ডভিত্তিক কর্মক্ষমতা",
    },
  },
};
