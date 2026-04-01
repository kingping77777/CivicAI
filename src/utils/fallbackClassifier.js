// Offline keyword-weighted rule engine — fallback when Gemini API is unavailable

const CATEGORIES = [
  {
    name: 'Roads & Infrastructure',
    department: 'Municipal Corporation – Roads Department',
    weight: 8,
    keywords: ['pothole', 'road', 'street', 'crack', 'pavement', 'footpath', 'bridge', 'highway', 'traffic', 'signal', 'divider', 'asphalt', 'accident', 'bump'],
  },
  {
    name: 'Waste Management',
    department: 'Municipal Solid Waste Management Department',
    weight: 7,
    keywords: ['garbage', 'waste', 'trash', 'dump', 'bin', 'litter', 'rubbish', 'filthy', 'stench', 'smell', 'smell', 'decompose', 'heap', 'sanitation', 'hygiene'],
  },
  {
    name: 'Water & Sanitation',
    department: 'Water Supply & Sewerage Board',
    weight: 9,
    keywords: ['water', 'pipe', 'leak', 'flood', 'sewage', 'drain', 'sewer', 'overflow', 'clog', 'waterlogging', 'muddy', 'moisture', 'puddle', 'supply', 'shortage'],
  },
  {
    name: 'Electricity',
    department: 'State Electricity Distribution Company',
    weight: 8,
    keywords: ['electricity', 'power', 'streetlight', 'wire', 'electric', 'outage', 'blackout', 'transformer', 'pole', 'cable', 'shock', 'current', 'voltage', 'bulb', 'light'],
  },
  {
    name: 'Public Safety',
    department: 'Local Police Station & Municipal Safety Cell',
    weight: 10,
    keywords: ['crime', 'theft', 'assault', 'police', 'unsafe', 'danger', 'harassment', 'robbery', 'attack', 'eve-teasing', 'drug', 'rowdy', 'threat', 'violence', 'dark'],
  },
  {
    name: 'Noise Pollution',
    department: 'Pollution Control Board – Noise Cell',
    weight: 5,
    keywords: ['noise', 'loud', 'sound', 'music', 'speaker', 'horn', 'honking', 'construction', 'drilling', 'blast', 'disturbance', 'nighttime', 'party'],
  },
  {
    name: 'Parks & Recreation',
    department: 'Parks & Gardens Department',
    weight: 4,
    keywords: ['park', 'garden', 'playground', 'tree', 'bench', 'grass', 'swing', 'equipment', 'maintenance', 'green', 'plant', 'overgrowing'],
  },
  {
    name: 'Animal Control',
    department: 'Animal Husbandry & Veterinary Department',
    weight: 6,
    keywords: ['dog', 'stray', 'animal', 'cow', 'cattle', 'bite', 'rats', 'pest', 'insects', 'mosquito', 'cockroach', 'rodent'],
  },
];

const URGENCY_KEYWORDS = ['urgent', 'danger', 'dangerous', 'emergency', 'immediately', 'critical', 'accident', 'injury', 'injured', 'death', 'die', 'falling', 'collapsed', 'broken', 'severe', 'serious', 'hurting', 'hurt', 'hazard', 'hazardous'];

const SUGGESTIONS = {
  'Roads & Infrastructure': 'Document the issue with photos and report the exact location with landmarks. The Roads Department typically responds within 3–7 working days for pothole repairs.',
  'Waste Management': 'Call the civic helpline (1533) for bulk waste pickup and report the GPS coordinates of the dump. Waste clearance complaints are usually resolved within 24-48 hours.',
  'Water & Sanitation': 'Shut off your main valve if there is an active leak and report to the Water Board emergency line immediately. Pipe-burst complaints are typically addressed within 6–12 hours.',
  'Electricity': 'Stay away from fallen wires and call the electricity board emergency number. Electrical failures reported as outages are usually resolved within 4–8 hours.',
  'Public Safety': 'File an FIR at the nearest police station and also use the online complaint portal. For emergencies, call 100 immediately.',
  'Noise Pollution': 'Record a short video/audio clip as evidence and file the complaint with timestamps. The Pollution Control Board can issue notices within 2-3 working days.',
  'Parks & Recreation': 'Submit photos showing the exact equipment or area needing maintenance. The Parks Department schedules repair rounds weekly.',
  'Animal Control': 'Do not approach the animal directly — call the Animal Control helpline (1962) and note the exact location. Municipal teams typically respond within 2-4 hours.',
  'Other': "Document the issue with photographs and note the date, time, and exact location. Submit via the city's official grievance portal for structured routing.",
};

