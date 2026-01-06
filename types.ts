
export interface Sticker {
  id: string;
  url: string;
  prompt: string;
  caption?: string;
  enhancedPrompt: string;
  style: string;
  material: string;
  timestamp: number;
  packId: string;
}

export interface StickerPack {
  id: string;
  name: string;
  stickers: Sticker[];
}

export enum StickerStyle {
  KAWAII = 'Kawaii',
  CYBERPUNK = 'Cyberpunk',
  PIXEL_ART = 'Pixel Art',
  THREE_D = 'Glossy 3D',
  VINTAGE = 'Vintage Retrô',
  GRAFFITI = 'Grafite Urbano',
  MINIMALIST = 'Linha Minimalista',
  WATERCOLOR = 'Aquarela Suave',
  ANIME = 'Pop Anime',
  VECTOR = 'Vetor Limpo',
  REALISTIC = 'Foto Realista'
}

export enum StickerMaterial {
  STANDARD = 'Fosco Padrão',
  HOLOGRAPHIC = 'Holográfico',
  GLITTER = 'Brilho Diamante',
  METALLIC = 'Metal Escovado',
  GLOSSY = 'Brilho Intenso',
  NEON = 'Brilho Neon'
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
