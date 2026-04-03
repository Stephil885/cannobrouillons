import React, { useState, useEffect } from 'react';
import * as Icon from 'lucide-react'; 
import { motion } from 'framer-motion';

// --- COMPOSANTS INTERNES ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/80 backdrop-blur-md py-3 shadow-sm' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-emerald-700 rounded-lg flex items-center justify-center text-white font-bold italic shadow-lg">A</div>
          <span className={`font-serif font-bold text-xl ${isScrolled ? 'text-emerald-950' : 'text-white'}`}>Aventure Mauricie</span>
        </div>
        <div className={`hidden md:flex gap-8 font-medium ${isScrolled ? 'text-slate-600' : 'text-white/90'}`}>
          <a href="#" className="hover:text-orange-500 transition-colors">Hébergement</a>
          <a href="#" className="hover:text-orange-500 transition-colors">Activités</a>
          <a href="#" className="hover:text-orange-500 transition-colors">Contact</a>
        </div>
        <button className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-full font-bold text-sm transition-all shadow-lg flex items-center gap-2">
          <Icon.Phone size={16} /> 1 819 532 1234
        </button>
      </div>
    </nav>
  );
};

const FeatureCard = ({ icon: IconComponent, title, desc, color }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col items-center text-center group transition-all"
  >
    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-colors ${color} bg-opacity-10 group-hover:bg-opacity-100 group-hover:text-white`}>
      {IconComponent ? <IconComponent size={32} className="transition-colors" /> : <Icon.HelpCircle size={32} />}
    </div>
    <h3 className="text-2xl font-serif font-bold mb-3 text-emerald-950">{title}</h3>
    <p className="text-slate-500 leading-relaxed">{desc}</p>
    <button className="mt-6 text-orange-500 font-bold flex items-center gap-1 group-hover:gap-2 transition-all text-sm uppercase tracking-wider">
      En savoir plus <Icon.ChevronRight size={16} />
    </button>
  </motion.div>
);

const TestimonialCard = ({ name, text, stars }) => (
  <div className="bg-[#F8F9F4] p-8 rounded-3xl border border-emerald-100/50 italic text-slate-700 relative">
    <div className="flex gap-1 mb-4 text-orange-400">
      {[...Array(stars)].map((_, i) => <Icon.Star key={i} size={14} fill="currentColor" />)}
    </div>
    <p className="mb-6 leading-relaxed">"{text}"</p>
    <div className="font-bold text-emerald-800 not-italic">— {name}</div>
  </div>
);

// --- NOUVEAU COMPOSANT : GALLERY ---
const Gallery = () => {
  const images = Array.from({ length: 10 }, (_, i) => `../pubic/images/parc${i + 1}.jpg`);

  return (
    <section className="py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-emerald-950 mb-6">Instantanés de l'Éco-parc</h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">Découvrez la beauté brute de la Mauricie à travers l'objectif de nos visiteurs.</p>
        </div>
        
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((src, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="relative overflow-hidden rounded-3xl cursor-pointer group shadow-lg"
            >
              <img 
                src={src} 
                alt={`Aventure Mauricie ${index + 1}`}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                <p className="text-white font-bold tracking-wide italic">Exploration {index + 1}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- PAGE PRINCIPALE ---

const App = () => {
  return (
    <div className="min-h-screen bg-[#FDFBF7] text-slate-800 selection:bg-orange-200">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80&w=2070" 
            className="w-full h-full object-cover"
            alt="Mauricie Forest"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-[#FDFBF7]"></div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4 max-w-4xl"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-orange-500/20 backdrop-blur-md text-orange-400 font-bold tracking-widest uppercase text-xs mb-6 border border-orange-500/30">
            Évasion Nature au Québec
          </span>
          <h1 className="text-5xl md:text-8xl font-serif text-white font-bold mb-8 leading-tight">
            Réveillez l'instinct <br/>
            <span className="italic text-emerald-300">sauvage</span> en vous.
          </h1>
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-5 rounded-2xl font-bold transition-all transform hover:scale-105 flex items-center gap-3 shadow-2xl shadow-orange-500/40">
              Réserver un chalet <Icon.ArrowRight size={20} />
            </button>
            <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-10 py-5 rounded-2xl font-bold transition-all">
              Explorer les activités
            </button>
          </div>
        </motion.div>
      </section>

      {/* Quick Services Grille */}
      <section className="py-32 px-6 max-w-7xl mx-auto -mt-20 relative z-20">
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={Icon.Tent} 
            title="Les activités" 
            desc="Canot, Kayak, équipement de randonnée ou de raquette, nous vous équipons." 
            color="text-orange-500 bg-orange-500" 
          />
          <FeatureCard 
            icon={Icon.Home} 
            title="L'hébergement" 
            desc="Séjournez dans un bâtiment plein d'histoire : Chalet W8banaki ou Andrew." 
            color="text-emerald-600 bg-emerald-600" 
          />
          <FeatureCard 
            icon={Icon.Coffee} 
            title="Les services" 
            desc="Obtenez ce dont vous avez besoin : Bois, glace ou crème glacée sur commande." 
            color="text-yellow-600 bg-yellow-600" 
          />
        </div>
      </section>

      {/* Gallery Section - NOUVELLE SECTION */}
      <Gallery />

      {/* Statistiques Section */}
      <section className="py-24 bg-emerald-950 text-white rounded-[4rem] mx-4 md:mx-10 relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
            <div className="w-96 h-96 bg-emerald-400 rounded-full blur-[100px]"></div>
        </div>
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {[
            { val: "1970", label: "Fondation" },
            { val: "536", label: "km² de liberté" },
            { val: "160", label: "km de sentiers" },
            { val: "150+", label: "Lacs cristallins" }
          ].map((stat, i) => (
            <div key={i} className="group">
              <div className="text-5xl font-serif font-bold text-orange-400 mb-2">{stat.val}</div>
              <div className="text-emerald-300/60 text-xs uppercase tracking-widest font-bold">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Témoignages */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-emerald-950 mb-6">Ce que nos visiteurs racontent</h2>
            <p className="text-slate-500 text-lg">Des souvenirs qui se fabriquent au rythme de l'eau et de la forêt.</p>
          </div>
          <div className="flex gap-2">
             <div className="px-6 py-3 bg-white border border-slate-200 rounded-full font-bold flex items-center gap-2 shadow-sm">
                <Icon.Star className="text-orange-400" size={18} fill="currentColor"/> 4.9/5 sur TripAdvisor
             </div>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <TestimonialCard stars={5} name="Alain L." text="Un incontournable de la région. La nature dans toute sa splendeur. Multiples activités : camping, canot, kayak." />
          <TestimonialCard stars={5} name="Le Bras L." text="L'automne dans toute sa splendeur. Superbe parc découvert au début de l'automne sous un soleil radieux." />
          <TestimonialCard stars={5} name="Crackwood001" text="Merveilleuse nature. Des sentiers de tous les niveaux, des lacs d'eau pure, juste du magique." />
        </div>
      </section>

      {/* Footer Moderne */}
      <footer className="bg-emerald-950 text-white pt-24 pb-12 rounded-t-[4rem]">
        <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <h2 className="text-3xl font-serif font-bold mb-6">Aventure Éco-parc Mauricie</h2>
            <p className="text-emerald-200/60 max-w-md leading-relaxed mb-8">
              Situé au cœur de la Mauricie, notre mission est de vous offrir une expérience pratique et sans tracas pour vos aventures en pleine nature.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-orange-500 transition-all">
                {Icon.Instagram ? <Icon.Instagram size={20}/> : "IG"}
              </a>
              <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-orange-500 transition-all">
                {Icon.Facebook ? <Icon.Facebook size={20}/> : "FB"}
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-orange-400 uppercase tracking-widest text-sm">Navigation</h4>
            <ul className="space-y-4 text-emerald-100/70">
              <li><a href="#" className="hover:text-white transition-colors">Réserver Chalet</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Activités</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-orange-400 uppercase tracking-widest text-sm">Contact</h4>
            <ul className="space-y-4 text-emerald-100/70">
              <li className="flex items-center gap-3"><Icon.MapPin size={18}/> Trois-Rivières, QC</li>
              <li className="flex items-center gap-3"><Icon.Mail size={18}/> info@ecoparc.ca</li>
              <li className="flex items-center gap-3 text-white font-bold"><Icon.Phone size={18}/> 1 819 532 1234</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-8 pt-8 border-t border-white/10 text-center text-emerald-500/50 text-sm">
          © 2026 Aventure éco-parc Mauricie. Tous droits réservés.
        </div>
      </footer>
    </div>
  );
};

export default App;