function scoreCategory(text) {
  const lower = text.toLowerCase();
  let best = { score: 0, category: CATEGORIES[8] || CATEGORIES[0] };

  for (const cat of CATEGORIES) {
    let score = 0;
    for (const kw of cat.keywords) {
      if (lower.includes(kw)) score += cat.weight;
    }
    if (score > best.score) best = { score, category: cat };
  }
  return best;
}

function scoreSeverity(text) {
  const lower = text.toLowerCase();
  let urgencyScore = 0;
  for (const kw of URGENCY_KEYWORDS) {
    if (lower.includes(kw)) urgencyScore += 15;
  }
  return Math.min(urgencyScore, 75);
}

export function fallbackClassify(complaintText, location) {
  const { score: catScore, category } = scoreCategory(complaintText);
  const urgency = scoreSeverity(complaintText);
  const lengthBonus = Math.min(complaintText.length / 30, 10);

  const rawPriority = (catScore * 1.5) + urgency + lengthBonus;
  const priority_score = Math.min(100, Math.round(rawPriority));

  let severity;
  if (urgency >= 45 || priority_score >= 80) severity = 'Critical';
  else if (urgency >= 30 || priority_score >= 60) severity = 'High';
  else if (urgency >= 15 || priority_score >= 35) severity = 'Medium';
  else severity = 'Low';

  const today = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  const locationStr = location ? `at ${location}` : 'in our locality';
  const locationStrHi = location ? `${location} में` : 'हमारे इलाके में';

  const subjectEn = `Urgent Complaint: ${category.name} Issue ${locationStr} – Requires Immediate Action`;
  const subjectHi = `तत्काल शिकायत: ${category.name} समस्या (${locationStrHi}) – तुरंत कार्रवाई की आवश्यकता है`;

  const bodyEn = `Sub: Complaint Regarding ${category.name} Issue ${locationStr}\n\nRespected Sir/Madam,\n\nI am writing to formally bring to your attention a pressing civic issue pertaining to ${category.name.toLowerCase()} ${locationStr}. The matter in question is as follows:\n\n"${complaintText.trim()}"\n\nThis issue has been causing significant inconvenience and distress to the residents of the area. It poses a risk to public safety and warrants urgent attention from the concerned authorities.\n\nI sincerely request that you take immediate cognizance of this complaint and ensure that the appropriate action is taken at the earliest. I am available to provide any further information or assistance required.\n\nThanking you,\n\n[CITIZEN NAME]\nDate: ${today}`;

  const bodyHi = `विषय: ${category.name} समस्या के संबंध में शिकायत (${locationStrHi})\n\nआदरणीय महोदय/महोदया,\n\nमैं ${locationStrHi} ${category.name} से संबंधित एक गंभीर नगरपालिका समस्या की ओर आपका ध्यान आकर्षित करना चाहता हूँ। मामला इस प्रकार है:\n\n"${complaintText.trim()}"\n\nयह समस्या क्षेत्र के निवासियों के लिए महत्वपूर्ण असुविधा और संकट पैदा कर रही है। यह सार्वजनिक सुरक्षा के लिए एक जोखिम है और संबंधित अधिकारियों से तत्काल ध्यान देने की आवश्यकता है।\n\nमेरा आपसे अनुरोध है कि आप इस शिकायत का तत्काल संज्ञान लें और सुनिश्चित करें कि जल्द से जल्द उचित कार्रवाई की जाए।\n\nधन्यवाद,\n\n[नागरिक का नाम]\nदिनांक: ${today}`;

  const suggestionHi = "समस्या को फ़ोटो के साथ दर्ज करें और आधिकारिक पोर्टल के माध्यम से शिकायत प्रस्तुत करें। विभाग आमतौर पर जल्द ही प्रतिक्रिया देता है।";

  return {
    category: category.name,
    severity,
    priority_score,
    department: category.department,
    suggestion_en: SUGGESTIONS[category.name] || SUGGESTIONS['Other'],
    suggestion_hi: suggestionHi,
    email_subject_en: subjectEn,
    email_subject_hi: subjectHi,
    email_body_en: bodyEn,
    email_body_hi: bodyHi,
    language: 'English',
    confidence_score: Math.min(98, 65 + catScore * 2),
    estimated_resolution_time: severity === 'Critical' ? '24 hours' : severity === 'High' ? '48 hours' : '3-5 days',
    affected_population: severity === 'Critical' || severity === 'High' ? 'High' : severity === 'Medium' ? 'Medium' : 'Low',
  };
}
