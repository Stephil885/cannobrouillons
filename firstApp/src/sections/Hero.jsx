const Hero = () => (
  <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
    {/* Image de fond avec parallaxe suggéré */}
    <div className="absolute inset-0 z-0">
      <img 
        src="/api/placeholder/1920/1080" 
        className="w-full h-full object-cover scale-105"
        alt="Parc National de la Mauricie"
      />
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
    </div>

    <div className="relative z-10 text-center px-4 max-w-4xl">
      <span className="text-orange-400 font-bold tracking-widest uppercase mb-4 block">Que l'aventure commence</span>
      <h1 className="text-5xl md:text-7xl font-serif text-white font-bold mb-6 leading-tight">
        Venez découvrir le <br/>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-emerald-500">
          parc national de la Mauricie
        </span>
      </h1>
      <p className="text-white/90 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light">
        À moins de deux heures de Montréal et Québec, vivez une expérience unique au cœur d'une faune et flore absolument sauvage.
      </p>
      <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-bold transition-all transform hover:scale-105 flex items-center mx-auto gap-2 shadow-xl">
        Réserver mon hébergement <ArrowRight size={20} />
      </button>
    </div>
  </section>
);