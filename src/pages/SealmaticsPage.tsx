import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  Activity, 
  Cpu, 
  Wrench, 
  FileText, 
  ArrowRight, 
  CheckCircle2, 
  Boxes,
  ChevronLeft,
  ChevronRight,
  Gauge,
  Info,
  Layers,
  Sparkles,
  RefreshCw,
  Clock,
  ExternalLink,
  Zap,
  Phone
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/button';

interface Slide {
  subtitle: string;
  title: string;
  desc: string;
  bgImage: string;
  stats: { value: string; label: string }[];
  accentColor: string;
  specDetails: { name: string; value: string }[];
}

export function SealmaticsPage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedSpec, setSelectedSpec] = useState<Slide | null>(null);
  const [activeTab, setActiveTab] = useState<'info' | 'blueprint'>('info');
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const slides: Slide[] = [
    {
      subtitle: "State-of-the-Art Production",
      title: "German-engineered Precision Face Sealing",
      desc: "Operating highly automated CNC centers, specialized double-surface lapping, and fine polishing apparatus. Every Sealmatic seal guarantees standard compliance to within a fraction of a light band.",
      bgImage: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1600",
      accentColor: "from-orange to-amber-500",
      stats: [
        { value: "0.001 mm", label: "Tolerance limit" },
        { value: "< 2 Bands", label: "Face flatness check" },
        { value: "ISO 9001", label: "Certified precision" }
      ],
      specDetails: [
        { name: "Face Materials", value: "Silicon Carbide (SiC), Tungsten Carbide, Carbon Graphite" },
        { name: "Elastomers", value: "FKM (Viton), EPDM, FFKM (Kalrez / Chemraz)" },
        { name: "Metal Hardware", value: "SS 316, Hastelloy C, Alloy 20, Duplex Steel" },
        { name: "Quality Audit", value: "German technical QA protocols" }
      ]
    },
    {
      subtitle: "Critical API 682 Assemblies",
      title: "Cartridge & Slurry Mechanical Seals",
      desc: "Constructed for severe processing applications in oil refining, chemical plants, and slurry loops. Includes multi-spring systems, metal bellows, and fully integrated custom cartridges.",
      bgImage: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=1600",
      accentColor: "from-blue-600 to-indigo-500",
      stats: [
        { value: "API 682", label: "Standard specification" },
        { value: "150+ Bar", label: "Pressure capability" },
        { value: "450°C+", label: "Max operating limit" }
      ],
      specDetails: [
        { name: "Seal Category", value: "Category 1, 2 & 3 arrangement support" },
        { name: "Configurations", value: "Single, Dual Unpressurized, Dual Pressurized" },
        { name: "Drive Options", value: "Set Screw, Shrink Disk, Clamping Ring" },
        { name: "Typical Media", value: "Crude Oil, Hydrocarbons, Acids, Toxic liquids" }
      ]
    },
    {
      subtitle: "Industry 4.0 Ecosystems",
      title: "Online Seal Health Monitoring & Support",
      desc: "Comprehensive auxiliary systems configured with smart transmitter arrays. Features real-time pressure diagnostics, fluid levels, temperature inputs, and instant telemetric alerts.",
      bgImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1600",
      accentColor: "from-emerald-500 to-teal-500",
      stats: [
        { value: "Real-time", label: "Sensory logs" },
        { value: "Plan 53B", label: "Automated loops" },
        { value: "Wireless", label: "Telemetric alarms" }
      ],
      specDetails: [
        { name: "Support Plans", value: "API Plan 52, 53A, 53B, 54, 74" },
        { name: "Sensor Inputs", value: "Diff-Pressure, Thermocouple Type K, level trigger" },
        { name: "Protocols", value: "Modbus TCP, HART, LoRaWAN wireless, cellular" },
        { name: "Control Board", value: "Ex-proof ATEX Zone 1 / Class I Div 1" }
      ]
    },
    {
      subtitle: "Unmatched Regional Support",
      title: "Oman Service & Supply Partnership",
      desc: "Combining Sealmatic's world-class manufacturing with Geomatics' on-site reliability diagnostics. Providing Oman's oil, gas, power, water and marine sectors with custom fast-track engineering.",
      bgImage: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1600",
      accentColor: "from-rose-500 to-orange font-bold",
      stats: [
        { value: "24 / 7", label: "Field support desk" },
        { value: "100%", label: "Hydrostatic test check" },
        { value: "Local", label: "Refurb center" }
      ],
      specDetails: [
        { name: "Response Time", value: "Under 2 hours rapid diagnostic call" },
        { name: "Recertification", value: "Certified static lapping and nitrogen testing" },
        { name: "Service Fleet", value: "Equipped Omani mobile field engineers" },
        { name: "Asset Tracking", value: "QR-coded digital reliability logs" }
      ]
    }
  ];

  // Carousel timer loop
  useEffect(() => {
    if (isPaused) return;

    const intervalTime = 80; // step intervals in ms
    const totalSteps = 100;
    
    timerRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= totalSteps) {
          setActiveSlide((prevSlide) => (prevSlide + 1) % slides.length);
          return 0;
        }
        return prev + 1;
      });
    }, intervalTime);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, activeSlide]);

  const handleSlideChange = (index: number) => {
    setActiveSlide(index);
    setProgress(0);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setProgress(0);
  };

  const coreSolutions = [
    {
      title: "High-Performance Mechanical Seals",
      desc: "Engineered specifically for heavy industrial applications in pumps, compressors, turbines, and agitators. Fully custom designs optimized for high-pressure, abrasive, and corrosive environments.",
      icon: ShieldCheck,
      details: ["Cartridge Seals", "Split Seals", "Metal Bellows Seals", "Slurry Seals"],
      color: "text-orange bg-orange/10 border-orange/20"
    },
    {
      title: "API 682 Seal Support Systems",
      desc: "Comprehensive seal support auxiliary systems configured according to global API 682 standards. Features advanced cooling, warming, and pressure controls to ensure optimal seal operation.",
      icon: Boxes,
      details: ["Thermosiphon Systems", "Barrier Fluid Reservoirs", "Heat Exchangers", "Plan 52/53A/53B/54 Systems"],
      color: "text-blue-500 bg-blue-500/10 border-blue-500/20"
    },
    {
      title: "Online Health Monitoring Systems",
      desc: "Industrial IoT-driven smart sensory arrays providing continuous pressure, fluid level, and heat diagnostic feedback from rotating equipment to immediately identify leaks and prevent failures.",
      icon: Activity,
      descShort: "Predictive real-time sensor loops for asset optimization.",
      details: ["Real-time Pressure Logging", "Fluid Temperature Sensors", "Wireless Predictive Alarms", "Rotary Vibration Analysis"],
      color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20"
    },
    {
      title: "Reliability Engineering & Analysis",
      desc: "Physical audit and root-cause failure analysis (RCFA) performed by international sealing experts. We analyze rotating equipment behavior to structurally prolong and secure asset life cycles.",
      icon: Cpu,
      details: ["Mean Time Between Failures (MTBF) Improvement", "Structural FEA Modeling", "Vibration Signature Analysis", "Component Material Upgrades"],
      color: "text-purple-500 bg-purple-500/10 border-purple-500/20"
    },
    {
      title: "Certified Refurbishment & Tuning",
      desc: "State-of-the-art service & repair center providing lapping, certified static dynamic testing, and calibration services for mechanical seals of all brands back to original manufacturer tolerances.",
      icon: Wrench,
      details: ["Face Lapping & Polishing", "Pressure & Helium Leak Testing", "Silicon Carbide & Tungsten Recutting", "Comprehensive Traceability Logging"],
      color: "text-amber-500 bg-amber-500/10 border-amber-500/20"
    },
    {
      title: "Standards & Commissioning Support",
      desc: "Uncompromised regulatory compliance. All sealing equipment and repairs adhere to rigorous ISO 9001:2015, API682, ATEX, FDA, and OHSAS criteria accompanied by dynamic technical documentation.",
      icon: FileText,
      details: ["ISO 9001:2015", "API 682 Compliance", "QA/QC Certification Docs", "On-site Field Commissioning Support"],
      color: "text-rose-500 bg-rose-500/10 border-rose-500/20"
    }
  ];

  const industrialApplications = [
    { name: "Oil & Gas Refineries", tag: "Petrochemical", img: "https://images.unsplash.com/photo-1542060748-10c28b629f6f?auto=format&fit=crop&q=80&w=800" },
    { name: "Chemical Processing", tag: "Acids & Aggregates", img: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&q=80&w=800" },
    { name: "Power Generation", tag: "Nuclear & Steam", img: "https://images.unsplash.com/photo-1507494924047-60b8ee826ca9?auto=format&fit=crop&q=80&w=800" },
    { name: "Water & Wastewater", tag: "High Flow Desalination", img: "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&q=80&w=800" },
  ];

  const currentSlide = slides[activeSlide];

  return (
    <div className="pt-20 min-h-screen relative bg-transparent overflow-hidden">
      
      {/* 1. CINEMATIC INTERACTIVE HERO CAROUSEL */}
      <div 
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 mb-16"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="bg-gradient-to-br from-slate-900 via-navy to-slate-950 dark:from-black dark:via-slate-950 dark:to-slate-900 rounded-[3rem] overflow-hidden shadow-2xl relative border border-slate-800/80 min-h-[580px] lg:min-h-[620px] flex flex-col justify-between">
          
          {/* Subtle tech background grids */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-[0.06] pointer-events-none"></div>
          <div className="absolute top-0 right-1/4 w-[350px] h-[350px] bg-orange/10 rounded-full blur-[120px] pointer-events-none"></div>
          
          {/* Sliders Navigation Overlays */}
          <div className="absolute top-6 left-6 z-20 flex gap-2">
            <span className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-black uppercase text-orange border border-white/5 tracking-widest flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-orange animate-ping"></span>
              Live Product Deck
            </span>
          </div>

          <div className="absolute top-6 right-6 z-20 flex gap-1.5">
            <button 
              onClick={handlePrev} 
              className="p-2.5 rounded-xl bg-white/5 hover:bg-orange text-white border border-white/10 hover:border-orange transition-all duration-300"
              aria-label="Previous Slide"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button 
              onClick={handleNext} 
              className="p-2.5 rounded-xl bg-white/5 hover:bg-orange text-white border border-white/10 hover:border-orange transition-all duration-300"
              aria-label="Next Slide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Core Animating Content Layer */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-8 lg:p-14 items-center relative z-10 flex-1">
            
            {/* Left Column: Copywriting & Specifications */}
            <div className="lg:col-span-7 flex flex-col justify-center text-white space-y-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="space-y-6"
                >
                  <span className="text-xs font-black uppercase tracking-[0.25em] text-orange block">
                    {currentSlide.subtitle}
                  </span>
                  
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-sans leading-tight tracking-tight text-white">
                    {currentSlide.title}
                  </h1>
                  
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-medium max-w-xl">
                    {currentSlide.desc}
                  </p>

                  {/* INTERACTIVE STATS GRID: Turn bright orange on hover */}
                  <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10 max-w-xl">
                    {currentSlide.stats.map((stat, sIdx) => (
                      <div 
                        key={sIdx} 
                        className="group/stat cursor-pointer p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-orange/20 transition-all duration-300 text-center"
                      >
                        <div className="text-lg sm:text-2xl font-black text-white group-hover/stat:text-orange dark:group-hover/stat:text-orange transition-colors duration-200">
                          {stat.value}
                        </div>
                        <div className="text-[9px] sm:text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1 group-hover/stat:text-orange/90 transition-colors duration-200">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* ACTION MODULE */}
                  <div className="flex flex-wrap items-center gap-4 pt-4">
                    <a
                      href="https://api.whatsapp.com/send?phone=96871946667"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3.5 bg-orange hover:bg-white hover:text-navy text-white font-black text-xs uppercase tracking-wider rounded-xl transition-all duration-300 shadow-md inline-flex items-center gap-2 border-none"
                    >
                      <Phone className="w-3.5 h-3.5" /> Book Consultation
                    </a>
                    
                    <button
                      onClick={() => setSelectedSpec(currentSlide)}
                      className="px-6 py-3.5 bg-white/5 hover:bg-white/15 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all duration-300 border border-white/10 flex items-center gap-2"
                    >
                      <Info className="w-3.5 h-3.5 text-orange" /> Technical Specs
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Column: Premium Masked Background Illustration & Hotspots */}
            <div className="lg:col-span-5 h-[280px] lg:h-[400px] w-full relative group">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide}
                  initial={{ opacity: 0, scale: 0.95, rotateY: 15 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="w-full h-full rounded-[2.5rem] overflow-hidden relative shadow-3xl border border-white/10"
                >
                  <img
                    src={currentSlide.bgImage}
                    alt={currentSlide.title}
                    className="w-full h-full object-cover opacity-80 transition-transform duration-[8000ms] group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                  {/* Overlaid Blueprint Grid lines */}
                  <div className="absolute inset-0 border-[0.5px] border-orange/20 rounded-[2.5rem] m-3 pointer-events-none flex items-center justify-center">
                    <span className="text-[10px] font-mono text-orange/30 absolute top-2 left-3">DET: PL-X8</span>
                    <span className="text-[10px] font-mono text-orange/30 absolute bottom-2 right-3">SEC: API-682</span>
                  </div>

                  {/* Interactive Hotspots for the image */}
                  <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                    <div className="relative flex items-center justify-center">
                      <span className="absolute inline-flex h-10 w-10 rounded-full bg-orange/40 animate-ping opacity-75"></span>
                      <button 
                        onClick={() => setSelectedSpec(currentSlide)}
                        className="relative rounded-full h-5 w-5 bg-orange border border-white shadow-lg flex items-center justify-center text-white"
                        title="View mechanical cross-section"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                      </button>
                    </div>
                  </div>

                  <div className="absolute bottom-6 left-6 z-20">
                    <div className="p-3 bg-black/60 backdrop-blur-md rounded-xl border border-white/10">
                      <div className="text-[10px] text-orange uppercase font-black tracking-widest flex items-center gap-1.5">
                        <Gauge className="w-3.5 h-3.5" /> Static Tested
                      </div>
                      <div className="text-xs text-white mt-0.5 font-bold">Lapping Precision Certified</div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>

          {/* Interactive Segmented Timelines Progress Bar Controller */}
          <div className="border-t border-white/5 p-4 lg:p-6 bg-black/30 backdrop-blur-md grid grid-cols-4 gap-4 z-10 relative">
            {slides.map((slide, index) => {
              const isActive = index === activeSlide;
              return (
                <button
                  key={index}
                  onClick={() => handleSlideChange(index)}
                  className="text-left group flex flex-col justify-between pt-1 relative outline-none"
                >
                  {/* Segment Title Text */}
                  <span className={cn(
                    "text-[10px] sm:text-[11px] font-black uppercase tracking-wider transition-colors duration-300 block truncate",
                    isActive ? "text-orange" : "text-slate-400 group-hover:text-slate-200"
                  )}>
                    0{index + 1}. {slide.subtitle.split(" ")[0]}
                  </span>
                  
                  {/* Timeline track */}
                  <div className="w-full h-1 bg-white/10 dark:bg-slate-800 rounded-full overflow-hidden mt-3 relative">
                    {isActive ? (
                      <motion.div 
                        className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-orange to-amber-500 rounded-full"
                        style={{ width: `${progress}%` }}
                        layoutId="activeProgress"
                      />
                    ) : (
                      <div className="absolute left-0 top-0 bottom-0 bg-transparent rounded-full transition-all duration-300 group-hover:bg-white/10" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">

        {/* 2. CORE SOLUTIONS BENTO GRID */}
        <div className="mb-32">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-xs font-black text-orange uppercase tracking-[.3em] mb-3">Our Core Scope</h2>
              <h3 className="text-3xl lg:text-4xl font-bold text-navy dark:text-white tracking-tight">Advanced Engineering & Sealing Suite</h3>
            </div>
            <p className="text-slate-500 dark:text-slate-400 max-w-md font-medium text-sm">
              Providing single-source accountability for high-demand rotary installations, maintaining maximum efficiency and structural safety.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreSolutions.map((sol, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="group p-8 rounded-[2.5rem] bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-900 hover:shadow-2xl hover:border-orange/20 dark:hover:border-orange/20 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center mb-6 border transition-transform group-hover:scale-110", sol.color)}>
                    <sol.icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-bold text-navy dark:text-white mb-4 group-hover:text-orange transition-colors duration-300">
                    {sol.title}
                  </h4>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-6 font-medium">
                    {sol.desc}
                  </p>
                </div>

                <div className="border-t border-slate-100 dark:border-slate-900 pt-5 mt-auto">
                  <div className="flex flex-wrap gap-1.5">
                    {sol.details.map((det, di) => (
                      <span 
                        key={di} 
                        className="text-[10px] font-black uppercase tracking-wider bg-slate-50 dark:bg-slate-900/80 text-slate-500 dark:text-slate-400 px-3 py-1.5 rounded-lg border border-slate-200/40 dark:border-slate-800/40"
                      >
                        {det}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 3. INDUSTRIAL APPLICATION SECTORS */}
        <div className="mb-32">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-xs font-black text-orange uppercase tracking-[.3em] mb-3">Sectors Served</h2>
              <h3 className="text-3xl lg:text-4xl font-bold text-navy dark:text-white tracking-tight">Tailored to Critical Industries</h3>
            </div>
            <span className="text-slate-400 dark:text-slate-500 text-xs font-black uppercase tracking-widest hidden md:inline-block">
              Engineered Resilience
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {industrialApplications.map((app, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="group relative h-96 rounded-[2.5rem] overflow-hidden bg-navy shadow-lg"
              >
                <img 
                  src={app.img} 
                  alt={app.name} 
                  className="w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-110" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/20 to-transparent"></div>
                
                <div className="absolute bottom-8 left-8 right-8 text-white">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-orange mb-2 block">
                    {app.tag}
                  </span>
                  <h4 className="text-xl font-bold tracking-tight text-white">
                    {app.name}
                  </h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 4. BRAND COLLABORATION HERO BOARD */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-navy dark:bg-slate-950 rounded-[3rem] p-10 lg:p-16 relative overflow-hidden text-center shadow-3xl text-white"
        >
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-orange/15 rounded-full blur-[100px] -mr-36 -mt-36 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-500/10 rounded-full blur-[80px] -ml-24 -mb-24 pointer-events-none"></div>

          <div className="relative z-10 max-w-3xl mx-auto">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-orange mb-4 inline-block">
              Sealmatic India Ltd + Geomatics Middle East
            </span>
            <h2 className="text-3xl lg:text-5xl font-sans font-black mb-8 tracking-tight leading-tight">
              Request a Technical Sealing Audit
            </h2>
            <p className="text-white/75 mb-10 text-base lg:text-lg leading-relaxed font-semibold">
              Speak with a certified Geomatics reliability engineer to design your tailored sealing strategy, configure API 682 pipelines, or implement real-time IoT online health monitoring on your rotating plant equipment.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a 
                href="https://api.whatsapp.com/send?phone=96871946667" 
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ size: "lg" }), 
                  "bg-orange hover:bg-white hover:text-navy text-white transition-all rounded-[1.5rem] px-10 py-7 font-black text-base border-none hover:scale-105"
                )}
              >
                Inquire Directly
              </a>
              <a 
                href="https://api.whatsapp.com/send?phone=96871946667" 
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline" }), 
                  "border-white/20 hover:bg-white/10 text-white rounded-[1.5rem] px-10 py-7 font-bold text-base backdrop-blur-sm"
                )}
              >
                Schedule Consultation
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 5. INTERACTIVE SPECIFICATIONS DIALOG DRAWER */}
      <AnimatePresence>
        {selectedSpec && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop cover */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedSpec(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Spec Drawer Box */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-[2.5rem] w-full max-w-3xl overflow-hidden relative shadow-2xl border border-slate-100 dark:border-slate-800"
            >
              {/* Top Banner with Accent gradient color */}
              <div className={cn("p-8 text-white relative bg-gradient-to-r", selectedSpec.accentColor)}>
                <button 
                  onClick={() => setSelectedSpec(null)}
                  className="absolute top-6 right-6 w-8 h-8 rounded-full bg-white/20 hover:bg-white/45 text-white flex items-center justify-center transition-colors font-bold"
                >
                  &times;
                </button>
                <span className="text-[10px] font-black uppercase tracking-[0.25em] text-white/90">
                  {selectedSpec.subtitle}
                </span>
                <h4 className="text-2xl sm:text-3xl font-black tracking-tight mt-1">
                  {selectedSpec.title}
                </h4>
              </div>

              {/* Tabs Navigator */}
              <div className="flex border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
                <button
                  onClick={() => setActiveTab('info')}
                  className={cn(
                    "px-6 py-4 text-xs font-black uppercase tracking-wider border-b-2 transition-colors",
                    activeTab === 'info' 
                      ? "border-orange text-orange bg-white dark:bg-slate-900" 
                      : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                  )}
                >
                  Technical Specs
                </button>
                <button
                  onClick={() => setActiveTab('blueprint')}
                  className={cn(
                    "px-6 py-4 text-xs font-black uppercase tracking-wider border-b-2 transition-colors",
                    activeTab === 'blueprint' 
                      ? "border-orange text-orange bg-white dark:bg-slate-900" 
                      : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                  )}
                >
                  Equipment Diagram
                </button>
              </div>

              {/* Drawer Content Body */}
              <div className="p-8 max-h-[400px] overflow-y-auto">
                {activeTab === 'info' ? (
                  <div className="space-y-6">
                    <p className="text-sm font-medium text-slate-600 dark:text-slate-300 leading-relaxed">
                      {selectedSpec.desc}
                    </p>

                    <div className="border border-slate-100 dark:border-slate-800/80 rounded-2xl overflow-hidden">
                      <div className="grid grid-cols-1 divide-y divide-slate-100 dark:divide-slate-800/80">
                        {selectedSpec.specDetails.map((item, idx) => (
                          <div key={idx} className="grid grid-cols-1 sm:grid-cols-3 p-4 text-xs hover:bg-slate-50/50 dark:hover:bg-slate-800/20">
                            <span className="font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1 sm:mb-0">
                              {item.name}
                            </span>
                            <span className="sm:col-span-2 font-black text-slate-800 dark:text-slate-200">
                              {item.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6 text-center">
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                      Live interactive CAD blueprint visualization layer of standard mechanical cartridge arrangement.
                    </p>
                    
                    {/* SVG Interactive Blueprint illustration */}
                    <div className="bg-slate-950 p-6 rounded-[2rem] relative border border-slate-800 font-mono text-[9px] text-emerald-400 min-h-[220px] flex flex-col justify-between overflow-hidden">
                      {/* Grid Lines mockup */}
                      <div className="absolute inset-0 bg-[linear-gradient(to_right,#022c22_1px,transparent_1px),linear-gradient(to_bottom,#022c22_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] opacity-30"></div>
                      
                      <div className="flex justify-between items-center z-10">
                        <span>SYS_STATUS_OK [98.4%]</span>
                        <span className="text-orange animate-pulse">● CONNECTED</span>
                      </div>

                      <div className="my-4 flex justify-center items-center relative z-10 w-full">
                        <svg viewBox="0 0 400 120" className="w-full max-w-sm text-emerald-500 fill-none stroke-current" strokeWidth="1.5">
                          {/* Shaft axis line */}
                          <line x1="20" y1="60" x2="380" y2="60" strokeDasharray="5,5" className="stroke-slate-600" />
                          
                          {/* Left boundary */}
                          <rect x="80" y="20" width="10" height="80" rx="2" className="stroke-slate-500" />
                          {/* Right boundary */}
                          <rect x="310" y="20" width="10" height="80" rx="2" className="stroke-slate-500" />

                          {/* Sealing Faces / Orange Accents */}
                          <rect x="190" y="30" width="8" height="20" rx="1" className="stroke-orange fill-orange/10" strokeWidth="2" />
                          <rect x="202" y="30" width="8" height="20" rx="1" className="stroke-orange fill-orange/10" strokeWidth="2" />

                          {/* Bellows / Springs */}
                          <path d="M120,40 Q130,30 140,40 T160,40 T180,40" strokeWidth="1.2" className="stroke-teal-400" />
                          
                          {/* Sleeve */}
                          <rect x="90" y="50" width="220" height="20" rx="1" className="stroke-slate-400" />
                          
                          {/* Labels pointer */}
                          <line x1="195" y1="40" x2="160" y2="10" className="stroke-orange" strokeWidth="0.8" />
                          <text x="110" y="10" className="fill-orange text-[8px] font-bold">CONTACT_FACE</text>

                          <line x1="140" y1="40" x2="100" y2="95" className="stroke-teal-400" strokeWidth="0.8" />
                          <text x="50" y="95" className="fill-teal-400 text-[8px] font-bold">MULTI_SPRING</text>
                        </svg>
                      </div>

                      <div className="flex justify-between items-end text-slate-500 z-10">
                        <span>MODEL_REF: API682-CAT3</span>
                        <span>0.0001 HELIUM_LEAK_RATE</span>
                      </div>
                    </div>

                    <a
                      href="https://api.whatsapp.com/send?phone=96871946667"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-orange hover:text-orange/80 font-black uppercase tracking-wider mt-2"
                    >
                      Receive Full CAD Model PDF <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>

              {/* Drawer Footer */}
              <div className="border-t border-slate-100 dark:border-slate-800 p-6 bg-slate-50 dark:bg-slate-950 text-right">
                <button 
                  onClick={() => setSelectedSpec(null)}
                  className="px-5 py-2.5 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-white rounded-xl text-xs font-bold transition-colors"
                >
                  Close Specification
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
