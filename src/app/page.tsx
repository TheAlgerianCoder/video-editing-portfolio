"use client";

import React, { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { 
  ArrowUpRight, 
  Smartphone, 
  Compass, 
  ShieldCheck, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Scissors, 
  Layers, 
  ArrowUp, 
  MessageCircle 
} from 'lucide-react';
import BriefingModal from '@/components/BriefingModal';

export default function PremiumEditorialPortfolio() {
  const [showreelPlaying, setShowreelPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  // The ON/OFF switch for the modal
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Hardware-accelerated scroll progress bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  const speedrampBgHookUrl = "/hero-loop.mp4";

  // Streamable pure embed URLs (using /e/ format to bypass cookie popups)
  const projects = [
    {
      id: 1,
      title: "Maruderm",
      subtitle: "Vidéo Pack Skincare pour la marque internationale Maruderm.",
      videoUrl: "https://streamable.com/e/posxgo?loop=1",
      icon: <Smartphone className="w-4 h-4 text-orange-500" />
    },
    {
      id: 2,
      title: "Glow me",
      subtitle: "AD UGC & Témoignage pour la marque Glow me.",
      videoUrl: "https://streamable.com/e/hhrb4o?loop=1",
      icon: <Smartphone className="w-4 h-4 text-orange-500" />
    },
    {
      id: 3,
      title: "Celanie Bio",
      subtitle: "Une video promotionnelle pour la marque le masque cheveux Celanie Bio.",
      videoUrl: "https://streamable.com/e/i4q23h?loop=1",
      icon: <ShieldCheck className="w-4 h-4 text-orange-500" />
    },
    {
      id: 4,
      title: "Burn Mode",
      subtitle: "Une video promotionnelle pour le produit Burn Mode.",
      videoUrl: "https://streamable.com/e/vxwis6?loop=1",
      icon: <Smartphone className="w-4 h-4 text-orange-500" />
    },
    {
      id: 5,
      title: "Dentavia",
      subtitle: "Video promotionnelle pour la marque Dentavia teeth whitenning.",
      videoUrl: "https://streamable.com/e/s8kyba?loop=1",
      icon: <Compass className="w-4 h-4 text-orange-500" />
    },
    {
      id: 6,
      title: "Bio Power",
      subtitle: "Video promotionnelle pour la marque Bio Power Compliment alimentaire.",
      videoUrl: "https://streamable.com/e/lqfo3f?loop=1",
      icon: <Compass className="w-4 h-4 text-orange-500" />
    }
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-[#f5f5f5] selection:bg-orange-500/30 selection:text-white antialiased flex flex-col justify-between relative overflow-hidden font-sans">
      
      {/* GLOBAL CINEMATIC TIMELINE SCRUBBER */}
      <motion.div className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-orange-500 to-rose-500 origin-left z-[60]" style={{ scaleX }} />

      {/* SCANNER DE LA TIMELINE */}
      <div className="timeline-scanner" />
      
      {/* TIMELINE TECHNIQUE EN ARRIÈRE-PLAN GLOBAL */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-[0.02] mix-blend-screen">
        <motion.div 
          animate={{ x: [0, -400] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-[20%] left-0 flex gap-4 h-6 w-[200%]"
        >
          <div className="w-32 h-full bg-orange-500 rounded border border-white/20 flex items-center px-2 text-[8px] font-bold">V2_B_ROLL_01.mp4</div>
          <div className="w-48 h-full bg-rose-500 rounded border border-white/20 flex items-center px-2 text-[8px] font-bold">V2_SPEEDRAMP_HOOK.mp4</div>
          <div className="w-24 h-full bg-orange-400 rounded border border-white/20 flex items-center px-2 text-[8px] font-bold">V2_TRANSITION.mp4</div>
        </motion.div>

        <motion.div 
          animate={{ x: [-200, -600] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-[25%] left-0 flex gap-2 h-4 w-[200%]"
        >
          <div className="w-[400px] h-full bg-emerald-500 rounded border border-white/10 flex items-center px-2 text-[7px] opacity-60">LUT_PREMIUM_GOLD.cube</div>
          <div className="w-[300px] h-[50%] bg-purple-500 rounded border border-white/10 flex items-center px-2 text-[7px] opacity-60">FX_GAUSSIAN_BLUR</div>
        </motion.div>
      </div>

      {/* TRAME DE GRILLE ASSOCIEE */}
      <div 
        className="absolute inset-0 opacity-[0.02] pointer-events-none z-0"
        style={{
          backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), 
                            linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }}
      />

      {/* GLASSMORPHIC NAVIGATION HEADER */}
      <header className="sticky top-0 z-50 w-full border-b border-white/[0.08] bg-[#050505]/70 backdrop-blur-2xl px-5 py-3.5 flex justify-between items-center transition-all">
        
        <div className="flex items-center gap-2.5">
          <span className="text-xs sm:text-sm font-extrabold tracking-[0.2em] text-white uppercase select-none">
            DJAOUAD<span className="text-orange-500 font-black">.</span>STUDIO
          </span>

          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-[10px] font-bold text-orange-400 tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-ping" />
            DISPONIBLE
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-end gap-[2px] h-7 px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/[0.08] backdrop-blur-md" title="Audio Wave Sync">
            <motion.div animate={{ height: [3, 12, 5, 10, 3] }} transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }} className="w-[2px] bg-orange-500 rounded-t-sm" />
            <motion.div animate={{ height: [7, 3, 12, 5, 7] }} transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }} className="w-[2px] bg-rose-500 rounded-t-sm" />
            <motion.div animate={{ height: [12, 7, 3, 10, 12] }} transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }} className="w-[2px] bg-orange-400 rounded-t-sm" />
            <motion.div animate={{ height: [5, 10, 7, 3, 5] }} transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }} className="w-[2px] bg-rose-400 rounded-t-sm" />
          </div>
        </div>
      </header>

      {/* MAIN CONTENT WRAPPER */}
      <div className="w-full flex flex-col relative z-10 flex-1 pb-24 pt-8">
        
       {/* PREMIUM CINEMATIC HERO SECTION */}
        <section className="relative w-full min-h-[75vh] sm:min-h-[90vh] flex flex-col justify-center items-center text-center overflow-hidden border-b border-white/[0.05] rounded-b-[2.5rem] sm:rounded-b-[4rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          
          <div className="absolute inset-0 z-0 pointer-events-none bg-[#050505]">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="w-full h-full object-cover opacity-60 scale-105 saturate-[1.1]"
            >
              <source src={speedrampBgHookUrl} type="video/mp4" />
            </video>
            
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/20 to-transparent" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#050505_100%)] opacity-70" />
          </div>

          <div className="absolute inset-0 z-10 pointer-events-none p-6 sm:p-10 flex-col justify-between hidden md:flex opacity-30 font-mono text-[10px] font-bold text-white tracking-[0.3em] uppercase">
             <div className="flex justify-between w-full">
                <div className="flex items-center gap-2">
                   <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse shadow-[0_0_10px_rgba(220,38,38,0.8)]" /> 
                   REC
                </div>
                <div className="text-right">
                  16:9 // 4K<br/>
                  <span className="text-orange-500">PRORES HQ</span>
                </div>
             </div>
             <div className="flex justify-between w-full items-end">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-1"><div className="w-4 h-1 bg-white/50" /><div className="w-8 h-1 bg-white/80" /> L</div>
                  <div className="flex items-center gap-1"><div className="w-6 h-1 bg-white/50" /><div className="w-6 h-1 bg-white/80" /> R</div>
                </div>
                <div className="text-xl font-light tracking-widest opacity-80">
                  00:00:00:00
                </div>
             </div>
          </div>

          <div className="relative z-20 max-w-5xl mx-auto px-6 space-y-6">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl sm:text-7xl md:text-[6rem] font-black tracking-tighter leading-[0.9] text-white uppercase drop-shadow-2xl"
            >
              Travaillons <br />
              <span className="bg-gradient-to-r from-orange-400 via-rose-500 to-orange-500 bg-clip-text text-transparent italic pr-4">
                Ensemble.
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm sm:text-base text-neutral-300 font-medium max-w-lg mx-auto tracking-wide leading-relaxed"
            >
              Montage dynamique & Motion design. <br />
              Propulsez vos performances publicitaires avec des créatifs conçus pour convertir.
            </motion.p>
          </div>
        </section>

        {/* SHORTS & REELS GRID */}
        <div className="w-full max-w-4xl mx-auto px-4 md:px-8 flex flex-col mt-6">
          <section className="w-full space-y-6">
            <div className="border-b border-white/[0.04] pb-3 px-2 flex justify-between items-center">
              <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">Flux Shorts & Reels</h2>
              <span className="text-[10px] font-mono text-orange-400">SELECT VIDEO TO PLAY</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {projects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          </section>
        </div>
       </div>

      {/* Footer / Credits */}
      <footer className="w-full max-w-4xl mx-auto px-4 md:px-8 py-12 border-t border-white/[0.04] mt-20 flex flex-col sm:flex-row items-center justify-between text-neutral-500 text-xs">
        <p>© {new Date().getFullYear()} Flux Studio. All rights reserved.</p>
        <p className="mt-2 sm:mt-0 font-mono text-[10px]">CINEMATIC AGENCY PORTFOLIO</p>
      </footer>

      {/* Floating Action Buttons */}
      <FloatingWhatsApp />
      <BackToTopButton />

      {/* Modal Component */}
      <BriefingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}

// Floating WhatsApp Icon
function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/213775904983"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-20 left-6 z-50 w-12 h-12 rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(37,211,102,0.4)] flex items-center justify-center hover:bg-[#20ba5a] hover:scale-110 transition-all group"
      title="Chat on WhatsApp"
    >
      <svg 
        className="w-6 h-6 fill-white group-hover:rotate-12 transition-transform" 
        viewBox="0 0 24 24"
      >
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
      </svg>
    </a>
  );
}

