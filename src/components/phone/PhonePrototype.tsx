import { useState } from 'react';
import type {
  ExchangeRates,
  PhoneScreen,
  ReceiptData,
  WalletBalances,
} from '../../types/wallet';
import {
  formatARS,
  formatARSDecimals,
  formatEUR,
  formatUSD,
} from '../../utils/formatters';
import { AuriaLogo } from '../ui/AuriaLogo';
import { CurrencyFlag } from '../ui/CurrencyFlag';

interface PhonePrototypeProps {
  rates: ExchangeRates;
  activeScreen: PhoneScreen;
  onScreenChange: (screen: PhoneScreen) => void;
  tradeDirection: 'comprar' | 'vender';
  onTradeDirectionChange: (mode: 'comprar' | 'vender') => void;
  onShowToast: (message: string, type?: 'success' | 'info') => void;
}

type ActivityFilter = 'all' | 'compra' | 'venta' | 'conversion';

interface ActivityRecord {
  id: string;
  group: 'Hoy' | 'Ayer';
  type: Exclude<ActivityFilter, 'all'>;
  symbol: string;
  title: string;
  subtitle: string;
  amountLabel: string;
  time: string;
  receipt: ReceiptData;
}

const ACTIVITY_RECORDS: ActivityRecord[] = [
  {
    id: 'act-1',
    group: 'Hoy',
    type: 'conversion',
    symbol: '⇄',
    title: 'Conversión',
    subtitle: 'USD → EUR',
    amountLabel: '€ 85,71',
    time: '10:22',
    receipt: {
      operation: 'Conversión USD → EUR',
      paid: 'US$ 100,00 USD',
      received: '€ 85,71',
      rate: 'US$1 = €0,8571',
      date: 'Hoy, 10:22',
    },
  },
  {
    id: 'act-2',
    group: 'Hoy',
    type: 'compra',
    symbol: '+',
    title: 'Compra',
    subtitle: 'USD',
    amountLabel: '+US$ 100,00',
    time: '10:15',
    receipt: {
      operation: 'Compra de USD',
      paid: '$120.000,00 ARS',
      received: '+US$ 100,00',
      rate: 'US$1 = $1.200',
      date: 'Hoy, 10:15',
    },
  },
  {
    id: 'act-3',
    group: 'Ayer',
    type: 'venta',
    symbol: '−',
    title: 'Venta',
    subtitle: 'USD',
    amountLabel: '-US$ 50,00',
    time: '18:40',
    receipt: {
      operation: 'Venta de USD',
      paid: 'US$ 50,00 USD',
      received: '$60.000,00 ARS',
      rate: 'US$1 = $1.200',
      date: 'Ayer, 18:40',
    },
  },
  {
    id: 'act-4',
    group: 'Ayer',
    type: 'conversion',
    symbol: '⇄',
    title: 'Conversión',
    subtitle: 'EUR → USD',
    amountLabel: '+US$ 70,00',
    time: '16:28',
    receipt: {
      operation: 'Conversión EUR → USD',
      paid: '€ 60,00 EUR',
      received: '+US$ 70,00',
      rate: '€1 = US$1,1667',
      date: 'Ayer, 16:28',
    },
  },
];

