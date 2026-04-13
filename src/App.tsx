/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo, ReactNode, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { Heart, Sparkles, Clock, Calendar, HeartOff, User, Users, Home, MessageCircle, X, Image as ImageIcon, Video as VideoIcon, Send, Star } from 'lucide-react';

// --- Configurações Personalizáveis ---
const NOME_DELA = "Julia Esquivel";
const DATA_INICIO = "2024-01-01T04:16:00"; // Edite aqui a data do início ou do primeiro 'eu te amo'
const COR_PRIMARIA = "#ff007f"; // Rosa Intenso
const COR_SECUNDARIA = "#7000ff"; // Roxo
const COR_FUNDO = "#050505"; // Preto Profundo
const DATA_FUTURO = (() => {
  const now = new Date();
  const target = new Date(now.getFullYear(), 4, 22); // Month is 0-indexed, so 4 is May
  if (target.getTime() < now.getTime()) {
    target.setFullYear(now.getFullYear() + 1);
  }
  return target.toISOString();
})();

// --- Links de Mídia (Substitua aqui pelos seus links reais) ---
const IMAGENS_GALERIA = [
  { url: "/assets/img/img4.jpeg", alt: "Momento romântico 1" },
  { url: "/assets/img/img3.jpeg", alt: "Momento romântico 2" },
  { url: "/assets/img/img2.jpeg", alt: "Momento romântico 3" },
  { url: "/assets/img/img1.jpeg", alt: "Momento romântico 4" },
];

const VIDEO_DESTAQUE = "https://assets.mixkit.co/videos/preview/mixkit-couple-walking-on-the-beach-at-sunset-1525-large.mp4";
const VIDEO_MODAL = "https://assets.mixkit.co/videos/preview/mixkit-loving-couple-hugging-in-the-rain-4361-large.mp4";

const CENAS_INTRO = [
  "Julia Esquivel…\neu sei que, lá no fundo, você tem esse medo\nde que um dia eu simplesmente enjoe de você",
  "e eu entendo… de verdade\nporque hoje em dia as coisas são assim mesmo\nas pessoas desistem fácil",
  "mas eu não sou assim\ne principalmente… eu não sou assim com você",
  "o que eu sinto por você não é só emoção\nnão é só aquele começo intenso\nnão é só desejo\n\né escolha",
  "todos os dias eu escolho você\nmesmo sem te ver\nmesmo com a distância\nmesmo quando não é fácil",
  "e sabe por que eu não vou enjoar de você?\n\nporque não é só sobre o que você me faz sentir\né sobre quem você é",
  "o jeito que você me olha…\nninguém nunca me olhou assim",
  "a forma como você me admira\no orgulho que você tem de mim\no jeito que você me enxerga lá na frente… como marido, como pai",
  "isso não é comum\nisso não é qualquer coisa",
  "eu nunca tive vontade de construir uma vida com alguém como eu tenho com você\nnunca pensei em filho assim… em futuro assim",
  "com você, eu penso\ncom você, eu quero\n\nentão não… eu não vou enjoar de você",
  "porque o que a gente tem\nnão aparece toda hora na vida\n\ne quando aparece…\na gente não joga fora",
  "a gente cuida\na gente protege\na gente segura… e não solta mais\n\neu escolho você… todos os dias ❤️"
];

const CHAT_MESSAGES = [
  { sender: "Ele", text: "Tava aqui pensando em você...", time: "22:15" },
  { sender: "Ela", text: "Só pensando? 👀", time: "22:16" },
  { sender: "Ele", text: "Pensando, sentindo saudade, imaginando a gente...", time: "22:16" },
  { sender: "Ele", text: "O jeito que você me olha me desmonta inteiro.", time: "22:17" },
  { sender: "Ela", text: "Eu te amo tanto que nem cabe em mim ❤️", time: "22:18" },
  { sender: "Ele", text: "Eu te amo porra. Muito.", time: "22:19" },
];

