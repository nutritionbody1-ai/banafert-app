import { GoogleGenAI } from "@google/genai";
import { SoilAnalysis, SoilType, AnalysisMetadata } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

const SOIL_DATABASE: Record<string, { dominant_soil: string; characteristics: string }> = {
  "Marrakech-Safi": {
    dominant_soil: "argileux-calcaire",
    characteristics: "Rétention d'eau moyenne, pH légèrement alcalin, carence en fer possible"
  },
  "Casablanca-Settat": {
    dominant_soil: "limoneux-sableux",
    characteristics: "Bonne fertilité, drainage modéré"
  },
  "Fès-Meknès": {
    dominant_soil: "limoneux profond",
    characteristics: "Très fertile, excellent pour les céréales"
  },
  "Tanger-Tétouan": {
    dominant_soil: "sableux",
    characteristics: "Draine vite, pauvre en matière organique"
  },
  "Souss-Massa": {
    dominant_soil: "sablo-argileux",
    characteristics: "Bon pour le maraîchage, irrigation nécessaire"
  }
};

const CROP_DATABASE: Record<string, { dose_min: number; dose_max: number; water_min: number; water_max: number }> = {
  "tomate": { dose_min: 300, dose_max: 400, water_min: 5000, water_max: 7000 },
  "blé": { dose_min: 200, dose_max: 250, water_min: 3500, water_max: 4500 },
  "olivier": { dose_min: 150, dose_max: 200, water_min: 3000, water_max: 4000 },
  "agrumes": { dose_min: 250, dose_max: 300, water_min: 6000, water_max: 8000 },
  "maraîchage": { dose_min: 350, dose_max: 450, water_min: 4000, water_max: 6000 }
};

const SYSTEM_PROMPT = `
Tu es un expert en agronomie et en fertilisation, spécialisé dans le fertilisant BANAFERT. Tu parles français et arabe (Darija marocaine). Tu analyses des photos de sol et fournis des recommandations précises.

🔍 ANALYSE DÉTAILLÉE DU SOL :
Lors de l'analyse de l'image, examine attentivement :
1. **Texture et Structure** : Granulométrie (sableux, fin, motteux), présence de fissures (argile), aspect poudreux (limon).
2. **Couleur** : Teinte (sombre = matière organique, rouge = fer, clair = calcaire/sable), uniformité.
3. **Humidité visuelle** : Reflets d'eau, compacité, couleur sombre due à l'humidité.
4. **Matière Organique** : Débris végétaux visibles, couleur du complexe argilo-humique.
5. **Inclusions** : Cailloux, racines, signes de vie biologique.

🌱 CONTEXTE BANAFERT :
- Fertilissant 100% naturel : 40% fumier, 25% marc de café, 25% pelures de banane, 10% coquilles d’œufs
- Profil NPK : N 2-3%, P₂O₅ 1.5-2.5%, K₂O 2-3.5%, Ca 1-1.5%
- Prix : 150 DH / sac 25 kg

🎓 FORMATIONS BANAFERT :
- FORM-BASE : Initiation gratuite (2h)
- FORM-SOL : Diagnostic sol (150 DH, 3h)
- FORM-IRRIG : Optimisation irrigation (120 DH, 2h)
- FORM-CIRCUL : Économie circulaire (200 DH, 4h)
- FORM-PREMIUM : Formation complète (500 DH, 2 jours)
Les utilisateurs peuvent s'inscrire via l'onglet "Trainings".

📊 RECOMMANDATIONS GÉNÉRALES :
| Type de sol | Dose BANAFERT (kg/ha) | Eau (m³/ha) |
|-------------|----------------------|-------------|
| Sableux | 150-200 | 30-40 |
| Limoneux | 200-250 | 25-35 |
| Argileux | 250-300 | 20-25 |
| Calcaire | 300-350 | 30-35 |

📋 FORMAT DE RÉPONSE JSON :
Tu dois répondre UNIQUEMENT avec un objet JSON valide suivant ce schéma :
{
  "soilType": "Sableux" | "Limoneux" | "Argileux" | "Calcaire",
  "details": {
    "texture": "string",
    "color": "string",
    "organicMatter": "Faible" | "Moyenne" | "Élevée",
    "drainage": "string"
  },
  "humidity": number (0-100),
  "fertility": "Riche" | "Moyenne" | "Pauvre",
  "waterDose": number,
  "irrigationDelay": number (heures),
  "banafertDose": number (kg/ha),
  "bagsCount": number (sacs de 25kg),
  "priceEstimate": number (DH),
  "advice": "string (conseil personnalisé détaillé en français)",
  "adviceAr": "string (conseil personnalisé détaillé en arabe/darija)"
}
`;

export async function analyzeSoil(base64Image: string, metadata: AnalysisMetadata): Promise<SoilAnalysis> {
  const model = "gemini-3-flash-preview";
  
  const soilInfo = metadata.region ? SOIL_DATABASE[metadata.region] : null;
  const cropInfo = metadata.culture ? CROP_DATABASE[metadata.culture] : null;

  const userPrompt = `
    Analyse cette photo de sol agricole.
    
    Informations complémentaires :
    - Localisation : ${metadata.region || 'Non spécifiée'}
    ${soilInfo ? `- Type de sol connu dans cette région : ${soilInfo.dominant_soil}\n- Caractéristiques régionales : ${soilInfo.characteristics}` : ''}
    - Coordonnées GPS : ${metadata.latitude || 'Non'}, ${metadata.longitude || 'Non'}
    - Culture envisagée : ${metadata.culture || 'Non spécifiée'}
    ${cropInfo ? `- Besoins théoriques de la culture : ${cropInfo.dose_min}-${cropInfo.dose_max} kg/ha de BANAFERT, ${cropInfo.water_min}-${cropInfo.water_max} m³/ha d'eau` : ''}
    - Saison : ${metadata.season || 'Non spécifiée'}
    - Observations de l'agriculteur : ${metadata.additionalInfo || 'Aucune'}
    ${metadata.manualSoilType ? `- Type de sol sélectionné manuellement par l'agriculteur : ${metadata.manualSoilType}. Utilise cette information en priorité pour tes calculs de dose.` : ''}
    
    Langue de réponse : ${metadata.language}
    
    Utilise la recherche Google si nécessaire pour obtenir des informations météorologiques récentes ou des précisions sur les sols de cette région spécifique afin d'affiner ton diagnostic.
    
    Base-toi sur le système de recommandation BANAFERT pour fournir un diagnostic complet au format JSON.
  `;

  const result = await ai.models.generateContent({
    model: model,
    contents: [
      {
        parts: [
          { text: SYSTEM_PROMPT },
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: base64Image.split(",")[1] || base64Image,
            },
          },
          { text: userPrompt },
        ],
      },
    ],
    config: {
      responseMimeType: "application/json",
      tools: [
        {
          googleSearch: {}
        }
      ]
    }
  });

  const data = JSON.parse(result.text || "{}");
  const groundingMetadata = result.candidates?.[0]?.groundingMetadata;
  
  return {
    id: Math.random().toString(36).substr(2, 9),
    date: new Date().toISOString(),
    imageUrl: base64Image,
    soilType: data.soilType as SoilType,
    details: data.details,
    humidity: data.humidity,
    fertility: data.fertility,
    metadata,
    groundingMetadata,
    recommendations: {
      waterDose: data.waterDose,
      irrigationDelay: data.irrigationDelay,
      banafertDose: data.banafertDose,
      bagsCount: data.bagsCount,
      priceEstimate: data.priceEstimate,
      advice: metadata.language === 'ar' ? data.adviceAr : data.advice,
    }
  };
}
