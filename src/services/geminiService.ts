import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export interface MealPlanSuggestion {
  mealType: 'breakfast' | 'lunch' | 'dinner';
  items: string[];
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  aiReasoning: string;
}

export async function getMealSuggestions(params: {
  nutritionalTargets: {
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
  },
  constraints: string;
  inventory: string;
}): Promise<MealPlanSuggestion[]> {
  const { nutritionalTargets, constraints, inventory } = params;

  const prompt = `
    Generate a daily meal plan (Breakfast, Lunch, Dinner) for a college mess based on these requirements:
    
    NUTRITIONAL TARGETS (Daily Total approx):
    - Calories: ${nutritionalTargets.calories} kcal
    - Protein: ${nutritionalTargets.protein} g
    - Carbs: ${nutritionalTargets.carbs} g
    - Fats: ${nutritionalTargets.fats} g
    
    CONSTRAINTS & PREFERENCES:
    ${constraints || "None provided"}
    
    AVAILABLE INVENTORY CONTEXT:
    ${inventory}
    
    Please provide items that are culturally appropriate for a college mess in India (e.g., Pulao, Dal, Paratha, Subzi).
    Consider cost-efficiency and prep-time.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              mealType: { type: Type.STRING, enum: ['breakfast', 'lunch', 'dinner'] },
              items: { type: Type.ARRAY, items: { type: Type.STRING } },
              calories: { type: Type.NUMBER },
              protein: { type: Type.NUMBER },
              carbs: { type: Type.NUMBER },
              fats: { type: Type.NUMBER },
              aiReasoning: { type: Type.STRING, description: "Brief explanation of why this was suggested based on targets/inventory" }
            },
            required: ['mealType', 'items', 'calories', 'protein', 'carbs', 'fats', 'aiReasoning']
          }
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response text from Gemini");
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini Suggestion Error:", error);
    throw error;
  }
}
