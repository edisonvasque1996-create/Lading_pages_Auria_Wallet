import { useState } from 'react';
import type { CurrencyCode, ExchangeRates } from '../../types/wallet';
import { AURIA_LOGIN_URL } from '../../constants';
import { formatARSDecimals, formatEUR, formatUSD } from '../../utils/formatters';

interface CurrencySimulatorProps {
  rates: ExchangeRates;
  providerStatus: string;
  lastUpdated: string;
  fromCurrency: CurrencyCode;
  toCurrency: CurrencyCode;
  onFromCurrencyChange: (currency: CurrencyCode) => void;
  onToCurrencyChange: (currency: CurrencyCode) => void;
}

export function CurrencySimulator({
  rates,
  providerStatus,
  lastUpdated,
  fromCurrency,
  toCurrency,
  onFromCurrencyChange,
  onToCurrencyChange,
}: CurrencySimulatorProps) {
  const [amountInput, setAmountInput] = useState<string>('1000');

  const numericAmount = Math.max(0, parseFloat(amountInput) || 0);

  let rate = 1;
  if (fromCurrency !== toCurrency) {
    const key = `${fromCurrency}_${toCurrency}` as keyof ExchangeRates;
    rate = rates[key] || 1;
  }

  const converted = numericAmount * rate;

  const formattedResult =
    toCurrency === 'ARS'
      ? formatARSDecimals(converted)
      : toCurrency === 'USD'
      ? formatUSD(converted)
      : formatEUR(converted);

  const formattedRate =
    rate >= 10
      ? rate.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
      : rate.toLocaleString('es-AR', { minimumFractionDigits: 4, maximumFractionDigits: 4 });

  const handleSwap = () => {
    const prevFrom = fromCurrency;
    onFromCurrencyChange(toCurrency);
    onToCurrencyChange(prevFrom);
  };

  return (
    <section id="simulador" className="py-20 lg:py-28 bg-creamSurface text-emeraldDeep">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-emeraldDeep/10 text-emeraldDeep font-bold text-xs uppercase tracking-wider mb-3">
            Conversión de monedas
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-4">
            Tu próximo cambio, en segundos
          </h2>
          <p className="text-base text-emeraldDeep/75">
            Convertí entre ARS, USD y EUR con cotizaciones actualizadas y conocé la tasa antes de decidir.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-emeraldDeep/10 max-w-4xl mx-auto">
          {/* Actualización del mercado */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-6 border-b border-gray-100">
            <div className="flex items-center gap-2 text-xs font-semibold text-emeraldDeep">
              <span className="w-2.5 h-2.5 rounded-full bg-limeAuria" />
              <span>
                Mercado: <strong>{providerStatus}</strong>
              </span>
            </div>
            <span className="px-3 py-1 rounded-full bg-creamSurface text-emeraldDeep/80 text-xs font-medium border border-emeraldDeep/10">
              Actualizado: {lastUpdated}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-center">
            {/* Moneda origen */}
            <div className="md:col-span-5 bg-creamSurface rounded-2xl p-4 border border-emeraldDeep/10 focus-within:border-emeraldDeep transition">
              <label htmlFor="reference-amount" className="block text-xs font-semibold text-emeraldDeep/60 mb-2">
                Monto a convertir
              </label>
              <div className="flex items-center justify-between gap-2">
                <input
                  type="number"
                  id="reference-amount"
                  min="1"
                  value={amountInput}
                  onChange={(e) => setAmountInput(e.target.value)}
                  className="w-full bg-transparent font-display font-extrabold text-2xl sm:text-3xl text-emeraldDeep focus:outline-none"
                />
                <select
                  value={fromCurrency}
                  aria-label="Moneda de origen"
                  onChange={(e) => onFromCurrencyChange(e.target.value as CurrencyCode)}
                  className="bg-white font-bold text-sm px-3 py-2 rounded-xl border border-emeraldDeep/15 text-emeraldDeep focus:outline-none cursor-pointer"
                >
                  <option value="USD">🇺🇸 USD</option>
                  <option value="EUR">🇪🇺 EUR</option>
                  <option value="ARS">🇦🇷 ARS</option>
                </select>
              </div>
            </div>

            {/* Botón invertir */}
            <div className="md:col-span-1 flex justify-center">
              <button
                onClick={handleSwap}
                aria-label="Invertir monedas"
                className="w-12 h-12 rounded-2xl bg-limeAuria hover:bg-limeHover text-emeraldDeep font-bold text-lg flex items-center justify-center shadow-md transition hover:rotate-180 duration-300"
              >
                ⇄
              </button>
            </div>

            {/* Moneda destino */}
            <div className="md:col-span-5 bg-emeraldDeep rounded-2xl p-4 text-white">
              <label className="block text-xs font-semibold text-emerald-200/75 mb-2">
                Recibís
              </label>
              <div className="flex items-center justify-between gap-2">
                <span className="font-display font-extrabold text-2xl sm:text-3xl text-limeAuria truncate">
                  {formattedResult}
                </span>
                <select
                  value={toCurrency}
                  aria-label="Moneda de destino"
                  onChange={(e) => onToCurrencyChange(e.target.value as CurrencyCode)}
                  className="bg-emeraldCard font-bold text-sm px-3 py-2 rounded-xl border border-white/15 text-white focus:outline-none cursor-pointer"
                >
                  <option value="ARS">🇦🇷 ARS</option>
                  <option value="EUR">🇪🇺 EUR</option>
                  <option value="USD">🇺🇸 USD</option>
                </select>
              </div>
            </div>
          </div>

          {/* Resumen y CTA */}
          <div className="mt-6 pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <div className="px-4 py-2 rounded-xl bg-limeAuria/40 text-emeraldDeep font-bold">
                Tipo de cambio:{' '}
                <span>
                  1 {fromCurrency} = {formattedRate} {toCurrency}
                </span>
              </div>
              <span className="text-xs text-gray-500">
                La tasa puede variar según el mercado y el momento de la operación.
              </span>
            </div>
            <a
              href={AURIA_LOGIN_URL}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-emeraldDeep hover:bg-emeraldCard text-white font-bold text-sm transition"
            >
              Continuar con Auria →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}