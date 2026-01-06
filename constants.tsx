
import React from 'react';
import { StickerStyle, StickerMaterial } from './types';

export const STYLE_CONFIGS: Record<StickerStyle, { prompt: string; icon: React.ReactNode }> = {
  [StickerStyle.KAWAII]: {
    prompt: "cute kawaii character, pastel colors, thick white border, simple shapes, 2D vector art",
    icon: <i className="fa-solid fa-face-smile-wink"></i>
  },
  [StickerStyle.CYBERPUNK]: {
    prompt: "cyberpunk aesthetic, neon glows, tech details, sharp edges, bold contrast, futuristic, thick white border",
    icon: <i className="fa-solid fa-microchip"></i>
  },
  [StickerStyle.PIXEL_ART]: {
    prompt: "16-bit pixel art, vibrant colors, clear outlines, retro video game style, thick white border",
    icon: <i className="fa-solid fa-gamepad"></i>
  },
  [StickerStyle.THREE_D]: {
    prompt: "3D stylized glossy render, Octane render, soft lighting, vibrant depth, thick white border, high quality material",
    icon: <i className="fa-solid fa-cubes"></i>
  },
  [StickerStyle.VINTAGE]: {
    prompt: "retro 70s style, distressed textures, warm muted palette, nostalgic character design, thick white border",
    icon: <i className="fa-solid fa-camera-retro"></i>
  },
  [StickerStyle.GRAFFITI]: {
    prompt: "urban graffiti style, spray paint drips, bold black outlines, marker art, vibrant chaotic colors, thick white border",
    icon: <i className="fa-solid fa-paint-roller"></i>
  },
  [StickerStyle.MINIMALIST]: {
    prompt: "clean minimal line art, monochrome with one accent color, geometric shapes, elegant, thick white border",
    icon: <i className="fa-solid fa-pen-nib"></i>
  },
  [StickerStyle.WATERCOLOR]: {
    prompt: "ethereal watercolor painting, soft paint bleeds, artistic texture, gentle colors, thick white border",
    icon: <i className="fa-solid fa-palette"></i>
  },
  [StickerStyle.ANIME]: {
    prompt: "modern anime style, high detail cel shading, expressive features, vibrant energy, thick white border",
    icon: <i className="fa-solid fa-user-ninja"></i>
  },
  [StickerStyle.VECTOR]: {
    prompt: "professional flat vector logo style, clean paths, bold colors, corporate chic, thick white border",
    icon: <i className="fa-solid fa-bezier-curve"></i>
  },
  [StickerStyle.REALISTIC]: {
    prompt: "photorealistic 3D object, hyper-detailed texture, professional studio lighting, macro photography style, sharp focus, cinematic, thick white sticker border",
    icon: <i className="fa-solid fa-camera"></i>
  }
};

export const MATERIAL_EFFECTS: Record<StickerMaterial, string> = {
  [StickerMaterial.STANDARD]: "matte finish, paper texture",
  [StickerMaterial.HOLOGRAPHIC]: "iridescent holographic shimmering rainbow effect, prismatic light reflections",
  [StickerMaterial.GLITTER]: "sparkling diamond glitter texture, crystalline shimmer, reflective particles",
  [StickerMaterial.METALLIC]: "shiny brushed metallic surface, chrome reflections, polished finish",
  [StickerMaterial.GLOSSY]: "wet look high gloss, mirror-like reflections, plastic texture",
  [StickerMaterial.NEON]: "radioactive neon glow, emissive lighting, high saturation bloom"
};
