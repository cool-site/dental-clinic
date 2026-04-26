import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import {
  Menu,
  X,
  ChevronRight,
  Star,
  MapPin,
  Phone,
  Clock,
  CheckCircle2,
  Activity,
  Smile,
  ShieldCheck,
  CreditCard,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  ArrowUp,
  Quote
} from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = ["Home", "About", "Services", "Doctors", "Reviews", "Contact"];

const services = [
  "General Dentistry",
  "Teeth Whitening",
  "Dental Implants",
  "Orthodontics & Invisalign",
  "Emergency Care",
  "Cosmetic Dentistry",
  "Root Canal Therapy",
  "Pediatric Dentistry"
];

function ParticleBackground() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, failIfMajorPerformanceCaveat: false });
    } catch (e) {
      // WebGL unavailable — gracefully skip the particle background.
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 500;
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
      posArray[i] = (Math.random() - 0.5) * 10;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.02,
      color: 0x00D4FF,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    camera.position.z = 3;

    let mouseX = 0;
    let mouseY = 0;
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      particlesMesh.rotation.y += 0.001;
      particlesMesh.rotation.x += 0.0005;
      
      particlesMesh.position.x += (mouseX * 0.5 - particlesMesh.position.x) * 0.05;
      particlesMesh.position.y += (-mouseY * 0.5 - particlesMesh.position.y) * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseY = (event.clientY / window.innerHeight) * 2 - 1;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
      if (mountRef.current?.contains(renderer.domElement)) {
        mountRef.current.removeChild(renderer.domElement);
      }
      scene.remove(particlesMesh);
      particlesGeometry.dispose();
      particlesMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 z-0 pointer-events-none opacity-60" />;
}

