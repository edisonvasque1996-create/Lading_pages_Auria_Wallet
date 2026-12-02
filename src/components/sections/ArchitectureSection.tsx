export function ArchitectureSection() {
  return (
    <section
      id="seguridad"
      className="py-20 lg:py-28 bg-emeraldDeep text-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mb-14">
          <span className="inline-block px-3.5 py-1 rounded-full bg-emeraldCard border border-limeAuria/30 text-limeAuria font-bold text-xs uppercase tracking-wider mb-3">
            Seguridad para tu día a día
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-4">
            Tu dinero, siempre bajo tu control
          </h2>
          <p className="text-base text-emerald-100/80">
            Gestioná tus monedas con una experiencia clara, diseñada para acompañarte en cada decisión.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-emeraldCard border border-white/10 rounded-3xl p-7">
            <div className="w-11 h-11 rounded-2xl bg-limeAuria/15 text-limeAuria flex items-center justify-center font-mono font-bold text-lg mb-5">
              ◉
            </div>
            <h3 className="font-display font-bold text-xl mb-3">Privacidad en tus manos</h3>
            <p className="text-sm text-emerald-100/75 leading-relaxed">
              Elegí cuándo mostrar tus saldos y mantené una visión privada de tus finanzas.
            </p>
          </div>

          <div className="bg-emeraldCard border border-white/10 rounded-3xl p-7">
            <div className="w-11 h-11 rounded-2xl bg-limeAuria/15 text-limeAuria flex items-center justify-center font-mono font-bold text-lg mb-5">
              ↗
            </div>
            <h3 className="font-display font-bold text-xl mb-3">Tasas transparentes</h3>
            <p className="text-sm text-emerald-100/75 leading-relaxed">
              Consultá el valor de tus monedas antes de convertir y decidí con toda la información a la vista.
            </p>
          </div>

          <div className="bg-emeraldCard border border-white/10 rounded-3xl p-7">
            <div className="w-11 h-11 rounded-2xl bg-limeAuria/15 text-limeAuria flex items-center justify-center font-mono font-bold text-lg mb-5">
              ✓
            </div>
            <h3 className="font-display font-bold text-xl mb-3">Confianza en cada paso</h3>
            <p className="text-sm text-emerald-100/75 leading-relaxed">
              Una experiencia centrada en proteger tu tranquilidad mientras administrás tu dinero.
            </p>
          </div>
        </div>

        <div className="bg-emeraldCard/60 border border-white/10 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-200/70">
            Una forma más simple de administrar tu dinero:
          </span>
          <div className="flex flex-wrap gap-2">
            {['Claridad', 'Control', 'Confianza', 'Auria Wallet'].map((item) => (
              <span
                key={item}
                className="px-3 py-1.5 rounded-xl bg-emeraldDeep border border-white/10 text-xs font-semibold text-white"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
