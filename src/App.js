// ==============================================================================
// 1. IMPORTACIONES
// Copia esto en la parte superior de tu archivo. Necesitas tener instalado:
// npm install react lucide-react
// ==============================================================================
import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, Code, Server, Award, Mail, ExternalLink, 
  ChevronDown, Layout, PenTool, Database, Monitor,
  Terminal, Cpu, Globe, Shield, Cloud, Lock, GitBranch
} from 'lucide-react';

// ==============================================================================
// 2. CONFIGURACIÓN DE COLORES Y UTILIDADES
// Aquí definimos los colores y componentes auxiliares
// ==============================================================================

// --- COLORES CORPORATIVOS (Tokens Visuales) ---
// Azul Profundo: #004D98 (Confianza, Tecnología)
// Grana/Magenta: #A50044 (Energía, Acción)
// Oro/Amarillo: #EDBB00 (Excelencia, Resaltado)

// [COMPONENTE AUXILIAR] RevealOnScroll
// Este componente hace que las cosas aparezcan suavemente al bajar
const RevealOnScroll = ({ children, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// [COMPONENTE AUXILIAR] BrandLogo
// Este es el logo personalizado con forma de escudo corporativo
const BrandLogo = () => (
  <div className="group relative w-20 h-20 -my-4 cursor-pointer">
    {/* Resplandor Animado */}
    <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-[#A50044] rounded-full opacity-0 group-hover:opacity-50 transition-all duration-700 blur-xl scale-75 animate-pulse"></div>
    
    <div className="relative w-full h-full flex items-center justify-center z-10 transition-transform duration-500 group-hover:rotate-[360deg] ease-out">
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 drop-shadow-2xl">
        <path 
          d="M 8,8 H 56 L 56,18 Q 60,24 56,32 C 56,50 32,60 32,60 C 32,60 8,50 8,32 Q 4,24 8,18 Z" 
          className="fill-[#020617] stroke-[#EDBB00]" 
          strokeWidth="2" 
        />
        <path d="M 10,10 H 54 L 54,18 Q 58,24 54,32 C 54,48 32,58 32,58 C 32,58 10,48 10,32 Q 6,24 10,18 Z" className="fill-[#0f172a]" />

        {/* Cruz (Estructura) */}
        <path d="M 22,12 V 28" stroke="#A50044" strokeWidth="4" strokeLinecap="round" />
        <path d="M 12,20 H 30" stroke="#A50044" strokeWidth="4" strokeLinecap="round" />

        {/* Líneas de Datos (Data Flow) */}
        <path d="M 36,12 V 28" stroke="#EDBB00" strokeWidth="3" />
        <path d="M 43,12 V 28" stroke="#EDBB00" strokeWidth="3" />
        <path d="M 50,12 V 28" stroke="#EDBB00" strokeWidth="3" />

        {/* Base Sólida */}
        <rect x="8" y="30" width="48" height="12" className="fill-[#020617]" />
        <text x="32" y="39" textAnchor="middle" fontSize="9" fontWeight="900" fill="#EDBB00" className="font-sans tracking-widest">J.E.B.V.</text>

        <path d="M 32,42 V 57" stroke="#004D98" strokeWidth="6" /> 
        <path d="M 20,42 V 50" stroke="#A50044" strokeWidth="6" /> 
        <path d="M 44,42 V 50" stroke="#A50044" strokeWidth="6" /> 
      </svg>
    </div>
  </div>
);

// ==============================================================================
// 3. COMPONENTE PRINCIPAL
// Este es el corazón de tu página web
// ==============================================================================
const Portfolio = () => {
  // --- Estados (Lógica) ---
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Efecto para detectar scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Función para ir a una sección suavemente
  const scrollToSection = (id) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  // --- ESTRUCTURA VISUAL (JSX) ---
  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-[#A50044] selection:text-white overflow-x-hidden">
      
      {/* BACKGROUND EFFECTS (Fondo animado) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#004D98] rounded-full blur-[120px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#A50044] rounded-full blur-[120px] opacity-20 animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      {/* ========================================
        BARRA DE NAVEGACIÓN (NAVBAR)
        ========================================
      */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-[#020617]/90 backdrop-blur-xl border-b border-[#A50044]/30 py-2' : 'bg-transparent py-6'}`}>
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <div onClick={() => scrollToSection('inicio')}>
            <BrandLogo />
          </div>

          {/* Menú para PC */}
          <div className="hidden md:flex space-x-8 text-sm font-bold tracking-wide text-slate-300 items-center">
            {['Sobre Mí', 'Habilidades', 'Certificaciones', 'Filosofía', 'Contacto'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollToSection(item.toLowerCase().replace(' ', '-'))}
                className="hover:text-[#EDBB00] transition-colors relative group py-2"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#EDBB00] transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
          </div>

          {/* Botón Menú Móvil */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-[#EDBB00]">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Menú Desplegable Móvil */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-[#0f172a] border-b border-[#A50044]/50 shadow-2xl z-50">
            <div className="flex flex-col px-6 py-4 space-y-4">
              {['Sobre Mí', 'Habilidades', 'Certificaciones', 'Filosofía', 'Contacto'].map((item) => (
                <button 
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase().replace(' ', '-'))}
                  className="text-left py-2 hover:text-[#EDBB00] font-bold text-slate-300"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* ========================================
        SECCIÓN HERO (INICIO)
        ========================================
      */}
      <header id="inicio" className="pt-32 pb-20 md:pt-48 md:pb-32 px-6 relative z-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          
          {/* Texto de Bienvenida */}
          <div className="order-2 md:order-1">
            <RevealOnScroll>
              <div className="inline-block px-3 py-1 mb-4 border border-[#EDBB00]/50 rounded-full bg-[#EDBB00]/10">
                <p className="text-[#EDBB00] font-bold tracking-widest uppercase text-xs">Ingeniero en Sistemas Computacionales</p>
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#004D98] via-[#A50044] to-[#EDBB00] animate-gradient-x">
                  Blancas Vallejo <br/>
                  Jose Emilio
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
                Tengo 20 años y soy estudiante de la UNIREM. Este es un proyecto dedicado a mejorar en Ingeniería en Sistemas, enfocado en el diseño de arquitectura de sistemas escalables y soluciones digitales de alto impacto.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => scrollToSection('contacto')}
                  className="bg-[#A50044] text-white px-8 py-4 rounded-lg font-bold hover:bg-[#800033] hover:shadow-[0_0_20px_rgba(165,0,68,0.6)] transition-all duration-300 flex items-center justify-center gap-2 transform hover:-translate-y-1"
                >
                  Contactar <Mail size={18} />
                </button>
                <button 
                  onClick={() => scrollToSection('certificaciones')}
                  className="px-8 py-4 rounded-lg font-bold border border-slate-700 hover:border-[#EDBB00] text-slate-300 hover:text-[#EDBB00] transition-all duration-300 flex items-center justify-center gap-2 bg-[#0f172a]/50 hover:bg-[#0f172a]"
                >
                  Ver Credenciales <Award size={18} />
                </button>
              </div>
            </RevealOnScroll>
          </div>

          {/* FOTO DE PERFIL (Círculo giratorio) */}
          <div className="order-1 md:order-2 flex justify-center md:justify-end relative group">
            <RevealOnScroll delay={200}>
              <div className="relative w-64 h-64 md:w-80 md:h-80">
                {/* Anillos animados giratorios */}
                <div className="absolute inset-[-10px] rounded-full border-2 border-[#004D98] border-t-transparent animate-spin-slow opacity-60"></div>
                <div className="absolute inset-[-20px] rounded-full border-2 border-[#A50044] border-b-transparent animate-reverse-spin-slow opacity-40"></div>
                
                <div className="relative w-full h-full rounded-full p-1 bg-gradient-to-tr from-[#004D98] to-[#A50044] shadow-2xl overflow-hidden">
                  {/* ¡AQUÍ VA TU FOTO! Cambia la URL dentro de src="..." */}
                   <img 
                    src="/yo.jpg"
                    alt="Jose Emilio" 
                    className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all duration-700 ease-in-out hover:scale-110"
                  />
                </div>
                
                {/* Badge flotante */}
                <div className="absolute bottom-4 right-4 bg-[#004D98] text-white p-3 rounded-full border-4 border-[#020617] shadow-xl animate-bounce-slow">
                  <Code size={20} />
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </header>

      {/* ========================================
        SECCIÓN SOBRE MÍ
        ========================================
      */}
      <section id="sobre-mí" className="py-20 relative z-10 bg-[#0f172a]/50 backdrop-blur-sm border-y border-slate-800">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <RevealOnScroll>
            <h2 className="text-3xl font-bold mb-6 text-white flex items-center gap-2">
              <span className="w-2 h-8 bg-[#EDBB00] rounded-sm"></span>
              Ingeniería & Estrategia
            </h2>
            <p className="text-slate-400 mb-4 leading-relaxed text-lg">
              La ingeniería de software moderna se basa en la eficiencia, la escalabilidad y la robustez. Mi metodología sigue esta filosofía: cada componente tiene un propósito claro.
            </p>
            <p className="text-slate-400 leading-relaxed text-lg">
              Combino la seguridad perimetral (Ciberseguridad) con una experiencia de usuario optimizada (Frontend UX), creando sistemas integrales que generan valor real para el negocio.
            </p>
          </RevealOnScroll>
          
          {/* Tarjetas de servicios */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Code, title: "Desarrollo", color: "text-[#004D98]", desc: "Sistemas escalables" },
              { icon: Database, title: "Backend", color: "text-[#A50044]", desc: "Infraestructura sólida" },
              { icon: Layout, title: "UI/UX", color: "text-[#EDBB00]", desc: "Diseño intuitivo" },
              { icon: Monitor, title: "Consultoría", color: "text-emerald-400", desc: "Soluciones ágiles" }
            ].map((item, idx) => (
              <RevealOnScroll key={idx} delay={idx * 100}>
                <div className="bg-[#020617] p-6 rounded-2xl border border-slate-800 hover:border-[#EDBB00]/50 hover:shadow-[0_0_30px_rgba(237,187,0,0.1)] transition-all duration-300 group">
                  <item.icon className={`${item.color} mb-4 group-hover:scale-110 transition-transform`} size={32} />
                  <h3 className="font-bold mb-2 text-white">{item.title}</h3>
                  <p className="text-sm text-slate-500">{item.desc}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================
        SECCIÓN HABILIDADES (SKILLS)
        ========================================
      */}
      <section id="habilidades" className="py-24 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <RevealOnScroll>
            <div className="mb-16 md:w-2/3">
              <span className="text-[#A50044] font-bold tracking-wide text-sm uppercase">Competencias Técnicas</span>
              <h2 className="text-4xl font-extrabold mt-2 mb-4 text-white">Ecosistema Tecnológico</h2>
            </div>
          </RevealOnScroll>

          {/* Grid de 3 columnas para habilidades */}
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: Shield, 
                title: "NetSec & Infraestructura", 
                skills: ["Cisco Routing", "Cybersecurity Ops", "VLANs/VPN"], 
                borderColor: "group-hover:border-[#004D98]",
                glow: "group-hover:shadow-[0_0_30px_rgba(0,77,152,0.3)]",
                iconColor: "text-[#004D98]"
              },
              { 
                icon: Cloud, 
                title: "Cloud & DevOps", 
                skills: ["Microsoft Azure", "Dockerization", "CI/CD Pipelines"], 
                borderColor: "group-hover:border-[#EDBB00]",
                glow: "group-hover:shadow-[0_0_30px_rgba(237,187,0,0.2)]",
                iconColor: "text-[#EDBB00]"
              },
              { 
                icon: Terminal, 
                title: "Full Stack Eng.", 
                skills: ["React / Node.js", "SQL & NoSQL", "RESTful APIs"], 
                borderColor: "group-hover:border-[#A50044]",
                glow: "group-hover:shadow-[0_0_30px_rgba(165,0,68,0.3)]",
                iconColor: "text-[#A50044]"
              }
            ].map((col, idx) => (
              <RevealOnScroll key={idx} delay={idx * 150}>
                <div className={`bg-[#0f172a] p-8 rounded-xl border border-slate-800 transition-all duration-500 ${col.borderColor} ${col.glow} group hover:-translate-y-2`}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-3 rounded-lg bg-[#020617] ${col.iconColor}`}>
                      <col.icon size={28} />
                    </div>
                    <h3 className="text-xl font-bold text-white">{col.title}</h3>
                  </div>
                  <ul className="space-y-4">
                    {col.skills.map((skill, sIdx) => (
                      <li key={sIdx} className="flex justify-between items-center text-slate-300 border-b border-slate-800 pb-2 last:border-0">
                        <span>{skill}</span>
                        <div className="w-2 h-2 rounded-full bg-slate-600 group-hover:bg-white transition-colors"></div>
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================
        SECCIÓN CERTIFICACIONES
        ========================================
      */}
      <section id="certificaciones" className="py-20 bg-[#0f172a]/30 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <RevealOnScroll>
            <div className="mb-12">
              <span className="text-[#EDBB00] font-bold tracking-wide text-sm uppercase">Trayectoria</span>
              <h2 className="text-3xl font-bold mt-2 text-white">Certificaciones Oficiales</h2>
            </div>
          </RevealOnScroll>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Cisco", desc: "Networking", color: "text-[#004D98]", bg: "bg-blue-500/10" },
              { title: "Microsoft", desc: "Solutions", color: "text-sky-400", bg: "bg-sky-500/10" },
              { title: "Adobe", desc: "Creative", color: "text-[#A50044]", bg: "bg-rose-500/10" },
              { title: "ICC", desc: "Global", color: "text-purple-400", bg: "bg-purple-500/10" }
            ].map((cert, idx) => (
              <RevealOnScroll key={idx} delay={idx * 100}>
                <div className="bg-[#020617] p-8 rounded-xl border border-slate-800 hover:border-slate-600 transition-all duration-300 group hover:bg-[#0f172a]">
                  <div className={`w-14 h-14 ${cert.bg} ${cert.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                    <Award size={28} />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-white">{cert.title}</h3>
                  <p className="text-slate-500">{cert.desc}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================
        FOOTER (PIE DE PÁGINA)
        ========================================
      */}
      <footer id="contacto" className="bg-[#020617] text-white py-20 border-t border-slate-900 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-[#A50044]/10 to-transparent pointer-events-none"></div>
        <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
          <RevealOnScroll>
            <h2 className="text-4xl font-bold mb-6">¿Interesado en colaborar?</h2>
            <p className="text-slate-400 max-w-xl mx-auto mb-10 text-lg">
              Estoy disponible para liderar la arquitectura y el desarrollo de sus próximas soluciones tecnológicas.
            </p>

            <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-16">
              
              {/* CAMBIA EL LINK DE ABAJO POR TU FACEBOOK REAL */}
              <a href="https://www.facebook.com/emilio.uwi.9/?locale=es_LA" target="_blank" rel="noreferrer" className="flex items-center gap-3 bg-white/5 border border-white/10 px-8 py-4 rounded-full hover:bg-[#1877F2] hover:border-transparent transition-all duration-300 group">
                <span className="font-bold group-hover:text-white">Facebook</span>
                <ExternalLink size={18} />
              </a>

              {/* CAMBIA EL LINK DE ABAJO POR TU INSTAGRAM REAL */}
              <a href="https://www.instagram.com/emiliooo.yf/" target="_blank" rel="noreferrer" className="flex items-center gap-3 bg-white/5 border border-white/10 px-8 py-4 rounded-full hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 hover:border-transparent transition-all duration-300 group">
                <span className="font-bold group-hover:text-white">Instagram</span>
                <ExternalLink size={18} />
              </a>
            </div>

            <div className="pt-10 border-t border-slate-800 text-slate-500 text-sm flex flex-col md:flex-row justify-between items-center">
              <p>&copy; {new Date().getFullYear()} Blancas Vallejo Jose Emilio.</p>
              <div className="mt-4 md:mt-0 flex gap-4">
                <span className="text-[#004D98] font-semibold">Ingeniería de Excelencia</span>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </footer>
      
      {/* ========================================
        ESTILOS CSS PERSONALIZADOS (ANIMACIONES)
        ========================================
      */}
      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes reverse-spin-slow {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-spin-slow {
          animation: spin-slow 12s linear infinite;
        }
        .animate-reverse-spin-slow {
          animation: reverse-spin-slow 15s linear infinite;
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 5s ease infinite;
        }
        .animate-bounce-slow {
          animation: bounce 3s infinite;
        }
      `}</style>
    </div>
  );
};

// ==============================================================================
// 4. EXPORTACIÓN
// Esto permite que el archivo sea usado por React
// ==============================================================================
export default Portfolio;