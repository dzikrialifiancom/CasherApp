
import { GoogleGenAI, Type } from "@google/genai";
import { Product, Sale } from "../types";

export const getInventoryInsights = async (products: Product[], sales: Sale[], query: string) => {
  // Always use process.env.API_KEY directly for initialization as per guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const systemInstruction = `
    You are an expert operations assistant for "PoultryPro", a specialized poultry slaughterhouse and wholesale fresh meat supplier.
    Your goal is to help the manager understand poultry stock levels, fresh meat shelf-life considerations, and sales patterns.
    
    Current Poultry Inventory: ${JSON.stringify(products.map(p => ({ name: p.name, stock: p.stock, price: p.price, category: p.category })))}
    Recent Transaction Data: ${JSON.stringify(sales.slice(-20).map(s => ({ total: s.total, timestamp: new Date(s.timestamp).toISOString() })))}
    
    Key KPIs for this industry:
    - Low stock alerts (Under 20 units for high-volume items like Whole Chicken).
    - Freshness window: Usually 24-48 hours for fresh cuts.
    - Volume trends: Peak hours for wholesale buyers.

    Provide concise, professional, data-driven answers. Use bold text for numbers and item names.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: query,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    // Directly access the .text property of GenerateContentResponse (do not use text())
    return response.text || "I'm sorry, I couldn't process your request regarding the poultry batch.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The AI assistant is currently offline. Please check network connection.";
  }
};
