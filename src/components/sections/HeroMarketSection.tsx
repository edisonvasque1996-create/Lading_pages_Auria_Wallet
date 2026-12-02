import { useState } from 'react';
import type { CurrencyCode, ExchangeRates } from '../../types/wallet';
import { CurrencyFlag } from '../ui/CurrencyFlag';

interface HeroMarketSectionProps {
  rates: ExchangeRates;
  providerStatus: string;
  lastUpdated: string;
  onSelectCurrency: (currency: CurrencyCode) => void;
}

export function HeroMarketSection({
  rates,
  providerStatus,
  lastUpdated,
  onSelectCurrency,
}: HeroMarketSectionProps) {
  const [baseCurrency, setBaseCurrency] = useState<CurrencyCode>('ARS');
  const ratesInBase: Record<CurrencyCode, number> = {
    USD: baseCurrency === 'ARS' ? rates.USD_ARS : baseCurrency === 'EUR' ? rates.USD_EUR : 1,
    EUR: baseCurrency === 'ARS' ? rates.EUR_ARS : baseCurrency === 'USD' ? rates.EUR_USD : 1,
    ARS: baseCurrency === 'USD' ? rates.ARS_USD : baseCurrency === 'EUR' ? rates.ARS_EUR : 1,
  };
  const formatReferenceRate = (value: number) =>
    value.toLocaleString('es-AR', {
      minimumFractionDigits: value < 1 ? 5 : 2,
      maximumFractionDigits: value < 1 ? 5 : 4,
    });

  return (
    <section
      id="presentacion"
      className="relative pt-10 pb-20 lg:pt-16 lg:pb-24 overflow-hidden bg-emeraldDeep border-b border-white/10"
    >
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-limeAuria/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-24 w-[480px] h-[480px] bg-emeraldLight/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* COLUMNA IZQUIERDA: PRESENTACIÓN */}
          <div className="lg:col-span-6 text-left pt-1">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emeraldCard border border-limeAuria/30 text-limeAuria text-xs font-bold tracking-wider uppercase mb-6">
              <span className="w-2 h-2 rounded-full bg-limeAuria animate-pulse" />
              TU BILLETERA GLOBAL · ARS / USD / EUR
            </div>

            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[58px] leading-[1.06] tracking-tight text-white mb-6">
              Tu dinero,
              <br />
              <span className="text-limeAuria">sin fronteras.</span>
            </h1>

            <p className="text-base sm:text-lg text-emerald-100/85 leading-relaxed mb-7">
              Gestioná ARS, USD y EUR desde un solo lugar. Consultá cotizaciones actualizadas y convertí
              en segundos, con tasas claras y el control de tu dinero siempre a mano.
            </p>

            <div className="space-y-3.5 mb-8">
              <div className="flex items-start gap-3.5 bg-emeraldCard/60 border border-white/10 rounded-2xl p-3.5">
                <div className="w-9 h-9 rounded-xl bg-limeAuria/15 text-limeAuria flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm text-white">Tus monedas, en un solo lugar</h3>
                  <p className="text-xs text-emerald-200/75 mt-0.5">
                    Organizá tus finanzas en pesos, dólares y euros.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 bg-emeraldCard/60 border border-white/10 rounded-2xl p-3.5">
                <div className="w-9 h-9 rounded-xl bg-limeAuria/15 text-limeAuria flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm text-white">Convertí al instante</h3>
                  <p className="text-xs text-emerald-200/75 mt-0.5">
                    Sabé cuánto recibís con tasas transparentes.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 bg-emeraldCard/60 border border-white/10 rounded-2xl p-3.5">
                <div className="w-9 h-9 rounded-xl bg-limeAuria/15 text-limeAuria flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm text-white">Todo claro en cada movimiento</h3>
                  <p className="text-xs text-emerald-200/75 mt-0.5">
                    Seguí tu actividad y encontrá cada detalle fácilmente.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3.5">
              <a
                href="#simulador"
                className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-limeAuria hover:bg-limeHover text-emeraldDeep font-bold text-sm sm:text-base transition shadow-lime-glow flex items-center justify-center gap-2 active:scale-95"
              >
                <span>Convertir ahora</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
              <a
                href="#seguridad"
                className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold text-sm sm:text-base transition flex items-center justify-center gap-2"
              >
                <span>Conocé nuestros beneficios</span>
              </a>
            </div>
          </div>

          {/* COLUMNA DERECHA: COTIZACIONES DEL MERCADO */}
          <div id="mercado-fx" className="lg:col-span-6">
            <div className="bg-[#041D15] border border-limeAuria/25 rounded-3xl p-5 sm:p-6 shadow-2xl relative overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-limeAuria" />
                  <span className="font-display font-extrabold text-xs tracking-wider uppercase text-limeAuria">
                    COTIZACIONES ACTUALIZADAS
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emeraldCard border border-white/10 text-[11px] font-mono text-emerald-200">
                  {providerStatus}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="text-emerald-200/70">Cotizar en:</span>
                  <div className="inline-flex rounded-xl bg-emeraldCard p-0.5 border border-white/10">
                    {(['ARS', 'USD', 'EUR'] as CurrencyCode[]).map((code) => (
                      <button
                        key={code}
                        onClick={() => setBaseCurrency(code)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] transition ${
                          baseCurrency === code
                            ? 'font-bold bg-limeAuria text-emeraldDeep'
                            : 'font-semibold text-emerald-100 hover:text-white'
                        }`}
                      >
                        {code}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="font-mono text-[11px] text-emerald-200/75">
                  Actualizado: <span className="text-limeAuria font-bold">{lastUpdated}</span>
                </div>
              </div>

              <div className="space-y-3.5">
                {/* CARD USD */}
                <div className="bg-emeraldCard/90 hover:bg-emeraldCard border border-white/10 hover:border-limeAuria/50 rounded-2xl p-4 transition-all">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-3">
                      <CurrencyFlag currency="USD" />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-display font-extrabold text-base text-white">USD</span>
                          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-black/30 text-emerald-200">
                            USD / {baseCurrency}
                          </span>
                        </div>
                        <p className="text-xs text-emerald-200/70">Dólar Estadounidense</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onSelectCurrency('USD')}
                        className="px-3 py-1.5 rounded-xl bg-limeAuria hover:bg-limeHover text-emeraldDeep font-bold text-xs transition active:scale-95"
                      >
                        Ver cotización
                      </button>
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-white/10">
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-emerald-200/60">
                        Cotización del mercado
                      </span>
                      <span className="font-display font-extrabold text-lg sm:text-xl text-white">
                        1 USD = {formatReferenceRate(ratesInBase.USD)} {baseCurrency}
                      </span>
                    </div>
                  </div>
                </div>

                {/* CARD EUR */}
                <div className="bg-emeraldCard/90 hover:bg-emeraldCard border border-white/10 hover:border-limeAuria/50 rounded-2xl p-4 transition-all">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-3">
                      <CurrencyFlag currency="EUR" />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-display font-extrabold text-base text-white">EUR</span>
                          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-black/30 text-emerald-200">
                            EUR / {baseCurrency}
                          </span>
                        </div>
                        <p className="text-xs text-emerald-200/70">Euro Zona Euro</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onSelectCurrency('EUR')}
                        className="px-3 py-1.5 rounded-xl bg-limeAuria hover:bg-limeHover text-emeraldDeep font-bold text-xs transition active:scale-95"
                      >
                        Ver cotización
                      </button>
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-white/10">
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-emerald-200/60">
                        Cotización del mercado
                      </span>
                      <span className="font-display font-extrabold text-lg sm:text-xl text-white">
                        1 EUR = {formatReferenceRate(ratesInBase.EUR)} {baseCurrency}
                      </span>
                    </div>
                  </div>
                </div>

                {/* CARD ARS */}
                <div className="bg-emeraldCard/90 hover:bg-emeraldCard border border-white/10 hover:border-limeAuria/50 rounded-2xl p-4 transition-all">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-3">
                      <CurrencyFlag currency="ARS" />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-display font-extrabold text-base text-white">ARS</span>
                          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-black/30 text-emerald-200">
                            ARS / {baseCurrency}
                          </span>
                        </div>
                        <p className="text-xs text-emerald-200/70">Peso Argentino</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onSelectCurrency('ARS')}
                        className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-limeAuria text-white hover:text-emeraldDeep font-bold text-xs transition active:scale-95"
                      >
                        Ver cotización
                      </button>
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-white/10">
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-emerald-200/60">
                        Cotización del mercado
                      </span>
                      <span className="font-display font-extrabold text-lg sm:text-xl text-white">
                        1 ARS = {formatReferenceRate(ratesInBase.ARS)} {baseCurrency}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-emerald-200/65">
                <span>Las tasas pueden variar según el mercado y el momento.</span>
                <span className="text-limeAuria font-semibold">Claridad en cada cambio</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}