export function PhonePrototype({
  rates,
  activeScreen,
  onScreenChange,
  tradeDirection,
  onTradeDirectionChange,
  onShowToast,
}: PhonePrototypeProps) {
  const [privacyHidden, setPrivacyHidden] = useState(false);
  const [balances, setBalances] = useState<WalletBalances>({
    ARS: 1420000,
    USD: 350.0,
    EUR: 120.0,
  });

  const [tradeUsdInput, setTradeUsdInput] = useState<string>('100');
  const [convertUsdInput, setConvertUsdInput] = useState<string>('100');
  const [activityFilter, setActivityFilter] = useState<ActivityFilter>('all');
  const [receipt, setReceipt] = useState<ReceiptData>({
    operation: 'Compra de USD',
    paid: '$120.000,00 ARS',
    received: '+US$ 100,00',
    rate: 'US$1 = $1.200',
    date: 'Hoy, 10:15',
  });

  const parsedTradeUsd = Math.max(0, parseFloat(tradeUsdInput) || 0);
  const calculatedTradeArs = parsedTradeUsd * rates.USD_ARS;

  const parsedConvertUsd = Math.max(0, parseFloat(convertUsdInput) || 0);
  const calculatedConvertEur = parsedConvertUsd * rates.USD_EUR;

  const openTradeMode = (mode: 'comprar' | 'vender') => {
    onTradeDirectionChange(mode);
    onScreenChange('trade');
  };

  const handleExecuteTrade = () => {
    const usdAmount = parsedTradeUsd > 0 ? parsedTradeUsd : 100;
    const arsAmount = usdAmount * rates.USD_ARS;
    const rateLabel = `US$1 = ${formatARS(Math.round(rates.USD_ARS))}`;

    if (tradeDirection === 'comprar') {
      setBalances((prev) => ({
        ...prev,
        USD: prev.USD + usdAmount,
        ARS: Math.max(0, prev.ARS - arsAmount),
      }));
      setReceipt({
        operation: 'Compra de USD',
        paid: `${formatARSDecimals(arsAmount)} ARS`,
        received: `+${formatUSD(usdAmount)}`,
        rate: rateLabel,
        date: 'Ahora mismo',
      });
    } else {
      setBalances((prev) => ({
        ...prev,
        USD: Math.max(0, prev.USD - usdAmount),
        ARS: prev.ARS + arsAmount,
      }));
      setReceipt({
        operation: 'Venta de USD',
        paid: `${formatUSD(usdAmount)} USD`,
        received: `+${formatARSDecimals(arsAmount)} ARS`,
        rate: rateLabel,
        date: 'Ahora mismo',
      });
    }

    onScreenChange('receipt');
    onShowToast('Detalle de tu operación listo para revisar.', 'success');
  };

  const handleExecuteConvert = () => {
    const usdAmount = parsedConvertUsd > 0 ? parsedConvertUsd : 100;
    const eurAmount = usdAmount * rates.USD_EUR;
    const rateLabel = `US$1 = €${rates.USD_EUR.toLocaleString('es-AR', {
      minimumFractionDigits: 4,
      maximumFractionDigits: 4,
    })}`;

    setBalances((prev) => ({
      ...prev,
      USD: Math.max(0, prev.USD - usdAmount),
      EUR: prev.EUR + eurAmount,
    }));

    setReceipt({
      operation: 'Conversión USD → EUR',
      paid: `${formatUSD(usdAmount)} USD`,
      received: `+${formatEUR(eurAmount)}`,
      rate: rateLabel,
      date: 'Ahora mismo',
    });

    onScreenChange('receipt');
    onShowToast('Tu conversión está lista para revisar.', 'success');
  };

  const openStoredReceipt = (item: ActivityRecord) => {
    setReceipt(item.receipt);
    onScreenChange('receipt');
  };

  const screenPills: { id: PhoneScreen; label: string }[] = [
    { id: 'home', label: 'Inicio' },
    { id: 'trade', label: 'Comprar/Vender' },
    { id: 'convert', label: 'Convertir' },
    { id: 'activity', label: 'Actividad' },
    { id: 'receipt', label: 'Detalle' },
  ];

  const filteredActivities = ACTIVITY_RECORDS.filter(
    (item) => activityFilter === 'all' || item.type === activityFilter
  );

  return (
    <section
      id="app-interactiva"
      className="py-20 lg:py-28 bg-[#082F23] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* COLUMNA IZQUIERDA: DESCRIPCIÓN DE LAS PANTALLAS */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <span className="inline-block px-3.5 py-1 rounded-full bg-limeAuria/15 border border-limeAuria/30 text-limeAuria font-bold text-xs uppercase tracking-wider mb-4">
              Una billetera para tu día a día
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white mb-5">
              Hacé más simple tu vida financiera con{' '}
              <span className="text-limeAuria">Auria Wallet</span>
            </h2>
            <p className="text-base text-emerald-100/80 leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              Gestioná ARS, USD y EUR desde una experiencia clara e intuitiva. Consultá tus saldos,
              compará cotizaciones y mantené tu actividad organizada en un solo lugar.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-left max-w-xl mx-auto lg:mx-0">
              <button
                onClick={() => onScreenChange('home')}
                className="p-4 rounded-2xl bg-emeraldDeep/80 hover:bg-emeraldDeep border border-white/10 hover:border-limeAuria/40 transition"
              >
                <p className="font-display font-bold text-sm text-limeAuria">
                  01. Tus monedas, en un solo lugar
                </p>
                <p className="text-xs text-emerald-200/75 mt-1">
                  Una vista clara de tus saldos en ARS, USD y EUR, con privacidad a tu alcance.
                </p>
              </button>

              <button
                onClick={() => onScreenChange('trade')}
                className="p-4 rounded-2xl bg-emeraldDeep/80 hover:bg-emeraldDeep border border-white/10 hover:border-limeAuria/40 transition"
              >
                <p className="font-display font-bold text-sm text-limeAuria">
                  02. Compra y venta simple
                </p>
                <p className="text-xs text-emerald-200/75 mt-1">
                  Consultá la tasa del mercado y tené claridad antes de cada cambio.
                </p>
              </button>

              <button
                onClick={() => onScreenChange('convert')}
                className="p-4 rounded-2xl bg-emeraldDeep/80 hover:bg-emeraldDeep border border-white/10 hover:border-limeAuria/40 transition"
              >
                <p className="font-display font-bold text-sm text-limeAuria">
                  03. Conversión al instante
                </p>
                <p className="text-xs text-emerald-200/75 mt-1">
                  Calculá cuánto recibís al convertir entre monedas.
                </p>
              </button>

              <button
                onClick={() => onScreenChange('activity')}
                className="p-4 rounded-2xl bg-emeraldDeep/80 hover:bg-emeraldDeep border border-white/10 hover:border-limeAuria/40 transition"
              >
                <p className="font-display font-bold text-sm text-limeAuria">
                  04 & 05. Actividad y comprobantes
                </p>
                <p className="text-xs text-emerald-200/75 mt-1">
                  Encontrá los detalles de tus movimientos cuando los necesites.
                </p>
              </button>
            </div>
          </div>

          {/* COLUMNA DERECHA: SMARTPHONE INTERACTIVO */}
          <div className="lg:col-span-6 flex flex-col items-center">
            {/* Selector rápido de pantallas */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 mb-5 bg-emeraldCard/90 p-1.5 rounded-2xl border border-white/10">
              {screenPills.map((pill) => (
                <button
                  key={pill.id}
                  onClick={() => onScreenChange(pill.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs transition ${
                    activeScreen === pill.id
                      ? 'bg-limeAuria text-emeraldDeep font-bold'
                      : 'text-emerald-100 hover:text-white font-semibold'
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>

            {/* Marco del teléfono */}
            <div className="w-[330px] sm:w-[356px] h-[690px] bg-[#0B1210] rounded-[48px] p-3 shadow-phone border-[3px] border-[#243B33] relative select-none">
              {/* Dynamic Island */}
              <div className="absolute top-5 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-full z-30 flex items-center justify-end px-2.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#162721] border border-emerald-700/40" />
              </div>

              {/* Superficie crema interior */}
              <div className="w-full h-full bg-creamSurface rounded-[38px] overflow-hidden flex flex-col text-emeraldDeep relative">
                {/* Barra de estado iOS */}
                <div className="pt-3.5 px-6 pb-2 flex items-center justify-between text-[11px] font-bold text-emeraldDeep shrink-0">
                  <span>10:24</span>
                  <div className="flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M2 20h2v-4H2v4zm4 0h2v-7H6v7zm4 0h2v-10h-2v10zm4 0h2V7h-2v13zm4 0h2V4h-2v16z" />
                    </svg>
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 18c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm-4.9-2.3l1.4 1.4C9.4 16.4 10.6 16 12 16s2.6.4 3.5 1.1l1.4-1.4C15.6 14.6 13.9 14 12 14s-3.6.6-4.9 1.7zm-2.8-2.8l1.4 1.4C7.3 13 9.5 12 12 12s4.7 1 6.3 2.3l1.4-1.4C17.7 11.1 15 10 12 10s-5.7 1.1-7.7 2.9z" />
                    </svg>
                    <div className="w-5 h-2.5 border border-emeraldDeep rounded-[3px] p-[1px] flex items-center">
                      <div className="w-full h-full bg-emeraldDeep rounded-[1px]" />
                    </div>
                  </div>
                </div>

                {/* CONTENEDOR DE PANTALLAS DINÁMICAS */}
                <div className="flex-1 overflow-y-auto phone-scroll px-4 pb-3 flex flex-col">
                  {/* PANTALLA 1: INICIO */}
                  {activeScreen === 'home' && (
                    <div className="flex-1 flex flex-col">
                      <div className="flex items-center justify-between py-2">
                        <div className="flex items-center gap-1.5">
                          <AuriaLogo size="sm" fill="#9CE02E" />
                          <span className="font-display font-extrabold text-base tracking-tight text-emeraldDeep">
                            AuriaWallet
                          </span>
                        </div>
                        <button
                          onClick={() =>
                            onShowToast('Notificaciones al día: Sin alertas pendientes', 'info')
                          }
                          aria-label="Notificaciones"
                          className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm hover:bg-creamCard transition"
                        >
                          <svg
                            className="w-4 h-4 text-emeraldDeep"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                            />
                          </svg>
                        </button>
                      </div>

                      <p className="font-display font-bold text-lg text-emeraldDeep mt-1 mb-2.5">
                        Hola Lucía
                      </p>

                      {/* Tarjeta Saldo Total */}
                      <div className="bg-emeraldDeep rounded-2xl p-4 text-white relative overflow-hidden shadow-md mb-3.5">
                        <div className="absolute -right-6 -bottom-8 w-28 h-28 rounded-full bg-limeAuria/25 blur-md" />
                        <div className="absolute right-2 -bottom-4 w-16 h-16 rounded-full bg-limeAuria/60" />
                        <div className="flex items-center justify-between text-xs text-emerald-200 mb-1">
                          <span>Saldo total</span>
                          <button
                            onClick={() => setPrivacyHidden((prev) => !prev)}
                            aria-label={privacyHidden ? 'Mostrar saldo' : 'Ocultar saldo'}
                            className="p-1 rounded-lg hover:bg-white/10 transition"
                          >
                            <svg
                              className="w-4 h-4 text-emerald-100"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                              />
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                              />
                            </svg>
                          </button>
                        </div>
                        <div className="flex items-baseline gap-1.5 relative z-10">
                          <span className="font-display font-extrabold text-2xl tracking-tight">
                            {privacyHidden ? '••••••••' : formatARS(balances.ARS)}
                          </span>
                          <span className="text-xs font-bold text-limeAuria">ARS</span>
                        </div>
                      </div>

                      {/* 3 Botones de acción */}
                      <div className="grid grid-cols-3 gap-2.5 mb-4">
                        <button
                          onClick={() => openTradeMode('comprar')}
                          className="bg-emeraldDeep hover:bg-emeraldCard text-white rounded-2xl py-3 px-2 flex flex-col items-center justify-center gap-1.5 transition active:scale-95 shadow-sm"
                        >
                          <span className="w-6 h-6 rounded-full border border-limeAuria/60 text-limeAuria flex items-center justify-center text-sm font-bold">
                            +
                          </span>
                          <span className="text-[11px] font-semibold">Comprar</span>
                        </button>
                        <button
                          onClick={() => openTradeMode('vender')}
                          className="bg-emeraldDeep hover:bg-emeraldCard text-white rounded-2xl py-3 px-2 flex flex-col items-center justify-center gap-1.5 transition active:scale-95 shadow-sm"
                        >
                          <span className="w-6 h-6 rounded-full border border-limeAuria/60 text-limeAuria flex items-center justify-center text-sm font-bold">
                            −
                          </span>
                          <span className="text-[11px] font-semibold">Vender</span>
                        </button>
                        <button
                          onClick={() => onScreenChange('convert')}
                          className="bg-emeraldDeep hover:bg-emeraldCard text-white rounded-2xl py-3 px-2 flex flex-col items-center justify-center gap-1.5 transition active:scale-95 shadow-sm"
                        >
                          <span className="w-6 h-6 rounded-full border border-limeAuria/60 text-limeAuria flex items-center justify-center text-xs font-bold">
                            ⇄
                          </span>
                          <span className="text-[11px] font-semibold">Convertir</span>
                        </button>
                      </div>

                      {/* Lista Mis Saldos */}
                      <p className="font-display font-bold text-xs text-emeraldDeep mb-2">
                        Mis saldos
                      </p>
                      <div className="space-y-2 flex-1">
                        <div
                          onClick={() => openTradeMode('comprar')}
                          onKeyDown={(event) => {
                            if (event.key === 'Enter' || event.key === ' ') {
                              event.preventDefault();
                              openTradeMode('comprar');
                            }
                          }}
                          role="button"
                          tabIndex={0}
                          aria-label="Consultar saldo ARS"
                          className="bg-white hover:bg-creamCard/70 cursor-pointer rounded-2xl p-2.5 px-3 flex items-center justify-between shadow-sm border border-black/5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emeraldDeep"
                        >
                          <div className="flex items-center gap-2.5">
                            <CurrencyFlag currency="ARS" size="md" />
                            <div>
                              <p className="text-xs font-bold text-emeraldDeep leading-none">ARS</p>
                              <p className="text-[10px] text-gray-500 mt-0.5">Peso argentino</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold text-emeraldDeep">
                              {privacyHidden ? '••••••' : formatARS(balances.ARS)}
                            </span>
                            <span className="text-gray-400 text-xs">›</span>
                          </div>
                        </div>

                        <div
                          onClick={() => openTradeMode('comprar')}
                          onKeyDown={(event) => {
                            if (event.key === 'Enter' || event.key === ' ') {
                              event.preventDefault();
                              openTradeMode('comprar');
                            }
                          }}
                          role="button"
                          tabIndex={0}
                          aria-label="Consultar saldo USD"
                          className="bg-white hover:bg-creamCard/70 cursor-pointer rounded-2xl p-2.5 px-3 flex items-center justify-between shadow-sm border border-black/5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emeraldDeep"
                        >
                          <div className="flex items-center gap-2.5">
                            <CurrencyFlag currency="USD" size="md" />
                            <div>
                              <p className="text-xs font-bold text-emeraldDeep leading-none">USD</p>
                              <p className="text-[10px] text-gray-500 mt-0.5">
                                Dólar estadounidense
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold text-emeraldDeep">
                              {privacyHidden ? '••••••' : formatUSD(balances.USD)}
                            </span>
                            <span className="text-gray-400 text-xs">›</span>
                          </div>
                        </div>

                        <div
                          onClick={() => onScreenChange('convert')}
                          onKeyDown={(event) => {
                            if (event.key === 'Enter' || event.key === ' ') {
                              event.preventDefault();
                              onScreenChange('convert');
                            }
                          }}
                          role="button"
                          tabIndex={0}
                          aria-label="Consultar saldo EUR"
                          className="bg-white hover:bg-creamCard/70 cursor-pointer rounded-2xl p-2.5 px-3 flex items-center justify-between shadow-sm border border-black/5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emeraldDeep"
                        >
                          <div className="flex items-center gap-2.5">
                            <CurrencyFlag currency="EUR" size="md" />
                            <div>
                              <p className="text-xs font-bold text-emeraldDeep leading-none">EUR</p>
                              <p className="text-[10px] text-gray-500 mt-0.5">Euro</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold text-emeraldDeep">
                              {privacyHidden ? '••••••' : formatEUR(balances.EUR)}
                            </span>
                            <span className="text-gray-400 text-xs">›</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* PANTALLA 2: COMPRAR Y VENDER */}
                  {activeScreen === 'trade' && (
                    <div className="flex-1 flex flex-col">
                      <div className="flex items-center gap-3 py-2 mb-2">
                        <button
                          onClick={() => onScreenChange('home')}
                          className="w-7 h-7 rounded-full hover:bg-black/5 flex items-center justify-center font-bold"
                        >
                          ←
                        </button>
                        <h4 className="font-display font-bold text-base text-center flex-1 pr-7">
                          Comprar y vender
                        </h4>
                      </div>

                      <div className="grid grid-cols-2 bg-creamCard p-1 rounded-full mb-4">
                        <button
                          onClick={() => onTradeDirectionChange('comprar')}
                          aria-pressed={tradeDirection === 'comprar'}
                          className={`py-1.5 rounded-full text-xs font-bold transition ${
                            tradeDirection === 'comprar'
                              ? 'bg-emeraldDeep text-white'
                              : 'text-emeraldDeep'
                          }`}
                        >
                          Comprar
                        </button>
                        <button
                          onClick={() => onTradeDirectionChange('vender')}
                          aria-pressed={tradeDirection === 'vender'}
                          className={`py-1.5 rounded-full text-xs font-bold transition ${
                            tradeDirection === 'vender'
                              ? 'bg-emeraldDeep text-white'
                              : 'text-emeraldDeep'
                          }`}
                        >
                          Vender
                        </button>
                      </div>

                      <div className="mb-2">
                        <label className="block text-[11px] font-semibold text-gray-600 mb-1">
                          {tradeDirection === 'comprar' ? 'Vas a comprar' : 'Vas a vender'}
                        </label>
                        <div className="bg-white rounded-2xl p-3 flex items-center justify-between border border-black/5 shadow-sm">
                          <div className="flex items-center gap-2">
                            <CurrencyFlag currency="USD" size="sm" />
                            <span className="font-bold text-xs">USD</span>
                          </div>
                          <input
                            type="number"
                            min="0"
                            step="10"
                            value={tradeUsdInput}
                            onChange={(event) => setTradeUsdInput(event.target.value)}
                            className="w-28 bg-transparent text-right font-display font-bold text-base outline-none"
                            aria-label="Monto en dólares"
                          />
                        </div>
                      </div>

                      <div className="mb-4">
                        <label className="block text-[11px] font-semibold text-gray-600 mb-1">
                          {tradeDirection === 'comprar' ? 'Pagás' : 'Recibís'}
                        </label>
                        <div className="bg-emeraldDeep/5 rounded-2xl p-3 flex items-center justify-between border border-emeraldDeep/10">
                          <div className="flex items-center gap-2">
                            <CurrencyFlag currency="ARS" size="sm" />
                            <span className="font-bold text-xs">ARS</span>
                          </div>
                          <span className="font-display font-bold text-base">
                            {formatARSDecimals(calculatedTradeArs)}
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={handleExecuteTrade}
                        className="mt-auto w-full bg-limeAuria hover:bg-limeAuria/90 text-emeraldDeep font-display font-bold py-3.5 rounded-2xl transition active:scale-[0.98]"
                      >
                        Revisar operación
                      </button>
                    </div>
                  )}

                  {/* PANTALLA 3: CONVERTIR */}
                  {activeScreen === 'convert' && (
                    <div className="flex-1 flex flex-col">
                      <div className="flex items-center gap-3 py-2 mb-4">
                        <button
                          onClick={() => onScreenChange('home')}
                          className="w-7 h-7 rounded-full hover:bg-black/5 flex items-center justify-center font-bold"
                        >
                          ←
                        </button>
                        <h4 className="font-display font-bold text-base text-center flex-1 pr-7">
                          Convertir
                        </h4>
                      </div>

                      <div className="mb-3">
                        <label className="block text-[11px] font-semibold text-gray-600 mb-1">
                          Cantidad a convertir
                        </label>
                        <div className="bg-white rounded-2xl p-3 flex items-center justify-between border border-black/5 shadow-sm">
                          <div className="flex items-center gap-2">
                            <CurrencyFlag currency="USD" size="sm" />
                            <span className="font-bold text-xs">USD</span>
                          </div>
                          <input
                            type="number"
                            min="0"
                            step="10"
                            value={convertUsdInput}
                            onChange={(event) => setConvertUsdInput(event.target.value)}
                            className="w-28 bg-transparent text-right font-display font-bold text-base outline-none"
                            aria-label="Monto a convertir"
                          />
                        </div>
                      </div>

                      <div className="flex justify-center -my-1 relative z-10">
                        <div className="w-9 h-9 rounded-full bg-emeraldDeep text-limeAuria flex items-center justify-center text-sm">
                          ⇄
                        </div>
                      </div>

                      <div className="mb-4">
                        <label className="block text-[11px] font-semibold text-gray-600 mb-1">
                          Recibís
                        </label>
                        <div className="bg-emeraldDeep/5 rounded-2xl p-3 flex items-center justify-between border border-emeraldDeep/10">
                          <div className="flex items-center gap-2">
                            <CurrencyFlag currency="EUR" size="sm" />
                            <span className="font-bold text-xs">EUR</span>
                          </div>
                          <span className="font-display font-bold text-base">
                            {formatEUR(calculatedConvertEur)}
                          </span>
                        </div>
                      </div>

                      <p className="text-[10px] text-gray-500 text-center mb-4">
                        Tasa actual: 1 USD = {rates.USD_EUR.toFixed(4)} EUR
                      </p>

                      <button
                        onClick={handleExecuteConvert}
                        className="mt-auto w-full bg-limeAuria hover:bg-limeAuria/90 text-emeraldDeep font-display font-bold py-3.5 rounded-2xl transition active:scale-[0.98]"
                      >
                        Revisar conversión
                      </button>
                    </div>
                  )}

                  {/* PANTALLA 4: ACTIVIDAD */}
                  {activeScreen === 'activity' && (
                    <div className="flex-1 flex flex-col">
                      <div className="flex items-center gap-3 py-2 mb-3">
                        <button
                          onClick={() => onScreenChange('home')}
                          className="w-7 h-7 rounded-full hover:bg-black/5 flex items-center justify-center font-bold"
                        >
                          ←
                        </button>
                        <h4 className="font-display font-bold text-base text-center flex-1 pr-7">
                          Actividad
                        </h4>
                      </div>

                      <div className="flex gap-1.5 mb-3 overflow-x-auto">
                        {([
                          ['all', 'Todas'],
                          ['compra', 'Compras'],
                          ['venta', 'Ventas'],
                          ['conversion', 'Conversiones'],
                        ] as [ActivityFilter, string][]).map(([filter, label]) => (
                          <button
                            key={filter}
                            onClick={() => setActivityFilter(filter)}
                            className={`px-2.5 py-1.5 rounded-full text-[10px] whitespace-nowrap font-bold ${
                              activityFilter === filter
                                ? 'bg-emeraldDeep text-white'
                                : 'bg-creamCard text-emeraldDeep'
                            }`}
                          >
                            {label}
                          </button>
                        ))}
                      </div>

                      <div className="space-y-3">
                        {(['Hoy', 'Ayer'] as const).map((group) => {
                          const items = filteredActivities.filter((item) => item.group === group);
                          if (!items.length) return null;

                          return (
                            <div key={group}>
                              <p className="text-[10px] font-bold text-gray-500 mb-1.5">{group}</p>
                              <div className="space-y-1.5">
                                {items.map((item) => (
                                  <button
                                    key={item.id}
                                    onClick={() => openStoredReceipt(item)}
                                    className="w-full bg-white rounded-xl p-2.5 flex items-center justify-between border border-black/5 shadow-sm"
                                  >
                                    <div className="flex items-center gap-2.5">
                                      <span className="w-8 h-8 rounded-full bg-emeraldDeep/10 text-emeraldDeep flex items-center justify-center font-bold">
                                        {item.symbol}
                                      </span>
                                      <div className="text-left">
                                        <p className="text-xs font-bold">{item.title}</p>
                                        <p className="text-[10px] text-gray-500">
                                          {item.subtitle} · {item.time}
                                        </p>
                                      </div>
                                    </div>
                                    <span className="text-xs font-bold">{item.amountLabel}</span>
                                  </button>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* PANTALLA 5: COMPROBANTE */}
                  {activeScreen === 'receipt' && (
                    <div className="flex-1 flex flex-col">
                      <div className="flex items-center gap-3 py-2 mb-3">
                        <button
                          onClick={() => onScreenChange('activity')}
                          className="w-7 h-7 rounded-full hover:bg-black/5 flex items-center justify-center font-bold"
                        >
                          ←
                        </button>
                        <h4 className="font-display font-bold text-base text-center flex-1 pr-7">
                          Comprobante
                        </h4>
                      </div>

                      <div className="bg-white rounded-2xl p-4 border border-black/5 shadow-sm">
                        <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-limeAuria flex items-center justify-center text-emeraldDeep font-bold">
                          ✓
                        </div>
                        <p className="text-center text-xs text-gray-500 mb-1">Detalle de operación</p>
                        <h5 className="text-center font-display font-bold text-base mb-4">
                          {receipt.operation}
                        </h5>
                        <div className="space-y-2 text-xs">
                          <div className="flex justify-between border-b border-black/5 pb-2">
                            <span className="text-gray-500">Enviás</span>
                            <span className="font-bold">{receipt.paid}</span>
                          </div>
                          <div className="flex justify-between border-b border-black/5 pb-2">
                            <span className="text-gray-500">Recibís</span>
                            <span className="font-bold">{receipt.received}</span>
                          </div>
                          <div className="flex justify-between border-b border-black/5 pb-2">
                            <span className="text-gray-500">Tasa</span>
                            <span className="font-bold">{receipt.rate}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-500">Fecha</span>
                            <span className="font-bold">{receipt.date}</span>
                          </div>
                        </div>
                      </div>

                      <p className="mt-4 text-center text-[10px] text-gray-500">
                        Revisá los detalles antes de continuar con tu operación.
                      </p>
                      <button
                        onClick={() => onScreenChange('home')}
                        className="mt-4 w-full bg-creamCard text-emeraldDeep font-bold py-3 rounded-2xl"
                      >
                        Volver al inicio
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}