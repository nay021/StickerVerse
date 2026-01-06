
import { GoogleGenAI } from "@google/genai";
import { StickerStyle, StickerMaterial } from "../types";
import { STYLE_CONFIGS, MATERIAL_EFFECTS } from "../constants";

/**
 * Aprimora um prompt de adesivo com consciência de estilo, material e legenda.
 */
export async function enhanceStickerPrompt(
  userPrompt: string, 
  style: StickerStyle, 
  material: StickerMaterial,
  hasImage: boolean = false,
  caption?: string
): Promise<string> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const styleDescription = STYLE_CONFIGS[style].prompt;
  const materialEffect = MATERIAL_EFFECTS[material];
  
  const prompt = `Você é um designer de adesivos profissional especializado em adesivos recortados (die-cut).
    Sua tarefa é expandir a ideia do usuário em um prompt visual rico para um modelo de geração de imagem.
    ${hasImage ? "O usuário forneceu uma imagem de referência. Descreva como transformar essa referência no estilo solicitado." : ""}
    
    Ideia: "${userPrompt}"
    Estilo: ${styleDescription}
    Material: ${materialEffect}
    ${caption ? `TEXTO: Deve conter a frase "${caption}" com design integrado.` : ""}
    
    Regras Obrigatórias:
    - Retorne o prompt APENAS em inglês.
    - Inclua "thick white sticker border" e "isolated on solid white background".
    - Especifique "high-quality professional die-cut sticker".`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: { temperature: 0.8 }
    });
    return response.text || `${userPrompt}, die-cut sticker, white border, isolated on white background`;
  } catch (error) {
    console.error("Erro no aprimoramento:", error);
    return `${userPrompt}, professional sticker, white border, isolated white background`;
  }
}

export function createArtistAssistant() {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  return ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: `Você é "Aura", consultora de design do StickerVerse. 
      Ajude o usuário com ideias de adesivos. 
      Responda em Português do Brasil de forma criativa e curta.
      Sempre coloque sugestões de prompt entre aspas duplas.`,
    },
  });
}

/**
 * Gera a imagem do adesivo usando o modelo Gemini 2.5 Flash Image.
 */
export async function generateStickerImage(fullPrompt: string, base64Image?: string): Promise<string> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const parts: any[] = [{ text: fullPrompt }];
    
    if (base64Image) {
      const mimeType = base64Image.split(';')[0].split(':')[1];
      const data = base64Image.split(',')[1];
      parts.push({
        inlineData: { mimeType, data }
      });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts },
      config: { 
        imageConfig: { aspectRatio: "1:1" } 
      }
    });

    const candidate = response.candidates?.[0];
    if (!candidate || !candidate.content?.parts) {
      throw new Error("Nenhum conteúdo gerado pela IA.");
    }

    // Procura por dados de imagem em todas as partes da resposta
    for (const part of candidate.content.parts) {
      if (part.inlineData?.data) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    
    throw new Error("A imagem não foi encontrada na resposta da IA.");
  } catch (error: any) {
    console.error("Erro na geração de imagem:", error);
    if (error.message?.includes('429')) {
      throw new Error("Muitas solicitações simultâneas. Aguarde 30 segundos.");
    }
    if (error.message?.includes('Safety')) {
      throw new Error("O conteúdo solicitado foi bloqueado pelos filtros de segurança da IA.");
    }
    throw new Error("Falha ao gerar o adesivo. Tente simplificar seu pedido.");
  }
}