function Counter({ from, to, duration = 2, suffix = "" }: { from: number, to: number, duration?: number, suffix?: string }) {
  const [count, setCount] = useState(from);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let startTime: number;
    let animationFrame: number;

    const update = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);

      // easeOutQuart
      const ease = 1 - Math.pow(1 - progress, 4);

      setCount(Math.floor(ease * (to - from) + from));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(update);
      } else {
        setCount(to);
      }
    };

    animationFrame = requestAnimationFrame(update);

    return () => cancelAnimationFrame(animationFrame);
  }, [inView, from, to, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const { scrollY } = useScroll();

  useEffect(() => {
    // Initial loading screen
    const timer = setTimeout(() => setLoading(false), 1200);
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("mousemove", handleMouseMove);
    
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  // Testimonials Auto-slide
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("submitting");
    setTimeout(() => {
      setFormStatus("success");
      setTimeout(() => setFormStatus("idle"), 5000);
    }, 1500);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const testimonials = [
    { name: "Sarah J.", text: "The most luxurious dental experience I've ever had. Dr. Carter is a true artist. My smile has never looked better.", rating: 5 },
    { name: "Michael R.", text: "From the moment you walk in, you feel like you're in a 5-star spa. State-of-the-art tech and zero pain.", rating: 5 },
    { name: "Elena V.", text: "I travel from New York just to see Dr. Rodriguez. There is simply no one better for complex implant procedures.", rating: 5 }
  ];

  return (
    <div className="relative min-h-screen bg-[#0A1628] text-white selection:bg-primary/30 overflow-hidden font-sans">
      
      {/* Loading Screen */}
      <AnimatePresence>
        {loading && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] bg-[#0A1628] flex flex-col items-center justify-center"
          >
            <motion.div 
              animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="relative w-24 h-24 mb-6"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#00D4FF" className="w-full h-full" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ filter: 'drop-shadow(0 0 10px rgba(0,212,255,0.8))' }}>
                <path d="M10 21h4c2 0 4-2 4-4v-3c0-1.5-1-3-2-4-1-1-1-2-1-3V5c0-1.5-1-3-3-3s-3 1.5-3 3v2c0 1 0 2-1 3-1 1-2 2.5-2 4v3c0 2 2 4 4 4z"/>
              </svg>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-2xl font-serif text-white tracking-widest uppercase"
            >
              PureSmile Dental
            </motion.h2>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Soft Cursor Glow */}
      <div 
        className="fixed w-[600px] h-[600px] rounded-full pointer-events-none z-[1] blur-[100px] transition-transform duration-700 ease-out hidden lg:block"
        style={{
          background: 'radial-gradient(circle, rgba(0,212,255,0.05) 0%, rgba(10,22,40,0) 70%)',
          left: cursorPos.x - 300,
          top: cursorPos.y - 300,
        }}
      />

      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-[#0A1628]/80 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-8 h-8 text-primary" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 21h4c2 0 4-2 4-4v-3c0-1.5-1-3-2-4-1-1-1-2-1-3V5c0-1.5-1-3-3-3s-3 1.5-3 3v2c0 1 0 2-1 3-1 1-2 2.5-2 4v3c0 2 2 4 4 4z"/>
            </svg>
            <span className="text-xl font-bold font-serif tracking-wide text-white">PureSmile</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-sm text-gray-300 hover:text-primary transition-colors relative group">
                {link}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
            <a href="#contact">
              <Button className="bg-transparent border border-primary text-primary hover:bg-primary hover:text-[#0A1628] glow-cyan rounded-full px-6 transition-all duration-300 cursor-pointer pointer-events-auto">
                Book Appointment
              </Button>
            </a>
          </div>

          <button className="md:hidden text-white cursor-pointer pointer-events-auto relative z-50" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-[#0A1628]/95 backdrop-blur-lg flex flex-col items-center justify-center pt-20"
          >
            {navLinks.map((link) => (
              <a 
                key={link} 
                href={`#${link.toLowerCase()}`} 
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl font-serif text-white py-4 hover:text-primary transition-colors"
              >
                {link}
              </a>
            ))}
            <a href="#contact" onClick={() => setMobileMenuOpen(false)}>
              <Button className="mt-8 bg-primary text-[#0A1628] hover:bg-primary/90 glow-cyan rounded-full px-8 py-6 text-lg cursor-pointer">
                Book Appointment
              </Button>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative min-h-[100dvh] flex items-center justify-center pt-20 overflow-hidden">
        <ParticleBackground />
        
        <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.2 }}
            className="max-w-2xl"
          >
            <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight mb-6">
              Beverly Hills' Most <br />
              <span className="text-gradient-cyan">Trusted Smile Specialists</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed max-w-lg">
              Where cutting-edge technology meets compassionate care — transforming smiles across California since 2008.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact">
                <Button className="w-full sm:w-auto bg-primary text-[#0A1628] hover:bg-primary/90 glow-cyan rounded-full px-8 py-6 text-lg transition-all duration-300 hover:scale-105 cursor-pointer">
                  Book Free Consultation
                </Button>
              </a>
              <a href="#services">
                <Button variant="outline" className="w-full sm:w-auto border-white/20 text-white hover:bg-white/10 rounded-full px-8 py-6 text-lg backdrop-blur-sm transition-all duration-300 cursor-pointer">
                  Explore Services
                </Button>
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 2.4 }}
            className="relative hidden lg:block h-[600px]"
          >
            <img 
              src="/images/hero-tooth.png" 
              alt="Futuristic Dental Care" 
              className="absolute inset-0 w-full h-full object-contain animate-[pulse_4s_ease-in-out_infinite]"
              style={{ filter: 'drop-shadow(0 0 30px rgba(0,212,255,0.3))' }}
            />
            
            {/* Floating Stats */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-20 right-0 glass-card p-4 rounded-xl shadow-lg border border-white/10 backdrop-blur-md"
            >
              <p className="text-primary font-bold text-2xl">15+</p>
              <p className="text-xs text-gray-300 uppercase tracking-wider">Years Exp.</p>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-40 left-10 glass-card p-4 rounded-xl shadow-lg border border-white/10 backdrop-blur-md"
            >
              <p className="text-primary font-bold text-2xl">98%</p>
              <p className="text-xs text-gray-300 uppercase tracking-wider">Satisfaction</p>
            </motion.div>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-primary rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Trust Strip */}
      <section className="border-y border-white/5 bg-black/20 backdrop-blur-sm py-12 relative z-10">
        <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-5 gap-8 text-center">
          {[
            { to: 15, label: "Years Experience", suffix: "+" },
            { to: 8000, label: "Happy Patients", suffix: "+" },
            { to: 10, label: "Expert Doctors", suffix: "" },
            { to: 12, label: "Awards Won", suffix: "" },
            { to: 3, label: "Locations", suffix: "" },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <h3 className="text-3xl md:text-4xl font-bold text-primary mb-2">
                <Counter from={0} to={stat.to} suffix={stat.suffix} />
              </h3>
              <p className="text-sm text-gray-400 uppercase tracking-wide">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 relative z-10">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-sm text-primary uppercase tracking-widest font-semibold mb-3">Our Story</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-white">A Legacy of Excellence in <span className="text-gradient">Dental Care</span></h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                At PureSmile Dental & Implant Center, we combine the latest dental innovations with a warm, patient-first approach. Our Beverly Hills clinic has been the go-to destination for celebrities, executives, and families seeking world-class dental care.
              </p>
              
              <div className="space-y-6">
                {[
                  { year: "2008", text: "Founded in Beverly Hills" },
                  { year: "2013", text: "Expanded to specialized implant center" },
                  { year: "2018", text: "National Excellence in Dentistry Award" },
                  { year: "2024", text: "Ranked #1 Rated Clinic in California" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-16 text-primary font-bold">{item.year}</div>
                    <div className="w-px h-8 bg-white/20 relative">
                      <div className="absolute top-1/2 -translate-y-1/2 -left-1 w-2.5 h-2.5 rounded-full bg-primary" />
                    </div>
                    <div className="text-gray-300">{item.text}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-[600px] rounded-2xl overflow-hidden glass-card p-2"
            >
              <img 
                src="/images/clinic-interior.png" 
                alt="Luxury Dental Clinic" 
                className="w-full h-full object-cover rounded-xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-transparent to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-black/20 relative z-10">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm text-primary uppercase tracking-widest font-semibold mb-3">Our Expertise</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-white">Comprehensive Dental Solutions</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group [perspective:1000px]"
              >
                <div className="relative h-48 w-full transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] cursor-pointer">
                  {/* Front */}
                  <div className="absolute inset-0 glass-card rounded-xl p-6 flex flex-col items-center justify-center text-center [backface-visibility:hidden]">
                    <Activity className="w-10 h-10 text-primary mb-4" />
                    <h4 className="text-lg font-semibold text-white">{service}</h4>
                  </div>
                  {/* Back */}
                  <div className="absolute inset-0 glass-card rounded-xl p-6 flex flex-col items-center justify-center text-center [backface-visibility:hidden] [transform:rotateY(180deg)] border-primary/50 glow-cyan">
                    <p className="text-sm text-gray-300">Experience world-class {service.toLowerCase()} tailored to your unique needs.</p>
                    <Button variant="link" className="mt-4 text-primary p-0 h-auto pointer-events-none">Learn more <ChevronRight className="w-4 h-4 ml-1" /></Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 relative z-10 border-y border-white/5 bg-[#050b14]">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: Activity, title: "State-of-the-Art Technology" },
              { icon: Smile, title: "100% Pain-Free Treatment" },
              { icon: ShieldCheck, title: "Board-Certified Specialists" },
              { icon: CreditCard, title: "Flexible Payment Plans" }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-full glass-card flex items-center justify-center text-primary relative">
                  <div className="absolute inset-0 rounded-full glow-blue opacity-50 blur-md"></div>
                  <item.icon className="w-8 h-8 relative z-10" />
                </div>
                <h4 className="text-xl font-semibold mb-3">{item.title}</h4>
                <p className="text-gray-400 text-sm">Setting the standard for dental excellence in Beverly Hills.</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctors */}
      <section id="doctors" className="py-24 relative z-10">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm text-primary uppercase tracking-widest font-semibold mb-3">Meet the Team</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-white">World-Class Specialists</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Dr. Emily Carter", role: "Lead Cosmetic Dentist", exp: "18 yrs experience", img: "/images/dr-emily.png" },
              { name: "Dr. James Rodriguez", role: "Implant & Oral Surgery", exp: "14 yrs experience", img: "/images/dr-james.png" },
              { name: "Dr. Sarah Kim", role: "Orthodontics & Invisalign", exp: "11 yrs experience", img: "/images/dr-sarah.png" }
            ].map((doc, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-2 transition-transform duration-500 [transform-style:preserve-3d]"
              >
                <div className="h-[400px] w-full overflow-hidden relative">
                  <img src={doc.img} alt={doc.name} className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] to-transparent opacity-80" />
                </div>
                <div className="p-6 relative -mt-20 z-10">
                  <div className="absolute top-0 right-6 -translate-y-1/2 w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-[0_0_15px_rgba(0,212,255,0.5)] text-[#0A1628]">
                    <Star fill="currentColor" className="w-5 h-5" />
                  </div>
                  <h4 className="text-2xl font-bold font-serif mb-1">{doc.name}</h4>
                  <p className="text-primary text-sm font-medium mb-2">{doc.role}</p>
                  <p className="text-gray-400 text-sm">{doc.exp}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="py-24 relative z-10 bg-black/20 overflow-hidden">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-sm text-primary uppercase tracking-widest font-semibold mb-3">Patient Stories</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-white mb-16">Trusted by Beverly Hills</h3>

          <div className="relative max-w-3xl mx-auto h-[250px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 glass-card rounded-2xl p-8 md:p-12 flex flex-col items-center justify-center"
              >
                <Quote className="w-10 h-10 text-primary/40 mb-6" />
                <p className="text-lg md:text-xl text-gray-300 font-serif italic mb-6">"{testimonials[activeTestimonial].text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#1B3A6B] flex items-center justify-center text-white font-bold">
                    {testimonials[activeTestimonial].name[0]}
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-white">{testimonials[activeTestimonial].name}</p>
                    <div className="flex text-primary">
                      {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
              {testimonials.map((_, i) => (
                <button 
                  key={i} 
                  onClick={() => setActiveTestimonial(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${i === activeTestimonial ? 'bg-primary w-8' : 'bg-white/20'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Appointment Booking */}
      <section id="contact" className="py-24 relative z-10 bg-black/40">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
            
            <div className="text-center mb-10 relative z-10">
              <h3 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">Request a Consultation</h3>
              <p className="text-gray-400">Take the first step towards your perfect smile.</p>
            </div>

            {formStatus === "success" ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10 text-green-400" />
                </div>
                <h4 className="text-2xl font-bold mb-2">Request Received!</h4>
                <p className="text-gray-400">Our concierge team will contact you shortly to confirm your appointment.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleBookSubmit} className="grid md:grid-cols-2 gap-6 relative z-10">
                <div className="space-y-2">
                  <label className="text-sm text-gray-300">Full Name</label>
                  <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-gray-300">Phone Number</label>
                  <input required type="tel" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="(310) 000-0000" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-gray-300">Email Address</label>
                  <input required type="email" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="john@example.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-gray-300">Service Needed</label>
                  <select className="w-full bg-[#0A1628] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors appearance-none">
                    {services.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-gray-300">Preferred Date</label>
                  <input type="date" className="w-full bg-[#0A1628] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors [color-scheme:dark]" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-gray-300">Preferred Time</label>
                  <select className="w-full bg-[#0A1628] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors appearance-none">
                    <option>Morning</option>
                    <option>Afternoon</option>
                    <option>Evening</option>
                  </select>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm text-gray-300">Message / Special Request</label>
                  <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors resize-none" placeholder="How can we help you?"></textarea>
                </div>
                <div className="md:col-span-2 mt-4">
                  <Button 
                    type="submit" 
                    disabled={formStatus === "submitting"}
                    className="w-full bg-primary text-[#0A1628] hover:bg-primary/90 glow-cyan rounded-xl py-6 text-lg font-semibold cursor-pointer animate-[pulse_2s_ease-in-out_infinite] hover:animate-none"
                  >
                    {formStatus === "submitting" ? "Sending Request..." : "Request Appointment"}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Map & Info */}
      <section className="py-24 relative z-10">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {[
              { icon: MapPin, title: "Address", lines: ["9100 Wilshire Blvd, Suite 350", "Beverly Hills, CA 90210"] },
              { icon: Phone, title: "Contact", lines: ["(310) 888-0247", "hello@puresmiledental.com"] },
              { icon: Clock, title: "Hours", lines: ["Mon–Fri: 8:00am–7:00pm", "Sat: 9:00am–4:00pm | Sun: Closed"] }
            ].map((info, i) => (
              <div key={i} className="glass-card rounded-2xl p-8 text-center flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
                  <info.icon className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-semibold mb-4">{info.title}</h4>
                {info.lines.map((line, j) => <p key={j} className="text-gray-400">{line}</p>)}
              </div>
            ))}
          </div>

          <div className="glass-card rounded-3xl overflow-hidden h-[400px] border border-white/10 relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.147!2d-118.4003!3d34.0736!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2bc04d6d147ab%3A0xd6c7c379fd081ed1!2sBeverly%20Hills%2C%20CA%2090210!5e0!3m2!1sen!2sus!4v1234567890" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'grayscale(1) invert(1) contrast(0.8)' }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-gradient-to-b from-[#0A1628] to-[#050b14] pt-20 pb-8 relative z-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-8 h-8 text-primary" strokeWidth="2">
                  <path d="M10 21h4c2 0 4-2 4-4v-3c0-1.5-1-3-2-4-1-1-1-2-1-3V5c0-1.5-1-3-3-3s-3 1.5-3 3v2c0 1 0 2-1 3-1 1-2 2.5-2 4v3c0 2 2 4 4 4z"/>
                </svg>
                <span className="text-xl font-bold font-serif text-white">PureSmile</span>
              </div>
              <p className="text-gray-400 text-sm">Transforming Smiles, Changing Lives.</p>
              <div className="flex gap-4">
                {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-all duration-300">
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-6">Services</h4>
              <ul className="space-y-3">
                {["Cosmetic Dentistry", "Dental Implants", "Invisalign", "Teeth Whitening"].map(l => (
                  <li key={l}><a href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">{l}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-6">About</h4>
              <ul className="space-y-3">
                {["Our Story", "Meet the Doctors", "Technology", "Reviews"].map(l => (
                  <li key={l}><a href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">{l}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-6">Patient Resources</h4>
              <ul className="space-y-3">
                {["New Patient Forms", "Insurance & Financing", "Post-Op Instructions", "FAQ"].map(l => (
                  <li key={l}><a href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">{l}</a></li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">© 2025 PureSmile Dental & Implant Center. All Rights Reserved.</p>
            <div className="flex gap-6 text-sm text-gray-500">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to top */}
      <AnimatePresence>
        {isScrolled && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 w-12 h-12 bg-primary/20 backdrop-blur-md border border-primary/50 text-primary rounded-full flex items-center justify-center z-50 hover:bg-primary hover:text-[#0A1628] transition-colors cursor-pointer"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