// Floating Back-to-Top Button
function BackToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ duration: 0.2 }}
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full bg-[#0A0A0A]/90 border border-orange-500/60 backdrop-blur-md flex items-center justify-center text-orange-400 shadow-[0_0_20px_rgba(249,115,22,0.4)] hover:shadow-[0_0_25px_rgba(249,115,22,0.8)] hover:bg-orange-500/20 hover:scale-110 transition-all group"
          title="Back to top"
        >
          <ArrowUp className="w-5 h-5 text-orange-400 group-hover:text-white transition-colors" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

// Reel Card Component
function ProjectCard({ project, index }: { project: any, index: number }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const isEmbed = project.videoUrl.startsWith('http');

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = Math.floor(secs % 60);
    return `${mins}:${remainingSecs < 10 ? '0' : ''}${remainingSecs}`;
  };

  const togglePlay = () => {
    if (isEmbed) return;
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play().catch(() => {});
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (isEmbed) return;
    const track = e.currentTarget.querySelector('.scrub-bar') || e.currentTarget;
    const rect = track.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, clickX / rect.width));
    
    if (videoRef.current && videoRef.current.duration) {
      videoRef.current.currentTime = percentage * videoRef.current.duration;
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay: index * 0.05 }}
      className="bg-[#0A0A0A]/80 border border-white/[0.03] p-4 rounded-2xl shadow-xl studio-curve flex flex-col justify-between hover:border-orange-500/30 group relative"
    >
      <div 
        className="w-full aspect-[9/16] bg-black rounded-xl overflow-hidden border border-white/[0.04] relative mb-4 shadow-inner"
        onClick={togglePlay}
      >
        {isEmbed ? (
          /* CLEAN STREAMABLE EMBED - Direct native interaction without cookies/scrollbars */
          <iframe
            src={project.videoUrl}
            className="w-full h-full border-0 rounded-xl overflow-hidden"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            scrolling="no"
          />
        ) : (
          /* LOCAL HTML5 MP4 VIDEO PLAYER FALLBACK */
          <>
            <video 
              ref={videoRef}
              muted={isMuted}
              playsInline 
              loop
              preload="auto"
              className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-300"
              onLoadedMetadata={(e) => {
                if (e.currentTarget.duration) setDuration(e.currentTarget.duration);
              }}
              onDurationChange={(e) => {
                if (e.currentTarget.duration) setDuration(e.currentTarget.duration);
              }}
              onTimeUpdate={(e) => {
                setCurrentTime(e.currentTarget.currentTime);
                if (e.currentTarget.duration && duration === 0) {
                  setDuration(e.currentTarget.duration);
                }
              }}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            >
              <source src={project.videoUrl} type="video/mp4" />
            </video>

            <div className="absolute top-3 right-3 z-20 flex items-center gap-2">
              <button
                onClick={toggleMute}
                className="w-8 h-8 rounded-full bg-black/60 border border-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-orange-500 transition-colors"
                title={isMuted ? "Unmute" : "Mute"}
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-orange-400" />}
              </button>
            </div>

            <div className={`absolute inset-0 flex items-center justify-center bg-black/30 transition-opacity duration-300 pointer-events-none ${isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'}`}>
              <div className="w-12 h-12 rounded-full bg-black/70 border border-white/15 backdrop-blur-md flex items-center justify-center text-white shadow-2xl">
                {isPlaying ? <Pause className="w-5 h-5 fill-white text-white" /> : <Play className="w-5 h-5 fill-white text-white ml-0.5" />}
              </div>
            </div>

            <div 
              className="absolute bottom-0 left-0 right-0 h-8 bg-black/80 backdrop-blur-md z-20 flex items-center justify-between px-3 cursor-pointer"
              onClick={handleSeek}
              title="Click to scrub timeline"
            >
              <div className="scrub-bar w-[60%] h-2 bg-white/20 rounded-full overflow-visible relative flex items-center">
                <div 
                  className="h-full bg-gradient-to-r from-orange-500 to-rose-500 relative rounded-full pointer-events-none transition-all duration-75"
                  style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
                >
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-3.5 bg-white rounded-sm shadow-[0_0_8px_rgba(249,115,22,0.8)] border border-orange-500" />
                </div>
              </div>

              <div className="text-[10px] font-mono font-medium text-neutral-300 tracking-wider select-none">
                {formatTime(currentTime)} / {formatTime(duration)}
              </div>
            </div>
          </>
        )}
      </div>
      
      <div className="px-1">
        <div className="flex items-center gap-1.5 text-neutral-500 text-[9px] uppercase mb-2">
          {project.icon}
          <span>TRACK_0{index + 1}</span>
        </div>
        <h3 className="text-sm font-bold tracking-tight text-neutral-200">{project.title}</h3>
        <p className="text-[11px] text-neutral-400 font-sans font-light leading-relaxed mt-1.5">{project.subtitle}</p>
      </div>
    </motion.div>
  ); 
}