// --- Componentes Auxiliares ---

const TouchFollower = () => {
  const [points, setPoints] = useState<{ x: number, y: number, id: number }[]>([]);
  
  const handleMove = useCallback((e: MouseEvent | TouchEvent) => {
    const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const y = 'touches' in e ? e.touches[0].clientY : e.clientY;
    
    setPoints(prev => [...prev.slice(-15), { x, y, id: Date.now() }]);
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMove);
    window.addEventListener('touchmove', handleMove);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('touchmove', handleMove);
    };
  }, [handleMove]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[60]">
      <AnimatePresence>
        {points.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0.8, scale: 0 }}
            animate={{ opacity: 0, scale: 1.5, y: -20 }}
            exit={{ opacity: 0 }}
            style={{ left: p.x, top: p.y }}
            className="absolute -translate-x-1/2 -translate-y-1/2 text-pink-500/30"
          >
            <Heart fill="currentColor" size={16} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

const ChatSimulation = () => (
  <div className="max-w-md mx-auto bg-[#111] rounded-3xl p-6 border border-white/5 shadow-2xl relative overflow-hidden">
    <div className="absolute top-0 left-0 right-0 h-12 bg-white/5 flex items-center px-6 border-b border-white/5">
      <div className="w-2 h-2 rounded-full bg-red-500 mr-2" />
      <div className="w-2 h-2 rounded-full bg-yellow-500 mr-2" />
      <div className="w-2 h-2 rounded-full bg-green-500 mr-2" />
      <span className="text-[10px] text-gray-500 uppercase tracking-widest ml-auto">Nossa Conversa</span>
    </div>
    <div className="mt-8 space-y-4">
      {CHAT_MESSAGES.map((msg, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: msg.sender === "Ele" ? -20 : 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.3 }}
          className={`flex flex-col ${msg.sender === "Ele" ? "items-start" : "items-end"}`}
        >
          <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
            msg.sender === "Ele" ? "bg-white/5 rounded-tl-none" : "bg-pink-600/20 rounded-tr-none border border-pink-500/20"
          }`}>
            {msg.text}
          </div>
          <span className="text-[9px] text-gray-600 mt-1">{msg.time}</span>
        </motion.div>
      ))}
    </div>
  </div>
);

const Modal = ({ isOpen, onClose, children }: { isOpen: boolean, onClose: () => void, children: ReactNode }) => (
  <AnimatePresence>
    {isOpen && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-2 md:p-4 bg-black/95 backdrop-blur-xl"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-4xl bg-[#111] rounded-2xl md:rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
        >
          <button 
            onClick={onClose}
            className="absolute top-3 right-3 md:top-4 md:right-4 z-10 p-3 rounded-full bg-black/60 text-white hover:bg-white/20 transition-colors active:scale-90"
            aria-label="Fechar"
          >
            <X size={20} />
          </button>
          {children}
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

const HeartParticle = ({ x, size, delay }: { x: number, size: number, delay: number, key?: number }) => (
  <motion.div
    initial={{ y: "110vh", x: `${x}vw`, opacity: 0, scale: 0 }}
    animate={{ 
      y: "-10vh", 
      opacity: [0, 0.5, 0.5, 0],
      scale: [0, size, size, 0],
      x: `${x + Math.sin(delay) * 5}vw`
    }}
    transition={{ 
      duration: 10 + Math.random() * 10, 
      repeat: Infinity, 
      delay: delay,
      ease: "linear"
    }}
    className="absolute pointer-events-none"
    style={{ color: Math.random() > 0.5 ? COR_PRIMARIA : COR_SECUNDARIA }}
  >
    <Heart size={15 * size} fill="currentColor" />
  </motion.div>
);

const TypingText = ({ scenes }: { scenes: string[] }) => {
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    if (currentSceneIndex >= scenes.length) return;

    setIsTyping(true);
    setDisplayedText("");
    let i = 0;
    const sceneText = scenes[currentSceneIndex];
    
    const interval = setInterval(() => {
      setDisplayedText(sceneText.slice(0, i + 1));
      i++;
      if (i >= sceneText.length) {
        clearInterval(interval);
        setIsTyping(false);
        // Auto-advance after a long pause if not the last scene
        if (currentSceneIndex < scenes.length - 1) {
          const timeout = setTimeout(() => {
            setCurrentSceneIndex(prev => prev + 1);
          }, 5000);
          return () => clearTimeout(timeout);
        }
      }
    }, 45);

    return () => clearInterval(interval);
  }, [currentSceneIndex, scenes]);

  const handleNext = () => {
    if (currentSceneIndex < scenes.length - 1) {
      if (isTyping) {
        // If typing, skip to end of current scene
        setDisplayedText(scenes[currentSceneIndex]);
        setIsTyping(false);
      } else {
        // If done typing, go to next scene
        setCurrentSceneIndex(prev => prev + 1);
      }
    }
  };

  return (
    <div 
      className="text-center px-4 md:px-6 max-w-3xl mx-auto min-h-[400px] flex flex-col items-center justify-center cursor-pointer select-none relative" 
      onClick={handleNext}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSceneIndex}
          initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="relative w-full"
        >
          <p className="text-2xl sm:text-3xl md:text-5xl font-light italic leading-relaxed whitespace-pre-wrap text-white tracking-tight">
            {displayedText}
            {isTyping && (
              <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="inline-block w-[3px] h-[1em] bg-pink-500 ml-2 align-middle"
              >
                |
              </motion.span>
            )}
          </p>
        </motion.div>
      </AnimatePresence>
      
      {!isTyping && currentSceneIndex < scenes.length - 1 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-pink-500/40 text-[10px] uppercase tracking-[0.3em] font-medium animate-pulse"
        >
          Toque para continuar
        </motion.div>
      )}

      {currentSceneIndex === scenes.length - 1 && !isTyping && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-white/20 text-[10px] uppercase tracking-[0.3em]"
        >
          Role para baixo
        </motion.div>
      )}
    </div>
  );
};

const TimeCounter = ({ targetDate }: { targetDate: string }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0, hours: 0, minutes: 0, seconds: 0, isCompleted: false, isPast: false
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const target = new Date(targetDate).getTime();
      const now = new Date().getTime();
      const diff = target - now;
      const isPast = diff < 0;

      if (!isPast && diff <= 1000) {
        setTimeLeft(prev => ({ ...prev, isCompleted: true, isPast: false }));
        clearInterval(timer);
        return;
      }

      const absoluteDiff = Math.abs(diff);

      setTimeLeft({
        days: Math.floor(absoluteDiff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((absoluteDiff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((absoluteDiff / 1000 / 60) % 60),
        seconds: Math.floor((absoluteDiff / 1000) % 60),
        isCompleted: false,
        isPast
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  if (timeLeft.isCompleted) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-2xl md:text-3xl font-bold text-pink-500 animate-pulse px-4"
      >
        Chegou o dia… agora é só a gente ❤️
      </motion.div>
    );
  }

  return (
    <div className="grid grid-cols-4 gap-3 sm:gap-4 md:gap-6 text-center max-w-sm mx-auto">
      {Object.entries(timeLeft)
        .filter(([k]) => k !== 'isCompleted' && k !== 'isPast')
        .map(([label, value]) => (
        <div key={label} className="flex flex-col items-center bg-white/5 p-2 sm:p-3 rounded-xl border border-white/5">
          <span className="text-xl sm:text-2xl md:text-4xl font-bold text-white tabular-nums">{value as number}</span>
          <span className="text-[9px] sm:text-[10px] md:text-xs uppercase tracking-widest text-pink-500 font-medium mt-1">
            {label === 'days' ? 'Dias' : label === 'hours' ? 'Horas' : label === 'minutes' ? 'Min' : 'Seg'}
          </span>
        </div>
      ))}
    </div>
  );
};

const HeartExplosion = ({ onComplete }: { onComplete: () => void }) => {
  const hearts = useMemo(() => Array.from({ length: 20 }), []);
  
  return (
    <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
      {hearts.map((_, i) => (
        <motion.div
          key={i}
          initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
          animate={{ 
            scale: [0, 1.5, 0], 
            x: (Math.random() - 0.5) * 600, 
            y: (Math.random() - 0.5) * 600,
            opacity: 0
          }}
          transition={{ duration: 1, ease: "easeOut" }}
          onAnimationComplete={i === 0 ? onComplete : undefined}
          className="absolute text-pink-500"
        >
          <Heart fill="currentColor" size={24 + Math.random() * 24} />
        </motion.div>
      ))}
    </div>
  );
};

export default function App() {
  const [isStarted, setIsStarted] = useState(false);
  const [showExplosion, setShowExplosion] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mainMessage, setMainMessage] = useState("");
  const [secondaryMessage, setSecondaryMessage] = useState("");
  const [eggCount, setEggCount] = useState(0);
  const [showEgg, setShowEgg] = useState(false);

  const startExperience = () => {
    setIsStarted(true);
  };

  const handleEggClick = () => {
    setEggCount(prev => {
      if (prev + 1 >= 7) {
        setShowEgg(true);
        return 0;
      }
      return prev + 1;
    });
  };

  const handleMainClick = () => {
    setShowExplosion(true);
    setMainMessage("Eu não vou embora. Eu fico. E quando a gente se encontrar… nunca mais vou te soltar.");
  };

  const handleSecondaryClick = () => {
    setSecondaryMessage("Eu avisei… agora você vai ter que casar comigo 😂❤️");
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-pink-500 selection:text-white overflow-x-hidden">
      <AnimatePresence>
        {!isStarted && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -100 }}
            className="fixed inset-0 z-[200] bg-black flex flex-col items-center justify-center p-6 text-center"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mb-8"
            >
              <Heart size={64} className="text-pink-600" fill="currentColor" />
            </motion.div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Oi, Julia...</h1>
            <p className="text-gray-400 mb-8 max-w-xs">Preparei algo especial. Clique abaixo quando estiver pronta.</p>
            <button
              onClick={startExperience}
              className="px-12 py-4 rounded-full bg-pink-600 font-bold text-lg hover:bg-pink-500 transition-all shadow-2xl shadow-pink-500/20"
            >
              Estou pronta ❤️
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <TouchFollower />

      {/* Background Particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {Array.from({ length: 20 }).map((_, i) => (
          <HeartParticle key={i} x={Math.random() * 100} size={0.5 + Math.random()} delay={i * 0.5} />
        ))}
      </div>

      {/* Hero Section with Video Background */}
      <section className="relative min-h-screen flex flex-col items-center justify-center z-10 overflow-hidden py-20">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover opacity-30"
          src={VIDEO_DESTAQUE}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/20 to-black" />

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none"
        >
          <div className="w-[500px] h-[500px] bg-gradient-to-r from-pink-600 to-purple-800 rounded-full blur-[120px]" />
        </motion.div>

        <TypingText scenes={CENAS_INTRO} />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4, duration: 1 }}
          className="absolute bottom-6 animate-bounce"
        >
          <div className="w-px h-12 bg-gradient-to-b from-pink-500 to-transparent" />
        </motion.div>
      </section>

      {/* Emotional Section */}
      <section className="py-16 md:py-24 px-6 max-w-4xl mx-auto z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="space-y-10 md:space-y-16 text-center md:text-left"
        >
          <div className="space-y-8">
            <p className="text-lg sm:text-xl md:text-2xl font-light leading-relaxed text-gray-300">
              "O jeito que você me olha… <span className="text-white font-medium italic">ninguém nunca me olhou assim.</span>"
            </p>
            <p className="text-lg sm:text-xl md:text-2xl font-light leading-relaxed text-gray-300">
              "Você me vê além de tudo… com amor, admiração e futuro. Eu nunca quis filhos com ninguém antes, mas com você, <span className="text-pink-500 font-semibold">eu quero tudo.</span>"
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <div className="p-6 md:p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-pink-500/50 transition-all group">
              <Sparkles className="text-pink-500 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-3">Nosso Futuro</h3>
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed">Eu escolho você pra ser a mãe dos meus filhos. Tenho orgulho da mulher que você é… e da que você vai se tornar.</p>
            </div>
            <div className="p-6 md:p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-purple-500/50 transition-all group">
              <Users className="text-purple-500 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-3">Conexão Real</h3>
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed">A gente sente que não vai conseguir se largar quando se encontrar. Existe desejo, mas também algo muito mais profundo.</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Galeria de Momentos */}
      <section className="py-16 md:py-24 px-6 max-w-6xl mx-auto z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4 tracking-tighter leading-tight">Nossos momentos… mesmo antes de acontecer ❤️</h2>
          <p className="text-gray-400 italic text-sm sm:text-base">Uma visão do que o futuro nos reserva.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {IMAGENS_GALERIA.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="relative aspect-[4/5] rounded-2xl md:rounded-3xl overflow-hidden border border-white/10 group cursor-pointer shadow-lg"
            >
              <img 
                src={img.url} 
                alt={img.alt} 
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 md:group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity flex items-end p-4 md:p-6">
                <p className="text-xs sm:text-sm font-medium text-white/90">{img.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Momento Especial */}
      <section className="py-20 bg-gradient-to-b from-transparent via-pink-900/10 to-transparent">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center space-y-4"
        >
          <button 
            onClick={handleEggClick}
            className="inline-block p-4 rounded-full bg-pink-500/20 mb-4 active:scale-90 transition-transform"
          >
            <Heart className="text-pink-500 animate-pulse" fill="currentColor" />
          </button>
          <h2 className="text-2xl md:text-4xl font-bold tracking-tighter">
            Contagem regressiva pra gente finalmente se encontrar ❤️
          </h2>
          <div className="pt-8 flex justify-center">
            <TimeCounter targetDate={DATA_FUTURO} />
          </div>
        </motion.div>
      </section>

      {/* Chat Section */}
      <section className="py-16 px-6">
        <ChatSimulation />
      </section>

      {/* Future Counter */}
      <section className="py-20 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h2 className="text-xl md:text-2xl font-light text-gray-400">Desde o nosso primeiro "eu te amo"...</h2>
          <TimeCounter targetDate={DATA_INICIO} />
          <p className="text-sm text-pink-500/60 italic">"O tempo voa quando estou com você, mesmo que seja apenas em pensamento."</p>
        </motion.div>
      </section>

      {/* Só a gente entende */}
      <section className="py-16 md:py-24 px-6 max-w-2xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold mb-10 text-center flex items-center justify-center gap-3">
          <MessageCircle className="text-pink-500" /> Só a gente entende...
        </h2>
        <div className="space-y-4">
          {[
            "tem alguma coisa em você… que eu nunca senti com ninguém",
            "não é só química… é conexão de verdade",
            "a gente simplesmente encaixa… é natural",
            "com você eu não preciso forçar nada",
            "com você, tudo parece certo… e isso é raro",
            "por isso eu sei… que não é passageiro"
          ].map((phrase, i, arr) => {
            const isLast = i === arr.length - 1;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1 }}
                className={`p-4 sm:p-5 rounded-2xl border shadow-sm ${
                  isLast 
                    ? 'bg-gradient-to-r from-pink-600/20 to-purple-600/20 border-pink-500/50 mx-auto text-center scale-105 shadow-pink-500/10' 
                    : i % 2 === 0 
                      ? 'bg-white/5 ml-0 mr-8 sm:mr-12 border-white/5' 
                      : 'bg-pink-500/10 ml-8 sm:ml-12 mr-0 border-white/5'
                }`}
              >
                <p className={`italic font-light leading-relaxed ${
                  isLast ? 'text-lg sm:text-xl font-medium text-white not-italic' : 'text-base sm:text-lg'
                }`}>
                  "{phrase}"
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Interatividade */}
      <section className="py-24 md:py-32 px-6 text-center space-y-10 md:space-y-12">
        <div className="space-y-6">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleMainClick}
            className="w-full sm:w-auto px-8 py-5 rounded-full bg-gradient-to-r from-pink-600 to-purple-600 font-bold text-lg shadow-lg shadow-pink-500/20 hover:shadow-pink-500/40 transition-all active:brightness-110"
          >
            Se você confia na gente, clica aqui ❤️
          </motion.button>
          
          <AnimatePresence>
            {mainMessage && (
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-lg sm:text-xl font-medium text-pink-400 max-w-md mx-auto px-4"
              >
                {mainMessage}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div className="space-y-6 md:space-y-8">


          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSecondaryClick}
            className="w-full sm:w-auto px-6 py-4 rounded-full bg-white/5 border border-white/20 text-gray-400 hover:text-white hover:bg-white/10 transition-all text-sm block mx-auto active:bg-white/10"
          >
            Não clica aqui 😳
          </motion.button>

          <AnimatePresence>
            {secondaryMessage && (
              <motion.p
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-base sm:text-lg font-bold text-purple-400 px-4"
              >
                {secondaryMessage}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Final Section */}
      <section className="py-32 px-6 text-center bg-gradient-to-t from-pink-900/20 to-transparent">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto space-y-8"
        >
          <Star className="text-pink-500 mx-auto animate-spin-slow" size={48} />
          <h2 className="text-3xl md:text-5xl font-bold leading-tight">
            Isso é só o começo da nossa história.
          </h2>
          <p className="text-lg md:text-xl text-gray-400 font-light italic">
            "Eu não quero apenas um momento com você. Eu quero a vida inteira, com todos os seus altos e baixos, contanto que seja ao seu lado."
          </p>
          <div className="pt-8">
            <p className="text-2xl font-bold text-pink-500">Eu te amo, Julia Esquivel. ❤️</p>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-12 text-center border-t border-white/5">
        <p className="text-gray-500 text-sm tracking-widest uppercase">
          Feito com todo o amor do mundo para <span className="text-white">{NOME_DELA}</span>
        </p>
      </footer>

      {/* Explosion Overlay */}
      {showExplosion && <HeartExplosion onComplete={() => setShowExplosion(false)} />}

      {/* Video Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <div className="aspect-video w-full bg-black flex items-center justify-center">
          <video 
            src={VIDEO_MODAL} 
            autoPlay 
            controls 
            playsInline
            className="w-full h-full object-contain"
          />
        </div>
        <div className="p-6 md:p-8 text-center bg-gradient-to-b from-[#111] to-black">
          <p className="text-lg md:text-2xl font-light italic text-pink-400 leading-relaxed">
            "Ainda não vivemos tudo isso… mas eu já consigo ver a gente vivendo."
          </p>
        </div>
      </Modal>

      {/* Easter Egg Modal */}
      <Modal isOpen={showEgg} onClose={() => setShowEgg(false)}>
        <div className="p-8 text-center space-y-6">
          <div className="w-20 h-20 bg-pink-500/20 rounded-full flex items-center justify-center mx-auto">
            <Sparkles className="text-pink-500" size={40} />
          </div>
          <h2 className="text-2xl font-bold">Você achou meu segredo! 😳</h2>
          <p className="text-gray-400 italic">
            "Sabe aquele dia que a gente ficou conversando até tarde e eu disse que nunca tinha sentido nada igual? Eu estava falando a verdade. Você é o meu lugar seguro."
          </p>
          <button 
            onClick={() => setShowEgg(false)}
            className="px-8 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
          >
            Fechar ❤️
          </button>
        </div>
      </Modal>
    </div>
  );
}
