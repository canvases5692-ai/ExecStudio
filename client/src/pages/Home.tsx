import { useContent } from "@/hooks/use-content";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { motion } from "framer-motion";
import { 
  ArrowRight, 
  CheckCircle, 
  Code2, 
  Cpu, 
  Database, 
  Globe, 
  Layout, 
  Smartphone, 
  Zap 
} from "lucide-react";
import heroImg from "@assets/hero-abstract.png"; // Fallback if API fails
import { useState } from "react";

// Icon mapping helper
const getIcon = (iconName: string) => {
  const icons: Record<string, any> = {
    "shopping-cart": Globe,
    "banknote": Database,
    "building-2": Layout,
    "stethoscope": Smartphone,
    "graduation-cap": Code2,
    "plane": ArrowRight,
    "factory": Cpu,
    "gamepad-2": Zap
  };
  return icons[iconName] || Globe;
};

export default function Home() {
  const { data, isLoading } = useContent();

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const stagger = {
    visible: { transition: { staggerChildren: 0.1 } }
  };

  if (isLoading || !data) {
    return (
      <div className="min-h-screen bg-[#000A19] flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="bg-[#000A19] min-h-screen text-white overflow-x-hidden selection:bg-primary selection:text-white">
      <Navbar />

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[100px] translate-y-1/4 -translate-x-1/4 pointer-events-none" />

        <div className="container-padding w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div 
            initial="hidden" 
            animate="visible" 
            variants={stagger}
            className="space-y-8"
          >
            <motion.h1 
              variants={fadeIn}
              className="text-5xl sm:text-7xl font-bold leading-[1.1] tracking-tight"
            >
              Where We Turn <br/>
              <span className="text-primary relative inline-block">
                Ideas To Impact.
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-primary opacity-40" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="2" fill="none" />
                </svg>
              </span>
              <br/> Faster.
            </motion.h1>
            
            <motion.p variants={fadeIn} className="text-xl text-white/70 max-w-lg leading-relaxed">
              Revolutionize your tech ecosystem. Let us build AI-powered software solutions to revamp your business dynamics.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-wrap gap-4">
              <Button size="lg" onClick={() => window.location.href = '#projects'}>
                View Our Work
              </Button>
              <Button variant="outline" size="lg" onClick={() => window.location.href = '#contact'}>
                Let's Talk
              </Button>
            </motion.div>

            {/* Stats Row */}
            <motion.div 
              variants={fadeIn}
              className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10"
            >
              {data.stats.map((stat) => (
                <div key={stat.id}>
                  <h3 className="text-3xl font-bold text-white">{stat.value}</h3>
                  <p className="text-sm text-white/50 mt-1">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden lg:block h-[600px]"
          >
            {/* 3D Abstract Representation - CSS Particles/Grid */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent rounded-full animate-pulse" />
            
            {/* Placeholder for complex 3D visual or image */}
             {/* Abstract tech visualization */}
             <div className="w-full h-full relative">
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-primary/30 rounded-full animate-[spin_10s_linear_infinite]" />
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-white/5 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/20 blur-[50px] rounded-full" />
                
                {/* Floating cards simulation */}
                <motion.div 
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-20 right-10 p-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl max-w-[200px]"
                >
                  <div className="h-2 w-8 bg-primary rounded mb-2"></div>
                  <div className="h-2 w-24 bg-white/20 rounded"></div>
                </motion.div>

                <motion.div 
                  animate={{ y: [0, 20, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute bottom-40 left-0 p-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl max-w-[200px]"
                >
                  <div className="flex gap-2 items-center mb-2">
                    <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                      <CheckCircle size={16} />
                    </div>
                    <span className="text-sm font-semibold">Project Success</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full w-[90%] bg-green-500"></div>
                  </div>
                </motion.div>
             </div>
          </motion.div>
        </div>
      </section>

      {/* --- CLIENTS TABLE --- */}
      <section className="py-24 border-y border-white/5 bg-white/[0.02]">
        <div className="container-padding max-w-5xl mx-auto">
          <p className="text-center text-sm font-medium text-white/40 uppercase tracking-widest mb-16">Trusted by Global Innovators</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {data.clients.slice(0, 5).map((client) => (
              <motion.div
                key={client.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex items-center justify-center p-8 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-primary/50 transition-all duration-300"
              >
                <span className="text-lg font-bold text-white/80 text-center">{client.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FEATURED WORKS (PROJECTS) --- */}
      <section id="projects" className="py-32 relative">
        <div className="container-padding">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <SectionHeading 
              title="Featured Works" 
              subtitle="We build digital products that scale and succeed."
              className="mb-0"
            />
            <Button variant="outline" className="hidden md:flex group">
              View All Projects <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {data.projects.map((project, idx) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className={`group relative rounded-2xl overflow-hidden bg-white/5 border border-white/10 cursor-pointer ${idx % 3 === 0 ? 'md:col-span-2 aspect-[2/1]' : 'aspect-[4/3]'}`}
              >
                {/* Image Background */}
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url(${project.imageUrl})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                
                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <div className="flex gap-2 mb-3">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="text-xs font-medium px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-white/90">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-white/70 line-clamp-2 max-w-xl group-hover:text-white transition-colors">{project.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-12 text-center md:hidden">
             <Button variant="outline" className="w-full">View All Projects</Button>
          </div>
        </div>
      </section>

      {/* --- WHAT WE DO (SOLUTIONS) --- */}
      <section id="solutions" className="py-32 bg-white/[0.02]">
        <div className="container-padding grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="sticky top-32 self-start">
            <SectionHeading 
              title="Services We Offer" 
              subtitle="End-to-end development services to bring your vision to life."
            />
            <p className="text-white/60 mb-8 max-w-md">
              From initial concept to final deployment, we handle every aspect of the development lifecycle with precision and care.
            </p>
            <Button>Explore Services</Button>
          </div>

          <div className="space-y-4">
            {data.solutions.map((solution, idx) => (
              <AccordionItem key={solution.id} solution={solution} idx={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* --- INDUSTRIES --- */}
      <section id="industries" className="py-32">
        <div className="container-padding text-center">
          <SectionHeading 
            title="Industries We Serve" 
            subtitle="Deep expertise across varying sectors."
            alignment="center"
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            {data.industries.map((industry, idx) => {
              const Icon = getIcon(industry.icon);
              return (
                <motion.div
                  key={industry.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/50 hover:bg-white/10 transition-all duration-300 group flex flex-col items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <Icon size={24} />
                  </div>
                  <h4 className="font-semibold text-lg">{industry.name}</h4>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* --- PROCESS --- */}
      <section id="process" className="py-32 relative overflow-hidden bg-gradient-to-b from-transparent to-blue-900/10">
        <div className="container-padding">
           <SectionHeading 
              title="Our Process" 
              subtitle="A proven methodology for success."
              alignment="center"
              className="mb-20"
            />
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
              {/* Connecting Line (Desktop) */}
              <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-white/20 to-transparent -z-10" />

              {[
                { step: "01", title: "Discover", desc: "Understanding your vision and requirements." },
                { step: "02", title: "Design", desc: "Crafting intuitive and beautiful interfaces." },
                { step: "03", title: "Develop", desc: "Building robust and scalable solutions." },
                { step: "04", title: "Grow", desc: "Launching and optimizing for success." },
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center text-center relative">
                   <div className="w-24 h-24 rounded-full bg-[#000A19] border-2 border-white/10 flex items-center justify-center text-2xl font-bold text-white/50 mb-6 z-10 shadow-[0_0_0_8px_#000A19]">
                     {item.step}
                   </div>
                   <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                   <p className="text-sm text-white/60">{item.desc}</p>
                </div>
              ))}
            </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-16 border-t border-white/10 bg-[#00050d]">
        <div className="container-padding">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <h2 className="text-3xl font-bold mb-6">Exec9</h2>
              <p className="text-white/50 max-w-sm mb-8">
                Empowering businesses with cutting-edge technology and design. 
                Based in Dubai, serving the world.
              </p>
              <div className="flex gap-4">
                {/* Social placeholders */}
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full bg-white/5 hover:bg-primary cursor-pointer transition-colors flex items-center justify-center">
                    <Globe size={18} />
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4 text-white/60">
                <li><a href="#" className="hover:text-primary transition-colors">Home</a></li>
                <li><a href="#projects" className="hover:text-primary transition-colors">Portfolio</a></li>
                <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
                <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Contact</h4>
              <ul className="space-y-4 text-white/60">
                <li>hello@exec9.com</li>
                <li>+971 50 123 4567</li>
                <li>Dubai Silicon Oasis,<br/>Dubai, UAE</li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-sm text-white/40">
            <p>&copy; {new Date().getFullYear()} Exec9. All rights reserved.</p>
            <div className="flex gap-8 mt-4 md:mt-0">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function AccordionItem({ solution, idx }: { solution: any, idx: number }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.1 }}
      className="border-b border-white/10"
    >
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-8 flex items-start justify-between text-left group"
      >
        <div className="flex items-baseline gap-6">
          <span className="text-sm font-mono text-primary">{solution.number}</span>
          <h3 className={`text-2xl font-bold transition-colors ${isOpen ? 'text-primary' : 'text-white group-hover:text-white/80'}`}>
            {solution.title}
          </h3>
        </div>
        <div className={`mt-2 w-6 h-6 flex items-center justify-center transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
           {isOpen ? <div className="h-[2px] w-4 bg-primary"/> : <div className="h-[2px] w-4 bg-white rotate-90 absolute" />}
           <div className={`h-[2px] w-4 ${isOpen ? 'bg-primary' : 'bg-white'}`} />
        </div>
      </button>
      <motion.div 
        initial={false}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="overflow-hidden"
      >
        <p className="pb-8 pl-12 text-white/60 leading-relaxed max-w-xl">
          {solution.description}
        </p>
      </motion.div>
    </motion.div>
  );
}
