
import React, { useState, useEffect, useRef } from 'react';
import { Sticker, StickerStyle, StickerMaterial, StickerPack } from './types.ts';
import { StyleSelector } from './components/StyleSelector.tsx';
import { AIArtist } from './components/AIArtist.tsx';
import { enhanceStickerPrompt, generateStickerImage } from './services/geminiService.ts';
import { MATERIAL_EFFECTS } from './constants.tsx';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [caption, setCaption] = useState('');
  const [style, setStyle] = useState<StickerStyle>(StickerStyle.THREE_D);
  const [material, setMaterial] = useState<StickerMaterial>(StickerMaterial.STANDARD);
  const [isLoading, setIsLoading] = useState(false);
  const [preserveOriginal, setPreserveOriginal] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [packs, setPacks] = useState<StickerPack[]>([]);
  const [currentSticker, setCurrentSticker] = useState<Sticker | null>(null);
  const [loadingStep, setLoadingStep] = useState<string>('');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Inicialização segura do localStorage (proteção contra bots)
  useEffect(() => {
    try {
      const saved = localStorage.getItem('stickerverse_v3');
      if (saved) {
        setPacks(JSON.parse(saved));
      } else {
        setPacks([{ id: 'default', name: 'Minha Coleção', stickers: [] }]);
      }
    } catch (e) {
      setPacks([{ id: 'default', name: 'Minha Coleção', stickers: [] }]);
    }
  }, []);

  useEffect(() => {
    if (packs.length > 0) {
      try {
        localStorage.setItem('stickerverse_v3', JSON.stringify(packs));
      } catch (e) {}
    }
  }, [packs]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleShare = () => {
    try {
      navigator.clipboard.writeText(window.location.href);
      showToast("Link copiado para anúncios!");
    } catch (e) {
      showToast("Erro ao copiar link.");
    }
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() && !uploadedImage) return;

    setIsLoading(true);
    setError(null);
    setCurrentSticker(null);

    try {
      let finalPrompt = "";
      if (uploadedImage && preserveOriginal) {
        setLoadingStep('Analizando imagem...');
        finalPrompt = `High-quality die-cut sticker made from the exact subject in this image. Solid white background, thick white border. ${MATERIAL_EFFECTS[material]}. ${caption ? `Text included: "${caption}"` : ""}`;
      } else {
        setLoadingStep('Criando prompt...');
        finalPrompt = await enhanceStickerPrompt(prompt || "Iconic design", style, material, !!uploadedImage, caption);
      }

      setLoadingStep('Renderizando...');
      const imageUrl = await generateStickerImage(finalPrompt, uploadedImage || undefined);

      const newSticker: Sticker = {
        id: crypto.randomUUID(),
        url: imageUrl,
        prompt: prompt || "Ideia IA",
        caption: caption,
        enhancedPrompt: finalPrompt,
        style: style,
        material: material,
        timestamp: Date.now(),
        packId: 'default'
      };

      setCurrentSticker(newSticker);
      setPacks(prev => prev.map(p => p.id === 'default' ? { ...p, stickers: [newSticker, ...p.stickers] } : p));
      showToast("Adesivo Criado!");
    } catch (err: any) {
      setError(err.message || 'Erro inesperado.');
    } finally {
      setIsLoading(false);
      setLoadingStep('');
    }
  };

  const activePack = packs.find(p => p.id === 'default') || { stickers: [] };

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <div className="hero-glow"></div>

      {toast && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] bg-white text-black px-6 py-3 rounded-full font-bold text-sm shadow-2xl animate__animated animate__fadeInUp">
          {toast}
        </div>
      )}

      <nav className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <i className="fa-solid fa-wand-magic-sparkles text-white text-xs"></i>
            </div>
            <span className="font-black text-lg tracking-tighter">Sticker<span className="gradient-text">Verse</span></span>
          </div>
          <button onClick={handleShare} className="px-4 py-2 rounded-full border border-white/10 text-xs font-bold hover:bg-white/5 transition-all">
            <i className="fa-solid fa-share mr-2"></i> COMPARTILHAR
          </button>
        </div>
      </nav>

      <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
            Crie Adesivos <span className="gradient-text">Profissionais</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A ferramenta definitiva para transformar ideias e fotos em artes de alta qualidade prontas para impressão.
          </p>
        </div>

        <div id="studio" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8">
            <div className="glass rounded-[32px] p-8 md:p-10">
              <div className="space-y-6">
                <div className="relative">
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Descreva seu adesivo... (Ex: Astronauta surfando em um planeta de pizza)"
                    className="w-full bg-black/40 border border-white/10 rounded-2xl p-6 text-xl min-h-[120px] focus:outline-none focus:border-indigo-500/50 transition-all resize-none"
                  />
                  <div className="absolute bottom-4 right-4 flex gap-2">
                    <button 
                      onClick={() => fileInputRef.current?.click()}
                      className={`p-3 rounded-xl border transition-all ${uploadedImage ? 'bg-indigo-600 border-indigo-400' : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'}`}
                    >
                      <i className={`fa-solid ${uploadedImage ? 'fa-check' : 'fa-image'}`}></i>
                      <input type="file" ref={fileInputRef} onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = () => setUploadedImage(reader.result as string);
                          reader.readAsDataURL(file);
                        }
                      }} className="hidden" accept="image/*" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest px-1">Texto Legenda</label>
                    <input type="text" value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="Frase opcional..." className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm outline-none focus:border-indigo-500/50" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest px-1">Material</label>
                    <select value={material} onChange={(e) => setMaterial(e.target.value as StickerMaterial)} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm appearance-none outline-none">
                      {Object.keys(MATERIAL_EFFECTS).map(m => <option key={m} value={m} className="bg-black">{m}</option>)}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest px-1">Estilo</label>
                  <StyleSelector selectedStyle={style} onSelect={setStyle} />
                </div>

                <button
                  onClick={handleGenerate}
                  disabled={isLoading || (!prompt.trim() && !uploadedImage)}
                  className={`w-full py-5 rounded-2xl font-black text-lg transition-all ${isLoading ? 'bg-white/5 text-gray-600' : 'btn-primary text-white hover:scale-[1.01] active:scale-[0.99]'}`}
                >
                  {isLoading ? loadingStep : "GERAR AGORA"}
                </button>
              </div>
            </div>
            {error && <p className="mt-4 text-red-500 text-center font-bold text-xs">{error}</p>}
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="glass rounded-[32px] aspect-square flex flex-col items-center justify-center p-6 relative overflow-hidden group">
              {isLoading ? (
                <div className="w-12 h-12 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
              ) : currentSticker ? (
                <img src={currentSticker.url} className="max-w-full max-h-full object-contain drop-shadow-2xl animate__animated animate__zoomIn" alt="Resultado" />
              ) : (
                <div className="text-center opacity-20">
                  <i className="fa-solid fa-sparkles text-5xl mb-4"></i>
                  <p className="text-[10px] font-black uppercase tracking-widest">Aguardando Criação</p>
                </div>
              )}
            </div>

            <div className="glass rounded-[32px] p-6">
               <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-4">Seu Histórico</h3>
               <div className="grid grid-cols-2 gap-3 max-h-[300px] overflow-y-auto pr-2">
                 {activePack.stickers.map(s => (
                   <img key={s.id} src={s.url} className="w-full aspect-square object-contain bg-white/5 rounded-xl border border-white/5 p-2" />
                 ))}
               </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
