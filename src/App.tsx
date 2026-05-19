import { motion } from "motion/react";
import { 
  BarChart3, 
  CheckCircle, 
  Copy, 
  Download, 
  ExternalLink, 
  Github, 
  Instagram, 
  Layers, 
  LayoutDashboard, 
  MapPin, 
  Play, 
  Rocket, 
  ShieldCheck, 
  Smartphone, 
  Twitter, 
  Zap,
  Share2,
  Wallet
} from "lucide-react";
import { useEffect, useState } from "react";

export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    initial: {},
    whileInView: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="min-h-screen font-inter selection:bg-secondary/30">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? "h-16 bg-white/80 backdrop-blur-md shadow-sm" 
            : "h-20 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Rocket className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-bold text-primary tracking-tight">Referrals</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-on-surface-variant hover:text-primary transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm font-medium text-on-surface-variant hover:text-primary transition-colors">How it works</a>
            <a href="#about" className="text-sm font-medium text-on-surface-variant hover:text-primary transition-colors">About</a>
          </div>

          <button className="bg-primary text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-primary/90 transition-all active:scale-95 shadow-sm">
            Descargar App
          </button>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative z-10"
            >
              <span className="inline-block px-3 py-1 bg-secondary/10 text-secondary text-xs font-bold rounded-full mb-6 tracking-wide">
                NUEVA MANERA DE GANAR
              </span>
              <h1 className="text-5xl md:text-6xl font-bold text-primary leading-[1.1] mb-6 tracking-tight">
                Gana dinero recomendando tus <span className="text-secondary">lugares favoritos</span>
              </h1>
              <p className="text-lg text-on-surface-variant leading-relaxed mb-8 max-w-lg">
                Convierte tus recomendaciones en comisiones reales. Bares, restaurantes y comercios locales te esperan. Una plataforma segura para gestionar tus ingresos.
              </p>
              
              <div className="flex flex-wrap gap-4 mb-8">
                <button className="flex items-center gap-3 bg-primary text-white px-6 py-3 rounded-xl hover:shadow-xl hover:-translate-y-0.5 transition-all">
                  <Smartphone className="w-5 h-5" />
                  <div className="text-left">
                    <p className="text-[10px] uppercase leading-none opacity-70">Download on</p>
                    <p className="text-base font-bold leading-tight">App Store</p>
                  </div>
                </button>
                <button className="flex items-center gap-3 bg-primary text-white px-6 py-3 rounded-xl hover:shadow-xl hover:-translate-y-0.5 transition-all">
                  <Play className="w-5 h-5 fill-current" />
                  <div className="text-left">
                    <p className="text-[10px] uppercase leading-none opacity-70">Get it on</p>
                    <p className="text-base font-bold leading-tight">Google Play</p>
                  </div>
                </button>
              </div>

              <a href="#" className="inline-flex items-center gap-2 text-sm font-bold text-secondary hover:underline group">
                Acceder a PWA 
                <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative"
            >
              <div className="relative z-10 w-full max-w-[480px] mx-auto">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9WOigxFK-9DzWhrK_fwa9zy6rmrAcxwb8TU_42LBt-vsXcbZEJDoFTuBpuT9DlB5dO3FSz4PjMCaQfR6Y0nH5UO8GUxA6kVIFOJh12iTbKnxu5s8EA3O5tOFsI-9_cjFm811mr97euMCBdP6IOIvYRby3ZTqJPT5fsiKVKYa7O-KswcmoYpM2FQ4MpRVhxoKpeSzssJGKvhdYdJqrdLu6pFZG7auSMwrzwvyplH7Wd-noeIJD_SfNxcZaRa3ApDyDuAxkGren6hY" 
                  alt="Referrals App Mockup"
                  className="rounded-[48px] shadow-2xl border-8 border-white"
                />
              </div>
              <div className="absolute -top-12 -right-12 w-64 h-64 bg-secondary-fixed/30 rounded-full blur-[80px]" />
              <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-primary-fixed/20 rounded-full blur-[100px]" />
            </motion.div>
          </div>
        </section>

        {/* Process Steps */}
        <section id="how-it-works" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <motion.div {...fadeIn} className="mb-16">
              <h2 className="text-sm font-bold text-secondary uppercase tracking-[0.2em] mb-4">Proceso</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-primary">Cómo funciona Referrals</h3>
            </motion.div>

            <motion.div 
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              className="grid md:grid-cols-3 gap-8"
            >
              {[
                { 
                  icon: <MapPin className="w-8 h-8" />, 
                  title: "1. Descubre lugares", 
                  desc: "Explora nuestra red de comercios asociados, desde cafeterías locales hasta boutiques exclusivas." 
                },
                { 
                  icon: <Share2 className="w-8 h-8" />, 
                  title: "2. Recomienda a amigos", 
                  desc: "Comparte tu enlace único o código QR con tus amigos cuando visiten tus lugares recomendados." 
                },
                { 
                  icon: <Wallet className="w-8 h-8" />, 
                  title: "3. Gana comisiones", 
                  desc: "Recibe comisiones directas por cada compra. Retira tus ganancias de forma rápida a tu banco." 
                }
              ].map((step, idx) => (
                <motion.div 
                  key={idx}
                  variants={fadeIn}
                  className="group p-8 bg-surface rounded-2xl border border-outline-variant hover:border-secondary hover:shadow-lg transition-all"
                >
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${
                    idx === 1 ? "bg-primary-fixed text-primary" : "bg-secondary-container text-on-secondary-container"
                  }`}>
                    {step.icon}
                  </div>
                  <h4 className="text-xl font-bold text-primary mb-4">{step.title}</h4>
                  <p className="text-on-surface-variant leading-relaxed">{step.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Features Bento Grid */}
        <section id="features" className="py-24 bg-surface">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-12 gap-6">
              {/* Dashboard Card */}
              <motion.div 
                {...fadeIn}
                className="md:col-span-8 bg-white rounded-3xl p-8 md:p-12 border border-outline-variant shadow-sm overflow-hidden flex flex-col md:flex-row gap-8 items-center"
              >
                <div className="flex-1">
                  <span className="inline-block px-2.5 py-1 bg-secondary-container text-on-secondary-container rounded-md text-[10px] font-bold mb-6">
                    CONTROL TOTAL
                  </span>
                  <h3 className="text-3xl font-bold text-primary mb-4 leading-tight">Dashboard de seguimiento</h3>
                  <p className="text-on-surface-variant mb-6">
                    Visualiza tus ingresos en tiempo real. Analiza qué recomendaciones funcionan mejor y gestiona tu historial de comisiones.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <CheckCircle className="w-4 h-4 text-secondary" />
                      <span>Gráficos de rendimiento en tiempo real</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <CheckCircle className="w-4 h-4 text-secondary" />
                      <span>Historial detallado de comisiones</span>
                    </div>
                  </div>
                </div>
                <div className="flex-1 w-full bg-surface-container rounded-2xl p-4">
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCNdOR4CWyWjyTTISR9NxqG5CSBbD43tYrIQOuSbcrNYQzWRnE3lQzSK9O54xC7wk0RbfcvqWBshxedUzhGNocv7f2q2Rq5uh7NqdFWWaqSS9mEbV2LmtvxvUCd41V5x6STlOBbYOG9u2USg19ue-0enNgZ3kMypVzez-O8ez_pRwmZMSdQM_hVUrfAl44INtUz25DfUkD4eepxBcOguwGYy0d_k4YO51rvZYh-5adMYknhIcwdHlS_UoHtPgYprxpC7as9G7Bn_k" 
                    alt="Analytics Dashboard"
                    className="rounded-xl shadow-xl w-full object-cover"
                  />
                </div>
              </motion.div>

              {/* Payouts Card */}
              <motion.div 
                {...fadeIn}
                className="md:col-span-4 bg-primary text-white rounded-3xl p-8 flex flex-col justify-between shadow-xl relative overflow-hidden group"
              >
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-4">Pagos instantáneos</h3>
                  <p className="text-on-primary-container leading-relaxed">
                    Sin esperas innecesarias. Una vez aprobada la comisión, el dinero está disponible para retiro inmediato.
                  </p>
                </div>
                <div className="mt-8 flex items-end justify-between relative z-10">
                  <Zap className="w-16 h-16 text-secondary-fixed opacity-40 group-hover:scale-110 transition-transform" />
                  <button className="bg-secondary text-white px-6 py-2 rounded-lg font-bold hover:bg-secondary/90 transition-all">
                    Retirar ahora
                  </button>
                </div>
                <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-secondary/10 rounded-full blur-2xl" />
              </motion.div>

              {/* Tools Card */}
              <motion.div 
                {...fadeIn}
                className="md:col-span-4 bg-secondary-fixed text-on-secondary-fixed rounded-3xl p-8 flex flex-col shadow-sm border border-secondary-container"
              >
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-6 shadow-sm">
                  <Share2 className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Herramientas de difusión</h3>
                <p className="mb-8 opacity-80 leading-relaxed font-medium">
                  Genera links personalizados, códigos QR y material promocional para cada local en segundos.
                </p>
                <div className="mt-auto p-4 bg-white/40 rounded-xl border border-secondary/10 flex items-center justify-between gap-2 overflow-hidden">
                  <span className="text-xs font-mono truncate">referrals.com/u/juan_perez</span>
                  <Copy className="w-4 h-4 shrink-0 cursor-pointer hover:text-secondary" />
                </div>
              </motion.div>

              {/* Security Card */}
              <motion.div 
                {...fadeIn}
                className="md:col-span-8 bg-white rounded-3xl p-8 border border-outline-variant flex items-center justify-between shadow-sm relative overflow-hidden"
              >
                <div className="max-w-md relative z-10">
                  <h3 className="text-3xl font-bold text-primary mb-4 leading-tight">Seguridad de grado bancario</h3>
                  <p className="text-on-surface-variant mb-6 leading-relaxed">
                    Protegemos tus datos y tus fondos con la tecnología de encriptación más avanzada del mercado.
                  </p>
                  <div className="flex gap-4">
                    <span className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 bg-surface-container rounded-full">
                      <ShieldCheck className="w-3.5 h-3.5" /> SSL Secure
                    </span>
                    <span className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 bg-surface-container rounded-full">
                      <BarChart3 className="w-3.5 h-3.5" /> GDPR Compliant
                    </span>
                  </div>
                </div>
                <div className="hidden lg:block relative z-0">
                  <Smartphone className="w-48 h-48 text-primary opacity-[0.03] rotate-12" />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA B2B Section */}
        <section className="py-24 bg-primary overflow-hidden relative">
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-primary-container rounded-[40px] p-10 md:p-20 text-center border border-white/5 relative overflow-hidden"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">¿Tienes un negocio local?</h2>
              <p className="text-lg text-on-primary-container mb-10 max-w-2xl mx-auto leading-relaxed">
                Descarga nuestra app y selecciona el perfil de empresa. Gestiona tus propias campañas y encuentra a los mejores embajadores para tu marca.
              </p>
              
              <div className="flex flex-wrap justify-center gap-4">
                <button className="flex items-center gap-3 bg-white text-primary px-8 py-3.5 rounded-2xl font-bold hover:bg-gray-100 transition-all active:scale-95">
                  Registrar mi Negocio
                </button>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center cursor-pointer hover:bg-white/20">
                    <Play className="w-5 h-5 fill-current text-white" />
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center cursor-pointer hover:bg-white/20">
                    <Smartphone className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
          <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-outline-variant pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <Rocket className="text-primary w-6 h-6" />
                <span className="text-xl font-bold text-primary tracking-tight">Referrals</span>
              </div>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Impulsando el comercio local a través del poder de las recomendaciones auténticas.
              </p>
            </div>
            
            <div>
              <h5 className="font-bold text-primary mb-6">Compañía</h5>
              <ul className="space-y-4 text-sm text-on-surface-variant font-medium">
                <li><a href="#" className="hover:text-primary transition-colors">Sobre nosotros</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Carreras</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold text-primary mb-6">Soporte</h5>
              <ul className="space-y-4 text-sm text-on-surface-variant font-medium">
                <li><a href="#" className="hover:text-primary transition-colors">Centro de ayuda</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Términos legales</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Privacidad</a></li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold text-primary mb-6">Contacto</h5>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-surface flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-surface flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-surface flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                  <Github className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-outline-variant pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-on-surface-variant opacity-60 font-medium tracking-wide">
              © 2024 REFERRALS PLATFORM. TODOS LOS DERECHOS RESERVADOS.
            </p>
            <div className="flex gap-6 text-[10px] font-bold text-on-surface-variant/40 uppercase tracking-widest">
              <span>Barcelona</span>
              <span>Madrid</span>
              <span>Valencia</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
